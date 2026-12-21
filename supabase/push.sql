-- Planner 2027 — lock-screen reminders (push notifications). Optional.
-- Run once after schema.sql: Supabase dashboard → SQL Editor → New query → paste → Run.
-- Before running, replace the two placeholders at the bottom:
--   YOUR-PROJECT-REF  → the part before .supabase.co in your project URL
--   YOUR-CRON-SECRET  → the same random text you save as the CRON_SECRET function secret
-- Safe to run again.

-- Devices that agreed to receive notifications (one row per phone/browser).
create table if not exists public.push_subs (
  endpoint   text        primary key,
  user_id    uuid        not null references auth.users (id) on delete cascade,
  sub        jsonb       not null,
  device     text,
  updated_at timestamptz not null default now()
);

-- Upcoming reminders the app has worked out for you (today and tomorrow).
create table if not exists public.push_queue (
  user_id uuid        not null references auth.users (id) on delete cascade,
  id      text        not null,
  fire_at timestamptz not null,
  title   text        not null,
  body    text,
  sent_at timestamptz,
  primary key (user_id, id)
);
create index if not exists push_queue_due on public.push_queue (fire_at) where sent_at is null;

-- Row Level Security: each account only sees and changes its own rows.
alter table public.push_subs  enable row level security;
alter table public.push_queue enable row level security;

drop policy if exists "Own push subs"  on public.push_subs;
drop policy if exists "Own push queue" on public.push_queue;
create policy "Own push subs" on public.push_subs
  for all to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "Own push queue" on public.push_queue
  for all to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

grant select, insert, update, delete on public.push_subs, public.push_queue to authenticated;
revoke all on public.push_subs, public.push_queue from anon;
-- The send-reminders function runs as service_role and needs these too.
grant select, insert, update, delete on public.push_subs, public.push_queue to service_role;

-- Size guard: at most 500 queued reminders per account.
create or replace function public.push_queue_limit() returns trigger language plpgsql as $$
begin
  if (select count(*) from public.push_queue where user_id = new.user_id) >= 500 then
    raise exception 'too many queued reminders';
  end if;
  return new;
end $$;
drop trigger if exists push_queue_limit on public.push_queue;
create trigger push_queue_limit before insert on public.push_queue for each row execute function public.push_queue_limit();

-- Every minute, ask the send-reminders function to deliver anything that is due.
create extension if not exists pg_cron;
create extension if not exists pg_net;
do $$ begin perform cron.unschedule('planner-reminders'); exception when others then null; end $$;
select cron.schedule('planner-reminders', '* * * * *', $job$
  select net.http_post(
    url     := 'https://YOUR-PROJECT-REF.supabase.co/functions/v1/send-reminders',
    headers := jsonb_build_object('Content-Type', 'application/json', 'x-cron-secret', 'YOUR-CRON-SECRET'),
    body    := '{}'::jsonb
  );
$job$);
