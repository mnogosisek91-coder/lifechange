-- LifeChange: «По моим следам». Новый человек пришёл по QR или ссылке сертификата и идёт тот же челлендж, хозяин сертификата получает награды по шагам.
--   первый принятый отчёт: 300 искр; середина: 600; финиш: 1000 искр и 500 самоцветов; каждые трое дошедших: 30 дней PRO.
-- Платим только за принятые отчёты. Один человек засчитывается одному хозяину, только новый аккаунт без отчётов. «Восстановление» и 18+ не участвуют.
-- Существующие функции не меняются, кроме cert_check (добавлено поле w: сколько человек идёт следом). Повторный запуск безопасен.
-- Нужен LifeChange_cert_1_ustanovka.sql. Откат: LifeChange_walk_otkat.sql
begin;
create table if not exists public.cert_walks (
  friend_id uuid primary key references auth.users(id) on delete cascade,
  owner_id uuid not null references auth.users(id) on delete cascade,
  cert_id bigint not null references public.certs(id) on delete cascade,
  ch_key text not null,
  created_at timestamptz not null default now(),
  s1_at timestamptz, s2_at timestamptz, s3_at timestamptz,
  quiet_for date,
  check (friend_id <> owner_id));
create index if not exists cert_walks_owner on public.cert_walks (owner_id);
create index if not exists cert_walks_cert on public.cert_walks (cert_id);
-- итоги хозяина отдельно: если друг удалит аккаунт, счёт до PRO не собьётся
create table if not exists public.cert_walk_own (
  user_id uuid primary key references auth.users(id) on delete cascade,
  done int not null default 0, pro int not null default 0);
-- очередь уведомлений, разбирает Edge Function cert-walk
create table if not exists public.cert_walk_msgs (
  id bigserial primary key,
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null, kind text not null check (kind in ('s1', 'go', 's2', 'near', 's3', 'pro', 'quiet')),
  n int not null default 0, left_n int not null default 0,
  created_at timestamptz not null default now(), sent_at timestamptz);
create index if not exists cert_walk_msgs_due on public.cert_walk_msgs (created_at) where sent_at is null;
alter table public.cert_walks enable row level security;
alter table public.cert_walk_own enable row level security;
alter table public.cert_walk_msgs enable row level security;
revoke all on public.cert_walks, public.cert_walk_own, public.cert_walk_msgs from anon, authenticated;

create or replace function public.cert_walk_say(p_owner uuid, p_name text, p_kind text, p_n int, p_left int) returns void
language plpgsql security definer set search_path = public as $$
declare t text; b text; o text := case when p_left % 10 = 1 and p_left % 100 <> 11 then 'отчёт' when p_left % 10 between 2 and 4 and p_left % 100 not between 12 and 14 then 'отчёта' else 'отчётов' end;
begin
  case p_kind
    when 's1' then t := '👣 ' || p_name || ': первый отчёт по твоим следам'; b := 'Тебе +300 искр. До середины осталось ' || p_left || ' ' || o || ', там ещё +600.';
    when 'go' then t := '👣 ' || p_name || ': сдан ' || p_n || '-й отчёт'; b := 'До середины осталось ' || p_left || ' ' || o || ', и тебе +600 искр. Поддержи.';
    when 's2' then t := '👣 ' || p_name || ': половина пути'; b := 'Тебе +600 искр. До сертификата осталось ' || p_left || ' ' || o || ', там +1 000 искр и 500 самоцветов.';
    when 'near' then t := '👣 ' || p_name || ': финиш рядом'; b := 'До сертификата осталось ' || p_left || ' ' || o || ', и тебе +1 000 искр и 500 самоцветов.';
    when 's3' then t := '👣 ' || p_name || ': сертификат получен!'; b := 'Тебе +1 000 искр и 500 самоцветов.' || case when p_left > 0 then ' До месяца PRO осталось дошедших: ' || p_left || '.' else '' end;
    when 'pro' then t := '👑 Тебе месяц PRO'; b := 'Трое дошли до конца по твоим следам. PRO уже включён на 30 дней.';
    when 'quiet' then t := '👣 ' || p_name || ': второй день без отчёта'; b := 'Напиши, пока путь не брошен. Отчётов уже: ' || p_n || '.';
  end case;
  insert into public.user_notifications (user_id, title, text) values (p_owner, t, b);
  insert into public.cert_walk_msgs (owner_id, name, kind, n, left_n) values (p_owner, p_name, p_kind, p_n, p_left);
end $$;

create or replace function public.cert_walk_spark(u uuid, amt int, nt text) returns void
language sql security definer set search_path = public as $$
  update public.profiles set points = points + amt where id = u;
  insert into public.ledger (user_id, kind, points, note) values (u, 'cert_walk', amt, nt);
$$;

create or replace function public.cert_walk_tick(p_friend uuid) returns void
language plpgsql security definer set search_path = public as $$
declare w public.cert_walks%rowtype; n int; d int; h int; g int; nm text; c int;
begin
  select * into w from public.cert_walks where friend_id = p_friend for update;
  if not found or w.s3_at is not null then return; end if;
  select count(distinct day) into n from public.reports where user_id = p_friend and challenge = w.ch_key and status = 'accepted';
  d := public.cert_days(w.ch_key); if n < 1 or d is null then return; end if;
  h := (d + 1) / 2; g := round(d / 3.0);
  select left(coalesce(nullif(btrim(name), ''), 'Друг'), 24) into nm from public.profiles where id = p_friend; nm := coalesce(nm, 'Друг');
  if w.s1_at is null then
    update public.cert_walks set s1_at = now() where friend_id = p_friend;
    perform public.cert_walk_spark(w.owner_id, 300, 'по моим следам: первый отчёт');
    if n < h then perform public.cert_walk_say(w.owner_id, nm, 's1', n, h - n); end if;
  elsif n = g and n < h then perform public.cert_walk_say(w.owner_id, nm, 'go', n, h - n);
  end if;
  if n >= h and w.s2_at is null then
    update public.cert_walks set s2_at = now() where friend_id = p_friend;
    perform public.cert_walk_spark(w.owner_id, 600, 'по моим следам: середина');
    if n < d then perform public.cert_walk_say(w.owner_id, nm, 's2', n, d - n); end if;
  elsif n = d - 3 and n > h then perform public.cert_walk_say(w.owner_id, nm, 'near', n, 3);
  end if;
  if n >= d then
    update public.cert_walks set s3_at = now() where friend_id = p_friend;
    perform public.cert_walk_spark(w.owner_id, 1000, 'по моим следам: сертификат');
    insert into public.user_gems (user_id) values (w.owner_id) on conflict do nothing;
    update public.user_gems set balance = balance + 500, updated_at = now() where user_id = w.owner_id;
    insert into public.gem_ledger (user_id, kind, amount, note) values (w.owner_id, 'gift', 500, 'по моим следам: сертификат');
    insert into public.cert_walk_own (user_id, done) values (w.owner_id, 1) on conflict (user_id) do update set done = public.cert_walk_own.done + 1 returning done into c;
    perform public.cert_walk_say(w.owner_id, nm, 's3', n, (3 - c % 3) % 3);
    if c % 3 = 0 then
      update public.cert_walk_own set pro = pro + 1 where user_id = w.owner_id;
      update public.profiles set plan_until = greatest(coalesce(plan_until, now()), now()) + interval '30 days',
             plan_tier = case when plan_tier = 'vip' and plan_until > now() then 'vip' else 'pro' end where id = w.owner_id;
      perform public.cert_walk_say(w.owner_id, nm, 'pro', c, 0);
    end if;
  end if;
end $$;

-- отчёт принят → шаг. Любая ошибка здесь не должна помешать сдать отчёт, поэтому она только пишется в журнал
create or replace function public.cert_walk_trg() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.status = 'accepted' then
    begin perform public.cert_walk_tick(new.user_id);
    exception when others then raise warning 'cert_walk: %', sqlerrm; end;
  end if;
  return null;
end $$;
drop trigger if exists cert_walk_rep on public.reports;
create trigger cert_walk_rep after insert or update of status on public.reports for each row execute function public.cert_walk_trg();

-- новичок встал на след: код из QR, аккаунт не старше 7 дней и ещё без отчётов
create or replace function public.cert_walk_join(p_code text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare u uuid := auth.uid(); c public.certs%rowtype; k text;
begin
  if u is null then raise exception 'not_auth'; end if;
  if coalesce(p_code, '') !~ '^[0-9a-f]{16}$' then return jsonb_build_object('ok', false, 'why', 'code'); end if;
  select * into c from public.certs where code = p_code;
  if not found or c.ch_key ~ '^(r|w)[0-9]' then return jsonb_build_object('ok', false, 'why', 'code'); end if;
  if c.user_id = u then return jsonb_build_object('ok', false, 'why', 'own'); end if;
  if exists (select 1 from public.cert_walks where friend_id = u) then return jsonb_build_object('ok', false, 'why', 'already'); end if;
  if not exists (select 1 from auth.users a where a.id = u and a.created_at > now() - interval '7 days') or exists (select 1 from public.reports where user_id = u)
    then return jsonb_build_object('ok', false, 'why', 'not_new'); end if;
  k := regexp_replace(c.ch_key, 's[23]_title$', '_title');
  insert into public.cert_walks (friend_id, owner_id, cert_id, ch_key) values (u, c.user_id, c.id, k) on conflict do nothing;
  return jsonb_build_object('ok', true, 'k', k, 'name', (select name from public.cert_names where user_id = c.user_id));
end $$;

create or replace function public.cert_walk_list() returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare u uuid := auth.uid();
begin
  if u is null then raise exception 'not_auth'; end if;
  return jsonb_build_object('done', coalesce((select done from public.cert_walk_own where user_id = u), 0),
    'pro', coalesce((select pro from public.cert_walk_own where user_id = u), 0),
    'list', coalesce((select jsonb_agg(jsonb_build_object('name', left(coalesce(nullif(btrim(x.name), ''), ''), 24), 'av', x.av, 'k', x.ch_key, 'n', least(x.n, x.d), 'd', x.d, 'no', x.cert_id, 'last', x.last, 'fin', x.s3_at is not null)
                                 order by (x.s3_at is not null), x.last desc nulls last, x.created_at desc)
      from (select w.*, p.name, public.avatar_of(w.friend_id) as av, coalesce(public.cert_days(w.ch_key), 14) as d, r.n, r.last
              from (select * from public.cert_walks where owner_id = u order by created_at desc limit 50) w
              left join public.profiles p on p.id = w.friend_id
              cross join lateral (select count(distinct day)::int as n, max(day) as last from public.reports where user_id = w.friend_id and challenge = w.ch_key and status = 'accepted') r) x), '[]'::jsonb));
end $$;

create or replace function public.cert_check(p_code text) returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object('no', c.id, 'name', n.name, 'k', case when c.ch_key ~ '^(r|w)[0-9]' then null else c.ch_key end,
                            't', c.tier, 'd', c.days, 'p', c.perfect, 'on', c.finished_on,
                            'w', (select count(*) from public.cert_walks w where w.cert_id = c.id))
    from public.certs c left join public.cert_names n on n.user_id = c.user_id
   where p_code ~ '^[0-9a-f]{16}$' and c.code = p_code
$$;

-- раз в день: кто начал и молчит второй день (одно напоминание на одну паузу)
create or replace function public.cert_walk_quiet() returns int
language plpgsql security definer set search_path = public as $$
declare r record; c int := 0;
begin
  for r in select w.friend_id, w.owner_id, x.last, x.n, left(coalesce(nullif(btrim(p.name), ''), 'Друг'), 24) as nm
             from public.cert_walks w join public.profiles p on p.id = w.friend_id
             cross join lateral (select max(day) as last, count(distinct day)::int as n from public.reports where user_id = w.friend_id and challenge = w.ch_key and status = 'accepted') x
            where w.s1_at is not null and w.s3_at is null and x.last = public.tz_today() - 2 and w.quiet_for is distinct from x.last loop
    update public.cert_walks set quiet_for = r.last where friend_id = r.friend_id;
    perform public.cert_walk_say(r.owner_id, r.nm, 'quiet', r.n, 0); c := c + 1;
  end loop;
  return c;
end $$;

-- что отправить на телефон: с 8 до 22 по Ташкенту, не старше суток; отмечаем и отдаём одним действием
create or replace function public.cert_walk_claim() returns table (name text, kind text, n int, left_n int, tg_id bigint, subs jsonb)
language sql security definer set search_path = public as $$
  with due as (
    update public.cert_walk_msgs m set sent_at = now()
     where m.sent_at is null and m.created_at > now() - interval '24 hours' and extract(hour from now() at time zone 'Asia/Tashkent') between 8 and 21
    returning m.*)
  select d.name, d.kind, d.n, d.left_n,
    case when coalesce((select x.off from public.tg_remind_prefs x where x.user_id = d.owner_id), false) then null else p.tg_id end,
    coalesce((select jsonb_agg(jsonb_build_object('id', s.id, 'endpoint', s.endpoint, 'p256dh', s.p256dh, 'auth', s.auth, 'lang', s.lang)) from public.push_subs s where s.user_id = d.owner_id), '[]'::jsonb)
  from due d join public.profiles p on p.id = d.owner_id order by d.id
$$;

revoke all on function public.cert_walk_say(uuid, text, text, int, int), public.cert_walk_spark(uuid, int, text), public.cert_walk_tick(uuid), public.cert_walk_trg(),
  public.cert_walk_join(text), public.cert_walk_list(), public.cert_walk_quiet(), public.cert_walk_claim(), public.cert_check(text) from public, anon, authenticated;
grant execute on function public.cert_walk_join(text), public.cert_walk_list() to authenticated;
grant execute on function public.cert_check(text) to anon, authenticated;
grant execute on function public.cert_walk_claim(), public.cert_walk_quiet() to service_role;
commit;
notify pgrst, 'reload schema';
