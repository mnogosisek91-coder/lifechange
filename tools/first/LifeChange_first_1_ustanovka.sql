-- LifeChange: первые шаги новичка. «Первая искра» (+10 один раз на аккаунт) и первое напоминание на завтра. Повторный запуск безопасен.
create table if not exists public.first_steps (
  user_id uuid primary key references auth.users(id) on delete cascade,
  note text, spark_at timestamptz, ch_key text, remind_at timestamptz, reminded_at timestamptz,
  created_at timestamptz not null default now()
);
alter table public.first_steps enable row level security; -- политик нет: доступ только через функции ниже
revoke all on public.first_steps from anon, authenticated;
create index if not exists first_steps_due on public.first_steps (remind_at) where reminded_at is null;

create or replace function public.first_spark(p_note text default null) returns jsonb
language plpgsql security definer set search_path = public as $f$
declare u uuid := auth.uid(); n int; amt int := 10; pts int;
begin
  if u is null then raise exception 'not_auth'; end if;
  insert into public.profiles (id, name) values (u, '') on conflict (id) do nothing;
  insert into public.first_steps (user_id) values (u) on conflict (user_id) do nothing;
  update public.first_steps set spark_at = now(), note = nullif(left(btrim(coalesce(p_note, '')), 200), '')
   where user_id = u and spark_at is null and not exists (select 1 from public.reports r where r.user_id = u);
  get diagnostics n = row_count;
  if n = 0 then
    select points into pts from public.profiles where id = u;
    return jsonb_build_object('gain', 0, 'points', pts);
  end if;
  update public.profiles set points = points + amt where id = u returning points into pts;
  insert into public.ledger (user_id, kind, points, note) values (u, 'first_spark', amt, 'первая искра');
  return jsonb_build_object('gain', amt, 'points', pts);
end $f$;

-- план на завтра: какой челлендж и во сколько напомнить (время Ташкента)
create or replace function public.first_plan(p_ch text, p_time text) returns jsonb
language plpgsql security definer set search_path = public as $f$
declare u uuid := auth.uid(); at_ timestamptz;
begin
  if u is null then raise exception 'not_auth'; end if;
  if p_ch is null or not exists (select 1 from public.challenge_days c where c.challenge = p_ch) then raise exception 'bad_challenge'; end if;
  if p_time is null or p_time !~ '^([01][0-9]|2[0-3]):(00|15|30|45)$' then raise exception 'bad_time'; end if;
  at_ := ((public.tz_today() + 1)::text || ' ' || p_time)::timestamp at time zone 'Asia/Tashkent';
  insert into public.first_steps (user_id, ch_key, remind_at) values (u, p_ch, at_)
  on conflict (user_id) do update set ch_key = excluded.ch_key, remind_at = excluded.remind_at
    where public.first_steps.reminded_at is null;
  return jsonb_build_object('ok', true, 'at', at_);
end $f$;

-- кому пора: отмечаем и отдаём одним действием, поэтому второй раз не уйдёт
create or replace function public.first_remind_claim() returns table (user_id uuid, ch_key text, tg_id bigint, subs jsonb)
language sql security definer set search_path = public as $f$
  with due as (
    update public.first_steps f set reminded_at = now()
     where f.reminded_at is null and f.remind_at <= now() and f.remind_at > now() - interval '3 hours'
       and not exists (select 1 from public.reports r where r.user_id = f.user_id and r.day = public.tz_today())
    returning f.user_id, f.ch_key)
  select d.user_id, d.ch_key,
    case when coalesce((select x.off from public.tg_remind_prefs x where x.user_id = d.user_id), false) then null else p.tg_id end,
    coalesce((select jsonb_agg(jsonb_build_object('id', s.id, 'endpoint', s.endpoint, 'p256dh', s.p256dh, 'auth', s.auth, 'lang', s.lang)) from public.push_subs s where s.user_id = d.user_id), '[]'::jsonb)
  from due d join public.profiles p on p.id = d.user_id;
$f$;

revoke all on function public.first_spark(text) from public, anon;
revoke all on function public.first_plan(text, text) from public, anon;
revoke all on function public.first_remind_claim() from public, anon, authenticated;
grant execute on function public.first_spark(text) to authenticated;
grant execute on function public.first_plan(text, text) to authenticated;
grant execute on function public.first_remind_claim() to service_role;
