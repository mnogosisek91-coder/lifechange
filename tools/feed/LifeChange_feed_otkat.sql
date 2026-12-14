-- Откат «Живой ленты»: удаляет функции и таблицы ленты. Больше ничего не трогает.
begin;
drop function if exists public.feed_settings_get();
drop function if exists public.feed_settings_set(boolean, text);
drop function if exists public.feed_post(text, text, int);
drop function if exists public.feed_list(int);
drop function if exists public.feed_react(bigint, text);
drop function if exists public.feed_delete_mine(bigint);
drop function if exists public.feed_admin_hide(bigint);
drop table if exists public.feed_reactions;
drop table if exists public.feed_events;
drop table if exists public.feed_profiles;
commit;
