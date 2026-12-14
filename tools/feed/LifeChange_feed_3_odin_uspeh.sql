-- Лента: у каждого участника виден только один (самый свежий) успех. Поля те же, что после установки аватарок (av, uid).
create or replace function public.feed_list(p_limit integer default 40) returns jsonb
language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(x order by x.created_at desc), '[]'::jsonb) from (
    select * from (
      select distinct on (e.user_id)
             e.id, e.kind, e.ch_key, e.val, e.created_at, f.name, (e.user_id = auth.uid()) as mine,
             (select count(*) from public.feed_reactions r where r.event_id = e.id and r.emo = 'bolt') as bolt,
             (select count(*) from public.feed_reactions r where r.event_id = e.id and r.emo = 'fire') as fire,
             coalesce((select jsonb_agg(r.emo) from public.feed_reactions r where r.event_id = e.id and r.user_id = auth.uid()), '[]'::jsonb) as my,
             public.avatar_of(e.user_id) as av,
             case when exists (select 1 from public.profiles pa where pa.id = auth.uid() and (pa.is_admin or coalesce(pa.is_moderator, false))) then e.user_id end as uid
      from public.feed_events e join public.feed_profiles f on f.user_id = e.user_id and f.show
      where not e.hidden and e.created_at > now() - interval '30 days'
      order by e.user_id, e.created_at desc
    ) y
    order by y.created_at desc
    limit greatest(1, least(coalesce(p_limit, 40), 100))
  ) x
$$;
grant execute on function public.feed_list(integer) to anon, authenticated;
