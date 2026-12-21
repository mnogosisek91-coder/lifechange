#!/usr/bin/env python3
"""Обновляет метки ?v=... у файлов раздела «Гороскоп» (goroskop/) по их содержимому.
Запускать после ЛЮБОЙ правки в goroskop/*.js или goroskop/cities.json —
иначе service worker отдаст людям старую копию файла.
Запуск из корня репо:  python3 tools/bump_goroskop.py"""
import re, hashlib, os

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
g = os.path.join(root, 'goroskop')

def h(name):
    return hashlib.md5(open(os.path.join(g, name), 'rb').read()).hexdigest()[:8]

changed = []

# 1) cities.json → внутри app.js
app = os.path.join(g, 'app.js')
s = open(app, encoding='utf-8').read()
new = re.sub(r"cities\.json\?v=[0-9a-z]+", 'cities.json?v=' + h('cities.json'), s)
if new != s:
    open(app, 'w', encoding='utf-8').write(new); changed.append('cities.json')

# 2) скрипты → в goroskop/index.html
idx = os.path.join(g, 'index.html')
s = open(idx, encoding='utf-8').read()
def rep(m):
    name, old = m.group(1), m.group(2)
    v = h(name)
    if v != old: changed.append(name)
    return 'src="%s?v=%s"' % (name, v)
s = re.sub(r'src="([A-Za-z0-9_.]+\.js)\?v=([0-9a-z.]+)"', rep, s)
open(idx, 'w', encoding='utf-8').write(s)

# 3) фразы дня для строки гороскопа в приветствии на главной (js/lcGreet.js) — те же C.THEME, отдельным маленьким файлом
import json, subprocess, glob
th = subprocess.check_output(['node', '-e', "process.stdout.write(JSON.stringify(require('./goroskop/content.js').THEME))"], cwd=root)
name = 'assets/horo-th.%s.json' % hashlib.md5(th).hexdigest()[:8]
if not os.path.exists(os.path.join(root, name)):
    for f in glob.glob(os.path.join(root, 'assets', 'horo-th.*.json')): os.remove(f)
    open(os.path.join(root, name), 'wb').write(th); changed.append(name)
gr = os.path.join(root, 'js', 'lcGreet.js')
s = open(gr, encoding='utf-8').read()
new = re.sub(r"assets/horo-th\.[0-9a-z]+\.json", name, s)
if new != s:
    open(gr, 'w', encoding='utf-8').write(new); changed.append('js/lcGreet.js (теперь запусти tools/bump_versions.py)')
print('обновлено:', ', '.join(changed) if changed else 'ничего, всё актуально')
