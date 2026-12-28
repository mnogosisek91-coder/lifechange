-- LifeChange: PRO 299 000 в месяц (было 399 000), 3 месяца 807 000 (−10%), 12 месяцев 2 870 000 (−20%). Первый месяц 99 000 и VIP без изменений.
-- Меняет только функцию click_plan. Неоплаченные заказы по старой цене повторно не используются (click_order_create сверяет сумму). Повторный запуск безопасен.
create or replace function public.click_plan(p_plan text) returns table (tier text, days int, amount numeric)
language sql stable set search_path = public as $$
  select t.tier, t.days, t.amount from (values
    ('trial3', 'pro', 3, 33000::numeric),
    ('intro1', 'pro', 30, 99000::numeric),
    ('pro1', 'pro', 30, 299000::numeric),
    ('pro3', 'pro', 90, 807000::numeric),
    ('pro12', 'pro', 365, 2870000::numeric),
    ('vip1', 'vip', 30, 999000::numeric),
    ('test1k', 'pro', 1, 1000::numeric)  -- тест 1000 сум, только для админа
  ) t(code, tier, days, amount) where t.code = p_plan
$$;
select string_agg(k || '=' || p.days || 'd/' || p.amount, ' | ') as itog from unnest(array['trial3','intro1','pro1','pro3','pro12','vip1','test1k']) k, lateral public.click_plan(k) p;
