-- Gym Plan: database setup for Supabase.
-- Paste this whole file into the Supabase SQL Editor and press Run. It is safe to run again.

-- One row per person. The "data" column holds their logs, demo links, custom exercises and routine as JSON,
-- the same shape the app already keeps on the phone.
create table if not exists public.user_data (
  user_id    uuid primary key references auth.users (id) on delete cascade,  -- the person this row belongs to
  data       jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- Row Level Security (RLS) is what keeps people apart. With it on, nobody can read or write a row
-- unless a policy below says they may.
alter table public.user_data enable row level security;

-- Each policy says: "a signed-in person may do this only to the row whose user_id is their own id".
-- auth.uid() is the id of whoever is making the request. (The "select" wrapper lets Postgres compute it once per query.)
drop policy if exists "read own data" on public.user_data;
create policy "read own data" on public.user_data
  for select to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "insert own data" on public.user_data;
create policy "insert own data" on public.user_data
  for insert to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "update own data" on public.user_data;
create policy "update own data" on public.user_data
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "delete own data" on public.user_data;
create policy "delete own data" on public.user_data
  for delete to authenticated
  using ((select auth.uid()) = user_id);
