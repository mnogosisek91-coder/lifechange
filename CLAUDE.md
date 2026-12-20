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
