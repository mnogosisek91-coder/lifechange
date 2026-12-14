-- LifeChange: «Живая лента» участников с реакциями.
-- Что делает:
--   1) feed_profiles — согласие показываться в ленте и имя для ленты (по умолчанию никто не показывается).
--   2) feed_events — события: начал челлендж, прошёл челлендж, серия N дней.
--   3) feed_reactions — реакции ⚡ «поддержать» и 🔥 (без комментариев — модерировать нечего).
--   4) Функции для сайта: feed_settings_get / feed_settings_set / feed_post / feed_list / feed_react / feed_delete_mine.
-- Рехаб-группы (r…) и блок 18+ (w…) в ленту не попадают никогда. События проверяются по принятым отчётам (reports).
-- Существующие таблицы и функции не меняются. Откат: LifeChange_feed_otkat.sql
begin;

create table if not exists public.feed_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  show boolean not null default false,
  name text not null default '' check (char_length(name) <= 30),
  updated_at timestamptz not null default now());

create table if not exists public.feed_events (
  id bigserial primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null check (kind in ('start', 'finish', 'streak')),
  ch_key text check (ch_key is null or ch_key ~ '^[a-z0-9_]{2,40}$'),
  val int not null default 0 check (val between 0 and 1000),
  hidden boolean not null default false,
  created_at timestamptz not null default now());
create unique index if not exists feed_events_uniq on public.feed_events (user_id, kind, coalesce(ch_key, ''), val);
create index if not exists feed_events_time on public.feed_events (created_at desc);

create table if not exists public.feed_reactions (
  event_id bigint not null references public.feed_events(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  emo text not null check (emo in ('bolt', 'fire')),
  created_at timestamptz not null default now(),
  primary key (event_id, user_id, emo));

alter table public.feed_profiles enable row level security;
alter table public.feed_events enable row level security;
alter table public.feed_reactions enable row level security;
revoke all on public.feed_profiles, public.feed_events, public.feed_reactions from anon, authenticated;

create or replace function public.feed_settings_get() returns jsonb
language sql stable security definer set search_path = public as $$
  select coalesce((select jsonb_build_object('show', f.show, 'name', f.name) from public.feed_profiles f where f.user_id = auth.uid()),
                  jsonb_build_object('show', false, 'name', ''))
$$;

create or replace function public.feed_settings_set(p_show boolean, p_name text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare u uuid := auth.uid(); n text;
begin
  if u is null then raise exception 'not_auth'; end if;
  n := btrim(regexp_replace(coalesce(p_name, ''), '[[:cntrl:]<>]', '', 'g'));
  n := left(n, 30);
  if coalesce(p_show, false) and char_length(n) < 2 then raise exception 'feed_name_short'; end if;
  insert into public.feed_profiles (user_id, show, name, updated_at) values (u, coalesce(p_show, false), n, now())
  on conflict (user_id) do update set show = excluded.show, name = excluded.name, updated_at = now();
  return jsonb_build_object('show', coalesce(p_show, false), 'name', n);
end $$;

-- событие пишется, только если человек согласился показываться в ленте
create or replace function public.feed_post(p_kind text, p_key text, p_val int) returns boolean
language plpgsql security definer set search_path = public as $$
declare u uuid := auth.uid(); n int;
begin
  if u is null then return false; end if;
  if not exists (select 1 from public.feed_profiles where user_id = u and show) then return false; end if;
  if p_kind not in ('start', 'finish', 'streak') then return false; end if;
  if p_kind <> 'streak' and (p_key is null or p_key !~ '^[a-z0-9_]{2,40}$') then return false; end if;
  if p_key ~ '^(r|w)[0-9]' then return false; end if;               -- рехаб и 18+ — никогда
  if p_kind = 'streak' and p_val not in (3, 7, 14, 21, 30, 60, 100, 200, 365) then return false; end if;
  if (select count(*) from public.feed_events where user_id = u and created_at > now() - interval '1 day') >= 15 then return false; end if;
  -- проверка по принятым отчётам (таблица reports): событие должно быть правдой
  if p_kind = 'start' and not exists (select 1 from public.reports where user_id = u and challenge = p_key and status = 'accepted') then return false; end if;
  if p_kind = 'finish' and (coalesce(p_val, 0) < 7 or (select count(distinct day) from public.reports where user_id = u and challenge = p_key and status = 'accepted') < p_val) then return false; end if;
  if p_kind = 'streak' then
    select count(*) into n from (
      select d, d - (row_number() over (order by d))::int as grp
      from (select distinct day as d from public.reports where user_id = u and status = 'accepted') s) x
    where grp = (select d2 - (row_number() over (order by d2))::int from (select distinct day as d2 from public.reports where user_id = u and status = 'accepted') s2 order by d2 desc limit 1)
      and (select max(day) from public.reports where user_id = u and status = 'accepted') >= (now() at time zone 'Asia/Tashkent')::date - 1;
    if coalesce(n, 0) < p_val then return false; end if;
  end if;
  insert into public.feed_events (user_id, kind, ch_key, val)
  values (u, p_kind, case when p_kind = 'streak' then null else p_key end, greatest(0, least(1000, coalesce(p_val, 0))))
  on conflict do nothing;
  return true;
end $$;

-- лента: последние 30 дней, только те, кто согласился; видна и гостям
create or replace function public.feed_list(p_limit int default 40) returns jsonb
language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(x order by x.created_at desc), '[]'::jsonb) from (
    select e.id, e.kind, e.ch_key, e.val, e.created_at, f.name, (e.user_id = auth.uid()) as mine,
           (select count(*) from public.feed_reactions r where r.event_id = e.id and r.emo = 'bolt') as bolt,
           (select count(*) from public.feed_reactions r where r.event_id = e.id and r.emo = 'fire') as fire,
           coalesce((select jsonb_agg(r.emo) from public.feed_reactions r where r.event_id = e.id and r.user_id = auth.uid()), '[]'::jsonb) as my
    from public.feed_events e join public.feed_profiles f on f.user_id = e.user_id and f.show
    where not e.hidden and e.created_at > now() - interval '30 days'
    order by e.created_at desc
    limit greatest(1, least(coalesce(p_limit, 40), 100))
  ) x
$$;

create or replace function public.feed_react(p_event bigint, p_emo text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare u uuid := auth.uid(); had boolean;
begin
  if u is null then raise exception 'not_auth'; end if;
  if p_emo not in ('bolt', 'fire') then raise exception 'feed_bad_emo'; end if;
  if not exists (select 1 from public.feed_events where id = p_event and not hidden) then raise exception 'feed_no_event'; end if;
  delete from public.feed_reactions where event_id = p_event and user_id = u and emo = p_emo returning true into had;
  if had is null then
    if (select count(*) from public.feed_reactions where user_id = u and created_at > now() - interval '1 day') >= 300 then raise exception 'feed_too_many'; end if;
    insert into public.feed_reactions (event_id, user_id, emo) values (p_event, u, p_emo) on conflict do nothing;
  end if;
  return jsonb_build_object('on', had is null,
    'bolt', (select count(*) from public.feed_reactions where event_id = p_event and emo = 'bolt'),
    'fire', (select count(*) from public.feed_reactions where event_id = p_event and emo = 'fire'));
end $$;

create or replace function public.feed_delete_mine(p_event bigint) returns boolean
language sql security definer set search_path = public as $$
  with d as (delete from public.feed_events where id = p_event and user_id = auth.uid() returning 1) select exists (select 1 from d)
$$;

-- модерация: админ или модератор может скрыть любое событие
create or replace function public.feed_admin_hide(p_event bigint) returns boolean
language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from public.profiles where id = auth.uid() and (coalesce(is_admin, false) or coalesce(is_moderator, false))) then raise exception 'not_admin'; end if;
  update public.feed_events set hidden = true where id = p_event;
  return found;
end $$;

revoke all on function public.feed_admin_hide(bigint) from public;
grant execute on function public.feed_admin_hide(bigint) to authenticated;
revoke all on function public.feed_settings_get(), public.feed_settings_set(boolean, text), public.feed_post(text, text, int),
  public.feed_list(int), public.feed_react(bigint, text), public.feed_delete_mine(bigint) from public;
grant execute on function public.feed_settings_get(), public.feed_settings_set(boolean, text), public.feed_post(text, text, int),
  public.feed_react(bigint, text), public.feed_delete_mine(bigint) to authenticated;
grant execute on function public.feed_list(int) to anon, authenticated;

commit;
