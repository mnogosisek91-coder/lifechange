-- LifeChange · Гороскоп · шаг 2: утренний гороскоп в Telegram (08:00 Ташкент)
-- Применять после LifeChange_goroskop_1_ustanovka.sql. Повторный запуск безопасен.

alter table public.horo_profile add column if not exists ch text[];

-- журнал рассылки: один раз в день на человека
create table if not exists public.horo_morning_log (
  user_id uuid not null references auth.users(id) on delete cascade,
  day date not null,
  sent_at timestamptz not null default now(),
  primary key (user_id, day)
);
alter table public.horo_morning_log enable row level security;

-- страница сообщает, какие челленджи человек проходит (для заданий «под челлендж» — как на сайте)
create or replace function public.horo_set_ch(p_ch text[]) returns void
language plpgsql security definer set search_path = public as $$
declare u uuid := auth.uid();
begin
  if u is null then raise exception 'not_auth'; end if;
  update public.horo_profile set ch = (select array_agg(left(x, 60)) from unnest(p_ch[1:12]) x where x is not null and x <> '')
  where user_id = u;
end $$;

-- кому слать сегодня (только для edge-функции с service role)
create or replace function public.horo_morning_due() returns table (
  user_id uuid, tg_id bigint, name text, y int, m int, d int, hh int, mm int, lat float8, lon float8, tz text, off_min int, sun int, lang text, challenges text[])
language sql security definer set search_path = public as $$
  select h.user_id, p.tg_id::bigint, h.name, h.y, h.m, h.d, h.hh, h.mm, h.lat, h.lon, h.tz, h.off_min, h.sun, h.lang, h.ch
  from public.horo_profile h join public.profiles p on p.id = h.user_id
  where h.tg_morning and p.tg_id is not null
    and not exists (select 1 from public.horo_morning_log l where l.user_id = h.user_id and l.day = public.tz_today());
$$;

revoke all on function public.horo_set_ch(text[]) from public, anon;
grant execute on function public.horo_set_ch(text[]) to authenticated;
revoke all on function public.horo_morning_due() from public, anon, authenticated;
grant execute on function public.horo_morning_due() to service_role;
revoke all on table public.horo_morning_log from public, anon, authenticated;
grant select, insert on table public.horo_morning_log to service_role;

-- cron: каждый день 03:00 UTC = 08:00 Ташкент
select cron.unschedule('horo-morning') where exists (select 1 from cron.job where jobname = 'horo-morning');
select cron.schedule('horo-morning', '0 3 * * *', $c$select net.http_post(url := 'https://eknhitligfpoqmoxaect.supabase.co/functions/v1/horo-morning', headers := jsonb_build_object('Content-Type','application/json','x-cron-secret',(select v from public.push_cfg where k='cron_secret')), body := '{}'::jsonb, timeout_milliseconds := 120000)$c$);
