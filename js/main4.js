
// ===================== Сезонные темы (включаются сами по датам) =====================
// Чтобы добавить праздник: допиши объект в SEASONS. Проверка вручную: ?season=halloween, выключить: ?season=off
(function(){
  const SVG = {
    pumpkin: '<svg viewBox="0 0 64 58" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="pg" cx="50%" cy="40%" r="65%"><stop offset="0" stop-color="#fdba74"/><stop offset=".55" stop-color="#f97316"/><stop offset="1" stop-color="#9a3412"/></radialGradient><radialGradient id="pf" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fef08a"/><stop offset="1" stop-color="#f59e0b"/></radialGradient></defs>'
      + '<path d="M30 12 C28 6 31 3 36 2 C35 6 36 9 36 12Z" fill="#4d7c0f"/>'
      + '<ellipse cx="18" cy="35" rx="15" ry="19" fill="url(#pg)"/><ellipse cx="46" cy="35" rx="15" ry="19" fill="url(#pg)"/><ellipse cx="32" cy="35" rx="17" ry="21" fill="url(#pg)"/>'
      + '<path d="M32 16 C30 28 30 42 32 55" stroke="#9a3412" stroke-width="1.2" fill="none" opacity=".5"/>'
      + '<path d="M20 28 L28 31 L20 36Z M44 28 L36 31 L44 36Z" fill="url(#pf)"/>'
      + '<path d="M32 36 L29 41 L35 41Z" fill="url(#pf)"/>'
      + '<path d="M19 43 L24 47 L28 43 L32 48 L36 43 L40 47 L45 43 L43 50 L38 53 L32 51 L26 53 L21 50Z" fill="url(#pf)"/></svg>',
    bat: '<svg viewBox="0 0 64 32" xmlns="http://www.w3.org/2000/svg"><path d="M32 9 C30 4 28 4 27 9 C21 3 10 4 2 13 C8 11 12 13 14 18 C18 14 22 15 24 20 C27 17 30 19 32 25 C34 19 37 17 40 20 C42 15 46 14 50 18 C52 13 56 11 62 13 C54 4 43 3 37 9 C36 4 34 4 32 9Z" fill="#a78bfa"/><circle cx="29.5" cy="11" r="1" fill="#1e1b4b"/><circle cx="34.5" cy="11" r="1" fill="#1e1b4b"/></svg>',
    ghost: '<svg viewBox="0 0 70 120" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f2ff"/><stop offset=".4" stop-color="#c4bff0"/><stop offset=".8" stop-color="#8a80d0" stop-opacity=".55"/><stop offset="1" stop-color="#6d63c0" stop-opacity="0"/></linearGradient><linearGradient id="h1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><radialGradient id="e1" cx="50%" cy="40%" r="60%"><stop offset="0" stop-color="#0b0820"/><stop offset="1" stop-color="#2a2260"/></radialGradient></defs><g transform="rotate(-4 35 60)"><path d="M35 4 C16 4 9 20 10 38 C11 54 6 66 8 82 C9 92 5 104 10 114 C14 108 17 100 20 106 C23 114 26 118 29 110 C31 104 33 98 36 106 C39 114 43 118 46 108 C48 100 52 96 56 104 C60 110 62 102 60 90 C58 76 64 62 62 44 C62 22 53 4 35 4Z" fill="url(#g1)" stroke="#b7b0ee" stroke-width=".8" stroke-opacity=".6"/><path d="M13 30 C14 14 24 7 34 8 C22 12 19 22 18 40Z" fill="url(#h1)"/><path d="M18 62 C22 76 20 92 24 104 M36 66 C38 80 34 94 38 106 M52 60 C50 76 54 90 50 102" stroke="#7f76c9" stroke-width="1.3" fill="none" opacity=".45"/><ellipse cx="26" cy="34" rx="6" ry="8.5" fill="url(#e1)"/><ellipse cx="45" cy="34" rx="6" ry="8.5" fill="url(#e1)"/><circle cx="28" cy="31" r="1.6" fill="#c4b5fd" opacity=".8"/><circle cx="47" cy="31" r="1.6" fill="#c4b5fd" opacity=".8"/><ellipse cx="35.5" cy="52" rx="5" ry="7" fill="#0b0820"/></g></svg>',
    ghost2: '<svg viewBox="0 0 70 120" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f2ff"/><stop offset=".4" stop-color="#c4bff0"/><stop offset=".8" stop-color="#8a80d0" stop-opacity=".55"/><stop offset="1" stop-color="#6d63c0" stop-opacity="0"/></linearGradient><linearGradient id="h2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><radialGradient id="e2" cx="50%" cy="40%" r="60%"><stop offset="0" stop-color="#0b0820"/><stop offset="1" stop-color="#2a2260"/></radialGradient></defs><g transform="rotate(5 35 60)"><path d="M35 4 C16 4 9 20 10 38 C11 54 6 66 8 82 C9 92 5 104 10 114 C14 108 17 100 20 106 C23 114 26 118 29 110 C31 104 33 98 36 106 C39 114 43 118 46 108 C48 100 52 96 56 104 C60 110 62 102 60 90 C58 76 64 62 62 44 C62 22 53 4 35 4Z" fill="url(#g2)" stroke="#b7b0ee" stroke-width=".8" stroke-opacity=".6"/><path d="M13 30 C14 14 24 7 34 8 C22 12 19 22 18 40Z" fill="url(#h2)"/><path d="M18 62 C22 76 20 92 24 104 M36 66 C38 80 34 94 38 106 M52 60 C50 76 54 90 50 102" stroke="#7f76c9" stroke-width="1.3" fill="none" opacity=".45"/><ellipse cx="26" cy="34" rx="6" ry="8.5" fill="url(#e2)"/><ellipse cx="45" cy="34" rx="6" ry="8.5" fill="url(#e2)"/><circle cx="28" cy="31" r="1.6" fill="#c4b5fd" opacity=".8"/><circle cx="47" cy="31" r="1.6" fill="#c4b5fd" opacity=".8"/><path d="M27 50 C31 58 40 58 44 50 C40 52 31 52 27 50Z" fill="#0b0820"/></g></svg>',
    ghost3: '<svg viewBox="0 0 70 120" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f2ff"/><stop offset=".4" stop-color="#c4bff0"/><stop offset=".8" stop-color="#8a80d0" stop-opacity=".55"/><stop offset="1" stop-color="#6d63c0" stop-opacity="0"/></linearGradient><linearGradient id="h3" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><radialGradient id="e3" cx="50%" cy="40%" r="60%"><stop offset="0" stop-color="#0b0820"/><stop offset="1" stop-color="#2a2260"/></radialGradient></defs><g transform="rotate(-8 35 60)"><path d="M35 4 C16 4 9 20 10 38 C11 54 6 66 8 82 C9 92 5 104 10 114 C14 108 17 100 20 106 C23 114 26 118 29 110 C31 104 33 98 36 106 C39 114 43 118 46 108 C48 100 52 96 56 104 C60 110 62 102 60 90 C58 76 64 62 62 44 C62 22 53 4 35 4Z" fill="url(#g3)" stroke="#b7b0ee" stroke-width=".8" stroke-opacity=".6"/><path d="M13 30 C14 14 24 7 34 8 C22 12 19 22 18 40Z" fill="url(#h3)"/><path d="M18 62 C22 76 20 92 24 104 M36 66 C38 80 34 94 38 106 M52 60 C50 76 54 90 50 102" stroke="#7f76c9" stroke-width="1.3" fill="none" opacity=".45"/><ellipse cx="26" cy="34" rx="6" ry="8.5" fill="url(#e3)"/><ellipse cx="45" cy="34" rx="6" ry="8.5" fill="url(#e3)"/><circle cx="28" cy="31" r="1.6" fill="#c4b5fd" opacity=".8"/><circle cx="47" cy="31" r="1.6" fill="#c4b5fd" opacity=".8"/><path d="M28 54 C32 49 39 49 43 54" stroke="#0b0820" stroke-width="2.2" fill="none" stroke-linecap="round"/></g></svg>',
    moon: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="mg" cx="40%" cy="38%" r="70%"><stop offset="0" stop-color="#fffbeb"/><stop offset="1" stop-color="#fcd34d"/></radialGradient></defs><circle cx="50" cy="50" r="40" fill="url(#mg)"/><circle cx="36" cy="40" r="7" fill="#f59e0b" opacity=".25"/><circle cx="60" cy="58" r="10" fill="#f59e0b" opacity=".2"/><circle cx="52" cy="30" r="4" fill="#f59e0b" opacity=".22"/></svg>',
    web: '<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#e2e8f0" stroke-width="1" stroke-linecap="round"><path d="M0 0 L120 0 M0 0 L0 120 M0 0 L104 62 M0 0 L62 104 M0 0 L120 30 M0 0 L30 120"/><path d="M0 26 Q22 22 26 0 M0 52 Q44 44 52 0 M0 80 Q70 66 80 0 M0 108 Q94 90 108 0"/><g fill="#fff" stroke="none"><circle cx="22" cy="20" r="1.8"/><circle cx="44" cy="34" r="1.6"/><circle cx="26" cy="58" r="1.7"/><circle cx="60" cy="52" r="1.5"/><circle cx="78" cy="20" r="1.6"/></g></svg>',
    spider: '<svg viewBox="0 0 40 46" xmlns="http://www.w3.org/2000/svg"><line x1="20" y1="0" x2="20" y2="20" stroke="#e2e8f0" stroke-width="1"/><g stroke="#c4b5fd" stroke-width="1.6" fill="none" stroke-linecap="round"><path d="M16 26 L6 20 L3 26 M16 29 L5 30 L3 38 M24 26 L34 20 L37 26 M24 29 L35 30 L37 38 M17 24 L9 14 M23 24 L31 14"/></g><ellipse cx="20" cy="30" rx="6.5" ry="8" fill="#4c1d95"/><circle cx="20" cy="22" r="4.5" fill="#5b21b6"/><circle cx="18.3" cy="21.5" r="1.1" fill="#fde047"/><circle cx="21.7" cy="21.5" r="1.1" fill="#fde047"/></svg>'
  };
  const ART = { witch: 'assets/img/art-witch.3847d364.webp', batUp: 'assets/img/art-bat-up.e7dbff6c.svg', batDown: 'assets/img/art-bat-down.9b4c7e86.svg', spider: 'assets/img/art-spider.2807ed48.svg' };
  const loadImg = src => { const i = new Image(); i._src = src; return i; };
  const BG = loadImg('assets/bg/bg-halloween.0363040a.jpg');
  const IMG = { witch: loadImg(ART.witch), up: loadImg(ART.batUp), down: loadImg(ART.batDown), spider: loadImg(ART.spider) };
  const SEASONS = [{
    id: 'halloween', from: '10-24', to: '11-01',
    vars: { '--bg-color': '#0d0a1a', '--accent-color': '#f97316', '--accent-hover': '#ea580c', '--gold-color': '#fbbf24' },
    banner: ['Хэллоуин в LifeChange: заходи до 1 ноября и получай +100 искр каждый день', "LifeChange'da Xellouin: 1-noyabrgacha har kuni kiring va +100 uchqun oling"]
  }];
  const q = new URLSearchParams(location.search).get('season');
  const now = new Date(), md = String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0');
  const inRange = x => x.from <= x.to ? (md >= x.from && md <= x.to) : (md >= x.from || md <= x.to);
  const S = q === 'off' || q === 'newyear' ? null : (SEASONS.find(x => x.id === q) || SEASONS.find(inRange));
  if(!S) return;
  [BG, IMG.witch, IMG.up, IMG.down, IMG.spider].forEach(i => { i.src = i._src; });
  document.body.dataset.season = S.id;
  const enc = svg => 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")';
  const st = document.createElement('style');
  st.textContent = ':root{' + Object.entries(S.vars).map(([k, v]) => k + ':' + v).join(';') + '}'
    + 'body[data-season]{background-image:radial-gradient(900px 500px at 85% -5%,rgba(249,115,22,.16),transparent 60%),radial-gradient(800px 600px at 0% 100%,rgba(124,58,237,.18),transparent 60%)}'
    + '.season-banner{display:flex;align-items:center;justify-content:center;gap:10px;padding:8px 14px;color:#fff7ed;font-size:.92rem;text-align:center;background:linear-gradient(90deg,#2e1065,#7c2d12 60%,#2e1065);border-bottom:1px solid rgba(249,115,22,.6)}'
    + '.season-banner svg{width:24px;height:22px;flex:none;filter:drop-shadow(0 0 6px rgba(251,146,60,.8))}'
    + '.season-banner button{background:none;border:none;color:#fed7aa;font-size:1.1rem;cursor:pointer;flex:none}'
    + 'body[data-season] h1{background:linear-gradient(180deg,#fef3c7,#fb923c);-webkit-background-clip:text;background-clip:text;color:transparent}'
    + 'body[data-season] .page-banner{background:rgba(13,10,26,.28)!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;box-shadow:none!important}body[data-season] .page-banner::before{display:none}body[data-season] .hero-section h1{filter:drop-shadow(0 2px 8px rgba(0,0,0,.95))}body[data-season] .hero-section p{text-shadow:0 2px 10px rgba(0,0,0,.9),0 0 3px rgba(0,0,0,.8)}'
    + 'body[data-season] .card,body[data-season] .pcard{border-color:rgba(249,115,22,.35)}'
    + 'body[data-season] .logo::after{content:"";display:inline-block;width:26px;height:24px;margin-left:8px;vertical-align:middle;background:' + enc(SVG.pumpkin) + ' center/contain no-repeat;filter:drop-shadow(0 0 5px rgba(251,146,60,.7))}'
    + '.season-layer{position:fixed;inset:0;pointer-events:none;z-index:1;overflow:hidden}'
    + '.season-layer .it{position:absolute}.season-layer svg{display:block;width:100%;height:auto}'
    + '.s-bat{opacity:.9;filter:drop-shadow(0 0 6px rgba(167,139,250,.7));animation:sFly linear infinite}.s-bat svg{animation:sFlap .5s ease-in-out infinite alternate;transform-origin:50% 50%}'
    + '@keyframes sFly{0%{transform:translate(-90px,0)}25%{transform:translate(25vw,-18px)}50%{transform:translate(55vw,10px)}75%{transform:translate(85vw,-14px)}100%{transform:translate(115vw,0)}}'
    + '@keyframes sFlap{to{transform:scaleY(.55)}}'
    + '.s-ghost{filter:drop-shadow(0 0 14px rgba(167,139,250,.95));animation:sBob 9s ease-in-out infinite,sFade 5s ease-in-out infinite}@keyframes sBob{0%,100%{transform:translate(0,0) rotate(-4deg)}50%{transform:translate(22px,-34px) rotate(5deg)}}@keyframes sFade{0%,100%{opacity:.25}50%{opacity:.65}}'
    + '.s-pump{opacity:.9;animation:sGlow 3s ease-in-out infinite}@keyframes sGlow{0%,100%{filter:drop-shadow(0 0 8px rgba(251,146,60,.55))}50%{filter:drop-shadow(0 0 18px rgba(251,191,36,.95))}}'
    + '.s-moon{opacity:.8;filter:drop-shadow(0 0 36px rgba(252,211,77,.7))}'
    + '.s-web{opacity:.55}.s-spider{animation:sDrop 9s ease-in-out infinite;transform-origin:50% 0}@keyframes sDrop{0%,100%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(130px) rotate(3deg)}}.s-spider>i{animation:sThr 9s ease-in-out infinite}@keyframes sThr{0%,100%{height:70px}50%{height:200px}}'
    + '@media (prefers-reduced-motion:reduce){.s-bat,.s-bat svg,.s-ghost,.s-pump,.s-spider,.s-spider>i{animation:none}.s-bat{left:30%!important}}';
  document.head.appendChild(st);
  const L = document.createElement('div'); L.className = 'season-layer';
  const add = (cls, svg, css) => { const d = document.createElement('div'); d.className = 'it ' + cls; d.innerHTML = svg; Object.assign(d.style, css); L.appendChild(d); return d; };
  add('s-ghost', SVG.ghost2, { top: '58%', right: '6px', width: '70px' });
  add('s-ghost', SVG.ghost3, { top: '74%', left: '8%', width: '46px', animationDelay: '-6s' });
  add('s-ghost', SVG.ghost, { top: '36%', left: '4px', width: '60px', animationDelay: '-3s' });
  add('s-pump', SVG.pumpkin, { bottom: '160px', left: '4px', width: '84px' });
  add('s-pump', SVG.pumpkin, { bottom: '172px', right: '4px', width: '64px', animationDelay: '-1.5s' });
  document.body.appendChild(L);
  const hd = document.querySelector('header');
  if(hd) { const w = document.createElement('div'); w.className = 's-web'; w.style.cssText = 'position:absolute;left:0;top:100%;width:112px;pointer-events:none;z-index:6'; w.innerHTML = SVG.web;
    const sp = document.createElement('div'); sp.className = 's-spider'; sp.style.cssText = 'position:absolute;left:62px;top:100%;width:58px;pointer-events:none;z-index:7;filter:drop-shadow(0 4px 6px rgba(0,0,0,.6))'; sp.innerHTML = '<i style="position:absolute;left:50%;bottom:100%;width:1px;height:70px;background:linear-gradient(rgba(226,232,240,0),#e2e8f0)"></i><img alt="" src="' + ART.spider + '" style="display:block;width:100%;height:auto">'; hd.appendChild(w); hd.appendChild(sp); }

  // ---------- живая сцена на canvas: туман, искры, луна с облаками, летучие мыши ----------
  const cv = document.createElement('canvas'); cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%'; L.insertBefore(cv, L.firstChild);
  const cx = cv.getContext('2d'); let W = 0, H = 0, DPR = Math.min(window.devicePixelRatio || 1, 2);
  const fit = () => { W = innerWidth; H = innerHeight; cv.width = W * DPR; cv.height = H * DPR; cx.setTransform(DPR, 0, 0, DPR, 0, 0); };
  fit(); addEventListener('resize', fit);
  const rnd = (a, b) => a + Math.random() * (b - a);
  const glow = document.createElement('canvas'); glow.width = glow.height = 64;
  { const g = glow.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,230,150,1)'); gr.addColorStop(.25, 'rgba(255,170,60,.7)'); gr.addColorStop(1, 'rgba(255,120,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); }
  const embers = Array.from({ length: innerWidth < 600 ? 26 : 44 }, () => ({ x: rnd(0, 1), y: rnd(0, 1), v: rnd(.012, .04), sz: rnd(6, 16), ph: rnd(0, 6.3), sw: rnd(8, 26) }));
  const bats = [
    { y: .17, s: 1.35, sp: 46, ph: 0, amp: 26, f: 1.1 }, { y: .31, s: .85, sp: 62, ph: 3, amp: 18, f: 1.6 },
    { y: .5, s: 1.1, sp: 40, ph: 5, amp: 30, f: .9 }, { y: .66, s: .75, sp: 70, ph: 1.7, amp: 20, f: 1.8 }
  ];
  const flock = Array.from({ length: 7 }, (_, i) => ({ dx: -i * 34 - rnd(0, 18), dy: rnd(-26, 26), s: rnd(.45, .7), ph: rnd(0, 6) }));
  function bat(x, y, s, t, ph) {
    const f = Math.sin(t * 11 + ph), im = f > .15 ? IMG.up : IMG.down;
    if(!im.complete || !im.naturalWidth) return;
    const w = 46 * s, hgt = w * .9, rot = Math.sin(t * 2 + ph) * .1;
    cx.save(); cx.translate(x, y); cx.rotate(rot); cx.shadowColor = 'rgba(167,139,250,.7)'; cx.shadowBlur = 10;
    cx.drawImage(im, -w / 2, -hgt / 2, w, hgt); cx.restore();
  }
  // реалистичная кроваво-красная луна: рисуется один раз в отдельный холст
  const MOON = (() => {
    const N = 220, c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d'), R = N / 2 - 4, C = N / 2;
    let seed = 7; const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    g.save(); g.beginPath(); g.arc(C, C, R, 0, 6.3); g.clip();
    let gr = g.createRadialGradient(C - R * .3, C - R * .3, R * .1, C, C, R); gr.addColorStop(0, '#ff7a4d'); gr.addColorStop(.45, '#d1361f'); gr.addColorStop(.8, '#8f1510'); gr.addColorStop(1, '#4a0709');
    g.fillStyle = gr; g.fillRect(0, 0, N, N);
    for(let i = 0; i < 70; i++) { const x = C + (r() - .5) * R * 1.8, y = C + (r() - .5) * R * 1.8, rr = R * (.05 + r() * .22), p = g.createRadialGradient(x, y, 0, x, y, rr); const dark = r() < .65; p.addColorStop(0, dark ? 'rgba(60,5,8,.34)' : 'rgba(255,150,100,.16)'); p.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = p; g.beginPath(); g.arc(x, y, rr, 0, 6.3); g.fill(); }
    [[-.35, -.15, .34], [.22, -.38, .26], [.1, .3, .38], [-.4, .35, .2]].forEach(m => { const x = C + m[0] * R, y = C + m[1] * R, rr = m[2] * R, p = g.createRadialGradient(x, y, 0, x, y, rr); p.addColorStop(0, 'rgba(50,3,6,.5)'); p.addColorStop(.7, 'rgba(50,3,6,.28)'); p.addColorStop(1, 'rgba(50,3,6,0)'); g.fillStyle = p; g.beginPath(); g.arc(x, y, rr, 0, 6.3); g.fill(); });
    for(let i = 0; i < 9; i++) { const a = r() * 6.3, d = Math.sqrt(r()) * R * .85, x = C + Math.cos(a) * d, y = C + Math.sin(a) * d, rr = R * (.05 + r() * .09);
      g.fillStyle = 'rgba(60,5,8,.28)'; g.beginPath(); g.arc(x, y, rr, 0, 6.3); g.fill();
      g.strokeStyle = 'rgba(255,170,120,.32)'; g.lineWidth = 1.2; g.beginPath(); g.arc(x + .5, y + .6, rr, 3.5, 5.6); g.stroke(); }
    g.fillStyle = 'rgba(255,120,90,.18)'; [[-.5, -.5, 4], [.45, .1, 3]].forEach(v => { g.beginPath(); g.arc(C + v[0] * R, C + v[1] * R, v[2], 0, 6.3); g.fill(); });
    gr = g.createRadialGradient(C - R * .25, C - R * .25, R * .5, C, C, R); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(15,0,3,.7)'); g.fillStyle = gr; g.fillRect(0, 0, N, N);
    g.restore(); return c;
  })();
  // ведьмочка на метле: пролетает периодически
  const SP = [];
  const WITCH = { next: 4, t0: -1, dur: 12, y: .1, dir: 1 };
  const cv2 = document.createElement('canvas'); cv2.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:60'; document.body.appendChild(cv2); const wcx = cv2.getContext('2d');
  const fit2 = () => { cv2.width = W * DPR; cv2.height = H * DPR; wcx.setTransform(DPR, 0, 0, DPR, 0, 0); }; fit2(); addEventListener('resize', fit2);
  const WS = [];
  function drawWitch(t) {
    const cx = wcx; cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, cv2.width, cv2.height); cx.setTransform(DPR, 0, 0, DPR, 0, 0);
    if(WITCH.t0 < 0) { if(t < WITCH.next) { return; } WITCH.t0 = t; WITCH.y = rnd(.07, .16); WITCH.dir = -WITCH.dir; }
    const p = (t - WITCH.t0) / WITCH.dur, im = IMG.witch;
    if(p > 1) { WITCH.t0 = -1; WITCH.next = t + rnd(8, 14); WS.length = 0; return; }
    if(!im.complete || !im.naturalWidth) return;
    const d = WITCH.dir, w = Math.min(300, W * .72), h2 = w * im.naturalHeight / im.naturalWidth;
    const x = d > 0 ? -w + p * (W + w * 1.4) : W - p * (W + w * 1.4);
    const y = H * WITCH.y + Math.sin(p * 10) * 16 + Math.sin(p * 3.4) * 26, rot = (Math.cos(p * 10) * .035 - .03) * d;
    // хвост искр: от прутьев метлы
    const bx = x + (d > 0 ? w * .15 : w * .85), by = y + h2 * .84;
    for(let k = 0; k < 2; k++) WS.push({ x: bx + rnd(-6, 6), y: by + rnd(-14, 8), vx: -d * rnd(10, 60), vy: rnd(-25, 20), l: 0, ml: rnd(.7, 1.6) });
    for(let i = WS.length - 1; i >= 0; i--) { const s = WS[i]; s.l += .033; s.x += s.vx * .033; s.y += s.vy * .033; if(s.l > s.ml) { WS.splice(i, 1); continue; } const sz = 6 + 12 * (1 - s.l / s.ml); cx.globalAlpha = 1 - s.l / s.ml; cx.drawImage(glow, s.x - sz / 2, s.y - sz / 2, sz, sz); }
    cx.globalAlpha = 1; cx.save(); cx.translate(x + w / 2, y + h2 / 2); cx.rotate(rot); cx.scale(d, 1); const iw = im.naturalWidth, ih = im.naturalHeight, N = 46, sw = iw / N, dw = w / N;
    for(let i = 0; i < N; i++) { const u = (i + .5) / N, lag = Math.max(0, (.6 - u) / .6), amp = Math.pow(lag, 1.25) * h2 * .05 + (u > .85 ? h2 * .008 : 0);
      const dy = Math.sin(t * 6 - u * 8) * amp + Math.sin(t * 2.4 - u * 3.2) * lag * h2 * .025 + Math.sin(t * 3 + u * 5) * h2 * .006;
      const sx = Math.floor(i * sw); cx.drawImage(im, sx, 0, Math.min(iw - sx, Math.ceil(sw) + 1), ih, Math.round((-w / 2 + i * dw) * DPR) / DPR, -h2 / 2 + dy, dw + 1.2, h2); }
    cx.restore();
  }
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pumps = () => [{ x: 4 + 42, y: H - 160 - 40 }, { x: W - 4 - 32, y: H - 172 - 32 }];
  let last = 0, T0 = performance.now();
  function frame(now) {
    if(document.hidden) { requestAnimationFrame(frame); return; }
    if(now - last < 33) { requestAnimationFrame(frame); return; }
    last = now; const t = (now - T0) / 1000;
    cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, cv.width, cv.height); cx.setTransform(DPR, 0, 0, DPR, 0, 0); /* после сворачивания Android сбрасывает холст: чистим целиком и заново ставим масштаб */
    // фон-картина с лёгким «дыханием» камеры
    const IW = 1584, IH = 672, zm = 1 + Math.sin(t * .18) * .015, port = H > W * 1.1;
    const sc = (port ? W * .97 / 850 : Math.min(W / IW, H * .5 / IH)) * zm;
    const ox = port ? W / 2 - 875 * sc + Math.sin(t * .12) * 8 : (W - IW * sc) / 2 + Math.sin(t * .12) * 8, oy = (port ? 178 : 140) + Math.sin(t * .2) * 4;
    const P = (ix, iy) => [ox + ix * sc, oy + iy * sc];
    if(BG.complete && BG.naturalWidth) { cx.globalAlpha = port ? .95 : .9; cx.drawImage(BG, ox, oy, IW * sc, IH * sc); cx.globalAlpha = 1;
      if(true) { const bt = oy + IH * sc, fg = cx.createLinearGradient(0, bt - 120, 0, bt); fg.addColorStop(0, 'rgba(13,10,26,0)'); fg.addColorStop(1, 'rgba(13,10,26,1)'); cx.fillStyle = fg; cx.fillRect(0, bt - 120, W, 121); if(ox > 4) { const L1 = cx.createLinearGradient(ox, 0, ox + 90, 0); L1.addColorStop(0, 'rgba(13,10,26,1)'); L1.addColorStop(1, 'rgba(13,10,26,0)'); cx.fillStyle = L1; cx.fillRect(ox, oy, 90, IH * sc); const R1 = cx.createLinearGradient(ox + IW * sc - 90, 0, ox + IW * sc, 0); R1.addColorStop(0, 'rgba(13,10,26,0)'); R1.addColorStop(1, 'rgba(13,10,26,1)'); cx.fillStyle = R1; cx.fillRect(ox + IW * sc - 90, oy, 90, IH * sc); } const tg = cx.createLinearGradient(0, oy, 0, oy + 60); tg.addColorStop(0, 'rgba(13,10,26,1)'); tg.addColorStop(1, 'rgba(13,10,26,0)'); cx.fillStyle = tg; cx.fillRect(0, oy, W, 60); } }
    cx.fillStyle = port ? 'rgba(8,6,22,.1)' : 'rgba(8,6,22,.2)'; cx.fillRect(0, 0, W, H);
    // мерцание звёзд, фонаря на шляпе, луны и окон домиков
    const lum = (ix, iy, r, c0, a) => { const [x, y] = P(ix, iy), rr = r * sc, gg = cx.createRadialGradient(x, y, 0, x, y, rr); gg.addColorStop(0, c0.replace('A', a)); gg.addColorStop(1, c0.replace('A', 0)); cx.fillStyle = gg; cx.beginPath(); cx.arc(x, y, rr, 0, 6.3); cx.fill(); };
    lum(625, 125, 260, 'rgba(190,210,255,A)', .42 + Math.sin(t * .8) * .1); lum(625, 125, 120, 'rgba(255,255,255,A)', .38 + Math.sin(t * .8) * .1);
    lum(908, 86, 46, 'rgba(255,190,70,A)', .5 + Math.sin(t * 7) * .15 + Math.sin(t * 13) * .1);
    [[1297, 105], [1000, 40], [760, 20], [1480, 60], [330, 40], [60, 140], [1180, 30]].forEach((s, i) => lum(s[0], s[1], 16, 'rgba(255,255,255,A)', Math.max(0, .25 + Math.sin(t * 1.6 + i * 2) * .3)));
    [[1300, 520], [1250, 580], [1190, 560], [1520, 470], [1480, 610], [1330, 545], [1225, 600], [1540, 625]].forEach((s, i) => lum(s[0], s[1], 34, 'rgba(255,170,60,A)', .3 + Math.sin(t * 5 + i * 1.7) * .1 + Math.sin(t * 17 + i) * .08));
    for(let k = 0; k < 2; k++) SP.push({ x: 570 + rnd(0, 150), y: 520 + rnd(0, 55), vx: rnd(-90, -20), vy: rnd(-60, 30), l: 0, ml: rnd(1, 2.4) }); if(Math.random() < .5) SP.push({ x: 1285, y: 325, vx: rnd(-60, 10), vy: rnd(-70, -10), l: 0, ml: rnd(.8, 1.8) });
    for(let i = SP.length - 1; i >= 0; i--) { const s = SP[i]; s.l += .033; s.x += s.vx * .033; s.y += s.vy * .033; s.vy += 8 * .033; if(s.l > s.ml) { SP.splice(i, 1); continue; } const [x, y] = P(s.x, s.y), sz = (7 + 8 * (1 - s.l / s.ml)) * Math.max(.7, sc); cx.globalAlpha = 1 - s.l / s.ml; cx.drawImage(glow, x - sz / 2, y - sz / 2, sz, sz); }
    cx.globalAlpha = 1;
    // туман
    for(let i = 0; i < 4; i++) {
      const fx = W * (.5 + Math.sin(t * .07 + i * 1.7) * .45), fy = H * (.62 + i * .1) + Math.sin(t * .12 + i) * 14, r = W * .75;
      const g = cx.createRadialGradient(fx, fy, 0, fx, fy, r); g.addColorStop(0, i % 2 ? 'rgba(139,92,246,.05)' : 'rgba(180,170,210,.035)'); g.addColorStop(1, 'rgba(0,0,0,0)');
      cx.fillStyle = g; cx.fillRect(0, 0, W, H);
    }
    // свет тыкв (мерцание свечи)
    pumps().forEach((p, i) => { const f = .75 + Math.sin(t * 9 + i * 2) * .1 + Math.sin(t * 23 + i) * .08, r = 120 * f; const gg = cx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r); gg.addColorStop(0, 'rgba(251,146,60,.38)'); gg.addColorStop(1, 'rgba(251,146,60,0)'); cx.fillStyle = gg; cx.beginPath(); cx.arc(p.x, p.y, r, 0, 6.3); cx.fill(); });
    // летучие мыши
    bats.forEach(b => { const x = ((t * b.sp + b.ph * 90) % (W + 200)) - 100, y = H * b.y + Math.sin(t * b.f + b.ph) * b.amp; bat(x, y, b.s, t, b.ph); });
    // стая: раз в ~28 секунд пересекает экран
    const cyc = (t % 28) / 28; if(cyc < .35) { const prog = cyc / .35, hx = prog * (W + 400) - 100, hy = H * .24 + Math.sin(prog * 7) * 40; flock.forEach(f => bat(hx + f.dx, hy + f.dy + Math.sin(t * 2 + f.ph) * 8, f.s, t, f.ph)); }
    // искры и светлячки
    embers.forEach(e => { const y = ((e.y - t * e.v) % 1 + 1) % 1 * H, x = e.x * W + Math.sin(t * .6 + e.ph) * e.sw, a = .35 + .55 * Math.abs(Math.sin(t * 1.7 + e.ph)); cx.globalAlpha = a; cx.drawImage(glow, x - e.sz / 2, y - e.sz / 2, e.sz, e.sz); });
    cx.globalAlpha = 1;
    if(!still) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  let closed = false; try { closed = localStorage.getItem('lc_season2_' + S.id + '_' + now.getFullYear()) === '1'; } catch(e) {}
  if(!closed) {
    const hdr = document.querySelector('header'), b = document.createElement('div'); b.className = 'season-banner';
    b.innerHTML = SVG.pumpkin + '<span></span>' + SVG.ghost + '<button type="button" aria-label="Закрыть">✕</button>';
    b.querySelector('span').textContent = S.banner[0];
    b.querySelectorAll('svg')[1].style.cssText = 'width:16px;height:27px';
    b.style.position = 'relative'; b.style.zIndex = '5';
    b.querySelector('button').onclick = () => { b.remove(); try { localStorage.setItem('lc_season2_' + S.id + '_' + now.getFullYear(), '1'); } catch(e) {} };
    hdr.parentNode.insertBefore(b, hdr.nextSibling);
    try { UZ_EXACT[S.banner[0]] = S.banner[1]; } catch(e) {}
  }
})();
