-- Хранитель привычек: события клана в клановом чате.
-- Стройка, открытие рейда, ярость босса, повержен босс этапа, рейд пройден,
-- вступил / вышел / исключён, повышение и понижение ранга, основание клана.
-- Работает на триггерах: существующие функции игры не меняются.
-- Ошибка внутри триггера никогда не ломает само действие (стройку, удар по боссу и т.д.).
-- Сообщение события = chr(1) + JSON. Обычный игрок такой текст отправить не может:
-- chat_send заменяет управляющие символы пробелом.
begin;

create or replace function public.g_clan_ev(p_clan bigint, p_uid uuid, p_ev jsonb) returns void
 language plpgsql security definer set search_path to 'public'
as $f$
declare u uuid := p_uid;
begin
  if p_clan is null or p_ev is null then return; end if;
  if u is null or not exists (select 1 from auth.users where id = u) then
    select m.user_id into u from public.g_clan_members m where m.clan_id = p_clan
     order by array_position(array['leader','elder','guard','warrior','chick'], m.role), m.id limit 1;
  end if;
  if u is null then return; end if;
  insert into public.g_chat (channel, clan_id, user_id, name, body)
  values ('c', p_clan, u, '⚑', chr(1) || p_ev::text);
exception when others then null;
end $f$;

create or replace function public.g_pname(u uuid) returns text
 language sql stable security definer set search_path to 'public'
as $f$ select coalesce((select name from public.g_players where user_id = u), '') $f$;

revoke all on function public.g_clan_ev(bigint, uuid, jsonb) from public, anon, authenticated;
revoke all on function public.g_pname(uuid) from public, anon, authenticated;

-- 1) стройка: уровень здания вырос
create or replace function public.g_ev_build() returns trigger
 language plpgsql security definer set search_path to 'public'
as $f$
declare k text; a uuid := auth.uid();
begin
  for k in select jsonb_object_keys(new.b) loop
    if coalesce((new.b ->> k)::int, 0) > coalesce((old.b ->> k)::int, 0) then
      perform public.g_clan_ev(new.id, a, jsonb_build_object('k', 'build', 'n', public.g_pname(a), 'b', k, 'l', (new.b ->> k)::int));
    end if;
  end loop;
  return null;
exception when others then return null;
end $f$;
drop trigger if exists g_ev_build on public.g_clans;
create trigger g_ev_build after update of b on public.g_clans
 for each row when (old.b is distinct from new.b) execute function public.g_ev_build();

-- 2) рейд открыт
create or replace function public.g_ev_raid_open() returns trigger
 language plpgsql security definer set search_path to 'public'
as $f$
begin
  perform public.g_clan_ev(new.clan_id, new.opened_by, jsonb_build_object('k', 'raid', 'n', public.g_pname(new.opened_by), 's', new.start_stage));
  return null;
exception when others then return null;
end $f$;
drop trigger if exists g_ev_raid_open on public.g_raid;
create trigger g_ev_raid_open after insert on public.g_raid
 for each row execute function public.g_ev_raid_open();

-- 3) ход рейда: ярость (уровни 6–10), босс этапа повержен → пробудился следующий, рейд пройден
create or replace function public.g_ev_raid_step() returns trigger
 language plpgsql security definer set search_path to 'public'
as $f$
declare a uuid := auth.uid(); nm text := public.g_pname(auth.uid()); s int;
begin
  if new.stage > old.stage then
    for s in old.stage .. new.stage - 1 loop
      perform public.g_clan_ev(new.clan_id, a, jsonb_build_object('k', 'boss', 'n', nm, 's', s, 'nx', s + 1));
    end loop;
  end if;
  if new.done and not old.done then
    perform public.g_clan_ev(new.clan_id, a, jsonb_build_object('k', 'win', 'n', nm, 's', new.stage));
  elsif new.stage = old.stage and old.lvl < 6 and new.lvl >= 6 then
    perform public.g_clan_ev(new.clan_id, a, jsonb_build_object('k', 'rage', 's', new.stage));
  end if;
  return null;
exception when others then return null;
end $f$;
drop trigger if exists g_ev_raid_step on public.g_raid;
create trigger g_ev_raid_step after update of stage, lvl, done on public.g_raid
 for each row when (old.stage is distinct from new.stage or old.done is distinct from new.done or (old.lvl < 6 and new.lvl >= 6))
 execute function public.g_ev_raid_step();

-- 4) состав клана: вступил / основал, вышел / исключён, ранг
create or replace function public.g_ev_member() returns trigger
 language plpgsql security definer set search_path to 'public'
as $f$
declare a uuid := auth.uid(); ord text[] := array['leader','elder','guard','warrior','chick'];
begin
  if tg_op = 'INSERT' then
    perform public.g_clan_ev(new.clan_id, new.user_id, jsonb_build_object('k', case when new.role = 'leader' then 'found' else 'join' end, 'n', public.g_pname(new.user_id)));
  elsif tg_op = 'DELETE' then
    -- клан удаляется целиком (вышел последний) или аккаунт удалён — молчим
    if not exists (select 1 from public.g_clans where id = old.clan_id)
       or not exists (select 1 from public.g_clan_members where clan_id = old.clan_id) or a is null then
      return null;
    end if;
    if a = old.user_id then
      perform public.g_clan_ev(old.clan_id, a, jsonb_build_object('k', 'leave', 'n', public.g_pname(old.user_id)));
    else
      perform public.g_clan_ev(old.clan_id, a, jsonb_build_object('k', 'kick', 'n', public.g_pname(old.user_id), 'by', public.g_pname(a)));
    end if;
  elsif tg_op = 'UPDATE' then
    if new.role is distinct from old.role then
      perform public.g_clan_ev(new.clan_id, coalesce(a, new.user_id), jsonb_build_object('k', 'rank', 'n', public.g_pname(new.user_id), 'r', new.role,
        'up', array_position(ord, new.role) < array_position(ord, old.role)));
    end if;
  end if;
  return null;
exception when others then return null;
end $f$;
drop trigger if exists g_ev_member_ins on public.g_clan_members;
drop trigger if exists g_ev_member_del on public.g_clan_members;
drop trigger if exists g_ev_member_upd on public.g_clan_members;
create trigger g_ev_member_ins after insert on public.g_clan_members for each row execute function public.g_ev_member();
create trigger g_ev_member_del after delete on public.g_clan_members for each row execute function public.g_ev_member();
create trigger g_ev_member_upd after update of role on public.g_clan_members for each row when (old.role is distinct from new.role) execute function public.g_ev_member();

revoke all on function public.g_ev_build() from public, anon, authenticated;
revoke all on function public.g_ev_raid_open() from public, anon, authenticated;
revoke all on function public.g_ev_raid_step() from public, anon, authenticated;
revoke all on function public.g_ev_member() from public, anon, authenticated;
commit;
