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
- Игра «Дурак» снята с сайта 24.12.2026 по решению Султана, на сайт не возвращать без команды Султана. Полный архив (игра, картинки, SQL, Edge Function, описание в CLAUDE.md) — ветка `archive-durak`. В `durak/index.html` осталась заглушка: старые ссылки ведут на главную. Достать файлы: `git checkout origin/archive-durak -- durak tools/durak tools/bump_durak.py supabase-functions/durak-call.ts`; входы на главной — смотри `index.html` в той же ветке. На сервере функции `durak_*` закрыты (таблицы целы); включить — `tools/durak/LifeChange_durak_vkl_vykl.sql` из архива.
- Метрика (счётчик 113574122): на главной в `js/main0.js`, на остальных страницах `js/lcSeo.js`. Новая SEO-страница или правка `js/lcSeo.js`, а также запуск `gen_seo.js` — потом запусти `python3 tools/seo_metrika.py`. Цели по событиям `track('…')` работают, только если в Метрике создана цель с тем же идентификатором. `challenge_open` — открыл челлендж, `challenge_task` — отметил первое задание. Регистрацию шлёт `lcRegTrack` в index.html. Не грузи `tag.js`, пока в адресе есть `access_token`: ключ входа утечёт в статистику (так было до 28.12.2026).
- Личное уведомление с кнопкой «Ответить» (открывает чат поддержки, где вместо робота стоит это письмо от имени Султана): строка в `user_notifications` с `can_reply = true`. Для рассылок и автоматических уведомлений не ставь. SQL — `tools/notif/`.
- Нажатие на уведомление с адресом открывает этот адрес (`notificationclick` в `sw.js`).
