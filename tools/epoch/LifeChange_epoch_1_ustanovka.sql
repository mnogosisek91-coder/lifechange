-- LifeChange: «Эпохи искр». Добытые = искры за принятые отчёты (ledger.kind 'report' минус 'reject'), без админов. Вход, колесо, друзья, подарки в зачёт не идут.
-- Новой валюты нет: искра одна, здесь только подсчёт. Пока spark_epoch_cfg.live = false, на сайте ничего не показывается.
-- Включить, когда Султан утвердит пороги: update public.spark_epoch_cfg set live = true;
begin;
create table if not exists public.spark_epochs (n int primary key, upto bigint, pct int not null check (pct between 1 and 100), pub boolean not null default false);   -- pub: порог и награда объявлены людям
-- план Султана от 02.01.2027: потолок 50 млн. Людям объявлена только Первая эпоха, остальное до объявления (pub = true) можно менять
insert into public.spark_epochs (n, upto, pct, pub) values (1, 250000, 100, true), (2, 5000000, 75, false), (3, 20000000, 50, false), (4, 50000000, 25, false) on conflict (n) do nothing;
create table if not exists public.spark_epoch_cfg (id int primary key default 1 check (id = 1), live boolean not null default false,
  mined bigint not null default 0, burned bigint not null default 0, miners int not null default 0, at timestamptz not null default 'epoch',
  ep int not null default 1);   -- эпоха только растёт: отклонённый отчёт не вернёт её назад
insert into public.spark_epoch_cfg (id) values (1) on conflict do nothing;
alter table public.spark_epochs enable row level security; alter table public.spark_epoch_cfg enable row level security;
revoke all on public.spark_epochs, public.spark_epoch_cfg from anon, authenticated;
create index if not exists ledger_epoch on public.ledger (user_id) where kind in ('report', 'reject');

create or replace function public.spark_epoch_sync() returns void
language plpgsql security definer set search_path = public as $$
declare m bigint; b bigint; w int;
begin
  -- общий подсчёт не чаще раза в 5 минут
  update public.spark_epoch_cfg set at = now() where id = 1 and at < now() - interval '5 minutes';
  if not found then return; end if;
  select coalesce(sum(l.points) filter (where l.kind in ('report', 'reject')), 0), coalesce(-sum(l.points) filter (where l.points < 0 and l.kind not in ('reject', 'admin')), 0),
         count(distinct l.user_id) filter (where l.kind = 'report')
    into m, b, w from public.ledger l join public.profiles p on p.id = l.user_id and not p.is_admin where l.kind in ('report', 'reject') or l.points < 0;
  update public.spark_epoch_cfg set mined = greatest(m, 0), burned = b, miners = w,
    ep = greatest(ep, coalesce((select min(n) from public.spark_epochs where upto is null or upto > m), ep)) where id = 1;
end $$;

create or replace function public.epoch_get() returns jsonb
language plpgsql security definer set search_path = public as $$
declare u uuid := auth.uid(); c public.spark_epoch_cfg%rowtype;
begin
  perform public.spark_epoch_sync();
  select * into c from public.spark_epoch_cfg where id = 1;
  if not c.live and not coalesce((select is_admin from public.profiles where id = u), false) then return null; end if;
  return jsonb_build_object('live', c.live, 'mined', c.mined, 'burned', c.burned, 'miners', c.miners, 'ep', c.ep,
    'list', (select jsonb_agg(jsonb_build_object('n', n, 'upto', case when pub or n <= c.ep then upto end, 'pct', case when pub or n <= c.ep then pct else 0 end) order by n) from public.spark_epochs),
    'me', case when u is not null then (select jsonb_build_object('mined', greatest(coalesce(sum(points), 0), 0), 'reps', count(*) filter (where kind = 'report'),
             'since', min((created_at at time zone 'Asia/Tashkent')::date) filter (where kind = 'report')) from public.ledger where user_id = u and kind in ('report', 'reject')) end);
end $$;

-- доля награды за отчёт в текущей эпохе (для submit_report, файл LifeChange_epoch_2_nagrada.sql)
create or replace function public.spark_epoch_pct() returns int
language sql stable security definer set search_path = public as $$
  select case when c.live then coalesce((select pct from public.spark_epochs where n = c.ep), 100) else 100 end from public.spark_epoch_cfg c where id = 1
$$;
revoke all on function public.spark_epoch_sync(), public.epoch_get(), public.spark_epoch_pct() from public, anon, authenticated;
grant execute on function public.epoch_get() to anon, authenticated;
commit;
notify pgrst, 'reload schema';
