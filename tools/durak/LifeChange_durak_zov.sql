-- «Дурак»: позвать знакомого уведомлением. Нужны LifeChange_durak.sql и функция Edge «durak-call».
-- Звать можно только тех, с кем уже играл (оба со входом), и партнёра из «Вдвоём». Повторный запуск безопасен.
-- Откат: LifeChange_durak_zov_otkat.sql
alter table public.durak_rooms add column if not exists u0 uuid references auth.users(id) on delete set null;
alter table public.durak_rooms add column if not exists u1 uuid references auth.users(id) on delete set null;
create table if not exists public.durak_mates( -- строка: a знает b под именем bn; mute = a не хочет, чтобы b его звал; called = когда a звал b
  id bigserial primary key, a uuid not null references auth.users(id) on delete cascade, b uuid not null references auth.users(id) on delete cascade,
  bn text not null, mute boolean not null default false, called timestamptz, seen timestamptz not null default now(), unique(a, b), check (a <> b));
create table if not exists public.durak_calls(
  id bigserial primary key, frm uuid not null references auth.users(id) on delete cascade, dst uuid not null references auth.users(id) on delete cascade,
  room text not null, nm text not null, stake int not null, created timestamptz not null default now(), taken timestamptz, via text);
create index if not exists durak_calls_frm on public.durak_calls(frm, created);
alter table public.durak_mates enable row level security; alter table public.durak_calls enable row level security;
revoke all on public.durak_mates, public.durak_calls from public, anon, authenticated;

-- записать, что за местом сидит вошедший человек; когда известны оба, они становятся знакомы
create or replace function public.durak_me(p_room text, p_key text) returns void language plpgsql volatile security definer set search_path = '' as $$
declare r public.durak_rooms; p int; u uuid := auth.uid();
begin
  if u is null then return; end if;
  select * into r from public.durak_rooms where id = p_room for update; if not found then return; end if;
  p := public.durak_seat(r, p_key); if p is null then return; end if;
  if p = 0 and r.u0 is null then r.u0 := u; update public.durak_rooms set u0 = u where id = r.id; elsif p = 1 and r.u1 is null then r.u1 := u; update public.durak_rooms set u1 = u where id = r.id; end if;
  if r.u0 is not null and r.u1 is not null and r.u0 <> r.u1 and r.n1 is not null then
    insert into public.durak_mates(a, b, bn) values (r.u0, r.u1, r.n1), (r.u1, r.u0, r.n0) on conflict (a, b) do update set bn = excluded.bn, seen = now();
  end if;
end $$;

create or replace function public.durak_reach(u uuid) returns text language sql stable security definer set search_path = '' as $$
  select case when exists (select 1 from public.push_subs s where s.user_id = u) then 'push'
    when exists (select 1 from public.profiles p where p.id = u and p.tg_id is not null and not exists (select 1 from public.tg_remind_prefs t where t.user_id = u and t.off)) then 'tg' end $$;

create or replace function public.durak_friends() returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare u uuid := auth.uid();
begin
  if u is null then return jsonb_build_object('err', 'auth'); end if;
  insert into public.durak_mates(a, b, bn)
    select u, x.o, public.durak_name(coalesce(nullif(p.name, ''), '?')) from (select case when d.a = u then d.b else d.a end o from public.duo_pairs d where d.ended_at is null and u in (d.a, d.b)) x
      join public.profiles p on p.id = x.o where x.o <> u on conflict (a, b) do nothing;
  return jsonb_build_object('me', (select public.durak_name(name) from public.profiles where id = u),
    'list', coalesce((select jsonb_agg(jsonb_build_object('id', m.id, 'name', m.bn, 'mute', m.mute) order by m.seen desc) from (select * from public.durak_mates where a = u order by seen desc limit 12) m), '[]'::jsonb));
end $$;

create or replace function public.durak_mute(p_mate bigint, p_on boolean) returns void language sql volatile security definer set search_path = '' as $$
  update public.durak_mates set mute = coalesce(p_on, true) where id = p_mate and a = auth.uid() $$;

create or replace function public.durak_call(p_room text, p_key text, p_mate bigint) returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare r public.durak_rooms; m public.durak_mates; v public.durak_mates; u uuid := auth.uid(); h int := extract(hour from now() at time zone 'Asia/Tashkent'); w text; c bigint;
begin
  if u is null then return jsonb_build_object('err', 'auth'); end if;
  select * into r from public.durak_rooms where id = p_room;
  if not found or public.durak_seat(r, p_key) is distinct from 0 or r.k1 is not null then return jsonb_build_object('err', 'none'); end if;
  select * into m from public.durak_mates where id = p_mate and a = u for update; if not found then return jsonb_build_object('err', 'none'); end if;
  select * into v from public.durak_mates where a = m.b and b = u;
  if v.mute then return jsonb_build_object('err', 'mute'); end if;
  if h >= 23 or h < 8 then return jsonb_build_object('err', 'night'); end if;
  if m.called > now() - interval '10 minutes' or (select count(*) from public.durak_calls where frm = u and created > now() - interval '1 day') >= 20 then return jsonb_build_object('err', 'soon'); end if;
  w := public.durak_reach(m.b); if w is null then return jsonb_build_object('err', 'off'); end if;
  update public.durak_mates set called = now() where id = m.id;
  delete from public.durak_calls where created < now() - interval '7 days';
  insert into public.durak_calls(frm, dst, room, nm, stake) values (u, m.b, r.id, coalesce(v.bn, r.n0), r.stake) returning id into c;
  perform net.http_post(url := 'https://eknhitligfpoqmoxaect.supabase.co/functions/v1/durak-call', body := jsonb_build_object('id', c),
    headers := jsonb_build_object('Content-Type', 'application/json', 'x-cron-secret', (select k.v from public.push_cfg k where k.k = 'cron_secret')), timeout_milliseconds := 20000);
  return jsonb_build_object('ok', true, 'via', w);
end $$;

-- для Edge-функции: забрать вызов один раз
create or replace function public.durak_call_take(p_id bigint) returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare c public.durak_calls;
begin
  update public.durak_calls set taken = now() where id = p_id and taken is null and created > now() - interval '5 minutes' returning * into c;
  if not found then return null; end if;
  return jsonb_build_object('room', c.room, 'name', c.nm, 'stake', c.stake,
    'subs', coalesce((select jsonb_agg(jsonb_build_object('id', s.id, 'endpoint', s.endpoint, 'p256dh', s.p256dh, 'auth', s.auth, 'lang', s.lang)) from public.push_subs s where s.user_id = c.dst), '[]'::jsonb),
    'tg', (select p.tg_id from public.profiles p where p.id = c.dst and not exists (select 1 from public.tg_remind_prefs t where t.user_id = c.dst and t.off)));
end $$;
create or replace function public.durak_call_done(p_id bigint, p_via text) returns void language sql volatile security definer set search_path = '' as $$ update public.durak_calls set via = p_via where id = p_id $$;

revoke all on function public.durak_me(text,text), public.durak_reach(uuid), public.durak_friends(), public.durak_mute(bigint,boolean), public.durak_call(text,text,bigint), public.durak_call_take(bigint), public.durak_call_done(bigint,text) from public, anon, authenticated;
grant execute on function public.durak_me(text,text), public.durak_friends(), public.durak_mute(bigint,boolean), public.durak_call(text,text,bigint) to authenticated;
grant execute on function public.durak_call_take(bigint), public.durak_call_done(bigint,text) to service_role;
notify pgrst, 'reload schema';
