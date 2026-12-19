-- Откат событий клана в чате (сами сообщения в чате остаются, новые перестают появляться).
begin;
drop trigger if exists g_ev_build on public.g_clans;
drop trigger if exists g_ev_raid_open on public.g_raid;
drop trigger if exists g_ev_raid_step on public.g_raid;
drop trigger if exists g_ev_member_ins on public.g_clan_members;
drop trigger if exists g_ev_member_del on public.g_clan_members;
drop trigger if exists g_ev_member_upd on public.g_clan_members;
drop function if exists public.g_ev_build();
drop function if exists public.g_ev_raid_open();
drop function if exists public.g_ev_raid_step();
drop function if exists public.g_ev_member();
drop function if exists public.g_clan_ev(bigint, uuid, jsonb);
drop function if exists public.g_pname(uuid);
commit;
