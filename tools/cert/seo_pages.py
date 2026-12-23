#!/usr/bin/env python3
"""SEO-страницы челленджей (challenges/*, uz/challenges/*): блок «именной сертификат», кнопка сразу на нужный челлендж, актуальные условия.
Можно запускать повторно: уже обновлённые страницы не меняются. Запуск из корня репо: python3 tools/cert/seo_pages.py
Программа «Восстановление» (закрытая) не трогается."""
import re, glob, json, html, sys
import os; os.chdir(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
T = json.load(open(glob.glob('assets/cert/titles.*.json')[0], encoding='utf-8'))
D = dict(re.findall(r'"([bsgk]-th)": "([^"]+)"', open('js/lcCertDraw.js', encoding='utf-8').read()))
norm = lambda s: re.sub(r'\W+', ' ', re.sub(r'\(.*?\)', '', html.unescape(s)).lower().replace('ё', 'е')).strip()
K = {norm(v[0]): k for k, v in T.items() if not k.endswith('*')}
K[norm('Личная стратегия на год')] = 'm7_title'
N = {'ru': {'b': ('Коготь дракона', 'бронза'), 's': ('Взгляд дракона', 'серебро'), 'g': ('Лик дракона', 'золото')},
     'uz': {'b': ("Ajdaho tirnog'i", 'bronza'), 's': ('Ajdaho nigohi', 'kumush'), 'g': ('Ajdaho chehrasi', 'oltin')}}
CSS = '.cert{display:flex;gap:16px;align-items:center}.cert img{flex:none;width:96px;height:128px;border-radius:8px}.cert b{color:#fde68a}.cert p{margin:6px 0 0;color:#cbd5e1;font-size:15px}'
done, skip = 0, []
for f in sorted(glob.glob('challenges/*/index.html')):
    slug = f.split('/')[1]; t = open(f, encoding='utf-8').read()
    k = K.get(norm(re.search(r'<h1>(.*?)</h1>', t, re.S).group(1)))
    if not k: skip.append(slug); continue
    for lg, p in (('ru', f), ('uz', 'uz/' + f)):
        s = o = open(p, encoding='utf-8').read()
        if 'class="card cert"' in s: continue
        m = re.search(r'⏱ (\d+)', s)
        if not m: sys.exit('нет срока: ' + p)
        n = int(m.group(1)); tr = 'g' if n >= 30 else 's' if n >= 21 else 'b'; nm, mt = N[lg][tr]; st = bool(re.match(r'l([1-9]|1\d)_|a([2-9]|1\d)_', k)) or k.replace('_title', 's2_title') in T; pro = bool(re.match(r'l([5-9]|1[0-2]|14|15|17|18)_', k))
        def one(a, b, cnt=None):
            global s
            c = s.count(a)
            if c < 1 or (cnt and c != cnt): sys.exit('%s: %s x%d' % (p, a[:50], c))
            s = s.replace(a, b)
        # уровни 2 и 3 языков живут в карточке уровня 1
        ln = int((re.match(r'l(\d+)_', k) or [0, 0])[1]); go = 'l%d_title' % ((ln - 1) % 4 + 1 if ln <= 12 else 13 if ln <= 15 else 16) if ln else k
        one('href="/?src=seo_ch"', 'href="/?ch=%s&amp;src=seo_ch"' % go, 2)
        img = '<img src="/assets/cert/%s" width="96" height="128" loading="lazy" alt="%s">' % (D[tr + '-th'], html.escape(('Сертификат «%s»' if lg == 'ru' else '«%s» sertifikati') % nm))
        if lg == 'ru':
            dw = 'день' if n % 10 == 1 and n % 100 != 11 else 'дня' if n % 10 in (2, 3, 4) and n % 100 not in (12, 13, 14) else 'дней'
            one('Бесплатно: из каждой группы можно взять один челлендж. С PRO доступны все.', 'Уровни 2 и 3 доступны в PRO. Уровень 1 бесплатный.' if pro else ('Этот челлендж бесплатный.' + (' Продолжение, этапы 2 и 3, доступно в PRO.' if st else '')))
            one('входишь через Telegram.', 'входишь через Telegram, Google или почту.')
            blk = '<h2>Что получишь в конце</h2><div class="card cert">%s<div><b>Именной сертификат «%s», %s</b><p>Сдай все отчёты за %d %s, и сертификат с твоим именем, датой и номером появится в профиле. По QR-коду любой может проверить, что он настоящий.</p></div></div>\n' % (img, nm, mt, n, dw); at = '<h2>Как это работает</h2>'
            s = s.replace('искры ⚡ за отчёты и призы.', 'искры ⚡, призы и именной сертификат.')
        else:
            one('Bepul: har bir guruhdan bitta chellenj olish mumkin. PRO bilan barchasi ochiq.', "2 va 3-darajalar PRO'da. 1-daraja bepul." if pro else ("Bu chellenj bepul." + (" Davomi, 2 va 3-bosqichlar, PRO'da." if st else '')))
            one('va Telegram orqali kirasiz.', 'va Telegram, Google yoki email orqali kirasiz.')
            blk = "<h2>Oxirida nima olasiz</h2><div class=\"card cert\">%s<div><b>Nomingizga «%s» sertifikati, %s</b><p>%d kunlik barcha hisobotlarni topshiring, va ismingiz, sana va raqam yozilgan sertifikat profilingizda paydo bo'ladi. QR-kod orqali uning haqiqiyligini istalgan odam tekshira oladi.</p></div></div>\n" % (img, nm, mt, n)
            s = s.replace('uchqunlar ⚡ va sovg‘alar.', 'uchqunlar ⚡, sovg‘alar va nomingizga sertifikat.')
            hs = re.findall(r'<h2>[^<]*</h2>\s*<ol class="steps">', s)
            if len(hs) != 1: sys.exit('uz h2: ' + p)
            at = hs[0]
        one(at, blk + at, 1); one('@media(max-width:560px)', CSS + '\n@media(max-width:560px)', 1)
        open(p, 'w', encoding='utf-8').write(s); done += 1
if done:
    import datetime
    x = open('sitemap.xml', encoding='utf-8').read(); d = datetime.date.today().isoformat(); sk = set(skip)
    x = re.sub(r'(<loc>https://lifechange\.uz/(?:uz/)?challenges/([a-z0-9-]+)/</loc><lastmod>)[\d-]+', lambda m: m.group(0) if m.group(2) in sk else m.group(1) + d, x)
    open('sitemap.xml', 'w', encoding='utf-8').write(x)
print('обновлено страниц:', done, '| не тронуты:', ', '.join(skip))
