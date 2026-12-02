-- Collectrip: group leader check + notifications. Run once in the Supabase SQL editor after schema.sql. Safe to re-run.
-- The group's creator can mark a place for everyone. Each member gets a notification row; their phone
-- adds the check mark locally when it next opens (the phone stays the source of truth for check marks).

create table if not exists public.notifications (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users on delete cascade,   -- who receives it
  kind text not null check (kind in ('join','leave','check')),
  actor_name text not null default '',
  city text not null default '',
  place text not null default '',
  at timestamptz not null default now(),
  read boolean not null default false,
  applied boolean not null default false
);
create index if not exists notifications_user on public.notifications (user_id, at desc);
alter table public.notifications enable row level security;

drop policy if exists notifications_read on public.notifications;
drop policy if exists notifications_update on public.notifications;
drop policy if exists notifications_delete on public.notifications;
create policy notifications_read   on public.notifications for select to authenticated using (user_id = auth.uid());
create policy notifications_update on public.notifications for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy notifications_delete on public.notifications for delete to authenticated using (user_id = auth.uid());
revoke all on public.notifications from anon;
grant select, update, delete on public.notifications to authenticated;

create or replace function public.my_name()
returns text language sql stable security definer set search_path = public as $$
  select coalesce(nullif((select name from profiles where id = auth.uid()), ''), 'Someone');
$$;

-- Join with an invite code (max 4). Now also tells the people already in the group.
create or replace function public.join_group(p_code text)
returns text language plpgsql security definer set search_path = public as $$
declare v_gid uuid; v_city text; v_n int;
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  select id, city into v_gid, v_city from groups where code = upper(trim(p_code)) for update;
  if v_gid is null then return 'not_found'; end if;
  if exists (select 1 from members where group_id = v_gid and user_id = auth.uid()) then return 'ok'; end if;
  select count(*) into v_n from members where group_id = v_gid;
  if v_n >= 4 then return 'full'; end if;
  insert into notifications (user_id, kind, actor_name, city)
    select user_id, 'join', my_name(), v_city from members where group_id = v_gid;
  insert into members (group_id, user_id) values (v_gid, auth.uid());
  return 'ok';
end;
$$;

-- Leave a group. Tells the people who stay. The group disappears when the last person leaves.
create or replace function public.leave_group(p_group uuid)
returns void language plpgsql security definer set search_path = public as $$
declare v_city text;
begin
  if not exists (select 1 from members where group_id = p_group and user_id = auth.uid()) then return; end if;
  select city into v_city from groups where id = p_group;
  delete from members where group_id = p_group and user_id = auth.uid();
  insert into notifications (user_id, kind, actor_name, city)
    select user_id, 'leave', my_name(), v_city from members where group_id = p_group;
  delete from groups g where g.id = p_group and not exists (select 1 from members m where m.group_id = g.id);
end;
$$;

-- The group's creator marks a place for everyone else in the group.
create or replace function public.group_check(p_group uuid, p_place text)
returns void language plpgsql security definer set search_path = public as $$
declare v_city text; v_by uuid;
begin
  select city, created_by into v_city, v_by from groups where id = p_group;
  if v_by is null or v_by <> auth.uid() then raise exception 'only the group creator can do this'; end if;
  if not exists (select 1 from members where group_id = p_group and user_id = auth.uid()) then raise exception 'not in group'; end if;
  if char_length(p_place) = 0 or char_length(p_place) > 60 then raise exception 'bad place'; end if;
  insert into checks (user_id, city, place)
    select user_id, v_city, p_place from members where group_id = p_group and user_id <> auth.uid()
    on conflict do nothing;
  insert into notifications (user_id, kind, actor_name, city, place)
    select user_id, 'check', my_name(), v_city, p_place from members where group_id = p_group and user_id <> auth.uid();
end;
$$;

revoke all on function public.my_name(), public.group_check(uuid, text), public.join_group(text), public.leave_group(uuid) from public, anon;
grant execute on function public.my_name(), public.group_check(uuid, text), public.join_group(text), public.leave_group(uuid) to authenticated;

-- Added 2026-12-03: tell the rest of the group when someone collects a place.
alter table public.notifications drop constraint if exists notifications_kind_check;
alter table public.notifications add constraint notifications_kind_check check (kind in ('join','leave','check','got'));
create or replace function public.group_collected(p_city text, p_place text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null or char_length(p_place) = 0 or char_length(p_place) > 80 then return; end if;
  insert into notifications (user_id, kind, actor_name, city, place)
    select distinct m2.user_id, 'got', my_name(), g.city, p_place
    from members m1
    join groups g on g.id = m1.group_id and g.city = left(p_city, 60)
    join members m2 on m2.group_id = g.id
    where m1.user_id = auth.uid() and m2.user_id <> auth.uid();
end;
$$;
revoke all on function public.group_collected(text, text) from public, anon;
grant execute on function public.group_collected(text, text) to authenticated;
