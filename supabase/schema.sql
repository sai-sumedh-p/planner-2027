-- Planner 2027 — Supabase database setup
-- Run once: Supabase dashboard → SQL Editor → New query → paste this → Run.
-- Safe to run again.

-- One row per account holding the whole planner (as JSON) plus a version number
-- used to detect when two devices save at the same moment.
create table if not exists public.planner_state (
  user_id    uuid        primary key references auth.users (id) on delete cascade,
  data       jsonb       not null default '{}'::jsonb,
  version    bigint      not null default 1,
  device     text,
  updated_at timestamptz not null default now()
);

-- Row Level Security: every account can only see and change its own row.
alter table public.planner_state enable row level security;

drop policy if exists "Read own planner"   on public.planner_state;
drop policy if exists "Insert own planner" on public.planner_state;
drop policy if exists "Update own planner" on public.planner_state;
drop policy if exists "Delete own planner" on public.planner_state;

create policy "Read own planner" on public.planner_state
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Insert own planner" on public.planner_state
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Update own planner" on public.planner_state
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "Delete own planner" on public.planner_state
  for delete to authenticated using ((select auth.uid()) = user_id);

grant select, insert, update, delete on public.planner_state to authenticated;
revoke all on public.planner_state from anon;

-- Live updates: lets your phone hear about laptop changes within a second.
do $$
begin
  alter publication supabase_realtime add table public.planner_state;
exception
  when duplicate_object then null;
end $$;

-- Size limit: each account's planner can be at most ~5 MB, so no single
-- account can fill a free-tier database.
alter table public.planner_state drop constraint if exists planner_state_size_limit;
alter table public.planner_state
  add constraint planner_state_size_limit check (octet_length(data::text) <= 5000000);
