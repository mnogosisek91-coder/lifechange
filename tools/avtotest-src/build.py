# -*- coding: utf-8 -*-
# Собирает базу вопросов в JSON-файлы по темам: avtotest/app/q/<тема>.json + index.json
import json, os, random, sys
sys.path.insert(0, os.path.dirname(__file__))
from signs import S, GROUP
import q1, q2, q3, q4, q5, q6, q7, q8, scenes

OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'avtotest', 'app', 'q')
TOPICS = [
 ('signs', 'Дорожные знаки', "Yo'l belgilari"),
 ('lights', 'Светофор и регулировщик', 'Svetofor va tartibga soluvchi'),
 ('marks', 'Разметка', 'Yo\'l chiziqlari'),
 ('speed', 'Скорость и дистанция', 'Tezlik va masofa'),
 ('pass', 'Обгон', "Quvib o'tish"),
 ('stop', 'Остановка и стоянка', "To'xtash va to'xtab turish"),
 ('cross', 'Перекрёстки и манёвры', 'Chorrahalar va manyovrlar'),
 ('inter', 'Ситуации на перекрёстках (картинки)', "Chorrahalardagi vaziyatlar (rasmlar)"),
 ('rail', 'Пешеходы, переезды, магистрали', "Piyodalar, kesishmalar, magistrallar"),
 ('tow', 'Свет, сигналы, буксировка, перевозки', "Yorug'lik, signallar, shatakka olish, tashish"),
 ('duty', 'Обязанности водителя', 'Haydovchining majburiyatlari'),
 ('tech', 'Техническое состояние', 'Texnik holat'),
 ('aid', 'Первая помощь', 'Birinchi yordam'),
]
rnd = random.Random(42)
data = {t[0]: [] for t in TOPICS}
def add(topic, ru, uz, a, c, er, eu, img=None, ref=None):
    assert 0 <= c < len(a) and len(a) >= 2, ru
    data[topic].append({'q': [ru, uz], 'a': [[x[0], x[1]] for x in a], 'c': c, 'e': [er, eu], 'img': img, 'ref': ref})

for mod in (q1, q2, q3, q4, q5, q6, q7, q8, scenes):
    for t, ru, uz, a, c, er, eu, img, ref in mod.Q:
        add(t, ru, uz, a, c, er, eu, img, ref)

# ── знаки: три вида вопросов на каждый знак ──
byg = {}
for sid, (g, nru, nuz) in S.items(): byg.setdefault(g, []).append(sid)
for sid, (g, nru, nuz) in S.items():
    others = [x for x in byg[g] if x != sid]; rnd.shuffle(others); oth = others[:3]
    # 1) что означает
    opts = [sid] + oth; rnd.shuffle(opts)
    add('signs', 'Что означает этот знак?', 'Bu belgi nimani bildiradi?', [(S[x][1], S[x][2]) for x in opts], opts.index(sid),
        f'Это знак {sid} «{nru}». Группа: {GROUP[g][0].lower()}.', f"Bu {sid} «{nuz}» belgisi. Guruhi: {GROUP[g][1].lower()}.", f'sign:{sid}', 'Прил. 1')
    # 2) какой знак означает …
    opts = [sid] + oth[:2]; rnd.shuffle(opts)
    add('signs', f'Какой знак называется «{nru}»?', f"Qaysi belgi «{nuz}» deb ataladi?", [(f'sign:{x}', f'sign:{x}') for x in opts], opts.index(sid),
        f'Знак {sid} «{nru}».', f"{sid} «{nuz}» belgisi.", None, 'Прил. 1')
    # 3) к какой группе относится
    gs = list(GROUP); gs.remove(g); rnd.shuffle(gs); og = [g] + gs[:2]; rnd.shuffle(og)
    add('signs', 'К какой группе относится этот знак?', 'Bu belgi qaysi guruhga kiradi?', [GROUP[x] for x in og], og.index(g),
        f'Знак {sid} «{nru}» — {GROUP[g][0].lower()}.', f"{sid} «{nuz}» belgisi — {GROUP[g][1].lower()}.", f'sign:{sid}', 'Прил. 1')
    # 4) какой из знаков относится к группе
    pool = [x for x in S if S[x][0] != g]; rnd.shuffle(pool)
    d1 = pool[0]; d2 = next(x for x in pool[1:] if S[x][0] != S[d1][0])
    opts = [sid, d1, d2]; rnd.shuffle(opts)
    add('signs', f'Какой из этих знаков относится к группе «{GROUP[g][0]}»?', f"Bu belgilardan qaysi biri «{GROUP[g][1]}» guruhiga kiradi?", [(f'sign:{x}', f'sign:{x}') for x in opts], opts.index(sid),
        f'Знак {sid} «{nru}» — {GROUP[g][0].lower()}.', f"{sid} «{nuz}» belgisi — {GROUP[g][1].lower()}.", None, 'Прил. 1')

os.makedirs(OUT, exist_ok=True)
idx = {'v': 1, 'topics': []}
n = 0
for tid, tru, tuz in TOPICS:
    arr = data[tid]
    for i, x in enumerate(arr): x['id'] = f'{tid}-{i+1}'
    json.dump(arr, open(f'{OUT}/{tid}.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    idx['topics'].append({'id': tid, 'name': [tru, tuz], 'n': len(arr)})
    n += len(arr)
idx['total'] = n
json.dump(idx, open(f'{OUT}/index.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
import hashlib, re
h = hashlib.md5(b''.join(open(f'{OUT}/{x}','rb').read() for x in sorted(os.listdir(OUT)))).hexdigest()[:10]
APP = os.path.join(os.path.dirname(OUT), 'index.html')
if os.path.exists(APP):
    a = open(APP, encoding='utf-8').read(); a2 = re.sub(r"const DATA_V = '[^']*';", f"const DATA_V = '{h}';", a); open(APP, 'w', encoding='utf-8').write(a2)
print('data v', h)
print('total', n, {t['id']: t['n'] for t in idx['topics']})
