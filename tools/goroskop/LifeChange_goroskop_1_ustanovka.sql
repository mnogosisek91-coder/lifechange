-- LifeChange · Гороскоп: профиль рождения (синхронизация между устройствами) и награды искрами.
-- Таблицы закрыты RLS без политик — доступ только через функции ниже (security definer).

create table if not exists public.horo_profile (
  user_id uuid primary key references auth.users(id) on delete cascade,
  name text, y int not null, m int not null, d int not null, hh int, mm int,
  lat double precision, lon double precision, tz text, off_min int, city jsonb,
  sun int not null, lang text not null default 'ru',
  tg_morning boolean not null default false,
  bday_year int, const_claimed int not null default 0,
  updated_at timestamptz not null default now()
);
alter table public.horo_profile enable row level security;

create table if not exists public.horo_task_log (
  user_id uuid not null references auth.users(id) on delete cascade,
  day date not null,
  primary key (user_id, day)
);
alter table public.horo_task_log enable row level security;

-- число дней с отчётами (для созвездий) — без лимита в 120 дней, как в get_state
create or replace function public.horo_report_days(u uuid) returns int
language sql stable security definer set search_path = public as $$
  select count(distinct day)::int from public.reports where user_id = u
$$;

-- сколько созвездий собрано: путь начинается со своего знака и идёт по кругу
create or replace function public.horo_const_done(p_sun int, p_days int) returns int
language plpgsql immutable as $$
declare sz int[] := array[4,8,9,5,9,9,6,10,8,7,9,9]; i int := 0; left_ int := p_days; n int;
begin
  if p_sun is null or p_sun < 0 or p_sun > 11 then return 0; end if;
  loop
    n := sz[((p_sun + i) % 12) + 1];
    exit when left_ < n or i > 600;
    left_ := left_ - n; i := i + 1;
  end loop;
  return i;
end $$;

create or replace function public.horo_state() returns jsonb
language plpgsql security definer set search_path = public as $$
declare u uuid := auth.uid(); h public.horo_profile%rowtype; d date := public.tz_today(); days int;
begin
  if u is null then raise exception 'not_auth'; end if;
  select * into h from public.horo_profile where user_id = u;
  days := public.horo_report_days(u);
  return jsonb_build_object(
    'profile', case when h.user_id is null then null else jsonb_build_object('name', h.name, 'y', h.y, 'm', h.m, 'd', h.d, 'hh', h.hh, 'mm', h.mm,
      'lat', h.lat, 'lon', h.lon, 'tz', h.tz, 'off', h.off_min, 'city', h.city, '_sun', h.sun, 'tg', h.tg_morning) end,
    'days', days,
    'task_today', exists (select 1 from public.horo_task_log where user_id = u and day = d),
    'bday_got', coalesce(h.bday_year, 0) = extract(year from d)::int,
    'const_claimed', coalesce(h.const_claimed, 0),
    'has_tg', (select tg_id is not null from public.profiles where id = u),
    'pro', coalesce((select plan_until > now() from public.profiles where id = u), false)
  );
end $$;

create or replace function public.horo_save(p jsonb) returns jsonb
language plpgsql security definer set search_path = public as $$
declare u uuid := auth.uid(); y int := (p->>'y')::int; m int := (p->>'m')::int; dd int := (p->>'d')::int; s int := (p->>'_sun')::int;
begin
  if u is null then raise exception 'not_auth'; end if;
  if y is null or y < 1900 or y > 2099 or m < 1 or m > 12 or dd < 1 or dd > 31 or s is null or s < 0 or s > 11 then raise exception 'bad_data'; end if;
  insert into public.horo_profile as h (user_id, name, y, m, d, hh, mm, lat, lon, tz, off_min, city, sun, lang, updated_at)
  values (u, left(nullif(p->>'name', ''), 24), y, m, dd, (p->>'hh')::int, (p->>'mm')::int, (p->>'lat')::float8, (p->>'lon')::float8,
          left(p->>'tz', 40), (p->>'off')::int, case when jsonb_typeof(p->'city') = 'object' then p->'city' else null end, s, coalesce(nullif(p->>'lang', ''), 'ru'), now())
  on conflict (user_id) do update set name = excluded.name, y = excluded.y, m = excluded.m, d = excluded.d, hh = excluded.hh, mm = excluded.mm,
    lat = excluded.lat, lon = excluded.lon, tz = excluded.tz, off_min = excluded.off_min, city = excluded.city, sun = excluded.sun, lang = excluded.lang, updated_at = now(),
    -- сменили знак — счёт созвездий начинаем заново, чтобы не выдать награду повторно
    const_claimed = case when h.sun = excluded.sun then h.const_claimed else greatest(h.const_claimed, public.horo_const_done(excluded.sun, public.horo_report_days(u))) end;
  return public.horo_state();
end $$;

create or replace function public.horo_set_tg(p_on boolean) returns jsonb
language plpgsql security definer set search_path = public as $$
declare u uuid := auth.uid();
begin
  if u is null then raise exception 'not_auth'; end if;
  update public.horo_profile set tg_morning = coalesce(p_on, false), updated_at = now() where user_id = u;
  if not found then raise exception 'no_profile'; end if;
  return jsonb_build_object('tg', coalesce(p_on, false));
end $$;

-- мини-задание дня: +10 искр (PRO +20), раз в день по ташкентской дате сервера
create or replace function public.horo_task_claim() returns jsonb
language plpgsql security definer set search_path = public as $$
declare u uuid := auth.uid(); d date := public.tz_today(); pr public.profiles%rowtype; amt int; n int;
begin
  if u is null then raise exception 'not_auth'; end if;
  insert into public.horo_task_log (user_id, day) values (u, d) on conflict do nothing;
  get diagnostics n = row_count;
  if n = 0 then raise exception 'already_claimed'; end if;
  select * into pr from public.profiles where id = u for update;
  amt := case when pr.plan_until > now() then 20 else 10 end;
  update public.profiles set points = points + amt where id = u;
  insert into public.ledger (user_id, kind, points, note) values (u, 'horo_task', amt, d::text);
  return jsonb_build_object('gain', amt, 'points', pr.points + amt);
end $$;

-- подарок на день рождения: +100 искр, раз в год, только в сам день рождения (29.02 → 28.02 в невисокосный год)
create or replace function public.horo_bday_claim() returns jsonb
language plpgsql security definer set search_path = public as $$
declare u uuid := auth.uid(); d date := public.tz_today(); h public.horo_profile%rowtype; pr public.profiles%rowtype; bm int; bd int; yr int := extract(year from d)::int;
begin
  if u is null then raise exception 'not_auth'; end if;
  select * into h from public.horo_profile where user_id = u for update;
  if h.user_id is null then raise exception 'no_profile'; end if;
  bm := h.m; bd := h.d;
  if bm = 2 and bd = 29 and not ((yr % 4 = 0 and yr % 100 <> 0) or yr % 400 = 0) then bd := 28; end if;
  if extract(month from d)::int <> bm or extract(day from d)::int <> bd then raise exception 'not_birthday'; end if;
  if coalesce(h.bday_year, 0) = yr then raise exception 'already_claimed'; end if;
  update public.horo_profile set bday_year = yr where user_id = u;
  update public.profiles set points = points + 100 where id = u returning * into pr;
  insert into public.ledger (user_id, kind, points, note) values (u, 'horo_bday', 100, yr::text);
  return jsonb_build_object('gain', 100, 'points', pr.points);
end $$;

-- созвездия: +50 искр за каждое новое собранное (считает сервер по отчётам)
create or replace function public.horo_const_claim() returns jsonb
language plpgsql security definer set search_path = public as $$
declare u uuid := auth.uid(); h public.horo_profile%rowtype; done int; amt int; pr public.profiles%rowtype;
begin
  if u is null then raise exception 'not_auth'; end if;
  select * into h from public.horo_profile where user_id = u for update;
  if h.user_id is null then raise exception 'no_profile'; end if;
  done := public.horo_const_done(h.sun, public.horo_report_days(u));
  if done <= h.const_claimed then return jsonb_build_object('gain', 0, 'done', done); end if;
  amt := 50 * (done - h.const_claimed);
  update public.horo_profile set const_claimed = done where user_id = u;
  update public.profiles set points = points + amt where id = u returning * into pr;
  insert into public.ledger (user_id, kind, points, note) values (u, 'horo_const', amt, done::text);
  return jsonb_build_object('gain', amt, 'done', done, 'points', pr.points);
end $$;

revoke all on function public.horo_report_days(uuid) from public, anon, authenticated;
revoke all on function public.horo_state() from public, anon;
revoke all on function public.horo_save(jsonb) from public, anon;
revoke all on function public.horo_set_tg(boolean) from public, anon;
revoke all on function public.horo_task_claim() from public, anon;
revoke all on function public.horo_bday_claim() from public, anon;
revoke all on function public.horo_const_claim() from public, anon;
grant execute on function public.horo_state() to authenticated;
grant execute on function public.horo_save(jsonb) to authenticated;
grant execute on function public.horo_set_tg(boolean) to authenticated;
grant execute on function public.horo_task_claim() to authenticated;
grant execute on function public.horo_bday_claim() to authenticated;
grant execute on function public.horo_const_claim() to authenticated;
