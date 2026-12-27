#!/usr/bin/env python3
"""Ставит счётчик Метрики (js/lcSeo.js) на SEO-страницы, гороскоп и автотест. Повторный запуск безопасен.
Запускать после новых SEO-страниц, после gen_seo.js / seo_pages.py и после правки js/lcSeo.js."""
import re, glob, hashlib, os
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
v = hashlib.md5(open('js/lcSeo.js', 'rb').read()).hexdigest()[:8]
tag = '<script src="/js/lcSeo.js?v=%s" defer></script>' % v
pages = []
for sec in ('challenges', 'goroskop', 'ielts', 'sat', 'milliy-sertifikat', 'psiholog', 'avtotest', 'chto-takoe-chellendzh', 'chellenj-nima'):
    for root in (sec, 'uz/' + sec):
        pages += glob.glob(root + '/**/index.html', recursive=True)
n = 0
for p in sorted(set(pages)):
    s = open(p, encoding='utf-8', newline='').read()
    t = re.sub(r'<script src="/js/lcSeo\.js[^>]*></script>\n?', '', s)
    assert t.count('</head>') == 1, p
    t = t.replace('</head>', tag + '\n</head>')
    if t != s: open(p, 'w', encoding='utf-8', newline='').write(t); n += 1
print('страниц:', len(set(pages)), 'изменено:', n)
