-- LifeChange: откат оплаты через Click. Удаляет функции и таблицы click_*. Тарифы, уже включённые оплатой, остаются.
begin;
drop function if exists public.click_callback(jsonb), public.click_reply(jsonb, int, text, jsonb), public.click_order_status(bigint),
  public.click_order_create(text), public.click_public_cfg(), public.click_plan(text);
drop table if exists public.click_orders, public.click_cfg;
commit;
