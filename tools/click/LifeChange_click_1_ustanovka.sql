-- LifeChange: оплата тарифов через Click (SHOP-API: Prepare / Complete).
-- Что делает:
--   1) click_cfg — ключи Click (service_id, merchant_id, secret_key); пока пустые, оплата выключена.
--   2) click_orders — заказы на оплату тарифа. Цену и срок задаёт сервер, а не сайт.
--   3) click_public_cfg() — включена ли оплата и данные для ссылки (без секрета).
--   4) click_order_create(p_plan) / click_order_status(p_id) — для сайта (вошедший пользователь).
--   5) click_callback(p) — обработчик запросов Click; вызывает только Edge Function click-pay (service_role).
--      Проверяет подпись md5, сумму, повторы; после Complete включает тариф.
-- Существующие функции и таблицы не меняются. Откат: LifeChange_click_otkat.sql
begin;

create table if not exists public.click_cfg (
  id int primary key default 1 check (id = 1),
  service_id bigint, merchant_id bigint, secret_key text,
  updated_at timestamptz not null default now());
insert into public.click_cfg (id) values (1) on conflict (id) do nothing;

create table if not exists public.click_orders (
  id bigserial primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  plan text not null, tier text not null, days int not null, amount numeric(14,2) not null,
  status text not null default 'new' check (status in ('new', 'prepared', 'paid', 'cancelled')),
  click_trans_id bigint, click_paydoc_id bigint, last_error text,
  created_at timestamptz not null default now(), prepared_at timestamptz, paid_at timestamptz, cancelled_at timestamptz);
create index if not exists click_orders_user on public.click_orders (user_id, created_at desc);
alter table public.click_cfg enable row level security;
alter table public.click_orders enable row level security;
revoke all on public.click_cfg, public.click_orders from anon, authenticated;

-- тарифы: цена, срок, уровень. intro1 — первый месяц PRO за 99 000, только для тех, у кого PRO ещё не было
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

create or replace function public.click_public_cfg() returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object('enabled', c.service_id is not null and c.merchant_id is not null and coalesce(c.secret_key, '') <> '',
                            'service_id', c.service_id, 'merchant_id', c.merchant_id)
  from public.click_cfg c where c.id = 1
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

create or replace function public.click_order_status(p_id bigint) returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object('status', o.status, 'plan', o.plan, 'tier', o.tier, 'days', o.days,
                            'plan_until', (select plan_until from public.profiles where id = o.user_id))
  from public.click_orders o where o.id = p_id and o.user_id = auth.uid()
$$;

-- ответ Click в его формате
create or replace function public.click_reply(p jsonb, p_err int, p_note text, p_extra jsonb default '{}'::jsonb) returns jsonb
language sql immutable as $$
  select jsonb_build_object('click_trans_id', nullif(p->>'click_trans_id', '')::bigint, 'merchant_trans_id', p->>'merchant_trans_id',
                            'error', p_err, 'error_note', p_note) || p_extra
$$;

create or replace function public.click_callback(p jsonb) returns jsonb
language plpgsql security definer set search_path = public as $$
declare c public.click_cfg%rowtype; o public.click_orders%rowtype; act text := p->>'action'; oid bigint; amt numeric; sign text; nm text;
begin
  select * into c from public.click_cfg where id = 1;
  if c.service_id is null or coalesce(c.secret_key, '') = '' then return public.click_reply(p, -8, 'Error in request from click'); end if;
  if act is null or act not in ('0', '1') then return public.click_reply(p, -3, 'Action not found'); end if;
  if coalesce(p->>'click_trans_id', '') !~ '^[0-9]{1,19}$' or coalesce(p->>'service_id', '') !~ '^[0-9]{1,19}$'
     or coalesce(p->>'amount', '') !~ '^[0-9]+(\.[0-9]{1,2})?$' or coalesce(p->>'sign_time', '') = '' or coalesce(p->>'sign_string', '') = ''
     or (act = '1' and coalesce(p->>'merchant_prepare_id', '') !~ '^[0-9]{1,19}$') then
    return public.click_reply(p, -8, 'Error in request from click');
  end if;
  -- подпись: md5(click_trans_id + service_id + SECRET_KEY + merchant_trans_id + [merchant_prepare_id] + amount + action + sign_time)
  sign := md5((p->>'click_trans_id') || (p->>'service_id') || c.secret_key || coalesce(p->>'merchant_trans_id', '')
              || case when act = '1' then (p->>'merchant_prepare_id') else '' end || (p->>'amount') || act || (p->>'sign_time'));
  if lower(p->>'sign_string') <> sign then return public.click_reply(p, -1, 'SIGN CHECK FAILED!'); end if;
  if (p->>'service_id')::bigint <> c.service_id then return public.click_reply(p, -8, 'Error in request from click'); end if;
  if coalesce(p->>'merchant_trans_id', '') !~ '^[0-9]{1,18}$' then return public.click_reply(p, -5, 'User does not exist'); end if;
  oid := (p->>'merchant_trans_id')::bigint; amt := (p->>'amount')::numeric;
  select * into o from public.click_orders where id = oid for update;
  if not found then return public.click_reply(p, -5, 'User does not exist'); end if;

  if act = '0' then  -- Prepare
    if o.status = 'paid' then return public.click_reply(p, -4, 'Already paid'); end if;
    if o.status = 'cancelled' then return public.click_reply(p, -9, 'Transaction cancelled'); end if;
    if abs(amt - o.amount) > 0.01 then return public.click_reply(p, -2, 'Incorrect parameter amount'); end if;
    update public.click_orders set status = 'prepared', prepared_at = now(), click_trans_id = (p->>'click_trans_id')::bigint,
           click_paydoc_id = nullif(p->>'click_paydoc_id', '')::bigint where id = o.id;
    return public.click_reply(p, 0, 'Success', jsonb_build_object('merchant_prepare_id', o.id));
  end if;

  -- Complete
  if (p->>'merchant_prepare_id')::bigint <> o.id then return public.click_reply(p, -6, 'Transaction does not exist'); end if;
  if o.status = 'paid' then return public.click_reply(p, -4, 'Already paid'); end if;
  if o.status = 'cancelled' then return public.click_reply(p, -9, 'Transaction cancelled'); end if;
  if o.status <> 'prepared' or o.click_trans_id is distinct from (p->>'click_trans_id')::bigint then return public.click_reply(p, -6, 'Transaction does not exist'); end if;
  if abs(amt - o.amount) > 0.01 then return public.click_reply(p, -2, 'Incorrect parameter amount'); end if;
  if coalesce(p->>'error', '0') ~ '^-[0-9]+$' then  -- Click сообщает об отмене платежа
    update public.click_orders set status = 'cancelled', cancelled_at = now(), last_error = left(coalesce(p->>'error_note', p->>'error'), 200) where id = o.id;
    return public.click_reply(p, -9, 'Transaction cancelled');
  end if;
  update public.profiles
     set plan_until = greatest(coalesce(plan_until, now()), now()) + make_interval(days => o.days),
         plan_tier = case when o.tier = 'vip' then 'vip' when plan_tier = 'vip' and plan_until > now() then 'vip' else 'pro' end
   where id = o.user_id;
  if not found then return public.click_reply(p, -7, 'Failed to update user'); end if;
  update public.click_orders set status = 'paid', paid_at = now() where id = o.id;
  insert into public.user_notifications (user_id, title, text)
    values (o.user_id, '✅ Оплата прошла', upper(o.tier) || ' включён на ' || o.days || ' дн. Спасибо, что вы с LifeChange!');
  select name into nm from public.profiles where id = o.user_id;
  insert into public.user_notifications (user_id, title, text)
    select pr.id, '💳 Оплата Click', coalesce(nullif(nm, ''), 'Участник') || ': ' || upper(o.tier) || ' на ' || o.days || ' дн., ' || trim(to_char(o.amount, 'FM999 999 999')) || ' сум, заказ №' || o.id
    from public.profiles pr where pr.is_admin;
  return public.click_reply(p, 0, 'Success', jsonb_build_object('merchant_confirm_id', o.id));
end $$;

revoke all on function public.click_plan(text), public.click_public_cfg(), public.click_order_create(text), public.click_order_status(bigint),
  public.click_reply(jsonb, int, text, jsonb), public.click_callback(jsonb) from public;
grant execute on function public.click_public_cfg() to anon, authenticated;
grant execute on function public.click_order_create(text), public.click_order_status(bigint) to authenticated;
grant execute on function public.click_callback(jsonb), public.click_reply(jsonb, int, text, jsonb), public.click_plan(text) to service_role;
grant execute on function public.click_plan(text) to authenticated;

commit;
