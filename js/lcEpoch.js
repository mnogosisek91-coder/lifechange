// ===================== «Эпохи искр»: чем раньше пришёл, тем больше искр за отчёт =====================
// Считает сервер: epoch_get (tools/epoch/*.sql). Добытые = искры за принятые отчёты. Вернул null или функции нет — раздел не показывается.
// Правило текстов: только правда про искры и награды, никаких обещаний денег, роста цены или «потом узнаешь». Пример без сервера: /?epoha=demo
// В Android-приложении скрыто. Свой вид: космос, искра-солнце и орбита (рамка с драконом только у сертификатов и «Следов»). Карточки и кнопка общие с js/lcWalk.js (подключать после него).
(function(){
  if(document.documentElement.classList.contains('lc-android')) return;
  const SUN = 'assets/i/spark512.19ee2892.webp', SKY = 'assets/pet/pet-bg-space.b00a57ad.webp', DEEP = 'goroskop/i/page-bg.webp', BOLT = 'assets/i/cd34269565.webp', R = ['', 'I', 'II', 'III', 'IV', 'V', 'VI'], BASE = 20, PRO = 40;
  const num = n => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, '\u00a0');
  const pl = (n, a) => { const x = n % 10, y = n % 100; return a[(x === 1 && y !== 11) ? 0 : (x >= 2 && x <= 4 && (y < 12 || y > 14)) ? 1 : 2]; };
  const ORD = ['', 'Первая', 'Вторая', 'Третья', 'Четвёртая', 'Пятая', 'Шестая'];
  const T = {
    ru: { nm: n => ORD[n] + ' эпоха', now: n => 'Идёт ' + ORD[n] + ' эпоха', hook: n => n === 1 ? 'Сейчас за отчёт дают больше всего искр. Дальше будет меньше.' : 'С каждой эпохой искра добывается труднее.', of: (a, b) => 'Добыто ' + a + ' из ' + b, all: a => 'Добыто ' + a, from: b => 'искр добыто из ' + b, total: 'искр добыто всеми',
          how: 'Искры добывают отчётами. Вход, колесо, друзья и подарки в добычу не идут.', left: 'До конца эпохи', burn: 'Сгорело в магазине', who: 'Добывают', whoU: n => pl(n, ['человек', 'человека', 'человек']), lad: 'Сколько искр за один отчёт', free: 'бесплатно', till: a => 'до ' + a + ' добытых', after: a => 'после ' + a + ' добытых', cur: 'идёт сейчас', soon: 'порог объявим до начала', less: 'меньше',
          mine: 'Моя добыча', mineS: (r, d) => r + ' ' + pl(r, ['отчёт', 'отчёта', 'отчётов']) + ', добываешь с ' + d, mine0: 'Сдай первый отчёт, и добыча начнётся', go: 'Добыть искры', go0: 'Добыть первую искру', rule: 'Эпоха сменится, когда все вместе добудут нужное число искр. Уже добытые искры остаются твоими.', close: 'Закрыть', demo: 'Макет', card: 'Открыть' },
    uz: { nm: n => n + '-davr', now: n => n + '-davr davom etmoqda', hook: n => n === 1 ? "Hozir hisobot uchun eng ko'p uchqun beriladi. Keyin kamayadi." : 'Har bir davrda uchqun topish qiyinlashadi.', of: (a, b) => b + ' dan ' + a + ' topildi', all: a => a + ' topildi', from: b => b + ' uchqundan topildi', total: 'uchqun topildi',
          how: "Uchqunlar hisobotlar bilan topiladi. Kirish, g'ildirak, do'stlar va sovg'alar hisobga kirmaydi.", left: 'Davr oxirigacha', burn: "Do'konda yondi", who: 'Topayotganlar', whoU: () => 'kishi', lad: 'Bitta hisobot uchun uchqun', free: 'bepul', till: a => a + ' topilguncha', after: a => a + ' topilgandan keyin', cur: 'hozir', soon: 'chegarasi boshlanishidan oldin e\u02bclon qilinadi', less: 'kamroq',
          mine: "Mening o'ljam", mineS: (r, d) => r + ' ta hisobot, ' + d + ' dan beri', mine0: 'Birinchi hisobotni topshiring va hisob boshlanadi', go: 'Uchqun topish', go0: 'Birinchi uchqunni topish', rule: "Hamma birgalikda kerakli miqdorni topgach, davr almashadi. Topilgan uchqunlar sizda qoladi.", close: 'Yopish', demo: 'Namuna', card: 'Ochish' },
    en: { nm: n => 'Epoch ' + R[n], now: n => 'Epoch ' + R[n] + ' is on', hook: n => n === 1 ? 'A report earns the most sparks right now. Later it will earn fewer.' : 'Sparks get harder to mine with every epoch.', of: (a, b) => a + ' of ' + b + ' mined', all: a => a + ' mined', from: b => 'sparks mined of ' + b, total: 'sparks mined by everyone',
          how: 'Sparks are mined with reports. Logins, the wheel, friends and gifts do not count.', left: 'Left in this epoch', burn: 'Burned in the shop', who: 'Miners', whoU: n => n === 1 ? 'person' : 'people', lad: 'Sparks for one report', free: 'free', till: a => 'until ' + a + ' mined', after: a => 'after ' + a + ' mined', cur: 'now', soon: 'target announced before it starts', less: 'fewer',
          mine: 'My mining', mineS: (r, d) => r + (r === 1 ? ' report' : ' reports') + ', since ' + d, mine0: 'Send your first report and mining begins', go: 'Mine sparks', go0: 'Mine your first spark', rule: 'The epoch changes when everyone together mines the target. Sparks you have mined stay yours.', close: 'Close', demo: 'Sample', card: 'Open' }
  };
  const TR = () => { try { return T[langMode()] || T.ru; } catch(e) { return T.ru; } };
  const logged = () => { try { return !!sbUid; } catch(e) { return false; } };
  let D = null, demo = false, off = false, at = 0;
  const cur = () => D.list.find(e => e.n === D.ep) || D.list[0], prev = () => { const p = D.list.find(e => e.n === D.ep - 1); return p ? p.upto : 0; };
  const part = () => { const c = cur(), a = prev(); return c.upto ? Math.max(0, Math.min(1, (D.mined - a) / (c.upto - a))) : 1; };
  const dt = s => String(s || '').split('-').reverse().join('.');
  const coin = z => '<img src="' + (z > 40 ? SUN : BOLT) + '" alt="" width="' + z + '" height="' + z + '">';
  const sum = t => cur().upto ? t.of(num(D.mined), num(cur().upto)) : t.all(num(D.mined));

  const st = document.createElement('style'); st.textContent = ((window.lcWalk && lcWalk.css) || '').split('\n').filter(l => l.indexOf('#wkWin') >= 0).join('\n').replace(/#wkWin/g, '#epWin') + `
#epHome,#epMine{position:relative;display:flex;align-items:center;gap:15px;width:100%;box-sizing:border-box;margin:1.6rem 0 0;padding:16px;border:1.5px solid #f5b82e;border-radius:20px;color:#f8fafc;text-align:left;font:inherit;cursor:pointer;overflow:hidden;background:radial-gradient(60% 130% at 0 40%,rgba(251,191,36,.3),transparent 70%),linear-gradient(120deg,rgba(13,16,48,.15),rgba(10,12,38,.72)),url(${SKY}) 70% 30%/cover,#0d1030;box-shadow:inset 0 0 0 4px rgba(20,9,42,.55),inset 0 0 0 5px rgba(236,194,90,.4),0 12px 30px rgba(0,0,0,.4)}
#epMine{margin:0 0 1rem}@media (max-width:480px){#epHome{gap:12px;padding:15px 13px}#epHome .ep-c{width:56px;height:56px}#epHome .ep-tx b{font-size:1.14rem}#epHome .ep-tx em{font-size:.78rem}}.ep-tx{flex:1;min-width:0}.ep-tx b{display:block;font:700 1.3rem/1.2 LCpf,Georgia,serif;color:#fde68a}.ep-tx small{display:block;margin:4px 0 0;font-size:.85rem;line-height:1.4;color:#e3dcf5}.ep-tx em{display:block;margin-top:6px;font-style:normal;font-size:.82rem;font-weight:700;color:#fff3c4}
.ep-bar{display:block;height:9px;margin-top:10px;border-radius:6px;background:rgba(0,0,0,.45);box-shadow:inset 0 0 0 1px rgba(236,194,90,.35);overflow:hidden}.ep-bar i{display:block;height:100%;min-width:9px;border-radius:6px;background:linear-gradient(90deg,#f59e0b,#fde68a);box-shadow:0 0 12px rgba(251,191,36,.7)}
.ep-c{position:relative;flex:none;width:74px;height:74px;display:grid;place-items:center}.ep-c:before{content:"";position:absolute;inset:-12px;border-radius:50%;background:radial-gradient(circle,rgba(251,191,36,.5),transparent 66%);animation:epGl 3.2s ease-in-out infinite}.ep-c img{position:relative;width:100%;height:100%}.ep-c b{position:absolute;right:-6px;bottom:-4px;min-width:27px;height:27px;padding:0 5px;box-sizing:border-box;border:1.5px solid #fff3c4;border-radius:14px;background:linear-gradient(180deg,#fff0b8,#f7c545 45%,#d98f14);color:#2a1304;font:800 .84rem/24px Inter,sans-serif;text-align:center}@keyframes epGl{50%{opacity:.45;transform:scale(.9)}}
#epWin{background:#070919}#epWin .fr{width:min(100%,480px);min-height:100%;padding:18px 16px calc(26px + env(safe-area-inset-bottom,0px));background:linear-gradient(180deg,transparent 0,transparent 330px,rgba(7,9,25,.9) 560px),url(${SKY}) 50% -6px/auto 500px no-repeat,url(${DEEP}) 50% 0/100% auto repeat-y,#070919}
#epWin h3{margin:6px 52px 0;font-size:2rem;filter:drop-shadow(0 2px 10px rgba(0,0,0,.8))}#epWin .x{right:14px;top:14px;border-color:rgba(253,230,138,.7);background:rgba(13,16,48,.75)}
#epWin .dial{position:relative;width:270px;height:270px;margin:2px auto 0}#epWin .dial:before{content:"";position:absolute;inset:8px;border-radius:50%;background:radial-gradient(circle,rgba(255,205,80,.75),rgba(251,146,36,.3) 42%,transparent 69%);animation:epGl 3.6s ease-in-out infinite}
#epWin .dial:after{content:"";position:absolute;inset:18px;border-radius:50%;background:repeating-conic-gradient(rgba(255,226,140,.3) 0 2deg,transparent 2deg 15deg);-webkit-mask:radial-gradient(circle,transparent 42%,#000 43%,transparent 69%);mask:radial-gradient(circle,transparent 42%,#000 43%,transparent 69%);animation:epRay 60s linear infinite}@keyframes epRay{to{transform:rotate(360deg)}}
#epWin .dial svg{position:absolute;inset:0;width:100%;height:100%;z-index:1}#epWin .dial img{position:absolute;z-index:2;left:50%;top:50%;width:146px;height:146px;transform:translate(-50%,-50%);filter:drop-shadow(0 0 22px rgba(255,190,50,.75))}
#epWin .cd,#epWin .st div{border-color:rgba(147,170,255,.3);background:linear-gradient(160deg,rgba(38,46,104,.72),rgba(13,16,46,.86));box-shadow:inset 0 1px 0 rgba(200,214,255,.18),0 8px 22px rgba(0,0,0,.35)}#epWin .hk{border-color:rgba(253,210,90,.75)!important;background:radial-gradient(90% 170% at 50% 0,rgba(251,191,36,.3),transparent 70%),linear-gradient(150deg,rgba(43,50,116,.85),rgba(16,19,54,.9))!important}
#epWin .lr{border-top:0!important;position:relative;padding:10px 0!important}#epWin .lr:not(:last-child):after{content:"";position:absolute;left:18.5px;top:50px;bottom:-10px;border-left:2px dashed rgba(147,170,255,.4)}#epWin .lr u{background:#11153c!important;border-color:#6f7fc4!important}#epWin .lr.on u{background:linear-gradient(180deg,#fff0b8,#f7c545 45%,#d98f14)!important;border-color:#fff3c4!important}
#epWin .big{margin:-2px 0 0;text-align:center;font:800 2.1rem/1.1 Inter,sans-serif;color:#fff3c4;font-variant-numeric:tabular-nums}#epWin .big+.sub{margin:4px 0 14px}#epWin .hk{margin:0 0 13px;padding:12px 14px;border:1.5px solid #f5b82e;border-radius:15px;text-align:center;font-weight:700;font-size:.95rem;line-height:1.4;color:#fff3c4;background:radial-gradient(110% 150% at 50% 0,rgba(251,191,36,.3),transparent 65%),linear-gradient(150deg,#4a2c78,#1f1145);text-wrap:balance}
#epWin .st{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:0 0 11px}#epWin .st div{padding:11px 4px;border:1px solid rgba(236,194,90,.42);border-radius:14px;text-align:center;background:linear-gradient(160deg,rgba(66,38,112,.88),rgba(24,13,52,.92))}#epWin .st b{display:block;font-size:1rem;line-height:1.2;color:#fde68a;white-space:nowrap}#epWin .st span{display:block;margin-top:3px;font-size:.73rem;line-height:1.25;color:#d6cff0}
#epWin .ld h4{margin:0 0 4px;font-size:.92rem;color:#fde68a}#epWin .lr{display:flex;align-items:center;gap:11px;padding:9px 0;border-top:1px solid rgba(236,194,90,.2);opacity:.66}#epWin .lr.on{opacity:1}#epWin .lr u{flex:none;width:38px;height:38px;border-radius:50%;text-decoration:none;text-align:center;font:700 1rem/35px LCpf,Georgia,serif;color:#d6cff0;border:1.5px solid #7c6fa6;background:#1c1040}#epWin .lr.on u{color:#2a1304;border-color:#fff3c4;background:linear-gradient(180deg,#fff0b8,#f7c545 45%,#d98f14);box-shadow:0 0 14px rgba(251,191,36,.7)}
#epWin .lr div{flex:1;min-width:0;font-size:.9rem;font-weight:700;line-height:1.25}#epWin .lr small{display:block;margin-top:2px;font-size:.76rem;font-weight:400;color:#d6cff0}#epWin .lr.on small{color:#fde68a}#epWin .lr .gt{font-size:1rem}#epWin .lr .gt i{font-style:normal;font-weight:600;font-size:.72rem;color:#d6cff0}
#epWin .me b{font-size:1.02rem}#epWin .dm{display:inline-block;margin:0 auto 10px;padding:4px 12px;border-radius:99px;font-size:.76rem;color:#1b1442;font-weight:700;background:#fde68a}
#epHome:focus-visible,#epMine:focus-visible,#epWin button:focus-visible{outline:3px solid #a5b4fc;outline-offset:2px}@media (prefers-reduced-motion:reduce){.ep-c:before,#epWin .dial:before{animation:none}#epWin .dial:after{animation:none}}`;
  document.head.appendChild(st);

  // ---------- табло на главной и «Моя добыча» в профиле ----------
  function card(id, where, pos, html){
    let e = document.getElementById(id); const a = document.getElementById(where); if(!html || !a) { if(e) e.remove(); return; }
    if(!e) { e = document.createElement('button'); e.type = 'button'; e.id = id; e.setAttribute('data-notr', ''); e.setAttribute('data-noic', ''); e.onclick = open; a.insertAdjacentElement(pos, e); }
    if(e.dataset.h !== html) { e.dataset.h = html; e.innerHTML = html; }
  }
  function paint(){
    const t = TR(), bar = D && '<span class="ep-bar"><i style="width:' + (part() * 100).toFixed(1) + '%"></i></span>';
    card('epHome', 'horoHome', 'beforebegin', D && '<span class="ep-c">' + coin(74) + '<b>' + R[D.ep] + '</b></span><span class="ep-tx"><b>' + t.now(D.ep) + '</b><small>' + t.hook(D.ep) + '</small>' + bar + '<em>' + sum(t) + '</em></span>');
    card('epMine', 'streakCard', 'afterend', D && D.me && '<span class="ep-c">' + coin(74) + '<b>' + R[D.ep] + '</b></span><span class="ep-tx"><b>' + t.mine + ': ' + num(D.me.mined) + '</b><small>' + (D.me.reps ? t.mineS(D.me.reps, dt(D.me.since)) : t.mine0) + '</small></span>');
    try { window.lcCertDraw.fonts(); } catch(e) {}
    body();
  }

  // ---------- окно ----------
  function body(){
    const el = document.getElementById('epWin'); if(!el || !D) return; const t = TR(), c = cur(), L = 2 * Math.PI * 118, k = part(), me = D.me;
    const an = (k * 360 - 90) * Math.PI / 180, px = 135 + Math.cos(an) * 118, py = 135 + Math.sin(an) * 118;
    el.querySelector('.fr').innerHTML = '<button type="button" class="x" aria-label="' + t.close + '">×</button><h3 id="epH">' + t.nm(D.ep) + '</h3>'
      + '<div class="dial"><svg viewBox="0 0 270 270" aria-hidden="true"><defs><linearGradient id="epG" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff6d0"/><stop offset=".5" stop-color="#ffcf4d"/><stop offset="1" stop-color="#f08c1a"/></linearGradient></defs><circle cx="135" cy="135" r="118" fill="none" stroke="rgba(190,205,255,.28)" stroke-width="2" stroke-dasharray="2 7" stroke-linecap="round"/><circle cx="135" cy="135" r="118" fill="none" stroke="url(#epG)" stroke-width="6" stroke-linecap="round" stroke-dasharray="' + Math.max(1, L * k).toFixed(1) + ' ' + L.toFixed(1) + '" transform="rotate(-90 135 135)"/><circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="15" fill="rgba(255,207,77,.28)"/><circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="8" fill="#fff3c4" stroke="#f08c1a" stroke-width="2"/></svg>' + coin(146) + '</div>'
      + '<p class="big">' + num(D.mined) + '</p><p class="sub">' + (c.upto ? t.from(num(c.upto)) : t.total) + '</p>' + (demo ? '<div style="text-align:center"><span class="dm">' + t.demo + '</span></div>' : '') + '<p class="hk">' + t.hook(D.ep) + '</p>'
      + '<div class="st"><div><b>' + (c.upto ? num(Math.max(0, c.upto - D.mined)) : '∞') + '</b><span>' + t.left + '</span></div><div><b>' + num(D.burned) + '</b><span>' + t.burn + '</span></div><div><b>' + num(D.miners) + '</b><span>' + t.who + '</span></div></div>'
      + (me ? '<div class="cd me"><div class="hd"><span class="ep-c" style="width:48px;height:48px">' + coin(48) + '</span><div><b>' + t.mine + '</b><small>' + (me.reps ? t.mineS(me.reps, dt(me.since)) : t.mine0) + '</small></div><span class="gt">' + num(me.mined) + '</span></div></div>' : '')
      + '<div class="cd ld"><h4>' + t.lad + '</h4>' + D.list.map(e => '<div class="lr' + (e.n === D.ep ? ' on' : '') + '"><u>' + R[e.n] + '</u><div>' + t.nm(e.n) + '<small>' + (e.n === D.ep ? t.cur : e.upto ? t.till(num(e.upto)) : t.soon) + '</small></div><span class="gt">' + (e.pct ? Math.round(BASE * e.pct / 100) + coin(20) + '<i>PRO</i> ' + Math.round(PRO * e.pct / 100) : t.less + ' ') + coin(20) + '</span></div>').join('') + '</div>'
      + '<button type="button" class="go">' + (me && me.reps ? t.go : t.go0) + '</button><p class="rl">' + t.how + '<br><br>' + t.rule + '</p>';
    el.querySelector('.x').onclick = close; el.querySelector('.go').onclick = () => { close(); switchTab('challenges'); };
  }
  let back = null; const key = e => { if(e.key === 'Escape') { e.stopPropagation(); close(); } };
  function close(){ const e = document.getElementById('epWin'); if(e) e.remove(); document.removeEventListener('keydown', key, true); if(back && back.isConnected) back.focus(); back = null; }
  function open(){
    if(!D || !window.lcWalk) return; close(); back = document.activeElement; const el = document.createElement('div'); el.id = 'epWin'; el.setAttribute('data-notr', ''); el.setAttribute('data-noic', ''); el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-labelledby', 'epH');
    el.innerHTML = '<div class="fr"></div>'; el.addEventListener('click', e => { if(e.target === el) close(); }); document.body.appendChild(el); document.addEventListener('keydown', key, true); body(); el.querySelector('.x').focus();
  }

  // ---------- данные ----------
  async function load(force){
    if(demo || off || (!force && Date.now() - at < 60000)) return; at = Date.now();
    try { const r = await rpc('epoch_get'); D = r && Array.isArray(r.list) && r.list.length ? r : null; paint(); }
    catch(e) { if(/epoch_get|PGRST202|schema cache/i.test(String(e && (e.code + ' ' + e.message)))) off = true; }
  }
  try { const _r = rpc; rpc = async function(name){ const r = await _r.apply(this, arguments); if(name === 'get_state') setTimeout(load, 900); if(/^submit_report/.test(name)) setTimeout(() => load(true), 1500); return r; }; } catch(e) {}
  try { const _s = resetGameState; resetGameState = function(){ if(!demo) { at = 0; if(D) { D.me = null; paint(); } close(); } return _s.apply(this, arguments); }; } catch(e) {}
  const re = () => setTimeout(() => { if(D) paint(); }, 220);
  try { const _t = toggleLanguage; toggleLanguage = function(){ const r = _t.apply(this, arguments); re(); return r; }; } catch(e) {}
  { const _l = window.setLang; if(typeof _l === 'function') window.setLang = function(){ const r = _l.apply(this, arguments); re(); return r; }; }
  window.lcEpoch = { open, load };
  try { demo = new URLSearchParams(location.search).get('epoha') === 'demo'; } catch(e) {}
  if(demo) {
    const h = document.createElement('style'); h.textContent = '#lcWelcome,#lcGreet,.lsp,.modal{display:none!important}'; document.head.appendChild(h);
    D = { mined: 8760, burned: 8300, miners: 5, ep: 1, list: [{ n: 1, upto: 250000, pct: 100 }, { n: 2, upto: null, pct: 0 }, { n: 3, upto: null, pct: 0 }, { n: 4, upto: null, pct: 0 }], me: { mined: 1110, reps: 32, since: '2026-11-12' } };
    const go = () => { paint(); open(); }; if(document.readyState === 'complete') go(); else window.addEventListener('load', go);
  } else setTimeout(() => { if(!logged()) load(); }, 4000);
})();
