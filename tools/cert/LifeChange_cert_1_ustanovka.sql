-- LifeChange: «Сертификат дисциплины» за полностью пройденный челлендж.
--   b (бронза) — до 20 дней, s (серебро) — 21–29, g (золото) — 30 и больше, k (чёрный) — пройдены все 3 этапа.
-- Новые таблицы: certs, cert_names. Функции: cert_sync, cert_name_set, cert_seen, cert_check (открыта гостям, только по коду), tg_cert_due.
-- Существующие таблицы и функции не меняются. Откат: LifeChange_cert_otkat.sql
begin;
create table if not exists public.cert_names (
  user_id uuid primary key references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 2 and 32),
  created_at timestamptz not null default now());
create table if not exists public.certs (
  id bigserial primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  ch_key text not null,
  tier text not null check (tier in ('b', 's', 'g', 'k')),
  days int not null,
  perfect boolean not null default false,
  finished_on date not null,
  code text not null unique default substr(replace(gen_random_uuid()::text, '-', ''), 1, 16),
  seen boolean not null default false,
  created_at timestamptz not null default now());
create unique index if not exists certs_uniq on public.certs (user_id, ch_key, (tier = 'k'));
alter table public.cert_names enable row level security;
alter table public.certs enable row level security;
revoke all on public.cert_names, public.certs from anon, authenticated;

create or replace function public.cert_days(k text) returns int
language sql stable security definer set search_path = public as $$
  select coalesce((select days from public.challenge_days where challenge = k), case when k ~ '^[vw][1-9]_title$' then 14 end)
$$;

-- три этапа одной ветки по ключу первого этапа (null — ветки из трёх этапов нет)
create or replace function public.cert_chain(k text) returns text[]
language plpgsql immutable as $$
declare n int; p text;
begin
  if k ~ '^[abcdjklmoptvw][0-9]+_title$' or k ~ '^(ie|ms|sa)1_title$' then
    p := substring(k from '^([a-z]+)'); n := substring(k from '([0-9]+)')::int;
    if p in ('ie', 'ms', 'sa') then return array[p || '1_title', p || '2_title', p || '3_title']; end if;
    if p = 'a' then if n >= 2 and (n - 2) % 3 = 0 then return array['a' || n || '_title', 'a' || (n + 1) || '_title', 'a' || (n + 2) || '_title']; end if; return null; end if;
    if p = 'l' then
      if n <= 4 then return array['l' || n || '_title', 'l' || (n + 4) || '_title', 'l' || (n + 8) || '_title']; end if;
      if n in (13, 16) then return array['l' || n || '_title', 'l' || (n + 1) || '_title', 'l' || (n + 2) || '_title']; end if;
      return null;
    end if;
    return array[p || n || '_title', p || n || 's2_title', p || n || 's3_title'];
  end if;
  return null;
end $$;

-- выдаёт человеку недостающие сертификаты по принятым отчётам
create or replace function public.cert_issue(u uuid) returns void
language plpgsql security definer set search_path = public as $$
declare r record; ch text[]; n int; d int; f date; pf boolean;
begin
  perform pg_advisory_xact_lock(hashtext('cert' || u::text));
  for r in
    with x as (select distinct challenge, day from public.reports where user_id = u and status = 'accepted'),
         y as (select challenge, day, row_number() over (partition by challenge order by day) as rn, min(day) over (partition by challenge) as d0 from x)
    select y.challenge, public.cert_days(y.challenge) as days, y.day as fin, (y.day - y.d0 + 1 = y.rn) as perfect
      from y where y.rn = public.cert_days(y.challenge) order by y.day, y.challenge
  loop
    if not exists (select 1 from public.certs where user_id = u and ch_key = r.challenge and tier <> 'k') then
      insert into public.certs (user_id, ch_key, tier, days, perfect, finished_on)
      values (u, r.challenge, case when r.days >= 30 then 'g' when r.days >= 21 then 's' else 'b' end, r.days, r.perfect, r.fin);
    end if;
  end loop;
  for r in select ch_key from public.certs where user_id = u and tier <> 'k' loop
    ch := public.cert_chain(r.ch_key);
    if ch is not null and not exists (select 1 from public.certs where user_id = u and ch_key = r.ch_key and tier = 'k') then
      select count(*), sum(days), max(finished_on), bool_and(perfect) into n, d, f, pf from public.certs where user_id = u and tier <> 'k' and ch_key = any(ch);
      if n = 3 then insert into public.certs (user_id, ch_key, tier, days, perfect, finished_on) values (u, r.ch_key, 'k', d, pf, f); end if;
    end if;
  end loop;
end $$;

create or replace function public.cert_sync() returns jsonb
language plpgsql security definer set search_path = public as $$
declare u uuid := auth.uid();
begin
  if u is null then raise exception 'not_auth'; end if;
  perform public.cert_issue(u);
  return jsonb_build_object(
    'name', (select name from public.cert_names where user_id = u),
    'certs', coalesce((select jsonb_agg(jsonb_build_object('no', id, 'k', ch_key, 't', tier, 'd', days, 'p', perfect, 'on', finished_on, 'c', code, 'seen', seen) order by finished_on desc, id desc)
                         from public.certs where user_id = u), '[]'::jsonb));
end $$;

-- имя вписывается один раз
create or replace function public.cert_name_set(p_name text) returns text
language plpgsql security definer set search_path = public as $$
declare u uuid := auth.uid(); n text;
begin
  if u is null then raise exception 'not_auth'; end if;
  if exists (select 1 from public.cert_names where user_id = u) then raise exception 'cert_name_locked'; end if;
  if not exists (select 1 from public.certs where user_id = u) then raise exception 'cert_none'; end if;
  n := btrim(regexp_replace(coalesce(p_name, ''), '\s+', ' ', 'g'));
  if char_length(n) < 2 or char_length(n) > 32 or n !~ '^[A-Za-zА-Яа-яЁёЎўҚқҒғҲҳ][A-Za-zА-Яа-яЁёЎўҚқҒғҲҳ''’‘ʻʼ` .-]+$' then raise exception 'cert_name_bad'; end if;
  if lower(regexp_replace(n, '[^A-Za-zА-Яа-яЁё]', '', 'g')) ~ '(ху[йяеёию]|пизд|еба[нлт]|ёб|бляд|мудак|пид[оа]р|гандон|залуп|шлюх|admin|админ|модератор|moderator|lifechange|лайфчендж|qotoq|jalab|fuck|shit|bitch)' then raise exception 'cert_name_bad'; end if;
  insert into public.cert_names (user_id, name) values (u, n);
  return n;
end $$;

create or replace function public.cert_seen() returns void
language sql security definer set search_path = public as $$ update public.certs set seen = true where user_id = auth.uid() and not seen $$;

-- проверка по QR: только по секретному коду; для «Восстановления» и 18+ название челленджа не отдаётся
create or replace function public.cert_check(p_code text) returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object('no', c.id, 'name', n.name, 'k', case when c.ch_key ~ '^(r|w)[0-9]' then null else c.ch_key end,
                            't', c.tier, 'd', c.days, 'p', c.perfect, 'on', c.finished_on)
    from public.certs c left join public.cert_names n on n.user_id = c.user_id
   where p_code ~ '^[0-9a-f]{16}$' and c.code = p_code
$$;

-- для бота: у кого до сертификата осталось 1–3 отчёта (последний отчёт не старше 3 дней); «Восстановление» и 18+ не трогаем
create or replace function public.tg_cert_due() returns table (user_id uuid, tg_id bigint, cert_left int, tier text, done_today boolean)
language sql stable security definer set search_path = public as $$
  select distinct on (p.id) p.id, p.tg_id, (x.days - x.n)::int, case when x.days >= 30 then 'g' when x.days >= 21 then 's' else 'b' end,
         exists (select 1 from public.reports r where r.user_id = p.id and r.day = public.tz_today())
    from public.profiles p
    join lateral (select r.challenge, public.cert_days(r.challenge) as days, count(distinct r.day) as n, max(r.day) as last
                    from public.reports r where r.user_id = p.id and r.status = 'accepted' and r.challenge !~ '^(r|w)[0-9]' group by 1) x on x.days - x.n between 1 and 3 and x.days >= 7 and x.last >= public.tz_today() - 3
   where p.tg_id is not null
     and not coalesce((select off from public.tg_remind_prefs f where f.user_id = p.id), false)
     and not exists (select 1 from public.tg_remind_log l where l.user_id = p.id and l.day = public.tz_today())
   order by p.id, (x.last = public.tz_today() and x.days - x.n = 3) desc, x.days - x.n, x.days desc
$$;

revoke all on function public.cert_days(text), public.cert_chain(text), public.cert_issue(uuid), public.cert_sync(), public.cert_name_set(text), public.cert_seen(), public.cert_check(text), public.tg_cert_due() from public, anon, authenticated;
grant execute on function public.cert_sync(), public.cert_name_set(text), public.cert_seen() to authenticated;
grant execute on function public.cert_check(text) to anon, authenticated;
grant execute on function public.tg_cert_due() to service_role;
commit;
