-- Откат «Гороскопа» в Supabase (удаляет функции и таблицы раздела; искры, уже начисленные, остаются в profiles/ledger)
drop function if exists public.horo_const_claim();
drop function if exists public.horo_bday_claim();
drop function if exists public.horo_task_claim();
drop function if exists public.horo_set_tg(boolean);
drop function if exists public.horo_save(jsonb);
drop function if exists public.horo_state();
drop function if exists public.horo_const_done(int, int);
drop function if exists public.horo_report_days(uuid);
drop table if exists public.horo_task_log;
drop table if exists public.horo_profile;

-- шаг 2 (Telegram)
select cron.unschedule('horo-morning') where exists (select 1 from cron.job where jobname = 'horo-morning');
drop function if exists public.horo_morning_due();
drop function if exists public.horo_set_ch(text[]);
drop table if exists public.horo_morning_log;
