// ===================== «Клад дракона»: 1 день с отчётом = 1 монета, 7/14/21 монет = скидка 10/15/20% на месяц PRO =====================
// Монеты и цену считает сервер (klad_get, tools/klad/*.sql). Здесь: сундук на вкладке «Мой дракон», окно клада, строка в окне результата,
// полоса со скидкой в карточке PRO и в окне оплаты (коготь рассекает цену), полоска-новинка на главной. В приложении Android скрыто (оплаты там нет).
(function(){
  if(document.documentElement.classList.contains('lc-android')) return;
  const B = 'assets/klad/', COIN = B + 'coin.f67ce9b6.webp', CH = ['chest0.5c144d09.webp', 'chest1.9e603407.webp', 'chest2.3ef7fcdd.webp', 'chest3.d926b64c.webp'];
  const PLAN = 'Pro Intizom (PRO)', NEW_UNTIL = '2027-01-31';
  const ruPl = n => n % 10 === 1 && n % 100 !== 11 ? 'монета' : n % 10 > 1 && n % 10 < 5 && (n % 100 < 11 || n % 100 > 14) ? 'монеты' : 'монет';
  const T = {
    ru: { t: 'Клад дракона', of: n => n + ' из 21', left: (k, p) => 'Ещё ' + k + ' ' + ruPl(k) + ' до −' + p + '%', ready: p => 'Скидка −' + p + '% готова', full: 'Клад полон, это максимум',
      r1: '1 день с отчётом = 1 монета', r2: 'Пропустил день: монеты не сгорают', r3: 'Скидка действует на месяц PRO, клад тратится после оплаты', get: p => 'Забрать скидку −' + p + '%', rep: 'Сдать отчёт сегодня', okb: 'Понятно',
      plus: '+1 монета в клад', open: p => 'Твоя скидка: −' + p + '%!', hint: 'Нажми: тут твоя скидка', save: s => 'Экономия ' + s + " So'm", use: 'Включить', off: 'Убрать', on: p => 'Скидка −' + p + '%', onS: 'Клад спишется после оплаты',
      intro: 'Копи скидку на следующий месяц', may: 'Получить скидку', mon: "So'm / мес", news: 'Дракон копит тебе скидку', newsS: 'До −20% на PRO за отчёты', nw: 'Новое', close: 'Закрыть', law: 'Оплачивая, вы принимаете', offer: 'оферту', aria: 'Клад дракона, открыть' },
    uz: { t: 'Ajdaho xazinasi', of: n => '21 tadan ' + n, left: (k, p) => '−' + p + '% gacha yana ' + k + ' tanga', ready: p => '−' + p + '% chegirma tayyor', full: "Xazina to'ldi, bu eng ko'pi",
      r1: 'Hisobotli 1 kun = 1 tanga', r2: "Kun o'tkazib yuborilsa, tangalar kuymaydi", r3: "Chegirma bir oylik PRO uchun, xazina to'lovdan keyin sarflanadi", get: p => '−' + p + '% chegirmani olish', rep: 'Bugun hisobot topshirish', okb: 'Tushunarli',
      plus: 'Xazinaga +1 tanga', open: p => 'Chegirmangiz: −' + p + '%!', hint: 'Bosing: chegirmangiz shu yerda', save: s => s + " So'm tejaysiz", use: 'Yoqish', off: "O'chirish", on: p => 'Chegirma −' + p + '%', onS: "Xazina to'lovdan so'ng ketadi",
      intro: "Keyingi oy uchun chegirma yig'ing", may: 'Chegirma olish', mon: "So'm / oy", news: "Ajdaho sizga chegirma yig'adi", newsS: 'Hisobotlar uchun PRO −20% gacha', nw: 'Yangi', close: 'Yopish', law: "To'lash orqali siz qabul qilasiz:", offer: 'oferta', aria: 'Ajdaho xazinasi, ochish' },
    en: { t: "Dragon's hoard", of: n => n + ' of 21', left: (k, p) => k + ' more coin' + (k === 1 ? '' : 's') + ' to −' + p + '%', ready: p => '−' + p + '% discount ready', full: 'The hoard is full, this is the maximum',
      r1: '1 day with a report = 1 coin', r2: 'Miss a day and you keep your coins', r3: 'Works on one month of PRO; the hoard is spent after payment', get: p => 'Get my −' + p + '% discount', rep: 'Send a report today', okb: 'Got it',
      plus: '+1 coin to your hoard', open: p => 'Your discount: −' + p + '%!', hint: 'Tap: your discount is here', save: s => 'You save ' + s + " So'm", use: 'Turn on', off: 'Remove', on: p => 'Discount −' + p + '%', onS: 'Hoard is spent after payment',
      intro: 'Collect a discount for next month', may: 'Get a discount', mon: "So'm / month", news: 'Your dragon is saving you a discount', newsS: 'Up to −20% on PRO for reports', nw: 'New', close: 'Close', law: 'By paying you accept the', offer: 'offer', aria: "Dragon's hoard, open" }
  };
  const L = () => { try { return T[langMode()] || T.ru; } catch(e) { return T.ru; } };
  const $ = id => document.getElementById(id), fmt = n => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, ' ');
  const uid = () => { try { return typeof sbUid !== 'undefined' && sbUid || ''; } catch(e) { return ''; } };
  const ls = { get: k => { try { return localStorage.getItem(k); } catch(e) { return '1'; } }, set: k => { try { localStorage.setItem(k, '1'); } catch(e) {} } };
  const calm = () => { try { return matchMedia('(prefers-reduced-motion:reduce)').matches; } catch(e) { return false; } };
  let K = null, on = false, who = '';
  const lvl = n => n >= 21 ? 3 : n >= 14 ? 2 : n >= 7 ? 1 : 0, next = n => n < 7 ? [7, 10] : n < 14 ? [14, 15] : n < 21 ? [21, 20] : null;
  const say = () => { const t = L(), x = next(K.coins); return x ? t.left(x[0] - K.coins, x[1]) : t.full; };
  const vip = () => { try { return userPlan === 'pro' && planTier === 'vip' && planUntil > Date.now(); } catch(e) { return false; } };
  const intro = () => { try { return introOk(); } catch(e) { return false; } };
  const can = () => !!(K && K.pct > 0 && K.pay && !intro() && !vip());

  const st = document.createElement('style'); st.textContent = `
.kl-ch{position:absolute;right:2.5%;bottom:3%;width:31%;min-width:0;min-height:0;padding:0!important;margin:0;border:0!important;background:none!important;box-shadow:none!important;cursor:pointer;z-index:3;font-family:inherit}
.kl-ch img{display:block;width:100%;height:auto;filter:drop-shadow(0 5px 7px rgba(0,0,0,.6))}
.kl-ch b{position:absolute;right:0;bottom:-3px;white-space:nowrap;font-size:.7rem;font-weight:800;color:#fcd98a;background:linear-gradient(135deg,#2c2062,#211850);border:1.5px solid #f5b82e;border-radius:11px;padding:1px 8px 1px 5px}
.kl-ch i{position:absolute;right:0;bottom:100%;margin-bottom:5px;font-style:normal;font-size:.74rem;font-weight:700;color:#1b1442;background:linear-gradient(135deg,#f6dc9a,#e9b949);border-radius:10px;padding:5px 9px;white-space:nowrap;box-shadow:0 4px 14px rgba(0,0,0,.45)}
.kl-ch i:after{content:"";position:absolute;right:22%;top:100%;border:6px solid transparent;border-top-color:#e9b949;border-bottom:0}
.kl-ch.new img{animation:klWob 2.6s ease-in-out infinite;transform-origin:50% 100%}@keyframes klWob{0%,70%,100%{transform:none}76%{transform:rotate(-4deg) scale(1.04)}84%{transform:rotate(4deg) scale(1.04)}92%{transform:rotate(-2deg)}}
.kl-ch:focus-visible,.kl-row:focus-visible,.kl-use button:focus-visible{outline:3px solid #a5b4fc;outline-offset:2px}
#kladModal .modal-content{max-width:370px;text-align:center;border:1.5px solid #f5b82e;background:radial-gradient(90% 45% at 50% 0,rgba(251,191,36,.2),transparent 70%),linear-gradient(170deg,#241a58,#0f172a)}
#kladModal .kl-big{width:138px;height:auto;margin:-4px auto 2px;display:block}#kladModal h3{margin:0;font-size:1.15rem}#kladModal .kl-s{color:#fcd98a;font-weight:700;font-size:.92rem;margin:3px 0 0;text-wrap:balance}
.kl-tr{position:relative;height:10px;border-radius:9px;background:rgba(255,255,255,.12);margin:16px 6px 34px}.kl-tr>i{position:absolute;left:0;top:0;bottom:0;border-radius:9px;background:linear-gradient(90deg,#f59e0b,#fde68a);box-shadow:0 0 10px rgba(245,158,11,.55)}
.kl-tr span{position:absolute;top:-5px;width:20px;height:20px;margin-left:-10px;border-radius:50%;background:#27256f;border:2px solid #7c6fd6}.kl-tr span:last-child{margin-left:-17px}.kl-tr span.on{background:#fbbf24;border-color:#fff3c4;box-shadow:0 0 10px #fbbf24}
.kl-tr em{position:absolute;top:21px;left:50%;transform:translateX(-50%);font-style:normal;font-size:.74rem;color:#cbd5e1;white-space:nowrap}.kl-tr span:last-child em{left:auto;right:-4px;transform:none}.kl-tr .on em{color:#fcd98a;font-weight:700}
#kladModal ul{list-style:none;margin:0 0 14px;padding:0;text-align:left;font-size:.84rem;color:#cbd5e1;line-height:1.35;display:grid;gap:5px}#kladModal li{padding-left:18px;position:relative}#kladModal li:before{content:"";position:absolute;left:3px;top:.42em;width:7px;height:7px;border-radius:50%;background:#fbbf24}
.kl-row{display:flex;align-items:center;gap:10px;width:100%;margin:12px 0;padding:8px 12px;border-radius:14px;border:1.5px solid #f5b82e;background:linear-gradient(135deg,#2c2062,#211850);color:#f8fafc;text-align:left;cursor:pointer;font-family:inherit}
.kl-row img{width:42px;height:42px;flex:none;animation:klFlip .9s cubic-bezier(.3,1.4,.5,1) both}@keyframes klFlip{0%{transform:translateY(-34px) rotateY(540deg) scale(.4);opacity:0}100%{transform:none;opacity:1}}
.kl-row b,.kl-use b{display:block;font-size:.95rem;line-height:1.2}.kl-row small,.kl-use small{display:block;color:#cbd5e1;font-size:.8rem;margin-top:2px}.kl-row span,.kl-use span.x{flex:1;min-width:0}.kl-row:after{content:"›";font-size:1.4rem;color:#fcd98a}
.lsp-lit .kl-row{max-width:330px}
.kl-use{display:flex;align-items:center;gap:10px;margin:0 0 12px;padding:8px 10px;border-radius:12px;border:1.5px solid #f5b82e;background:linear-gradient(135deg,#2c2062,#211850);text-align:left;color:#f8fafc}.kl-use.no{border-color:rgba(255,255,255,.18);cursor:pointer}
.kl-use{gap:8px!important;padding:8px!important}.kl-use b{font-size:.92rem}.kl-use small{font-size:.76rem;line-height:1.25}.kl-use img{width:36px;height:36px;flex:none}.kl-use button{flex:none;border:0;cursor:pointer;font:800 .84rem/1 inherit;font-family:inherit;padding:11px 11px;border-radius:10px;color:#1b1442;background:linear-gradient(135deg,#f6dc9a,#e9b949)}.kl-use.act button{color:#fff;background:rgba(255,255,255,.14)}.kl-use em{font-style:normal;font-weight:800;color:#fcd98a;font-size:.86rem;white-space:nowrap}
.kl-use.slim{margin:8px 0 0;padding:5px 6px 5px 8px!important;min-height:44px;border-width:1px;border-radius:10px}.kl-use.slim img{width:26px;height:26px}.kl-use.slim b{font-size:.84rem;white-space:nowrap}.kl-use.slim button{padding:0 12px;min-height:34px;font-size:.8rem;border-radius:8px}.kl-use.slim em{font-size:.8rem;padding-right:4px}
.kl-fx{position:absolute;pointer-events:none;z-index:5}.kl-pop{animation:klPop .5s cubic-bezier(.2,1.6,.4,1) both}@keyframes klPop{0%{opacity:0;transform:scale(.7)}100%{opacity:1;transform:none}}.kl-sale{color:#fcd34d!important}
#payModal.kl-on :is(.pm-cardrow,.pm-steps,.pm-legal,.ck-or,.pm>.btn-gold){display:none!important}.kl-law{display:none;text-align:center;font-size:.72rem;color:#94a3b8;margin:0 0 4px}#payModal.kl-on .kl-law{display:block}
#klNews{display:flex;align-items:center;gap:10px;margin:0 0 12px;padding:7px 8px 7px 10px;border-radius:14px;border:1px solid rgba(245,184,46,.6);background:linear-gradient(135deg,rgba(44,32,98,.94),rgba(33,24,80,.94))}
#klNews .g{display:flex;align-items:center;gap:10px;flex:1;min-width:0;border:0;background:none;color:#f8fafc;text-align:left;padding:0;cursor:pointer;font-family:inherit}#klNews img{width:46px;height:auto;flex:none}#klNews b{display:block;font-size:.92rem;line-height:1.2}#klNews small{color:#cbd5e1;font-size:.8rem}#klNews .x{border:0;background:none;color:#cbd5e1;font-size:1.2rem;width:40px;height:40px;cursor:pointer;flex:none}
.kl-ch b img.kl-c,#kladModal img.kl-c{display:inline-block;width:18px;height:18px;margin:0 4px 0 0;vertical-align:-4px;animation:none;filter:none;position:static}#kladModal img.kl-c{width:22px;height:22px;margin:0 0 0 3px;vertical-align:-6px}
@media (prefers-reduced-motion:reduce){.kl-ch img,.kl-row img,.kl-pop{animation:none!important}}`;
  document.head.appendChild(st);

  // ---------- данные ----------
  async function load(){
    const u = uid(); if(!u) { K = null; on = false; who = ''; paint(); return null; }
    if(who !== u) { K = null; on = false; who = u; }
    try { const r = await rpc('klad_get'); if(uid() === u && r && typeof r.coins === 'number') K = r; } catch(e) {}
    if(!can()) on = false;
    paint(); return K;
  }
  function paint(){ chest(); use(); news(); if($('kladModal') && $('kladModal').style.display !== 'none' && $('kladModal').style.display) body(); }

  // ---------- сундук у дракона ----------
  function chest(){
    const s = $('petStage'); if(!s) return; let c = $('klChest');
    if(!K) { if(c) c.remove(); return; }
    if(!c) { c = document.createElement('button'); c.type = 'button'; c.id = 'klChest'; c.className = 'kl-ch'; c.setAttribute('data-notr', ''); c.onclick = () => open('pet'); s.appendChild(c); }
    const seen = ls.get('lc_klad_seen'), t = L(); c.classList.toggle('new', !seen || can()); c.setAttribute('aria-label', t.aria);
    c.innerHTML = (seen ? '' : '<i>' + t.hint + '</i>') + '<img src="' + B + CH[lvl(K.coins)] + '" alt=""><b><img class="kl-c" src="' + COIN + '" alt="">' + K.coins + '/21' + (K.pct ? ' · −' + K.pct + '%' : '') + '</b>';
  }

  // ---------- окно клада ----------
  function body(){
    const t = L(), n = K.coins, m = $('kladModal'); let done = false; try { done = reportedToday.size > 0; } catch(e) {}
    m.querySelector('.modal-content').innerHTML = '<span class="close-modal" role="button" aria-label="' + t.close + '">&times;</span><img class="kl-big" src="' + B + CH[lvl(n)] + '" alt=""><h3>' + t.t + ': ' + t.of(n) + '</h3><p class="kl-s">' + (K.pct && n < 21 ? t.ready(K.pct) + '. ' : '') + say() + '</p>'
      + '<div class="kl-tr"><i style="width:' + n / 21 * 100 + '%"></i>' + [[7, 10], [14, 15], [21, 20]].map(x => '<span class="' + (n >= x[0] ? 'on' : '') + '" style="left:' + x[0] / 21 * 100 + '%"><em>' + x[0] + ' · −' + x[1] + '%</em></span>').join('') + '</div>'
      + '<ul><li>' + t.r1 + ' <img class="kl-c" src="' + COIN + '" alt="">' + '</li><li>' + t.r2 + '</li><li>' + t.r3 + '</li></ul><button type="button" class="btn btn-gold">' + (can() ? t.get(K.pct) : done ? t.okb : t.rep) + '</button>';
    const cl = () => closeModal('kladModal'); m.querySelector('.close-modal').onclick = cl;
    m.querySelector('.btn').onclick = () => { cl(); if(can()) goPlans(); else if(!done) switchTab('challenges'); };
  }
  function open(from){
    if(!K) return; let m = $('kladModal');
    if(!m) { m = document.createElement('div'); m.className = 'modal'; m.id = 'kladModal'; m.setAttribute('data-notr', ''); m.innerHTML = '<div class="modal-content"></div>'; m.addEventListener('click', e => { if(e.target === m) closeModal('kladModal'); }); document.body.appendChild(m); }
    body(); openModal('kladModal'); ls.set('lc_klad_seen'); chest(); news(); try { track('klad_open'); } catch(e) {}
  }
  function goPlans(){ switchTab('plans'); setTimeout(() => { const u = $('klUse'); if(u) u.closest('.pricing-card').scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'center' }); }, 350); }

  // ---------- строка в окне результата ----------
  function result(n0){
    if(!K || K.coins <= n0) return; const t = L(), up = lvl(K.coins) > lvl(n0); let i = 0;
    const r = document.createElement('button'); r.type = 'button'; r.className = 'kl-row'; r.setAttribute('data-notr', '');
    r.innerHTML = '<img src="' + (up ? B + CH[lvl(K.coins)] : COIN) + '" alt=""><span><b>' + (up ? t.open(K.pct) : t.plus) + '</b><small>' + t.of(K.coins) + ' · ' + say() + '</small></span>';
    const iv = setInterval(() => {
      const lit = document.querySelector('.lsp-lit .lsp-gain') || document.querySelector('.lsp-lit h2'), ok = document.querySelector('.lca .lca-ok'), at = lit || ok;
      if(!at) { if(++i > 25) clearInterval(iv); return; }
      clearInterval(iv); if(lit) lit.insertAdjacentElement('afterend', r); else ok.insertAdjacentElement('beforebegin', r);
      r.onclick = () => { const b = r.closest('.lsp-lit') ? r.closest('.lsp-lit').querySelector('.lsp-go') : r.parentElement.querySelector('.lca-ok'); if(b) b.click(); setTimeout(() => open('report'), 300); };
    }, 120);
  }

  // ---------- скидка в «Тарифах» и в окне оплаты ----------
  function strip(el, slim){
    const t = L(), c = can(); el.className = 'kl-use' + (slim ? ' slim' : '') + (c ? on ? ' act' : '' : ' no'); el.setAttribute('data-notr', '');
    el.innerHTML = '<img src="' + COIN + '" alt=""><span class="x"><b>' + (c ? t.on(K.pct) : slim ? t.may : t.t) + '</b>' + (slim ? '' : '<small>' + (c ? on ? t.onS : t.save(fmt(K.full - K.price)) : intro() ? t.intro : say()) + '</small>') + '</span>' + (c ? '<button type="button" aria-pressed="' + on + '">' + (on ? t.off : t.use) + '</button>' : '<em>' + K.coins + '/21' + (slim ? ' ›' : '') + '</em>');
    el.onclick = c ? null : () => open('plans');
  }
  const mainBtn = () => document.querySelector('#tab-plans button[data-pro-main]');
  function use(){
    const b = mainBtn(), card = b && b.closest('.pricing-card'); let u = $('klUse'); if(!card) return;
    if(!K || vip()) { if(u) u.remove(); return; }
    if(!u) { u = document.createElement('div'); u.id = 'klUse'; }
    const pv = card.querySelector('.price-val'); if(b.nextElementSibling !== u) b.insertAdjacentElement('afterend', u);
    strip(u, true); const x = u.querySelector('button'); if(x) x.onclick = () => toggle(pv);
    price(pv);
  }
  function price(pv){ if(!on || !K) return; pv.innerHTML = '<span class="old-price">' + fmt(K.full) + '</span><b class="kl-sale" style="font-weight:inherit">' + fmt(K.price) + '</b> <span data-notr>' + L().mon + '</span>'; }
  let busy = false;
  function toggle(pv){
    if(busy) return; on = !on && can(); try { if(on) track('klad_on'); } catch(e) {}
    if(!on) { syncPromo(); return; }
    if(calm()) { use(); return; }
    busy = true; strip($('klUse'), true); $('klUse').querySelector('button').onclick = () => toggle(pv);
    const far = pv.getBoundingClientRect().top < 125; if(far) pv.closest('.pricing-card').scrollIntoView({ behavior: 'smooth', block: 'center' }); // цена выше экрана: сначала показываем её
    setTimeout(() => slash(pv, () => { price(pv); const s = pv.querySelector('.kl-sale'); s.style.display = 'inline-block'; s.classList.add('kl-pop'); }, () => { busy = false; }), far ? 550 : 0);
  }
  { const _s = syncPromo; syncPromo = function(){ const r = _s.apply(this, arguments); if(!can()) on = false; use(); return r; }; }
  { const _p = openPayModal; openPayModal = function(t, p){
      const mine = String(t) === PLAN && can(), pm = $('payModal'); if(mine && on) p = K.price;
      const r = _p.call(this, t, p); pm.classList.toggle('kl-on', mine && on); let u = $('klPay');
      if(!mine) { if(u) u.remove(); return r; }
      if(!u) { u = document.createElement('div'); u.id = 'klPay'; const cb = $('clickBox'); cb.insertAdjacentElement('beforebegin', u); }
      if(!pm.querySelector('.kl-law')) { const l = document.createElement('p'); l.className = 'kl-law'; l.setAttribute('data-notr', ''); $('clickBox').insertAdjacentElement('afterend', l); }
      const l = pm.querySelector('.kl-law'); l.innerHTML = L().law + ' <span class="link">' + L().offer + '</span>'; l.querySelector('.link').onclick = () => { closeModal('payModal'); showLegal('offer'); };
      strip(u); u.querySelector('button').onclick = () => { on = !on; syncPromo(); openPayModal(PLAN, K.full); };
      if(on) { const g = $('payGift'); if(g) g.style.display = 'block'; }
      return r; }; }

  // коготь дракона рассекает старую цену
  function slash(pv, swap, end){
    const node = [...pv.childNodes].find(n => n.nodeType === 3 && /\d/.test(n.data)), card = pv.closest('.pricing-card'); if(!node || !card) { swap(); end(); return; }
    const rg = document.createRange(); rg.selectNodeContents(node); const pr = rg.getBoundingClientRect(), cr = card.getBoundingClientRect(), W = Math.min(cr.width, pr.width + 150), H = 150, D = Math.min(3, window.devicePixelRatio || 1);
    const cv = document.createElement('canvas'); cv.className = 'kl-fx'; cv.width = W * D; cv.height = H * D; const left = Math.max(0, Math.min(cr.width - W, pr.left - cr.left + pr.width / 2 - W / 2)), top = pr.top - cr.top + pr.height / 2 - H / 2;
    if(getComputedStyle(card).position === 'static') card.style.position = 'relative'; cv.style.cssText = 'left:' + left + 'px;top:' + top + 'px;width:' + W + 'px;height:' + H + 'px'; card.appendChild(cv);
    const x = cv.getContext('2d'); x.scale(D, D); const tx = pr.left - cr.left - left, cx = tx + pr.width / 2, cy = H / 2, cs = getComputedStyle(pv);
    const o = document.createElement('canvas'); o.width = W; o.height = H; const q = o.getContext('2d', { willReadFrequently: true }); q.font = cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily; q.fillStyle = '#fff'; q.textBaseline = 'middle'; q.fillText(node.data.trim(), tx, cy);
    const px = q.getImageData(0, 0, o.width, o.height).data, P = [], len = pr.width * .78, an = -.34, ux = Math.cos(an), uy = Math.sin(an), nx = -uy, ny = ux;
    for(let j = 0; j < o.height; j++) for(let i = 0; i < o.width; i++) if(px[(j * o.width + i) * 4 + 3] > 90) { const s = (i - cx) * nx + (j - cy) * ny, a = (i - cx) * ux + (j - cy) * uy; P.push([i, j, s < 0 ? -1 : 1, (a / len + 1) / 2, Math.random(), Math.random()]); }
    pv.style.visibility = 'hidden'; try { playSound('success'); } catch(e) {}
    const t0 = performance.now(); let sw = false;
    const fin = () => { if(!sw) { sw = true; pv.style.visibility = ''; swap(); } cv.remove(); end(); };
    const guard = setTimeout(fin, 2500);
    (function f(now){
      const t = Math.max(0, (now - t0) / 1000); x.clearRect(0, 0, W, H);
      for(const [i, j, sg, a, r, r2] of P) { const u = t - .08 - a * .14; if(u < 0) { x.globalAlpha = 1; x.fillStyle = '#fff'; x.fillRect(i, j, 1.1, 1.1); continue; } const life = 1 - u / (.45 + r * .45); if(life <= 0) continue; const cut = Math.min(u * 60, 7), dr = u * u * (60 + r * 170); x.globalAlpha = life; x.fillStyle = r2 > .6 ? '#fcd34d' : r2 > .3 ? '#c4b5fd' : '#fff'; x.fillRect(i + nx * sg * cut + (r2 - .5) * 70 * u + ux * 30 * u, j + ny * sg * cut + dr * .7 - r2 * 30 * u, 1.5, 1.5); }
      x.globalAlpha = 1; x.globalCompositeOperation = 'lighter';
      if(t < .26) { const R = H / 2 - 2, a = t < .07 ? t / .07 : 1 - (t - .07) / .19; x.save(); x.translate(cx, cy); x.scale(Math.max(1, Math.min(cx, W - cx) / R), 1); const g = x.createRadialGradient(0, 0, 0, 0, 0, R); g.addColorStop(0, 'rgba(255,255,255,' + a * .85 + ')'); g.addColorStop(.35, 'rgba(167,139,250,' + a * .5 + ')'); g.addColorStop(1, 'rgba(124,58,237,0)'); x.fillStyle = g; x.fillRect(-R, -R, R * 2, R * 2); x.restore(); }
      [-15, 0, 15].forEach((of, k) => { const u = (t - .03 * k) / .2; if(u < 0 || t > .62) return; const hd = Math.min(1, u), tl = Math.max(0, Math.min(1, (t - .2 - .03 * k) / .36)), l = len * (k === 1 ? 1.12 : .86), A = [cx - ux * l + nx * of, cy - uy * l + ny * of], Z = [A[0] + ux * 2 * l * hd, A[1] + uy * 2 * l * hd], S = [A[0] + ux * 1.4 * l * tl, A[1] + uy * 1.4 * l * tl], m = [(S[0] + Z[0]) / 2, (S[1] + Z[1]) / 2];
        [[9, 'rgba(124,58,237,.35)'], [5, 'rgba(167,139,250,.6)'], [2, '#fff']].forEach(([w, c]) => { w *= (1 - tl) * (k === 1 ? 1.25 : .85); x.fillStyle = c; x.beginPath(); x.moveTo(S[0], S[1]); x.quadraticCurveTo(m[0] + nx * w, m[1] + ny * w - 4, Z[0], Z[1]); x.quadraticCurveTo(m[0] - nx * w, m[1] - ny * w - 4, S[0], S[1]); x.fill(); });
        if(u < 1) { const g = x.createRadialGradient(Z[0], Z[1], 0, Z[0], Z[1], 20); g.addColorStop(0, '#fff'); g.addColorStop(.3, 'rgba(252,211,77,.8)'); g.addColorStop(1, 'rgba(124,58,237,0)'); x.fillStyle = g; x.fillRect(Z[0] - 20, Z[1] - 20, 40, 40); } });
      x.globalCompositeOperation = 'source-over';
      if(t > .36 && !sw) { sw = true; pv.style.visibility = ''; swap(); }
      if(t < 1.05) requestAnimationFrame(f); else { clearTimeout(guard); cv.remove(); end(); }
    })(t0);
  }

  // ---------- новинка на главной: пока не открыл клад или не закрыл ----------
  function news(){
    let n = $('klNews'); const t = L(), g = $('lcGreetCard'); let has = false, day = ''; try { has = histDays.size > 0; day = TODAY; } catch(e) {}
    if(!K || !g || !has || day > NEW_UNTIL || ls.get('lc_klad_seen') || ls.get('lc_klad_nx')) { if(n) n.remove(); return; }
    if(!n) { n = document.createElement('div'); n.id = 'klNews'; n.setAttribute('data-notr', ''); g.insertAdjacentElement('afterend', n); }
    n.innerHTML = '<button type="button" class="g"><img src="' + B + CH[2] + '" alt=""><span><b>' + t.news + '</b><small>' + t.newsS + '</small></span></button><button type="button" class="x" aria-label="' + t.close + '">&times;</button>';
    n.querySelector('.g').onclick = () => open('news'); n.querySelector('.x').onclick = () => { ls.set('lc_klad_nx'); n.remove(); };
  }

  // ---------- подключение ----------
  Object.assign(ERRMAP, { klad_empty: 'Монет в кладе пока не хватает на скидку.', klad_busy: 'Предыдущая оплата со скидкой ещё идёт. Подождите 15 минут и попробуйте снова.' });
  try { Object.assign(UZ_EXACT, { 'Монет в кладе пока не хватает на скидку.': "Xazinadagi tangalar chegirma uchun hali yetarli emas.", 'Предыдущая оплата со скидкой ещё идёт. Подождите 15 минут и попробуйте снова.': "Chegirmali oldingi to'lov hali davom etmoqda. 15 daqiqa kutib, qayta urinib ko'ring." });
    if(window.EN_EXACT) Object.assign(window.EN_EXACT, { 'Монет в кладе пока не хватает на скидку.': 'Not enough coins for a discount yet.', 'Предыдущая оплата со скидкой ещё идёт. Подождите 15 минут и попробуйте снова.': 'Your previous discounted payment is still in progress. Wait 15 minutes and try again.' }); } catch(e) {}
  window.lcKlad = { on: () => on && can(), open, load, state: () => K };
  let at = 0;
  { const _as = window.applyState; if(typeof _as === 'function') window.applyState = function(){ const r = _as.apply(this, arguments); if(uid() !== who || Date.now() - at > 20000) { at = Date.now(); setTimeout(load, 300); } else paint(); return r; }; }
  { const _st = switchTab; switchTab = function(t){ const r = _st.apply(this, arguments); if(t === 'pet' || t === 'plans') load(); return r; }; }
  { const _tl = toggleLanguage; toggleLanguage = function(){ const r = _tl.apply(this, arguments); setTimeout(paint, 50); return r; }; }
  function hook(){ const _s = submitChallengeReport; submitChallengeReport = async function(){
    const c0 = (() => { try { return reportedToday.size; } catch(e) { return 0; } })(), n0 = K ? K.coins : null, r = await _s.apply(this, arguments);
    if(n0 !== null && reportedToday.size > c0) { at = Date.now(); load().then(() => result(n0)); }
    return r; }; }
  if(document.readyState === 'complete') hook(); else window.addEventListener('load', hook);
  setTimeout(() => { if(uid() && !K) load(); }, 1500);
})();
