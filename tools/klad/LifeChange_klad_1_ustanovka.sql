-- LifeChange: «Клад дракона». 1 день с принятым отчётом = 1 монета (с 28.12.2026), 7/14/21 монет = скидка 10/15/20% на месяц PRO (269/254/239 тыс.).
-- Монеты нигде не хранятся: считаются из reports. Клад тратится, когда оплачен заказ с klad_pct > 0 (считаем дни после даты оплаты).
-- Скидка только через Click: сумму ставит сервер. Живой заказ со скидкой всегда один, поэтому один клад нельзя потратить дважды.
-- Запускать целиком, повторный запуск безопасен. Нужны LifeChange_click_1..3.
begin;
alter table public.click_orders add column if not exists klad_pct int not null default 0;

create or replace function public.klad_calc(u uuid) returns table (coins int, pct int, price numeric)
language sql stable security definer set search_path = public as $$
  with s as (select max((paid_at at time zone 'Asia/Tashkent')::date) d from public.click_orders where user_id = u and klad_pct > 0 and status = 'paid'),
  c as (select least(21, count(distinct r.day))::int n from public.reports r, s
        where r.user_id = u and r.status = 'accepted' and r.day >= date '2026-12-28' and (s.d is null or r.day > s.d))
  select n, case when n >= 21 then 20 when n >= 14 then 15 when n >= 7 then 10 else 0 end,
         case when n >= 21 then 239000 when n >= 14 then 254000 when n >= 7 then 269000 else (select amount from public.click_plan('pro1')) end::numeric from c
$$;

create or replace function public.klad_get() returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare k record;
begin
  if auth.uid() is null then raise exception 'not_auth'; end if;
  select * into k from public.klad_calc(auth.uid());
  return jsonb_build_object('coins', k.coins, 'pct', k.pct, 'price', k.price, 'full', (select amount from public.click_plan('pro1')),
    'pay', exists (select 1 from public.click_cfg where id = 1 and service_id is not null and merchant_id is not null and coalesce(secret_key, '') <> ''));
end $$;

drop function if exists public.click_order_create(text);
create or replace function public.click_order_create(p_plan text, p_klad boolean default false) returns jsonb
language plpgsql security definer set search_path = public as $$
declare u uuid := auth.uid(); pl record; k record; o public.click_orders%rowtype; c public.click_cfg%rowtype; kp int := 0;
begin
  if u is null then raise exception 'not_auth'; end if;
  select * into c from public.click_cfg where id = 1;
  if c.service_id is null or c.merchant_id is null or coalesce(c.secret_key, '') = '' then raise exception 'click_off'; end if;
  select * into pl from public.click_plan(p_plan);
  if not found then raise exception 'click_bad_plan'; end if;
  if p_plan = 'test1k' and not public.is_admin() then raise exception 'click_bad_plan'; end if;
  if p_plan = 'intro1' and (exists (select 1 from public.profiles where id = u and plan_until is not null)
      or exists (select 1 from public.click_orders where user_id = u and status = 'paid')) then raise exception 'click_intro_used'; end if;
  if p_plan = 'trial3' and exists (select 1 from public.click_orders where user_id = u and plan = 'trial3' and status = 'paid') then raise exception 'click_trial_used'; end if;
  if coalesce(p_klad, false) then
    if p_plan <> 'pro1' then raise exception 'click_bad_plan'; end if;
    perform 1 from public.profiles where id = u for update;  -- два нажатия подряд идут по очереди
    select * into k from public.klad_calc(u);
    if k.pct = 0 then raise exception 'klad_empty'; end if;
    if exists (select 1 from public.click_orders where user_id = u and klad_pct > 0 and status = 'prepared' and prepared_at > now() - interval '15 minutes') then raise exception 'klad_busy'; end if;
    kp := k.pct; pl.amount := k.price;
    update public.click_orders set status = 'cancelled', cancelled_at = now(), last_error = 'klad_new_order'
     where user_id = u and klad_pct > 0 and (status = 'prepared' or (status = 'new' and (amount <> pl.amount or created_at <= now() - interval '1 hour')));
  end if;
  -- тот же неоплаченный заказ за последний час используем повторно
  select * into o from public.click_orders where user_id = u and plan = p_plan and status = 'new' and amount = pl.amount and klad_pct = kp and created_at > now() - interval '1 hour' order by id desc limit 1;
  if not found then
    if (select count(*) from public.click_orders where user_id = u and created_at > now() - interval '1 day') >= 30 then raise exception 'click_too_many'; end if;
    insert into public.click_orders (user_id, plan, tier, days, amount, klad_pct) values (u, p_plan, pl.tier, pl.days, pl.amount, kp) returning * into o;
  end if;
  return jsonb_build_object('order_id', o.id, 'amount', o.amount, 'service_id', c.service_id, 'merchant_id', c.merchant_id);
end $$;

revoke all on function public.klad_calc(uuid), public.klad_get(), public.click_order_create(text, boolean) from public, anon, authenticated;
grant execute on function public.klad_get(), public.click_order_create(text, boolean) to authenticated;
commit;
notify pgrst, 'reload schema';
