-- LifeChange, админка: единая выдача (искры, самоцветы, капли, тепло, опыт, тариф), карточка человека и журнал.
-- Только новые объекты, старые функции не меняются. Повторный запуск безопасен.
create table if not exists public.admin_grants (
  id bigint generated always as identity primary key,
  admin_id uuid not null, user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null, amount int not null, note text not null default '', created_at timestamptz not null default now()
);
alter table public.admin_grants enable row level security;
revoke all on table public.admin_grants from public, anon, authenticated;

create or replace function public.admin_user_card(p_user uuid) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare r jsonb;
begin
  if not public.is_admin() then raise exception 'not_admin'; end if;
  select jsonb_build_object('id', p.id, 'name', p.name, 'email', u.email, 'tg', p.tg_username, 'me', p.id = auth.uid(),
    'points', p.points, 'xp', public.xp_of(p.id),
    'gems', coalesce((select balance from public.user_gems where user_id = p.id), 0),
    'drops', coalesce((select earned - spent from public.tree_state where user_id = p.id), 0),
    'heat', (select heat from public.pet_state where user_id = p.id), 'heat_max', public.pet_stage_floor(5),
    'plan', case when p.plan_until > now() then coalesce(p.plan_tier, 'pro') else 'free' end, 'plan_until', p.plan_until,
    'days', (select count(distinct day) from public.reports where user_id = p.id), 'since', p.created_at)
  into r from public.profiles p left join auth.users u on u.id = p.id where p.id = p_user;
  if r is null then raise exception 'no_user'; end if;
  return r;
end $$;

-- p_kind: points | gems | drops | heat | xp | plan (p_n = дни, p_opt = pro/vip) | plan_off. p_opt у самоцветов: 'paid' = покупка, иначе подарок
create or replace function public.admin_give(p_user uuid, p_kind text, p_n int, p_note text default '', p_opt text default '') returns jsonb
language plpgsql security definer set search_path = public as $$
declare n int := coalesce(p_n, 0); nt text := left(btrim(coalesce(p_note, '')), 80); b int; cap int := public.pet_stage_floor(5); em text; t1 text; t2 text;
begin
  if not public.is_admin() then raise exception 'not_admin'; end if;
  select u.email into em from public.profiles p join auth.users u on u.id = p.id where p.id = p_user;
  if not found then raise exception 'no_user'; end if;
  if p_kind = 'points' then
    if n = 0 or n not between -100000 and 100000 then raise exception 'bad_amount'; end if;
    select points into b from public.profiles where id = p_user for update;
    if b + n < 0 then raise exception 'not_enough_balance'; end if;
    update public.profiles set points = points + n where id = p_user;
    insert into public.ledger (user_id, kind, points, note) values (p_user, case when n > 0 then 'gift' else 'admin' end, n, nt);
    t1 := '🎁 Вам начислены искры'; t2 := 'Вам начислено ' || n || ' искр' || case when nt <> '' then ': ' || nt else '' end || '. Спасибо, что вы с нами!';
  elsif p_kind = 'gems' then
    if n = 0 or n not between -100000 and 100000 then raise exception 'bad_amount'; end if;
    insert into public.user_gems (user_id) values (p_user) on conflict do nothing;
    select balance into b from public.user_gems where user_id = p_user for update;
    if b + n < 0 then raise exception 'not_enough_balance'; end if;
    update public.user_gems set balance = balance + n, updated_at = now() where user_id = p_user;
    insert into public.gem_ledger (user_id, kind, amount, note) values (p_user, case when n < 0 then 'correction' when p_opt = 'paid' then 'payment' else 'gift' end, n, nt);
    if p_opt = 'paid' then t1 := '💎 Самоцветы зачислены'; t2 := 'Вам зачислено ' || n || ' самоцветов. Баланс: ' || (b + n) || '. Спасибо за покупку!';
    else t1 := '💎 Подарок: самоцветы'; t2 := 'Вам подарили ' || n || ' самоцветов' || case when nt <> '' then ': ' || nt else '' end || '. Баланс: ' || (b + n) || '.'; end if;
  elsif p_kind = 'drops' then
    if n not between 1 and 10000 then raise exception 'bad_amount'; end if;
    insert into public.tree_state (user_id) values (p_user) on conflict do nothing;
    perform public.admin_grant_drops(p_user, n);
    t1 := '💧 Вам подарили капли'; t2 := 'Капель для дерева: +' || n || case when nt <> '' then '. ' || nt else '' end || '. Полейте своё дерево!';
  elsif p_kind = 'heat' then
    if n not between 1 and cap then raise exception 'bad_amount'; end if;
    perform public.pet_sync(p_user);
    select heat into b from public.pet_state where user_id = p_user for update;
    if b + n > cap then raise exception 'too_much_heat'; end if;
    update public.pet_state set bought_heat = bought_heat + n where user_id = p_user;
    insert into public.pet_log (user_id, day, kind, amount, note) values (p_user, public.pet_today(), 'admin', n, 'heat gift');
    perform public.pet_sync(p_user);
    t1 := '🔥 Тепло для дракона'; t2 := 'Ваш дракон получил +' || n || ' тепла' || case when nt <> '' then '. ' || nt else '' end || '.';
  elsif p_kind = 'xp' then
    if n not between 1 and 200000 then raise exception 'bad_amount'; end if;
    insert into public.ledger (user_id, kind, points, note) values (p_user, 'xp_admin', n, nt);
    t1 := '⭐ Вам начислен опыт'; t2 := 'Опыт: +' || n || case when nt <> '' then '. ' || nt else '' end || '.';
  elsif p_kind = 'plan' then
    perform public.admin_grant_plan(em, n, p_opt); nt := upper(p_opt) || case when nt <> '' then ' · ' || nt else '' end;
  elsif p_kind = 'plan_off' then
    perform public.admin_revoke_plan(em); n := 0;
  else raise exception 'bad_kind'; end if;
  if t1 is not null and n > 0 and p_user <> auth.uid() then insert into public.user_notifications (user_id, title, text) values (p_user, t1, t2); end if;
  insert into public.admin_grants (admin_id, user_id, kind, amount, note) values (auth.uid(), p_user, p_kind, n, nt);
  return public.admin_user_card(p_user);
end $$;

create or replace function public.admin_give_history() returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'not_admin'; end if;
  return coalesce((select jsonb_agg(x order by x.id desc) from (
    select g.id, g.created_at as at, g.kind, g.amount, g.note, p.name, p.tg_username as tg, u.email
      from public.admin_grants g left join public.profiles p on p.id = g.user_id left join auth.users u on u.id = g.user_id
     order by g.id desc limit 50) x), '[]'::jsonb);
end $$;

revoke all on function public.admin_user_card(uuid) from public, anon;
revoke all on function public.admin_give(uuid, text, int, text, text) from public, anon;
revoke all on function public.admin_give_history() from public, anon;
grant execute on function public.admin_user_card(uuid) to authenticated;
grant execute on function public.admin_give(uuid, text, int, text, text) to authenticated;
grant execute on function public.admin_give_history() to authenticated;
select 'ok' as itog;
