-- LifeChange: первый месяц PRO за 99 000 (для тех, у кого PRO ещё не было) и конец новогодней акции 299 000.
-- Меняет только две функции оплаты Click: click_plan и click_order_create. Таблицы не трогает.
-- Запускать целиком одним разом, повторный запуск безопасен.
-- Если выдаст ошибку «click_orders does not exist», значит оплата Click ещё не ставилась:
-- тогда запусти LifeChange_click_1_ustanovka.sql (там уже всё новое), а этот файл не нужен.
begin;

create or replace function public.click_plan(p_plan text) returns table (tier text, days int, amount numeric)
language sql stable set search_path = public as $$
  select t.tier, t.days, t.amount from (values
    ('trial3', 'pro', 3, 33000::numeric),
    ('intro1', 'pro', 30, 99000::numeric),
    ('pro1', 'pro', 30, 399000::numeric),
    ('pro3', 'pro', 90, 1077000::numeric),
    ('pro12', 'pro', 365, 3830000::numeric),
    ('vip1', 'vip', 30, 999000::numeric),
    ('test1k', 'pro', 1, 1000::numeric)  -- тест 1000 сум, только для админа
  ) t(code, tier, days, amount) where t.code = p_plan
$$;

create or replace function public.click_order_create(p_plan text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare u uuid := auth.uid(); pl record; o public.click_orders%rowtype; c public.click_cfg%rowtype;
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
  -- тот же неоплаченный заказ за последний час используем повторно
  select * into o from public.click_orders where user_id = u and plan = p_plan and status = 'new' and amount = pl.amount and created_at > now() - interval '1 hour' order by id desc limit 1;
  if not found then
    if (select count(*) from public.click_orders where user_id = u and created_at > now() - interval '1 day') >= 30 then raise exception 'click_too_many'; end if;
    insert into public.click_orders (user_id, plan, tier, days, amount) values (u, p_plan, pl.tier, pl.days, pl.amount) returning * into o;
  end if;
  return jsonb_build_object('order_id', o.id, 'amount', o.amount, 'service_id', c.service_id, 'merchant_id', c.merchant_id);
end $$;

commit;
