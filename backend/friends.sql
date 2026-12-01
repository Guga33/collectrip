-- Collectrip friends. Run after schema.sql in the Supabase SQL editor. Safe to re-run.
-- Everyone has a private 6-character friend code. Typing someone's code makes you friends both ways;
-- friends can see each other's profile, check marks and visited countries.

create table if not exists public.codes (
  user_id uuid primary key references auth.users on delete cascade,
  code text not null unique
);
create table if not exists public.friends (
  user_id uuid not null references auth.users on delete cascade,
  friend_id uuid not null references auth.users on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, friend_id)
);
alter table public.codes   enable row level security;
alter table public.friends enable row level security;

drop policy if exists codes_read on public.codes;
drop policy if exists friends_read on public.friends;
create policy codes_read   on public.codes   for select to authenticated using (user_id = auth.uid());
create policy friends_read on public.friends for select to authenticated using (user_id = auth.uid());

-- Who may see my rows: me, people in a group with me, and my friends.
create or replace function public.shares_group(other uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select other = auth.uid()
    or exists (select 1 from members a join members b on a.group_id = b.group_id
               where a.user_id = auth.uid() and b.user_id = other)
    or exists (select 1 from friends where user_id = auth.uid() and friend_id = other);
$$;

create or replace function public.my_code()
returns text language plpgsql security definer set search_path = public as $$
declare
  v_code text; v_try int := 0;
  v_abc constant text := 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  select code into v_code from codes where user_id = auth.uid();
  if v_code is not null then return v_code; end if;
  loop
    v_code := '';
    for i in 1..6 loop v_code := v_code || substr(v_abc, 1 + floor(random() * length(v_abc))::int, 1); end loop;
    begin
      insert into codes (user_id, code) values (auth.uid(), v_code);
      return v_code;
    exception when unique_violation then
      select code into v_code from codes where user_id = auth.uid();
      if v_code is not null then return v_code; end if;
      v_try := v_try + 1; if v_try > 8 then raise; end if;
    end;
  end loop;
end;
$$;

create or replace function public.add_friend(p_code text)
returns text language plpgsql security definer set search_path = public as $$
declare v_other uuid;
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  select user_id into v_other from codes where code = upper(trim(p_code));
  if v_other is null then return 'not_found'; end if;
  if v_other = auth.uid() then return 'self'; end if;
  if (select count(*) from friends where user_id = auth.uid()) >= 50 then return 'limit'; end if;
  insert into friends (user_id, friend_id) values (auth.uid(), v_other), (v_other, auth.uid()) on conflict do nothing;
  return 'ok';
end;
$$;

create or replace function public.remove_friend(p_friend uuid)
returns void language sql security definer set search_path = public as $$
  delete from friends
  where (user_id = auth.uid() and friend_id = p_friend) or (user_id = p_friend and friend_id = auth.uid());
$$;

revoke all on public.codes, public.friends from anon;
grant select on public.codes, public.friends to authenticated;
revoke all on function public.my_code(), public.add_friend(text), public.remove_friend(uuid) from public, anon;
grant execute on function public.my_code(), public.add_friend(text), public.remove_friend(uuid) to authenticated;
select 'collectrip friends ok' as result;
