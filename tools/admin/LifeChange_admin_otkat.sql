-- Откат единой выдачи. Начисленное людям остаётся, удаляется только журнал и новые функции.
drop function if exists public.admin_give(uuid, text, int, text, text);
drop function if exists public.admin_give_history();
drop function if exists public.admin_user_card(uuid);
drop table if exists public.admin_grants;
