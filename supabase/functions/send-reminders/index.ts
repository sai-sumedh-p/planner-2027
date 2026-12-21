// Planner 2027 — sends due reminders as push notifications.
// Called every minute by the schedule in supabase/push.sql. It reads reminders that the app
// queued in public.push_queue, sends each one to the user's subscribed devices, and marks it sent.
//
// Secrets it needs (Supabase dashboard → Edge Functions → Secrets):
//   VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, VAPID_SUBJECT (e.g. your site URL), CRON_SECRET
// SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are provided by Supabase automatically.
import { createClient } from "npm:@supabase/supabase-js@2";
import webpush from "npm:web-push@3.6.7";

const env = (k: string) => Deno.env.get(k) ?? "";

Deno.serve(async (req) => {
  // Only the scheduled job knows this secret, so nobody else can trigger sends.
  if (!env("CRON_SECRET") || req.headers.get("x-cron-secret") !== env("CRON_SECRET")) {
    return new Response("forbidden", { status: 403 });
  }
  webpush.setVapidDetails(env("VAPID_SUBJECT"), env("VAPID_PUBLIC_KEY"), env("VAPID_PRIVATE_KEY"));
  const db = createClient(env("SUPABASE_URL"), env("SUPABASE_SERVICE_ROLE_KEY"), { auth: { persistSession: false } });

  const now = new Date();
  const oldest = new Date(now.getTime() - 15 * 60_000); // skip anything more than 15 min stale
  const { data: due, error } = await db.from("push_queue")
    .select("user_id,id,title,body")
    .is("sent_at", null).lte("fire_at", now.toISOString()).gte("fire_at", oldest.toISOString())
    .order("fire_at").limit(500);
  if (error) return new Response(error.message, { status: 500 });

  let sent = 0, failed = 0, lastError = "";
  const users = [...new Set((due ?? []).map((r) => r.user_id))];
  for (const uid of users) {
    const { data: subs } = await db.from("push_subs").select("endpoint,sub").eq("user_id", uid);
    for (const r of (due ?? []).filter((x) => x.user_id === uid)) {
      // Mark first so a slow run never sends the same reminder twice.
      await db.from("push_queue").update({ sent_at: now.toISOString() }).eq("user_id", uid).eq("id", r.id);
      const payload = JSON.stringify({ title: r.title, body: r.body ?? "", tag: r.id });
      for (const s of subs ?? []) {
        try {
          await webpush.sendNotification(s.sub, payload, { TTL: 900, urgency: "high" });
          sent++;
        } catch (e) {
          const code = (e as { statusCode?: number }).statusCode;
          failed++; lastError = `${code ?? ""} ${(e as Error).message ?? e}`.slice(0, 200);
          if (code === 404 || code === 410) await db.from("push_subs").delete().eq("endpoint", s.endpoint); // device unsubscribed
        }
      }
    }
  }
  // Tidy up: forget reminders sent more than two days ago.
  await db.from("push_queue").delete().lt("fire_at", new Date(now.getTime() - 2 * 864e5).toISOString());
  return new Response(JSON.stringify({ due: due?.length ?? 0, sent, failed, lastError }), { headers: { "Content-Type": "application/json" } });
});
