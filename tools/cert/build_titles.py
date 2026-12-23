#!/usr/bin/env python3
"""Собирает assets/cert/titles.ХЕШ.json (названия всех челленджей на ru/uz/en) для страницы /sertifikat/.
Запускать после добавления или переименования челленджей. Нужен playwright. Запуск из корня репо: python3 tools/cert/build_titles.py"""
import json, os, re, glob, hashlib, threading, http.server, functools
from playwright.sync_api import sync_playwright
root = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Q, directory=root)); threading.Thread(target=srv.serve_forever, daemon=True).start()
with sync_playwright() as p:
    b = p.chromium.launch(); c = b.new_context(service_workers='block'); g = c.new_page(); c.route('**/*supabase.co/**', lambda r: r.abort())
    g.goto('http://127.0.0.1:%d/' % srv.server_port); g.wait_for_function('window.lcStagesReady && lcStagesReady() && window.__lcCert', timeout=60000)
    J = g.evaluate("""()=>{const o={},f=(l,e,k,t)=>{currentLang=l;window.UI_EN=e;return __lcCert.title(k,t)};
      Object.keys(CHALLENGES).filter(k=>!/^(r|w)\\d/.test(k)).forEach(k=>{o[k]=[f('ru',false,k),f('uz',false,k),f('ru',true,k)];if(!/s[23]_title$/.test(k))o[k+'*']=[f('ru',false,k,'k'),f('uz',false,k,'k'),f('ru',true,k,'k')]});return o}""")
    b.close()
bad = [k for k in J if not all(J[k])]; assert not bad, bad
data = json.dumps(J, ensure_ascii=False, separators=(',', ':')).encode(); fn = 'titles.%s.json' % hashlib.md5(data).hexdigest()[:8]
for f in glob.glob(os.path.join(root, 'assets/cert/titles.*.json')): os.remove(f)
open(os.path.join(root, 'assets/cert', fn), 'wb').write(data)
q = os.path.join(root, 'sertifikat/index.html'); s = open(q, encoding='utf-8').read()
s = re.sub(r"/assets/cert/(TITLES_FILE|titles\.[0-9a-f]+\.json)", '/assets/cert/' + fn, s); open(q, 'w', encoding='utf-8').write(s)
print(fn, len(J), len(data))
