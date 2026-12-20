// LifeChange · Гороскоп: статичные SEO-страницы 12 знаков (ru + uz) и записи в sitemap.xml.
// Запуск из корня репо: node tools/goroskop/gen_seo.js
// Тексты берутся из goroskop/content.js — правишь там, перезапускаешь скрипт.
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..', '..');
const C = require(path.join(ROOT, 'goroskop', 'content.js'));
const SITE = 'https://lifechange.uz';
const KEYS = ['aries', 'taurus', 'gemini', 'cancer', 'leo', 'virgo', 'libra', 'scorpio', 'sagittarius', 'capricorn', 'aquarius', 'pisces'];
const SLUG = ['oven', 'telec', 'bliznecy', 'rak', 'lev', 'deva', 'vesy', 'skorpion', 'strelec', 'kozerog', 'vodoley', 'ryby'];
const ELS = ['fire', 'earth', 'air', 'water'], MODES = ['cardinal', 'fixed', 'mutable'];
const GLYPH = '♈♉♊♋♌♍♎♏♐♑♒♓';
const el = (s) => ELS[s % 4], md = (s) => MODES[s % 3];
const esc = (x) => String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const comp = (a, b) => C.COMP[[el(a), el(b)].sort().join('-')];
const today = new Date(Date.now() + 5 * 3600e3).toISOString().slice(0, 10);

// версия content.js — как в goroskop/index.html, чтобы кэш service worker был общим
const hv = (fs.readFileSync(path.join(ROOT, 'goroskop', 'index.html'), 'utf8').match(/content\.js\?v=([0-9a-f]+)/) || [])[1] || '1';

const T = {
  ru: {
    lang: 'ru', home: 'Главная', hub: 'Гороскоп', other: 'O‘zbekcha',
    title: (n) => `${n} — гороскоп на сегодня, характер, камень и совместимость | LifeChange`,
    desc: (n, d, st) => `${n} (${d}): характер знака, суперсила и ловушка, камень ${st.toLowerCase()}, совместимость и совет дня. Позитивный гороскоп LifeChange — без «плохих дней».`,
    h1: (n) => `${n}: гороскоп и характер знака`,
    today: (n) => `Совет дня для знака ${n}`, task: 'Мини-задание', luck: 'Число дня',
    todayNote: 'Это общий совет для всех людей этого знака. Личный — с Луной и асцендентом — в разделе «Гороскоп».',
    char: 'Характер', power: 'Суперсила', trap: 'Ловушка', habit: 'Как тебе держать привычки', love: 'В отношениях',
    facts: 'Коротко о знаке', fD: 'Даты', fEl: 'Стихия', fMode: 'Крест', fPl: 'Планета', fSt: 'Камень', fCol: 'Цвет', fDay: 'Сильный день', fNum: 'Число', fStyle: 'Твой стиль',
    compat: 'Совместимость', best: 'Лучше всего ладит с', chs: 'Челленджи, которые подходят знаку',
    cta: 'Рассчитать свою натальную карту →', ctaNote: 'Бесплатно: асцендент, Луна, камень, дерево друидов, восточный год и совет на каждый день.',
    all: 'Все знаки зодиака',
    faqQ: [(n) => `Какие даты у знака ${n}?`, (n) => `Какой камень у знака ${n}?`, (n) => `С кем совместим ${n}?`],
  },
  uz: {
    lang: 'uz', home: 'Bosh sahifa', hub: 'Munajjimnoma', other: 'Русский',
    title: (n) => `${n} burji — bugungi munajjimnoma, xarakter, tosh va moslik | LifeChange`,
    desc: (n, d, st) => `${n} burji (${d}): xarakter, superkuch va tuzoq, tosh — ${st.toLowerCase()}, moslik va kun maslahati. LifeChange ijobiy munajjimnomasi — «yomon kun»larsiz.`,
    h1: (n) => `${n} burji: munajjimnoma va xarakter`,
    today: (n) => `${n} burji uchun kun maslahati`, task: 'Mini-topshiriq', luck: 'Kun raqami',
    todayNote: 'Bu burjdagi barcha odamlar uchun umumiy maslahat. Shaxsiysi — Oy va asendent bilan — «Munajjimnoma» bo‘limida.',
    char: 'Xarakter', power: 'Superkuch', trap: 'Tuzoq', habit: 'Odatlarni qanday saqlash kerak', love: 'Munosabatlarda',
    facts: 'Burj haqida qisqacha', fD: 'Sanalar', fEl: 'Unsur', fMode: 'Xoch', fPl: 'Sayyora', fSt: 'Tosh', fCol: 'Rang', fDay: 'Kuchli kun', fNum: 'Raqam', fStyle: 'Uslubing',
    compat: 'Moslik', best: 'Eng yaxshi chiqishadi', chs: 'Burjga mos chellenjlar',
    cta: 'Natal kartangni hisobla →', ctaNote: 'Bepul: asendent, Oy, tosh, druidlar daraxti, sharq yili va har kunlik maslahat.',
    all: 'Barcha burjlar',
    faqQ: [(n) => `${n} burji sanalari qanday?`, (n) => `${n} burjining toshi qaysi?`, (n) => `${n} kim bilan mos keladi?`],
  },
};

const url = (L, s) => `${SITE}${L === 'uz' ? '/uz' : ''}/goroskop/${SLUG[s]}/`;

function dailyStatic(s, n) { // как в скрипте страницы ниже
  const hs = 6;
  return { th: C.THEME[(n * 7 + s * 11 + hs * 3) % C.THEME.length], tk: C.TASK[(n * 13 + s * 5 + hs * 7) % C.TASK.length], num: ((n + s * 3 + hs) % 9) + 1 };
}

function page(L, s) {
  const t = T[L], I = L === 'uz' ? 1 : 0, S = C.SIGN[s], N = S.n[I], P = (x) => x[I];
  const n = Math.floor((Date.now() + 5 * 3600e3) / 86400e3), D = dailyStatic(s, n);
  const others = KEYS.map((_, j) => ({ j, c: comp(s, j) })).filter((x) => x.j !== s).sort((a, b) => b.c.s - a.c.s || a.j - b.j).slice(0, 3);
  const faqA = [`${N}: ${P(S.d)}.`, `${P(S.st)}. ${P(C.STONE[s])}`, `${others.map((x) => C.SIGN[x.j].n[I]).join(', ')}. ${P(comp(s, others[0].j).t)}`];
  const ld = [
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.home, item: SITE + '/' },
      { '@type': 'ListItem', position: 2, name: t.hub, item: `${SITE}/goroskop/?lang=${L}` },
      { '@type': 'ListItem', position: 3, name: N, item: url(L, s) }] },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: t.faqQ.map((q, i) => ({ '@type': 'Question', name: q(N), acceptedAnswer: { '@type': 'Answer', text: faqA[i] } })) },
  ];
  const chs = S.ch.filter((k) => C.CH[k]).map((k) => `<a href="/?ch=${k}&lang=${L}">${esc(P(C.CH[k]))}</a>`).join('');
  const signs = KEYS.map((_, j) => j === s ? `<span class="on">${GLYPH[j]} ${esc(C.SIGN[j].n[I])}</span>` : `<a href="${url(L, j)}">${GLYPH[j]} ${esc(C.SIGN[j].n[I])}</a>`).join('');
  const other = L === 'uz' ? 'ru' : 'uz';
  return `<!DOCTYPE html>
<html lang="${L}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(t.title(N))}</title>
<meta name="description" content="${esc(t.desc(N, P(S.d), P(S.st)))}">
<link rel="canonical" href="${url(L, s)}">
<link rel="alternate" hreflang="ru" href="${url('ru', s)}">
<link rel="alternate" hreflang="uz" href="${url('uz', s)}">
<link rel="alternate" hreflang="x-default" href="${url('ru', s)}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="LifeChange">
<meta property="og:locale" content="${L === 'uz' ? 'uz_UZ' : 'ru_RU'}">
<meta property="og:url" content="${url(L, s)}">
<meta property="og:title" content="${esc(t.title(N))}">
<meta property="og:description" content="${esc(t.desc(N, P(S.d), P(S.st)))}">
<meta property="og:image" content="${SITE}/goroskop/i/${KEYS[s]}.webp">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0b1020">
<link rel="icon" href="/icon-192.png">
${ld.map((x) => `<script type="application/ld+json">${JSON.stringify(x)}</script>`).join('\n')}
<style>*{box-sizing:border-box}body{margin:0;background:#0b1020 url(/goroskop/i/page-bg.webp) center top/cover fixed;color:#e5e7eb;font:16px/1.6 Inter,system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif}
a{color:#fcd34d}.wrap{max-width:820px;margin:0 auto;padding:0 18px}
header{position:sticky;top:0;background:rgba(11,16,32,.92);backdrop-filter:blur(8px);border-bottom:1px solid #2a2350;z-index:5}
header .wrap{display:flex;align-items:center;justify-content:space-between;height:58px}
.logo{display:flex;align-items:center;gap:8px;font-weight:800;font-size:20px;color:#fff;text-decoration:none}.logo b{color:#fbbf24}
.lang{font-size:14px;text-decoration:none;border:1px solid #3b3366;border-radius:10px;padding:5px 10px;color:#e9d5ff}
.crumbs{font-size:13px;color:#a5a0c8;margin:18px 0 6px}.crumbs a{color:#a5a0c8;text-decoration:none}
.hero{display:flex;gap:18px;align-items:center;margin:8px 0 6px}.hero img{width:120px;height:120px;flex:none;filter:drop-shadow(0 6px 18px rgba(251,191,36,.35))}
h1{font-size:30px;line-height:1.2;margin:0 0 6px;color:#fff}h2{font-size:21px;margin:28px 0 10px;color:#fde68a}
.lead{font-size:17px;color:#ddd6fe;margin:0}.dates{color:#fcd34d;font-weight:600}
.card{background:rgba(20,16,48,.82);border:1px solid #3b3366;border-radius:16px;padding:16px 18px;margin:10px 0}
.card b{color:#fff}.day{border-color:#a16207;background:rgba(48,32,8,.8)}.day small{color:#d6c7a1}
.facts{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:8px}.facts div{background:rgba(20,16,48,.82);border:1px solid #3b3366;border-radius:12px;padding:9px 12px}.facts small{display:block;color:#a5a0c8;font-size:12px}
.btn{display:inline-block;background:linear-gradient(135deg,#f59e0b,#fbbf24);color:#1f1300;text-decoration:none;font-weight:800;border-radius:14px;padding:14px 26px;font-size:17px;box-shadow:0 8px 24px rgba(251,191,36,.3)}
.cta{text-align:center;margin:28px 0}.note{font-size:14px;color:#a5a0c8}
.links a{display:block;margin:6px 0}
.signs{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}.signs a,.signs span{display:block;text-decoration:none;color:#e5e7eb;background:rgba(20,16,48,.82);border:1px solid #3b3366;border-radius:12px;padding:9px 12px}.signs .on{border-color:#fbbf24;color:#fde68a}
.motto{text-align:center;color:#fcd34d;font-style:italic;margin:26px 0 0}
footer{border-top:1px solid #2a2350;margin-top:40px;padding:22px 0 40px;font-size:14px;color:#a5a0c8;background:rgba(11,16,32,.9)}footer a{margin-right:14px;display:inline-block;white-space:nowrap}
@media(max-width:560px){h1{font-size:24px}.hero img{width:88px;height:88px}}</style>
</head>
<body>
<header><div class="wrap"><a class="logo" href="/"><svg width="28" height="28" viewBox="0 0 100 100" aria-hidden="true"><path d="M93.6 28.6A46 46 0 1 1 67.2 14.6" fill="none" stroke="#818cf8" stroke-width="7" stroke-linecap="round"/><rect x="37" y="62" width="13" height="24" rx="6.5" fill="#a5b4fc" opacity=".75"/><rect x="56" y="42" width="13" height="44" rx="6.5" fill="#a5b4fc"/><rect x="75" y="12" width="13" height="74" rx="6.5" fill="#fbbf24"/></svg><span>Life<b>Change</b></span></a><a class="lang" href="${url(other, s)}" hreflang="${other}">${t.other}</a></div></header>
<main class="wrap">
<nav class="crumbs"><a href="${SITE}/">${t.home}</a> › <a href="/goroskop/?lang=${L}">${t.hub}</a> › ${esc(N)}</nav>
<div class="hero"><img src="/goroskop/i/${KEYS[s]}.webp" alt="${esc(N)} ${GLYPH[s]}" width="120" height="120"><div><h1>${esc(t.h1(N))}</h1><p class="dates">${GLYPH[s]} ${esc(P(S.d))}</p></div></div>
<p class="lead">${esc(P(S.about))}</p>

<h2>${esc(t.today(N))}</h2>
<div class="card day" id="day" data-s="${s}"><b id="dTh">${esc(P(D.th))}</b><p><b>${t.task}:</b> <span id="dTk">${esc(P(D.tk))}</span><br><b>${t.luck}:</b> <span id="dNum">${D.num}</span></p><small>${esc(t.todayNote)}</small></div>

<h2>${t.char}</h2>
<div class="card"><b>${t.power}:</b> ${esc(P(S.power))}</div>
<div class="card"><b>${t.trap}:</b> ${esc(P(S.trap))}</div>
<div class="card"><b>${t.habit}:</b> ${esc(P(S.habit))}</div>
<div class="card"><b>${t.love}:</b> ${esc(P(S.love))}</div>

<h2>${t.facts}</h2>
<div class="facts"><div><small>${t.fD}</small>${esc(P(S.d))}</div><div><small>${t.fEl}</small>${esc(P(C.EL[el(s)]))}</div><div><small>${t.fMode}</small>${esc(P(C.MODE[md(s)]).split(':')[0])}</div><div><small>${t.fPl}</small>${esc(P(C.PL[S.pl]))}</div><div><small>${t.fSt}</small>${esc(P(S.st))}</div><div><small>${t.fCol}</small>${esc(P(S.col))}</div><div><small>${t.fDay}</small>${esc(P(S.day))}</div><div><small>${t.fNum}</small>${S.num}</div><div><small>${t.fStyle}</small>${esc(P(S.style))}</div></div>
<div class="card">${esc(P(C.ELD[el(s)]))} ${esc(P(C.STONE[s]))}</div>

<h2>${t.compat}</h2>
<div class="card"><b>${t.best}:</b> ${others.map((x) => `<a href="${url(L, x.j)}">${esc(C.SIGN[x.j].n[I])}</a> (${x.c.s}%)`).join(', ')}<p>${esc(P(comp(s, others[0].j).t))}</p></div>

${chs ? `<h2>${t.chs}</h2><div class="card links">${chs}</div>` : ''}

<div class="cta"><a class="btn" href="/goroskop/?lang=${L}">${t.cta}</a><p class="note">${esc(t.ctaNote)}</p></div>

<h2>${t.all}</h2>
<div class="signs">${signs}</div>
<p class="motto">${esc(P(C.MOTTO))}</p>
</main>
<footer><div class="wrap"><a href="/goroskop/?lang=${L}">${t.hub}</a><a href="https://lifechange.uz/challenges/">Challenges</a><a href="https://t.me/lifechange_discipline" rel="noopener">Telegram</a><a href="https://www.instagram.com/lifechange.uz/" rel="noopener">Instagram</a><a href="https://www.youtube.com/@lifechange_uz" rel="noopener">YouTube</a><p>LifeChange — ${L === 'uz' ? 'intizom va foydali odatlar platformasi' : 'платформа дисциплины и полезных привычек'}.</p></div></footer>
<script src="/goroskop/content.js?v=${hv}" defer></script>
<script>addEventListener('DOMContentLoaded',function(){try{var C=window.HC;if(!C)return;var s=+document.getElementById('day').dataset.s,I=${I},n=Math.floor((Date.now()+18e6)/864e5),h=6;
document.getElementById('dTh').textContent=C.THEME[(n*7+s*11+h*3)%C.THEME.length][I];document.getElementById('dTk').textContent=C.TASK[(n*13+s*5+h*7)%C.TASK.length][I];document.getElementById('dNum').textContent=((n+s*3+h)%9)+1;}catch(e){}});</script>
</body>
</html>
`;
}

for (const L of ['ru', 'uz']) for (let s = 0; s < 12; s++) {
  const dir = path.join(ROOT, L === 'uz' ? 'uz' : '', 'goroskop', SLUG[s]);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), page(L, s));
}

// sitemap: убрать старые записи гороскопа и добавить свежие
const smp = path.join(ROOT, 'sitemap.xml');
let sm = fs.readFileSync(smp, 'utf8').split('\n').filter((l) => !l.includes('/goroskop/')).join('\n');
const alt = (s) => `<xhtml:link rel="alternate" hreflang="ru" href="${url('ru', s)}"/><xhtml:link rel="alternate" hreflang="uz" href="${url('uz', s)}"/>`;
let add = `  <url><loc>${SITE}/goroskop/</loc><lastmod>${today}</lastmod></url>\n`;
for (let s = 0; s < 12; s++) for (const L of ['ru', 'uz']) add += `  <url><loc>${url(L, s)}</loc><lastmod>${today}</lastmod>${alt(s)}</url>\n`;
sm = sm.replace('</urlset>', add + '</urlset>');
fs.writeFileSync(smp, sm);
console.log('ok: 24 страницы, sitemap +25, content.js v=' + hv);
