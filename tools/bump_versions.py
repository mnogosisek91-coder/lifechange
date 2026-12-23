#!/usr/bin/env python3
"""Обновляет метки ?v=... у файлов js/*.js в index.html по их содержимому.
Запускать после ЛЮБОЙ правки файла в js/ — иначе service worker отдаст людям старую копию.
Запуск из корня репо:  python3 tools/bump_versions.py"""
import re, hashlib, os
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
p = os.path.join(root, 'index.html')
s = open(p, encoding='utf-8').read()
changed = []
def rep(m):
    name, old = m.group(1), m.group(2)
    body = open(os.path.join(root, 'js', name + '.js'), encoding='utf-8').read()
    new = hashlib.md5(body.encode()).hexdigest()[:8]
    if new != old: changed.append(name)
    return 'src="js/%s.js?v=%s"' % (name, new)
s = re.sub(r'src="js/([A-Za-z0-9_]+)\.js\?v=([0-9a-f]+)"', rep, s)
open(p, 'w', encoding='utf-8').write(s)
# страница проверки сертификата использует ту же рисовалку
q = os.path.join(root, 'sertifikat', 'index.html')
if os.path.exists(q):
    t = open(q, encoding='utf-8').read()
    t = re.sub(r'src="/js/([A-Za-z0-9_]+)\.js\?v=([0-9a-f]+)"', lambda m: rep(m).replace('src="js/', 'src="/js/'), t)
    open(q, 'w', encoding='utf-8').write(t)
print('обновлено:', ', '.join(changed) if changed else 'ничего, всё актуально')
