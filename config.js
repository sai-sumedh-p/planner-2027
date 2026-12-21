// Planner 2027 — cloud sync settings.
// Paste the two values from Supabase → Project Settings → API (see README.md, step 2).
// The anon key is meant to be public: your data is protected by the Row Level
// Security rules in supabase/schema.sql, so only your signed-in account can read it.
// Leave both empty to use the planner offline on a single device.
window.PLANNER_CONFIG = {
  supabaseUrl: 'https://wettcspsapnoypbfwgbu.supabase.co',
  supabaseAnonKey: 'sb_publishable_09KZ2vPqhMMnSrjKDMdPMg_TRk9uQxd',
  // Public half of the push-notification key pair (safe to share). Leave empty to skip lock-screen reminders.
  vapidPublicKey: 'BCj0xJjrmTsCwxeKu2M_yvIE7Ev4co5bHPAmLDN3APeLgoaN0D-0RB14do1jZiP9_-haWDKfrZG5q9S8Wwe2R2M'
};
