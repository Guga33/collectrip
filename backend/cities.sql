-- Collectrip: guides generated on demand for any city. Run once in the Supabase SQL editor. Safe to re-run.
-- Rows are written only by the make-city Edge Function (service role). Any signed-in user can read them.
create table if not exists public.cities (
  id text primary key,
  name text not null,
  country text not null,
  cc text not null check (char_length(cc) = 2),
  n int not null default 0,
  data jsonb not null,
  created_by uuid references auth.users on delete set null,
  created_at timestamptz not null default now()
);
alter table public.cities enable row level security;
drop policy if exists cities_read on public.cities;
create policy cities_read on public.cities for select to authenticated using (true);
revoke all on public.cities from anon;
grant select on public.cities to authenticated;
-- New Supabase projects do not give the server role access to new tables automatically; the Edge Function needs it.
grant select, insert, update, delete on public.cities to service_role;
