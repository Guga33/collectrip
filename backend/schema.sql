-- Collectrip database. Run once in the Supabase SQL editor. Safe to re-run.
-- Everyone gets an account automatically (anonymous sign-in); groups are joined with a short code.
-- Rule of thumb: you can always read and change your own rows; you can read the rows of
-- people who share a group with you; nobody else can see anything.

create table if not exists public.profiles (
  id uuid primary key references auth.users on delete cascade,
  name text not null default '' check (char_length(name) <= 30),
  photo text not null default '' check (char_length(photo) <= 120000),
  updated_at timestamptz not null default now()
);

create table if not exists public.groups (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  city text not null,
  created_by uuid not null references auth.users on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.members (
  group_id uuid not null references public.groups on delete cascade,
  user_id uuid not null references auth.users on delete cascade,
  joined_at timestamptz not null default now(),
  primary key (group_id, user_id)
);
create index if not exists members_user on public.members (user_id);

create table if not exists public.checks (
  user_id uuid not null references auth.users on delete cascade,
  city text not null,
  place text not null,
  at timestamptz not null default now(),
  primary key (user_id, city, place)
);

create table if not exists public.visited (
  user_id uuid not null references auth.users on delete cascade,
  country text not null check (char_length(country) = 2),
  at timestamptz not null default now(),
  primary key (user_id, country)
);

alter table public.profiles enable row level security;
alter table public.groups   enable row level security;
alter table public.members  enable row level security;
alter table public.checks   enable row level security;
alter table public.visited  enable row level security;

-- Do I share a group with this person? (security definer so the policy can look at members)
create or replace function public.shares_group(other uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select other = auth.uid() or exists (
    select 1 from members a join members b on a.group_id = b.group_id
    where a.user_id = auth.uid() and b.user_id = other
  );
$$;

create or replace function public.in_group(gid uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from members where group_id = gid and user_id = auth.uid());
$$;

drop policy if exists profiles_read on public.profiles;
drop policy if exists profiles_insert on public.profiles;
drop policy if exists profiles_update on public.profiles;
create policy profiles_read   on public.profiles for select to authenticated using (public.shares_group(id));
create policy profiles_insert on public.profiles for insert to authenticated with check (id = auth.uid());
create policy profiles_update on public.profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

drop policy if exists checks_read on public.checks;
drop policy if exists checks_insert on public.checks;
drop policy if exists checks_delete on public.checks;
create policy checks_read   on public.checks for select to authenticated using (public.shares_group(user_id));
create policy checks_insert on public.checks for insert to authenticated with check (user_id = auth.uid());
create policy checks_delete on public.checks for delete to authenticated using (user_id = auth.uid());

drop policy if exists visited_read on public.visited;
drop policy if exists visited_insert on public.visited;
drop policy if exists visited_delete on public.visited;
create policy visited_read   on public.visited for select to authenticated using (public.shares_group(user_id));
create policy visited_insert on public.visited for insert to authenticated with check (user_id = auth.uid());
create policy visited_delete on public.visited for delete to authenticated using (user_id = auth.uid());

-- Groups and memberships are only readable by members; all changes go through the functions below.
drop policy if exists groups_read on public.groups;
drop policy if exists members_read on public.members;
create policy groups_read  on public.groups  for select to authenticated using (public.in_group(id));
create policy members_read on public.members for select to authenticated using (public.in_group(group_id));

-- Create a group for a city and join it. Returns the invite code.
create or replace function public.create_group(p_city text)
returns text language plpgsql security definer set search_path = public as $$
declare
  v_code text; v_gid uuid; v_try int := 0;
  v_abc constant text := 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';  -- no look-alikes (0/O, 1/I/L)
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  if (select count(*) from members where user_id = auth.uid()) >= 5 then raise exception 'too many groups'; end if;
  loop
    v_code := '';
    for i in 1..6 loop v_code := v_code || substr(v_abc, 1 + floor(random() * length(v_abc))::int, 1); end loop;
    begin
      insert into groups (code, city, created_by) values (v_code, left(p_city, 40), auth.uid()) returning id into v_gid;
      exit;
    exception when unique_violation then
      v_try := v_try + 1; if v_try > 8 then raise; end if;
    end;
  end loop;
  insert into members (group_id, user_id) values (v_gid, auth.uid());
  return v_code;
end;
$$;

-- Join with an invite code. Groups hold at most 4 people.
create or replace function public.join_group(p_code text)
returns text language plpgsql security definer set search_path = public as $$
declare v_gid uuid; v_n int;
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  select id into v_gid from groups where code = upper(trim(p_code)) for update;
  if v_gid is null then return 'not_found'; end if;
  if exists (select 1 from members where group_id = v_gid and user_id = auth.uid()) then return 'ok'; end if;
  select count(*) into v_n from members where group_id = v_gid;
  if v_n >= 4 then return 'full'; end if;
  insert into members (group_id, user_id) values (v_gid, auth.uid());
  return 'ok';
end;
$$;

-- Leave a group. The group disappears when the last person leaves.
create or replace function public.leave_group(p_group uuid)
returns void language plpgsql security definer set search_path = public as $$
begin
  delete from members where group_id = p_group and user_id = auth.uid();
  delete from groups g where g.id = p_group and not exists (select 1 from members m where m.group_id = g.id);
end;
$$;

revoke all on public.profiles, public.groups, public.members, public.checks, public.visited from anon;
grant select, insert, update on public.profiles to authenticated;
grant select, insert, delete on public.checks to authenticated;
grant select, insert, delete on public.visited to authenticated;
grant select on public.groups, public.members to authenticated;
revoke all on function public.create_group(text), public.join_group(text), public.leave_group(uuid), public.shares_group(uuid), public.in_group(uuid) from public, anon;
grant execute on function public.create_group(text), public.join_group(text), public.leave_group(uuid), public.shares_group(uuid), public.in_group(uuid) to authenticated;

-- Added 2026-12-02: which city someone is currently travelling in ('' = not travelling). Friends see it as a green/gray dot.
alter table public.profiles add column if not exists trip text not null default '' check (char_length(trip) <= 40);
