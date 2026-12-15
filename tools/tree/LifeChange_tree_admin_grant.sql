-- Админ: найти пользователя (email / @телеграм / имя / tg_id) и начислить ему капли для дерева
create or replace function public.admin_user_find(p_q text)
returns table (id uuid, name text, email text, tg_username text, drops int)
language plpgsql stable security definer set search_path = public as $$
declare q text := btrim(coalesce(p_q, ''));
begin
  if not public.is_admin() then raise exception 'forbidden'; end if;
  if length(q) < 2 then return; end if;
  q := ltrim(q, '@');
  return query
  select p.id, p.name, u.email::text, p.tg_username,
         coalesce((select s.earned - s.spent from public.tree_state s where s.user_id = p.id), 0)::int
  from public.profiles p left join auth.users u on u.id = p.id
  where lower(u.email) = lower(q) or lower(p.tg_username) = lower(q) or p.tg_id::text = q
     or u.email ilike '%' || q || '%' or p.tg_username ilike '%' || q || '%' or p.name ilike '%' || q || '%'
  order by (lower(u.email) = lower(q) or lower(p.tg_username) = lower(q) or p.tg_id::text = q) desc, p.created_at desc
  limit 10;
end $$;

create or replace function public.admin_grant_drops(p_user uuid, p_n int)
returns int language plpgsql security definer set search_path = public as $$
declare n int := least(10000, greatest(1, coalesce(p_n, 0))); r int;
begin
  if not public.is_admin() then raise exception 'forbidden'; end if;
  if not exists (select 1 from public.profiles where id = p_user) then raise exception 'no_user'; end if;
  insert into public.tree_days (user_id, day, login, game, plays, earned) values (p_user, date '2000-01-01', false, 0, 0, n)
    on conflict (user_id, day) do update set earned = public.tree_days.earned + n;
  update public.tree_state set earned = (select coalesce(sum(earned), 0) from public.tree_days where user_id = p_user) where user_id = p_user;
  select earned - spent into r from public.tree_state where user_id = p_user;
  return coalesce(r, n);
end $$;

revoke all on function public.admin_user_find(text) from public, anon;
revoke all on function public.admin_grant_drops(uuid, int) from public, anon;
grant execute on function public.admin_user_find(text) to authenticated;
grant execute on function public.admin_grant_drops(uuid, int) to authenticated;
