# -*- coding: utf-8 -*-
# Ситуационные картинки перекрёстков. Очерёдность считается по правилам ПДД РУз:
#  п. 104 — со второстепенной уступают главной; п. 105 — на равнозначных уступают тому, кто справа,
#  трамвай имеет преимущество; п. 106–107 — при повороте налево уступают встречным прямо и направо;
#  п. 99–103 — на регулируемом при зелёном поворачивающий налево уступает встречным.
import json, random, itertools
Q = []
R = random.Random(2026)
RIGHT = {'s': 'e', 'w': 's', 'n': 'w', 'e': 'n'}
OPP = {'s': 'n', 'n': 's', 'e': 'w', 'w': 'e'}
LEFT = {k: OPP[v] for k, v in RIGHT.items()}
MV_RU = {'s': 'прямо', 'r': 'направо', 'l': 'налево'}

def exit_of(d, m): return {'s': OPP[d], 'r': RIGHT[d], 'l': LEFT[d]}[m]

def conflict(a, b):
    if OPP[a['d']] == b['d']:
        return (a['m'] == 'l') != (b['m'] == 'l')
    if RIGHT[a['d']] == b['d']: P, Qq = a, b
    elif RIGHT[b['d']] == a['d']: P, Qq = b, a
    else: return False
    return P['m'] != 'r' and (Qq['m'] in 'sl' or (Qq['m'] == 'r' and P['m'] == 's'))

def winner(a, b, mode, main):
    """Возвращает (кто проезжает первым, ключ правила)."""
    if mode == 'main':
        am, bm = a['d'] in main, b['d'] in main
        if am != bm: return (a if am else b), 'main'
    if mode == 'equal':
        if a.get('t') == 'tram' and b.get('t') != 'tram': return a, 'tram'
        if b.get('t') == 'tram' and a.get('t') != 'tram': return b, 'tram'
    if OPP[a['d']] == b['d']:
        return (b if a['m'] == 'l' else a), 'left'
    return (b if RIGHT[a['d']] == b['d'] else a), 'right'

def solve(cars, mode, main=''):
    rem = list(cars); order = []; rel = []
    for a, b in itertools.combinations(cars, 2):
        if conflict(a, b):
            w, why = winner(a, b, mode, main); l = b if w is a else a
            rel.append((l['l'], w['l'], why))
    while rem:
        free = [v for v in rem if not any(u is not v and conflict(v, u) and winner(v, u, mode, main)[0] is u for u in rem)]
        if not free: return None, rel
        order.append(sorted(x['l'] for x in free)); rem = [v for v in rem if v not in free]
    return order, rel

def fmt(order, uz=False):
    j = ' va ' if uz else ' и '
    return ' → '.join((', '.join(g[:-1]) + j + g[-1]) if len(g) > 1 else g[0] for g in order)

WHY = {
 'right': ('{a} уступает {b}: на равнозначном перекрёстке уступают помехе справа.', "{a} {b}ga yo'l beradi: teng ahamiyatli chorrahada o'ng tomondagiga yo'l beriladi."),
 'left':  ('{a} уступает {b}: при повороте налево уступают встречным, едущим прямо или направо.', "{a} {b}ga yo'l beradi: chapga burilishda to'g'riga yoki o'ngga ketayotgan qarama-qarshi transportga yo'l beriladi."),
 'main':  ('{a} уступает {b}: {b} едет по главной дороге.', "{a} {b}ga yo'l beradi: {b} asosiy yo'lda ketmoqda."),
 'tram':  ('{a} уступает трамваю {b}: на равнозначном перекрёстке трамвай имеет преимущество.', "{a} {b} tramvayga yo'l beradi: teng ahamiyatli chorrahada tramvay imtiyozga ega."),
}
REF = {'equal': 'п. 105–107', 'main': 'п. 104–107', 'lights': 'п. 99–103'}

def explain(order, rel, mode):
    ru, uz = [], []
    for a, b, why in rel:
        ru.append(WHY[why][0].format(a=a, b=b)); uz.append(WHY[why][1].format(a=a, b=b))
    if mode == 'lights':
        ru.insert(0, 'Обоим горит зелёный.'); uz.insert(0, 'Ikkalasiga ham yashil yonmoqda.')
    if not rel:
        ru.append('Их пути не пересекаются, поэтому они могут проехать одновременно.'); uz.append("Ularning yo'llari kesishmaydi, shuning uchun bir vaqtda o'tishlari mumkin.")
    ru.append('Порядок: ' + fmt(order) + '.'); uz.append('Tartib: ' + fmt(order, True) + '.')
    return ' '.join(ru), ' '.join(uz)

def distractors(letters, correct, n=3):
    out = set(); target = fmt(correct)
    perms = list(itertools.permutations(letters)); R.shuffle(perms)
    cands = [fmt([[x] for x in p]) for p in perms]
    if len(letters) == 3:
        for p in perms:
            cands.append(fmt([sorted(p[:2]), [p[2]]])); cands.append(fmt([[p[0]], sorted(p[1:])]))
    R.shuffle(cands)
    for c in cands:
        if c != target and c not in out: out.add(c)
        if len(out) >= n: break
    return list(out)

seen = set()
def emit(spec, cars, mode, main=''):
    order, rel = solve(cars, mode, main)
    if order is None: return False
    key = json.dumps(spec, sort_keys=True)
    if key in seen: return False
    seen.add(key)
    img = 'x:' + json.dumps(spec, separators=(',', ':'))
    letters = [c['l'] for c in cars]
    er, eu = explain(order, rel, mode)
    pre = {'equal': ('Нерегулируемый перекрёсток, знаков приоритета нет. ', "Tartibga solinmaydigan chorraha, imtiyoz belgilari yo'q. "),
           'main': ('', ''), 'lights': ('Обоим горит зелёный. ', 'Ikkalasiga ham yashil yonmoqda. ')}[mode]
    if len(cars) == 2:
        if len(order) == 1:
            opts = [(letters[0], letters[0]), (letters[1], letters[1]), ('Одновременно', 'Bir vaqtda')]; c = 2
        else:
            first = order[0][0]
            opts = [(letters[0], letters[0]), (letters[1], letters[1]), ('Одновременно', 'Bir vaqtda')]; c = letters.index(first)
        Q.append(('inter', pre[0]+'Кто проедет перекрёсток первым?', pre[1]+"Chorrahadan kim birinchi o'tadi?", opts, c, er, eu, img, REF[mode]))
    else:
        ds = distractors(letters, order)
        allo = [fmt(order)] + ds; R.shuffle(allo)
        to_uz = lambda s: s.replace(' и ', ' va ')
        Q.append(('inter', pre[0]+'В каком порядке проедут перекрёсток?', pre[1]+"Chorrahadan qanday tartibda o'tiladi?",
                  [(x, to_uz(x)) for x in allo], allo.index(fmt(order)), er, eu, img, REF[mode]))
        # кому уступает выбранная машина
        x = R.choice(letters)
        ys = sorted(set(b for a, b, _ in rel if a == x))
        others = [l for l in letters if l != x]
        variants = ['Никому'] + others + [' и '.join(others)]
        corr = 'Никому' if not ys else ' и '.join(ys)
        if corr not in variants: variants.append(corr)
        R.shuffle(variants); variants = sorted(set(variants), key=variants.index)
        if len(variants) > 4:
            keep = [corr] + [v for v in variants if v != corr][:3]; R.shuffle(keep); variants = keep
        uzv = lambda s: 'Hech kimga' if s == 'Никому' else s.replace(' и ', ' va ')
        tr = any(c.get('t') == 'tram' and c['l'] == x for c in cars)
        Q.append(('inter', pre[0] + (f'Кому должен уступить дорогу трамвай {x}?' if tr else f'Кому должен уступить дорогу автомобиль {x}?'),
                  pre[1] + (f"{x} tramvayi kimga yo'l berishi kerak?" if tr else f"{x} avtomobili kimga yo'l berishi kerak?"),
                  [(v, uzv(v)) for v in variants], variants.index(corr), er, eu, img, REF[mode]))
    return True

LET = 'ABCD'
def gen(mode, arms, n, count, tram=False, tries=4000):
    made = 0
    for _ in range(tries):
        if made >= count: break
        ds = R.sample(list(arms), n)
        cars = []
        for i, d in enumerate(ds):
            ms = [m for m in 'srl' if exit_of(d, m) in arms]
            cars.append({'d': d, 'm': R.choice(ms), 'l': LET[i]})
        spec = {'arms': arms, 'cars': cars}
        main = ''
        if tram:
            axis = R.choice(['ns', 'ew'])
            tc = [c for c in cars if c['d'] in axis]
            if not tc or set(axis) - set(arms): continue
            tc[0]['t'] = 'tram'; tc[0]['m'] = 's'
            if exit_of(tc[0]['d'], 's') not in arms: continue
            spec['tram'] = axis
        if mode == 'main':
            axes = [a for a in ('ns', 'ew') if set(a) <= set(arms)]
            main = R.choice(axes)
            sec = R.choice(['2.4', '2.4', '2.5'])
            spec['signs'] = [{'d': d, 'id': ('2.1' if d in main else sec)} for d in arms]
        if mode == 'lights':
            axis = R.choice(['ns', 'ew'])
            if set(axis) - set(arms): continue
            spec['tl'] = [{'d': d, 'c': ('g' if d in axis else 'r')} for d in arms]
            if any(c['d'] not in axis for c in cars): continue
        # чтобы вопрос был содержательным — хотя бы один конфликт
        if not any(conflict(a, b) for a, b in itertools.combinations(cars, 2)) and R.random() < .8: continue
        if emit(spec, cars, mode, main): made += 1
    return made

gen('equal', 'nesw', 2, 14)
gen('equal', 'nesw', 3, 22)
gen('equal', 'esw', 2, 6); gen('equal', 'nsw', 2, 6); gen('equal', 'nes', 3, 6); gen('equal', 'new', 3, 6)
gen('main', 'nesw', 2, 14)
gen('main', 'nesw', 3, 22)
gen('main', 'esw', 3, 8); gen('main', 'nes', 3, 8); gen('main', 'new', 2, 6)
gen('equal', 'nesw', 2, 6, tram=True)
gen('equal', 'nesw', 3, 8, tram=True)
gen('lights', 'nesw', 2, 10)

# ── вручную: пешеходы и регулируемые перекрёстки ──
def hand(spec, ru, uz, a, c, er, eu, ref):
    Q.append(('inter', ru, uz, a, c, er, eu, 'x:' + json.dumps(spec, separators=(',', ':')), ref))
TLG = lambda ax: [{'d': d, 'c': ('g' if d in ax else 'r')} for d in 'nesw']
hand({'arms': 'nesw', 'cars': [{'d': 's', 'm': 'r', 'l': 'A'}], 'tl': TLG('ns'), 'zebra': 'e', 'peds': [{'d': 'e', 'x': 135}]},
     'Автомобиль A поворачивает направо на зелёный. По переходу идёт пешеход. Как поступить?', "A avtomobili yashilda o'ngga burilmoqda. O'tish joyidan piyoda o'tmoqda. Qanday harakat qilish kerak?",
     [('Пропустить пешехода', "Piyodani o'tkazib yuborish"), ('Проехать перед ним: у меня зелёный', "Uning oldidan o'tish: menga yashil"), ('Посигналить', 'Signal chalish')], 0,
     'При повороте водитель уступает пешеходам, переходящим проезжую часть, на которую он поворачивает, даже на зелёный.', "Burilishda haydovchi o'zi burilayotgan qatnov qismini kesib o'tayotgan piyodalarga, yashilda ham, yo'l beradi.", 'п. 96')
hand({'arms': 'nesw', 'cars': [{'d': 's', 'm': 'l', 'l': 'A'}], 'tl': TLG('ns'), 'zebra': 'w', 'peds': [{'d': 'w', 'x': 105}]},
     'Автомобиль A поворачивает налево на зелёный, встречных нет. На переходе пешеход. Что делать?', "A avtomobili yashilda chapga burilmoqda, qarama-qarshi transport yo'q. O'tish joyida piyoda. Nima qilish kerak?",
     [('Пропустить пешехода', "Piyodani o'tkazib yuborish"), ('Ехать: пешеход на красный', 'Yurish: piyodaga qizil'), ('Объехать пешехода', "Piyodani aylanib o'tish")], 0,
     'Поворачивающий водитель уступает пешеходам на пересекаемой проезжей части.', "Burilayotgan haydovchi kesib o'tiladigan qatnov qismidagi piyodalarga yo'l beradi.", 'п. 96')
hand({'arms': 'nesw', 'cars': [{'d': 's', 'm': 's', 'l': 'A'}], 'tl': [{'d': d, 'c': 'r'} for d in 'nesw'], 'zebra': 'n', 'peds': [{'d': 'n', 'x': 110}]},
     'Всем направлениям горит красный. Может ли автомобиль A ехать прямо?', "Barcha yo'nalishlarga qizil yonmoqda. A avtomobili to'g'riga yura oladimi?",
     [('Нет, ждать зелёного', "Yo'q, yashilni kutish"), ('Да, если машин нет', "Ha, mashina bo'lmasa"), ('Да, медленно', 'Ha, sekin')], 0,
     'Красный сигнал запрещает движение независимо от обстановки на перекрёстке.', "Qizil signal chorrahadagi vaziyatdan qat'i nazar harakatni taqiqlaydi.", 'п. 31')
hand({'arms': 'nesw', 'cars': [{'d': 's', 'm': 's', 'l': 'A'}, {'d': 'e', 'm': 's', 'l': 'B'}], 'tl': [{'d': 's', 'c': 'g'}, {'d': 'n', 'c': 'g'}, {'d': 'e', 'c': 'r'}, {'d': 'w', 'c': 'r'}]},
     'Автомобилю B горит красный, A — зелёный. Кто едет?', "B avtomobiliga qizil, A ga yashil yonmoqda. Kim yuradi?",
     [('A', 'A'), ('B: он справа от A', "B: u A dan o'ngda"), ('Оба', 'Ikkalasi')], 0,
     'На регулируемом перекрёстке очерёдность определяют сигналы светофора, правило «помехи справа» не действует.', "Tartibga solinadigan chorrahada navbatni svetofor signallari belgilaydi, «o'ngdagi xalaqit» qoidasi amal qilmaydi.", 'п. 98–99')
hand({'arms': 'nesw', 'cars': [{'d': 's', 'm': 's', 'l': 'A'}, {'d': 'e', 'm': 's', 'l': 'B'}], 'tl': [{'d': d, 'c': 'y'} for d in 'nesw']},
     'Светофоры мигают жёлтым. Кто проедет первым?', "Svetoforlar sariq miltillamoqda. Kim birinchi o'tadi?",
     [('A', 'A'), ('B', 'B'), ('Одновременно', 'Bir vaqtda')], 1,
     'Мигающий жёлтый — перекрёсток нерегулируемый. Знаков нет, значит дороги равнозначные: A уступает B, который справа.', "Miltillovchi sariq — chorraha tartibga solinmaydi. Belgilar yo'q, demak yo'llar teng: A o'ngdagi B ga yo'l beradi.", 'п. 98, 105')
hand({'arms': 'nesw', 'cars': [{'d': 's', 'm': 's', 'l': 'A'}, {'d': 'w', 'm': 's', 'l': 'B'}], 'signs': [{'d': 's', 'id': '2.4'}, {'d': 'n', 'id': '2.4'}, {'d': 'e', 'id': '2.1'}, {'d': 'w', 'id': '2.1'}], 'tl': []},
     'Кто проедет первым, если B слева от A?', "B A dan chapda bo'lsa, kim birinchi o'tadi?",
     [('A: B слева', 'A: B chapda'), ('B: он на главной дороге', "B: u asosiy yo'lda"), ('Одновременно', 'Bir vaqtda')], 1,
     'Со второстепенной дороги уступают ТС на главной независимо от направления их движения. Правило «помехи справа» здесь не главное.', "Ikkinchi darajali yo'ldan asosiy yo'ldagi TVga ularning harakat yo'nalishidan qat'i nazar yo'l beriladi.", 'п. 104')
