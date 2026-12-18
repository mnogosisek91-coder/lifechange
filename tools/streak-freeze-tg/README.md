# Заморозка стрика (PRO) и Telegram-напоминания — что сделано в Supabase (18.12.2026)

Старые версии изменённых функций сохранены в таблице `public._fn_backup` (откат: взять `def` и выполнить).

## Заморозка стрика
- Таблица `streak_freezes(user_id, day)` — дни, закрытые заморозкой.
- `streak_days(u)` — дни отчётов + дни заморозки (на ней считаются стрики).
- `streak_freeze_candidates(y)` / `streak_freeze_run()` — PRO (`plan_until > now()`), вчера нет отчёта, позавчера отчёт или заморозка, в этом месяце заморозки ещё не было.
- cron `streak-freeze` — `5 19 * * *` UTC = 00:05 Ташкент.
- Переведены на `streak_days`: `claim_progress` (награды за стрик), `pet_streaks` (дракон), `report_streak`, `g_board_habits` (+заморозка), `push_due` (пуш «стрик»).
- `get_state` отдаёт `freezes` и `freeze_used_month`.

## Telegram
- Таблицы `tg_remind_prefs` (выкл. напоминаний), `tg_remind_log` (не чаще 1 раза в день).
- `tg_remind_due()`, `tg_status(tg_id)`, `tg_remind_set(tg_id, off)` — только service_role.
- Edge Function `tg-remind` (код: supabase-functions/tg-remind.ts), cron `tg-remind` — `0 16 * * *` UTC = 21:00 Ташкент. Пробный прогон: POST `?dry=1` с `x-cron-secret`.
- Edge Function `tg-bot` (supabase-functions/tg-bot.ts): /start, /status, /stop, /remind; после деплоя один раз `GET .../tg-bot?setup=1`.
