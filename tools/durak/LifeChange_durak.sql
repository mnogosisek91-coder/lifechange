-- LifeChange: «Дурак» вдвоём по ссылке. Карты раздаёт и ходы проверяет сервер, соперник видит только число чужих карт.
-- Повторный запуск безопасен. Откат: tools/durak/LifeChange_durak_otkat.sql
-- Карта = масть*9 + ранг (0..8: 6..Т). Место 0 = кто создал, 1 = кто пришёл по ссылке.
create table if not exists public.durak_rooms(
  id text primary key, k0 text not null, k1 text, n0 text not null, n1 text, stake int not null default 0, ip text,
  ver int not null default 1, deck int[] not null default '{}', tc int, h0 int[] not null default '{}', h1 int[] not null default '{}',
  ta int[] not null default '{}', td int[] not null default '{}', outc int[] not null default '{}',
  att int not null default 0, lim int not null default 5, f boolean not null default true, take boolean not null default false,
  over int, pog boolean not null default false, why text not null default '', w0 int not null default 0, w1 int not null default 0,
  a0 boolean not null default false, a1 boolean not null default false, s0 int, s1 int, sn0 int not null default 0, sn1 int not null default 0,
  t0 timestamptz not null default now(), t1 timestamptz, moved timestamptz not null default now(), created timestamptz not null default now());
create index if not exists durak_rooms_created on public.durak_rooms(created);
create index if not exists durak_rooms_ip on public.durak_rooms(ip, created);
alter table public.durak_rooms enable row level security;
revoke all on public.durak_rooms from public, anon, authenticated;

create or replace function public.durak_name(p text) returns text language sql immutable set search_path = '' as $$
  select coalesce(nullif(left(btrim(regexp_replace(coalesce(p,''), '[^[:alnum:] _.''ʻ’-]', '', 'g')), 16), ''), '?') $$;

create or replace function public.durak_deal(r public.durak_rooms) returns public.durak_rooms language plpgsql volatile set search_path = '' as $$
declare d int[]; m0 int; m1 int;
begin
  select array_agg(c order by gen_random_uuid()) into d from generate_series(0,35) c;
  r.tc := d[1]; r.h0 := d[25:30]; r.h1 := d[31:36]; r.deck := d[1:24];
  r.ta := '{}'; r.td := '{}'; r.outc := '{}'; r.lim := 5; r.f := true; r.take := false; r.over := null; r.pog := false; r.a0 := false; r.a1 := false;
  select min(c) into m0 from unnest(r.h0) c where c/9 = r.tc/9; select min(c) into m1 from unnest(r.h1) c where c/9 = r.tc/9;
  r.why := case when m0 is null and m1 is null then 'none' else 'trump' end;
  r.att := case when m0 is null and m1 is null then floor(random()*2)::int when m1 is null or m0 < m1 then 0 else 1 end;
  r.moved := now(); r.ver := r.ver + 1; return r;
end $$;

-- что видит место p: я всегда «0»
create or replace function public.durak_view(r public.durak_rooms, p int) returns jsonb language sql stable set search_path = '' as $$
  select jsonb_build_object('ver', r.ver, 'st', case when r.k1 is null then 'wait' when r.over is null then 'play' else 'over' end,
    'me', case p when 0 then r.n0 else r.n1 end, 'op', case p when 0 then r.n1 else r.n0 end, 'stake', r.stake,
    'hand', to_jsonb(case p when 0 then r.h0 else r.h1 end), 'on', cardinality(case p when 0 then r.h1 else r.h0 end),
    'oh', case when r.over is null then null else to_jsonb(case p when 0 then r.h1 else r.h0 end) end,
    'dn', cardinality(r.deck), 'tc', r.tc, 'ta', to_jsonb(r.ta), 'td', to_jsonb(r.td), 'out', to_jsonb(r.outc),
    'at', case when r.att = p then 0 else 1 end, 'lim', r.lim, 'f', r.f, 'take', r.take, 'why', r.why, 'pog', r.pog,
    'over', case when r.over is null then null when r.over = 2 then 2 when r.over = p then 0 else 1 end,
    'w', jsonb_build_array(case p when 0 then r.w0 else r.w1 end, case p when 0 then r.w1 else r.w0 end),
    'ag', jsonb_build_array(case p when 0 then r.a0 else r.a1 end, case p when 0 then r.a1 else r.a0 end),
    'say', jsonb_build_array(case p when 0 then r.s1 else r.s0 end, case p when 0 then r.sn1 else r.sn0 end),
    'idle', extract(epoch from now() - r.moved)::int, 'seen', extract(epoch from now() - (case p when 0 then r.t1 else r.t0 end))::int) $$;

create or replace function public.durak_seat(r public.durak_rooms, p_key text) returns int language sql immutable set search_path = '' as $$
  select case when p_key is null or length(p_key) < 30 then null when r.k0 = p_key then 0 when r.k1 = p_key then 1 end $$;

create or replace function public.durak_new(p_name text, p_stake int) returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare v_ip text; v_id text; v_key text := gen_random_uuid()::text;
begin
  delete from public.durak_rooms where created < now() - interval '2 days';
  begin v_ip := md5('lcdurak' || split_part(coalesce(current_setting('request.headers', true), '{}')::json->>'x-forwarded-for', ',', 1)); exception when others then v_ip := null; end;
  if (select count(*) from public.durak_rooms where ip = v_ip and created > now() - interval '1 hour') >= 40
     or (select count(*) from public.durak_rooms where created > now() - interval '1 hour') >= 2000 then return jsonb_build_object('err','busy'); end if;
  v_id := left(replace(gen_random_uuid()::text, '-', ''), 12);
  insert into public.durak_rooms(id, k0, n0, stake, ip) values (v_id, v_key, public.durak_name(p_name), case when p_stake between 0 and 3 then p_stake else 0 end, v_ip);
  return jsonb_build_object('room', v_id, 'key', v_key);
end $$;

create or replace function public.durak_peek(p_room text) returns jsonb language sql stable security definer set search_path = '' as $$
  select coalesce((select jsonb_build_object('name', n0, 'stake', stake, 'free', k1 is null) from public.durak_rooms where id = p_room), jsonb_build_object('err','none')) $$;

create or replace function public.durak_join(p_room text, p_name text) returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare r public.durak_rooms;
begin
  select * into r from public.durak_rooms where id = p_room for update;
  if not found then return jsonb_build_object('err','none'); end if;
  if r.k1 is not null then return jsonb_build_object('err','full'); end if;
  r.k1 := gen_random_uuid()::text; r.n1 := public.durak_name(p_name); r.t1 := now(); r := public.durak_deal(r);
  update public.durak_rooms set (k1,n1,t1,ver,deck,tc,h0,h1,ta,td,outc,att,lim,f,take,over,pog,why,a0,a1,moved) = (r.k1,r.n1,r.t1,r.ver,r.deck,r.tc,r.h0,r.h1,r.ta,r.td,r.outc,r.att,r.lim,r.f,r.take,r.over,r.pog,r.why,r.a0,r.a1,r.moved) where id = r.id;
  return jsonb_build_object('key', r.k1);
end $$;

create or replace function public.durak_get(p_room text, p_key text, p_ver int) returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare r public.durak_rooms; p int;
begin
  select * into r from public.durak_rooms where id = p_room;
  if not found then return jsonb_build_object('err','none'); end if;
  p := public.durak_seat(r, p_key); if p is null then return jsonb_build_object('err','key'); end if;
  -- отметка «я тут» не чаще раза в 10 секунд, чтобы не писать на каждый опрос
  if p = 0 and r.t0 < now() - interval '10 seconds' then update public.durak_rooms set t0 = now() where id = p_room; end if;
  if p = 1 and r.t1 < now() - interval '10 seconds' then update public.durak_rooms set t1 = now() where id = p_room; end if;
  if r.ver = p_ver then return jsonb_build_object('ver', r.ver, 'same', true, 'idle', extract(epoch from now() - r.moved)::int, 'seen', extract(epoch from now() - (case p when 0 then r.t1 else r.t0 end))::int); end if;
  return public.durak_view(r, p);
end $$;

-- ход: p_move = карта 0..35, -1 «беру», -2 «бито / пусть берёт»
create or replace function public.durak_move(p_room text, p_key text, p_ver int, p_move int) returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare r public.durak_rooms; p int; n int; w int; opened boolean; a int; tr int; mine int[]; al int[]; df int;
begin
  select * into r from public.durak_rooms where id = p_room for update;
  if not found then return jsonb_build_object('err','none'); end if;
  p := public.durak_seat(r, p_key); if p is null then return jsonb_build_object('err','key'); end if;
  if r.k1 is null or r.over is not null or r.ver <> p_ver then return public.durak_view(r, p) || jsonb_build_object('stale', true); end if;
  n := cardinality(r.ta); opened := n > 0 and r.td[n] < 0; w := case when r.take or not opened then r.att else 1 - r.att end; tr := r.tc/9; df := 1 - r.att;
  if w <> p or p_move is null then return public.durak_view(r, p) || jsonb_build_object('stale', true); end if;
  mine := case p when 0 then r.h0 else r.h1 end;
  if p_move = -1 then
    if p = r.att or r.take then return public.durak_view(r, p) || jsonb_build_object('bad', true); end if;
    r.take := true;
  elsif p_move = -2 then
    if p <> r.att or n = 0 then return public.durak_view(r, p) || jsonb_build_object('bad', true); end if;
    select array_agg(c) into al from unnest(r.ta || r.td) c where c >= 0;
    if r.take then if df = 0 then r.h0 := r.h0 || al; else r.h1 := r.h1 || al; end if; else r.outc := r.outc || al; end if;
    r.ta := '{}'; r.td := '{}';
    for i in 0..1 loop -- первым добирает тот, кто ходил
      loop
        exit when cardinality(r.deck) = 0;
        if (case when i = 0 then r.att else df end) = 0 then exit when cardinality(r.h0) >= 6; r.h0 := r.h0 || r.deck[cardinality(r.deck)];
        else exit when cardinality(r.h1) >= 6; r.h1 := r.h1 || r.deck[cardinality(r.deck)]; end if;
        r.deck := r.deck[1:cardinality(r.deck)-1];
      end loop;
    end loop;
    if cardinality(r.deck) = 0 and (cardinality(r.h0) = 0 or cardinality(r.h1) = 0) then
      r.over := case when cardinality(r.h0) = 0 and cardinality(r.h1) = 0 then 2 when cardinality(r.h0) = 0 then 1 else 0 end;
      r.pog := r.take and not exists (select 1 from unnest(al) c where c % 9 <> 0);
      if r.over = 0 then r.w1 := r.w1 + 1; elsif r.over = 1 then r.w0 := r.w0 + 1; end if;
    end if;
    if not r.take then r.att := df; r.f := false; end if;
    r.take := false; r.lim := least(case when r.f then 5 else 6 end, cardinality(case when r.att = 0 then r.h1 else r.h0 end));
  else
    if not (p_move = any(mine)) then return public.durak_view(r, p) || jsonb_build_object('bad', true); end if;
    if p = r.att then
      if n > 0 and (n >= r.lim or not exists (select 1 from unnest(r.ta || r.td) c where c >= 0 and c % 9 = p_move % 9)) then return public.durak_view(r, p) || jsonb_build_object('bad', true); end if;
      r.ta := r.ta || p_move; r.td := r.td || (-1);
    else
      a := r.ta[n];
      if not ((p_move/9 = a/9 and p_move % 9 > a % 9) or (p_move/9 <> a/9 and p_move/9 = tr)) then return public.durak_view(r, p) || jsonb_build_object('bad', true); end if;
      r.td[n] := p_move;
    end if;
    if p = 0 then r.h0 := array_remove(r.h0, p_move); else r.h1 := array_remove(r.h1, p_move); end if;
  end if;
  r.ver := r.ver + 1; r.moved := now();
  update public.durak_rooms set (ver,deck,h0,h1,ta,td,outc,att,lim,f,take,over,pog,w0,w1,moved) = (r.ver,r.deck,r.h0,r.h1,r.ta,r.td,r.outc,r.att,r.lim,r.f,r.take,r.over,r.pog,r.w0,r.w1,r.moved) where id = r.id;
  return public.durak_view(r, p);
end $$;

-- действия помимо карт: again = реванш, say = готовая фраза 0..7, claim = соперник пропал на 3 минуты в свой ход
create or replace function public.durak_do(p_room text, p_key text, p_what text, p_n int default 0) returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare r public.durak_rooms; p int; n int; w int;
begin
  select * into r from public.durak_rooms where id = p_room for update;
  if not found then return jsonb_build_object('err','none'); end if;
  p := public.durak_seat(r, p_key); if p is null then return jsonb_build_object('err','key'); end if;
  if r.k1 is null then return public.durak_view(r, p); end if;
  if p_what = 'again' and r.over is not null then
    if p = 0 then r.a0 := true; else r.a1 := true; end if; r.ver := r.ver + 1;
    if r.a0 and r.a1 then r := public.durak_deal(r); end if;
  elsif p_what = 'say' and p_n between 0 and 7 then
    if p = 0 then r.s0 := p_n; r.sn0 := r.sn0 + 1; else r.s1 := p_n; r.sn1 := r.sn1 + 1; end if; r.ver := r.ver + 1;
  elsif p_what = 'claim' and r.over is null then
    n := cardinality(r.ta); w := case when r.take or n = 0 or r.td[n] >= 0 then r.att else 1 - r.att end;
    if w = p or r.moved > now() - interval '3 minutes' or (case p when 0 then r.t1 else r.t0 end) > now() - interval '60 seconds' then return public.durak_view(r, p) || jsonb_build_object('bad', true); end if;
    r.over := 1 - p; r.ver := r.ver + 1; if p = 0 then r.w0 := r.w0 + 1; else r.w1 := r.w1 + 1; end if;
  else return public.durak_view(r, p) || jsonb_build_object('bad', true); end if;
  update public.durak_rooms set (ver,deck,tc,h0,h1,ta,td,outc,att,lim,f,take,over,pog,why,w0,w1,a0,a1,s0,s1,sn0,sn1,moved) = (r.ver,r.deck,r.tc,r.h0,r.h1,r.ta,r.td,r.outc,r.att,r.lim,r.f,r.take,r.over,r.pog,r.why,r.w0,r.w1,r.a0,r.a1,r.s0,r.s1,r.sn0,r.sn1,r.moved) where id = r.id;
  return public.durak_view(r, p);
end $$;

revoke all on function public.durak_name(text), public.durak_deal(public.durak_rooms), public.durak_view(public.durak_rooms,int), public.durak_seat(public.durak_rooms,text) from public, anon, authenticated;
revoke all on function public.durak_new(text,int), public.durak_peek(text), public.durak_join(text,text), public.durak_get(text,text,int), public.durak_move(text,text,int,int), public.durak_do(text,text,text,int) from public;
grant execute on function public.durak_new(text,int), public.durak_peek(text), public.durak_join(text,text), public.durak_get(text,text,int), public.durak_move(text,text,int,int), public.durak_do(text,text,text,int) to anon, authenticated;
