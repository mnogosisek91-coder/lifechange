-- LifeChange · Гороскоп: разовое объявление тем, кто ещё не ввёл знак (колокольчик; Telegram шлёт функция horo-announce). Повторный запуск второй раз не шлёт.
create table if not exists public.horo_announce_log (user_id uuid primary key references auth.users(id) on delete cascade, ok boolean, sent_at timestamptz not null default now());
alter table public.horo_announce_log enable row level security;
revoke all on table public.horo_announce_log from public, anon, authenticated;
grant select, insert, update on table public.horo_announce_log to service_role;
-- кому в Telegram: есть Telegram, нет знака, ещё не слали, не отключал сообщения бота (/stop)
create or replace function public.horo_announce_due() returns table (user_id uuid, tg_id bigint)
language sql security definer set search_path = public as $f$
  select p.id, p.tg_id::bigint from public.profiles p where p.tg_id is not null
    and not exists (select 1 from public.horo_profile h where h.user_id = p.id)
    and not exists (select 1 from public.horo_announce_log l where l.user_id = p.id)
    and not coalesce((select x.off from public.tg_remind_prefs x where x.user_id = p.id), false) $f$;
revoke all on function public.horo_announce_due() from public, anon, authenticated;
grant execute on function public.horo_announce_due() to service_role;
insert into public.user_notifications (user_id, title, text)
select p.id, '✨ В LifeChange появился гороскоп', 'Узнай свой знак, натальную карту и энергию дня. А за дни с отчётами загораются звёзды твоего созвездия. Займёт минуту. Меню → Разделы → Гороскоп.'
from public.profiles p where not exists (select 1 from public.horo_profile h where h.user_id = p.id)
  and not exists (select 1 from public.user_notifications n where n.user_id = p.id and n.title = '✨ В LifeChange появился гороскоп');
select (select count(*) from public.user_notifications where title = '✨ В LifeChange появился гороскоп') as v_kolokolchik, (select count(*) from public.horo_announce_due()) as v_telegram;
