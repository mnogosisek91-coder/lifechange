# LifeChange — правила для правок

- Тяжёлые блоки контента главной (челленджи ИИ, языки, группы, SAT, IELTS, нацсерт и т.д.) вынесены из `index.html` в `js/*.js`
  и подключаются как `<script src="js/имя.js?v=хеш">` в том же порядке. Иконки из base64 вынесены в `assets/i/`.
- `sw.js` отдаёт все файлы, кроме главной, из кэша навсегда (cache-first по полному URL).
  Поэтому **после любой правки в `js/` обязательно запусти `python3 tools/bump_versions.py`** — он обновит `?v=` в `index.html`.
  Без этого у пользователей останется старая версия файла.
- Ищешь код раздела? Сначала `grep` по `js/`, а не только по `index.html`.
- Раздел «Гороскоп» живёт в `goroskop/` (отдельная страница: engine.js — расчёты на astronomy-engine, content.js — тексты ru/uz, app.js — интерфейс, cities.json — база городов, i/ — картинки).
  После правки в `goroskop/*.js` или `cities.json` запусти `python3 tools/bump_goroskop.py` (обновит `?v=`).
  Вход в раздел: пункт «Гороскоп» в меню «Разделы» и карточка `#horoHome` на главной (скрипт `#lcHoro` в index.html).
  Ссылки с главной: `/?ch=КЛЮЧ_title` открывает челлендж, `/?tab=…` вкладку, `/?auth=goroskop` — вход и возврат в гороскоп.
  SEO-страницы знаков (`goroskop/<знак>/`, `uz/goroskop/<знак>/`) и их записи в sitemap.xml генерирует `node tools/goroskop/gen_seo.js` — запускай после правок текстов в `goroskop/content.js` (и после bump_goroskop.py).
- Строка гороскопа в приветствии (`js/lcGreet.js`, `horoLine`) повторяет формулу `th` из `HC.daily` и берёт фразы из `assets/horo-th.ХЕШ.json`; файл создаёт `bump_goroskop.py`, после него запусти `bump_versions.py`. Меняешь формулу в `content.js` — поменяй и там.
- Парные челленджи (`js/lcDuo.js`): пара хранится по ключу этапа 1 и действует на этапы 2 и 3 (`v1s2_title` → `v1_title`), на сервере то же делает `duo_base()`.
- Сертификаты: `js/lcCertDraw.js` (рисование на canvas) и `js/lcCert.js` (полка в профиле, проявление в окне челленджа, выдача). Сервер — `tools/cert/*.sql`, картинки и шрифты — `assets/cert/`, страница проверки по QR — `sertifikat/`.
  Добавил или переименовал челлендж — запусти `python3 tools/cert/build_titles.py` (названия для страницы проверки) и проверь, что его длина есть в серверной таблице `challenge_days`: по ней выдаётся сертификат.
- SEO-страницы челленджей (`challenges/*`, `uz/challenges/*`): блок сертификата, кнопку на нужный челлендж и условия ставит `python3 tools/cert/seo_pages.py` (повторный запуск безопасен; новые страницы делай по образцу старых и потом запускай его).
- Удаление аккаунта: `js/lcAccDel.js` + страница `delete-account/` + Edge Function `account-delete` + `tools/account/*.sql`. Добавил таблицу с id пользователя — делай внешний ключ на `auth.users` с `on delete cascade`, иначе допиши её в `account_wipe`.
- Игра «Дурак против Лени»: `durak/index.html` (движок, интерфейс, тексты ru/uz/en в `TX` и `Q`) + картинки `durak/a/*.webp`. Заменил картинку — запусти `python3 tools/bump_durak.py` (метка `?v=`). Вход: карточка `#durakHome`, окно «Игры LifeChange», функция `lcDurakOpen`. Первый отбой до 5 карт, потом до 6.
- «Дурак» вдвоём по ссылке `/durak/?r=КОД`: сервер — `tools/durak/LifeChange_durak.sql` (таблица `durak_rooms`, функции `durak_new/peek/join/get/move/do`; раздача и проверка ходов только там), клиент — блок `let N` в `durak/index.html`, опрос раз в 1,5 сек. Правила есть и в JS (игра с Ленью), и в SQL: меняешь одно — поменяй другое. Столы старше 2 дней удаляются сами.
- Код стола в «Дураке»: 6 цифр считаются из номера стола одинаково в `codeOf` (клиент) и `durak_code` (`tools/durak/LifeChange_durak_kod.sql`). Нет функции на сервере — код просто не показывается, вход по вставленной ссылке работает.
- «Позвать» в «Дураке»: `tools/durak/LifeChange_durak_zov.sql` (знакомые `durak_mates`, зовы `durak_calls`, функции `durak_me/friends/mute/call`) + Edge Function `supabase-functions/durak-call.ts` (пуш, запасной ход — Telegram-бот; «Verify JWT» выключен, доступ по `x-cron-secret`). Только для вошедших; стоит в боевой базе с 23.12.2026; нет функций на сервере — список просто не показывается. Нажатие на уведомление с адресом открывает его (`notificationclick` в `sw.js`).
