-- Откат аватарок: возвращает ленту как было, удаляет функции, таблицы и правила хранилища (сами файлы в хранилище не трогает)
begin;
create or replace function public.feed_list(p_limit integer default 40) returns jsonb
language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(x order by x.created_at desc), '[]'::jsonb) from (
    select e.id, e.kind, e.ch_key, e.val, e.created_at, f.name, (e.user_id = auth.uid()) as mine,
           (select count(*) from public.feed_reactions r where r.event_id = e.id and r.emo = 'bolt') as bolt,
           (select count(*) from public.feed_reactions r where r.event_id = e.id and r.emo = 'fire') as fire,
           coalesce((select jsonb_agg(r.emo) from public.feed_reactions r where r.event_id = e.id and r.user_id = auth.uid()), '[]'::jsonb) as my
    from public.feed_events e join public.feed_profiles f on f.user_id = e.user_id and f.show
    where not e.hidden and e.created_at > now() - interval '30 days'
    order by e.created_at desc
    limit greatest(1, least(coalesce(p_limit, 40), 100))
  ) x
$$;
drop function if exists public.leaderboard_v2();
drop function if exists public.avatar_admin_clear(uuid, boolean);
drop function if exists public.avatar_set(text, text);
drop function if exists public.avatar_mine();
drop function if exists public.avatar_of(uuid);
drop policy if exists "avatars_insert_own" on storage.objects;
drop policy if exists "avatars_update_own" on storage.objects;
drop policy if exists "avatars_delete_own" on storage.objects;
drop table if exists public.avatar_bans;
drop table if exists public.avatars;
commit;
