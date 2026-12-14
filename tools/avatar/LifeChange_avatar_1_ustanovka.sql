-- LifeChange: аватарки пользователей (своё фото или картинка из галереи).
-- Что делает:
--   1) avatars — у кого какая аватарка: kind 'u' (своё фото в хранилище) или 'g' (картинка из галереи сайта).
--   2) avatar_bans — кому админ запретил ставить своё фото.
--   3) хранилище avatars: только картинки до 300 КБ; каждый пишет только в свою папку <user_id>/.
--      Файлы читаются по прямой ссылке, имя файла случайное (не угадать).
--   4) avatar_set / avatar_mine — для сайта; avatar_admin_clear — для админа (убрать фото и, по желанию, запретить).
--   5) feed_list — в ленту добавлено поле av (аватарка); leaderboard_v2 — рейтинг недели с аватарками.
-- Старая функция leaderboard() не меняется. Откат: LifeChange_avatar_otkat.sql
begin;

create table if not exists public.avatars (
  user_id uuid primary key references auth.users(id) on delete cascade,
  kind text not null check (kind in ('u', 'g')),
  val text not null check (char_length(val) between 1 and 200),
  updated_at timestamptz not null default now());
create table if not exists public.avatar_bans (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now());
alter table public.avatars enable row level security;
alter table public.avatar_bans enable row level security;
revoke all on public.avatars, public.avatar_bans from anon, authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('avatars', 'avatars', true, 307200, array['image/webp', 'image/jpeg', 'image/png'])
on conflict (id) do update set public = true, file_size_limit = 307200, allowed_mime_types = array['image/webp', 'image/jpeg', 'image/png'];

drop policy if exists "avatars_insert_own" on storage.objects;
drop policy if exists "avatars_update_own" on storage.objects;
drop policy if exists "avatars_delete_own" on storage.objects;
create policy "avatars_insert_own" on storage.objects for insert to authenticated
  with check (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text
              and not exists (select 1 from public.avatar_bans b where b.user_id = auth.uid()));
create policy "avatars_update_own" on storage.objects for update to authenticated
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text)
  with check (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "avatars_delete_own" on storage.objects for delete to authenticated
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);

-- аватарка как строка для сайта: 'u:<путь в хранилище>' или 'g:<id картинки>'
create or replace function public.avatar_of(p_user uuid) returns text
language sql stable security definer set search_path = public as $$
  select a.kind || ':' || a.val from public.avatars a where a.user_id = p_user
$$;

create or replace function public.avatar_mine() returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object('av', public.avatar_of(auth.uid()),
                            'banned', exists (select 1 from public.avatar_bans b where b.user_id = auth.uid()))
$$;

-- p_kind: 'u' (своё фото, p_val = путь файла), 'g' (галерея, p_val = id картинки), null — убрать аватарку
create or replace function public.avatar_set(p_kind text, p_val text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare u uuid := auth.uid();
begin
  if u is null then raise exception 'not_auth'; end if;
  if p_kind is null then
    delete from public.avatars where user_id = u;
  elsif p_kind = 'g' then
    if coalesce(p_val, '') !~ '^[a-z0-9_-]{1,30}$' then raise exception 'avatar_bad'; end if;
    insert into public.avatars (user_id, kind, val) values (u, 'g', p_val)
      on conflict (user_id) do update set kind = 'g', val = excluded.val, updated_at = now();
  elsif p_kind = 'u' then
    if exists (select 1 from public.avatar_bans b where b.user_id = u) then raise exception 'avatar_banned'; end if;
    if coalesce(p_val, '') !~ ('^' || u::text || '/[a-z0-9]{8,40}\.(webp|jpg|png)$') then raise exception 'avatar_bad'; end if;
    if not exists (select 1 from storage.objects o where o.bucket_id = 'avatars' and o.name = p_val) then raise exception 'avatar_bad'; end if;
    insert into public.avatars (user_id, kind, val) values (u, 'u', p_val)
      on conflict (user_id) do update set kind = 'u', val = excluded.val, updated_at = now();
  else
    raise exception 'avatar_bad';
  end if;
  return public.avatar_mine();
end $$;

-- админ: убрать аватарку пользователя (файлы удаляет из папки) и, если p_ban, запретить своё фото
create or replace function public.avatar_admin_clear(p_user uuid, p_ban boolean default false) returns boolean
language plpgsql security definer set search_path = public, storage as $$
begin
  if not exists (select 1 from public.profiles where id = auth.uid() and (is_admin or coalesce(is_moderator, false))) then raise exception 'forbidden'; end if;
  delete from public.avatars where user_id = p_user;
  -- файлы: Supabase может запрещать прямое удаление из storage.objects — тогда файл просто остаётся без ссылки
  begin
    delete from storage.objects where bucket_id = 'avatars' and (storage.foldername(name))[1] = p_user::text;
  exception when others then null;
  end;
  if coalesce(p_ban, false) then
    insert into public.avatar_bans (user_id) values (p_user) on conflict do nothing;
  end if;
  return true;
end $$;

-- рейтинг недели с аватарками (uid отдаётся только админу/модератору — для кнопки «убрать аватарку»)
create or replace function public.leaderboard_v2() returns jsonb
language sql stable security definer set search_path = public as $$
  with me as (select coalesce((select is_admin or coalesce(is_moderator, false) from public.profiles where id = auth.uid()), false) as adm)
  select coalesce(jsonb_agg(jsonb_build_object('name', x.name, 'points', x.points, 'rk', x.rk, 'av', x.av,
                                               'uid', case when (select adm from me) then x.id end) order by x.points desc), '[]'::jsonb)
  from (
    select p.id, coalesce(nullif(p.name, ''), 'Участник') as name, sum(l.points)::bigint as points,
           public.rank_for_xp(public.xp_of(p.id)) as rk, public.avatar_of(p.id) as av
    from public.ledger l join public.profiles p on p.id = l.user_id
    where l.created_at > now() - interval '7 days' and l.points > 0 and not p.is_admin
    group by p.id, p.name
    order by points desc
    limit 10
  ) x
$$;

-- лента: то же, что было, плюс av (аватарка) и uid для админа
create or replace function public.feed_list(p_limit integer default 40) returns jsonb
language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(x order by x.created_at desc), '[]'::jsonb) from (
    select e.id, e.kind, e.ch_key, e.val, e.created_at, f.name, (e.user_id = auth.uid()) as mine,
           (select count(*) from public.feed_reactions r where r.event_id = e.id and r.emo = 'bolt') as bolt,
           (select count(*) from public.feed_reactions r where r.event_id = e.id and r.emo = 'fire') as fire,
           coalesce((select jsonb_agg(r.emo) from public.feed_reactions r where r.event_id = e.id and r.user_id = auth.uid()), '[]'::jsonb) as my,
           public.avatar_of(e.user_id) as av,
           case when exists (select 1 from public.profiles pa where pa.id = auth.uid() and (pa.is_admin or coalesce(pa.is_moderator, false))) then e.user_id end as uid
    from public.feed_events e join public.feed_profiles f on f.user_id = e.user_id and f.show
    where not e.hidden and e.created_at > now() - interval '30 days'
    order by e.created_at desc
    limit greatest(1, least(coalesce(p_limit, 40), 100))
  ) x
$$;

revoke all on function public.avatar_of(uuid), public.avatar_mine(), public.avatar_set(text, text),
  public.avatar_admin_clear(uuid, boolean), public.leaderboard_v2() from public;
grant execute on function public.avatar_mine(), public.avatar_set(text, text), public.avatar_admin_clear(uuid, boolean) to authenticated;
grant execute on function public.leaderboard_v2() to anon, authenticated;
grant execute on function public.feed_list(integer) to anon, authenticated;

commit;
