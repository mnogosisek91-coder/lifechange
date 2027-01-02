// ===================== «По моим следам»: новый человек приходит по QR или ссылке сертификата, идёт тот же челлендж, хозяин получает награды =====================
// Сервер: cert_walk_join / cert_walk_list (tools/walk/*.sql), пуши: Edge Function cert-walk. Пока их нет, раздел молча не показывается.
// Посмотреть с примером данных без сервера: /?sled=demo
(function(){
  const B = 'assets/walk/', IMG = { top: 'top.ff3d6443.webp', mid: 'mid.d2e041b1.webp', bot: 'bot.fee87470.webp', silk: 'silk.2f037191.webp' };
  const BOLT = 'assets/i/cd34269565.webp', GEM = 'assets/pet/ic-gem.3cc672d8.webp', CROWN = 'assets/i/590d41c36a.webp';
  const pl = (n, a) => { const x = n % 10, y = n % 100; return a[(x === 1 && y !== 11) ? 0 : (x >= 2 && x <= 4 && (y < 12 || y > 14)) ? 1 : 2]; };
  const ot = n => n + ' ' + pl(n, ['отчёт', 'отчёта', 'отчётов']);
  const T = {
    ru: { t: 'По моим следам', cnt: n => n ? 'За тобой ' + pl(n, ['идёт', 'идут', 'идут']) + ' ' + n + ' ' + pl(n, ['человек', 'человека', 'человек']) : 'Пока за тобой никто не идёт', row: 'Кто идёт по твоим сертификатам', none: 'Позови первого и получай награды',
          fin: n => n + ' ' + pl(n, ['дошёл', 'дошли', 'дошли']) + ' до конца', prog: 'Награды за каждый их шаг', pro: 'Месяц PRO', proS: 'Когда трое дойдут до конца', proN: n => 'Уже получено месяцев: ' + n, of: (a, b) => a + ' из ' + b,
          wait: 'Ждём первый отчёт', done: 'Сертификат получен', n1: 'Первый отчёт, и тебе +300', n2: k => 'Ещё ' + ot(k) + ', и тебе +600', n3: k => 'Ещё ' + ot(k) + ', и тебе +1 000', n4: 'И ещё +500 самоцветов твои', quiet: 'Давно без отчёта. Напиши, поддержи',
          emT: 'Стань первым следом', em: 'Покажи другу свой сертификат. Он сканирует QR или открывает ссылку и проходит тот же путь, а награды идут тебе.', lad: 'За каждого, кто пошёл следом', l1: 'Первый отчёт принят', l2: 'Дошёл до середины', l3: 'Получил сертификат', rule: 'Считаются новые люди, которые раньше не были в LifeChange.',
          call: 'Позвать по моим следам', more: 'Позвать ещё', msg: t => 'Путь «' + t + '» пройден до конца. А ты сможешь? Иди по моим следам:', copied: 'Ссылка скопирована', demo: 'Это пример, отправлять пока нечего', close: 'Закрыть', join: n => n ? 'Ты идёшь по следам: ' + n : 'Ты встал на чужой след. Дойди до конца!', sp: 'искр', gm: 'самоцветов', nm: 'Новый человек' },
    uz: { t: 'Mening izimdan', cnt: n => n ? 'Izingizdan ' + n + ' kishi kelyapti' : "Hozircha izingizdan hech kim kelmayapti", row: 'Sertifikatlaringiz ortidan kim kelyapti', none: 'Birinchisini chaqiring va mukofot oling',
          fin: n => n + " kishi oxirigacha yetdi", prog: 'Har bir qadami uchun sizga mukofot', pro: 'Bir oylik PRO', proS: 'Uch kishi oxirigacha yetganda', proN: n => 'Olingan oylar: ' + n, of: (a, b) => b + ' dan ' + a,
          wait: 'Birinchi hisobotni kutyapmiz', done: 'Sertifikat olindi', n1: 'Birinchi hisobot uchun sizga +300', n2: k => 'Yana ' + k + ' ta hisobot va sizga +600', n3: k => 'Yana ' + k + ' ta hisobot va sizga +1 000', n4: 'Yana +500 qimmatbaho tosh sizniki', quiet: "Anchadan beri hisobot yo'q. Yozing, qo'llab-quvvatlang",
          emT: "Birinchi izni qoldiring", em: "Do'stingizga sertifikatingizni ko'rsating. U QR-kodni skanerlaydi yoki havolani ochib, xuddi shu yo'ldan o'tadi, mukofot esa sizga keladi.", lad: 'Izingizdan kelgan har bir kishi uchun', l1: 'Birinchi hisobot qabul qilindi', l2: "Yo'lning yarmiga yetdi", l3: 'Sertifikat oldi', rule: "Faqat LifeChange'da ilgari bo'lmagan yangi odamlar hisoblanadi.",
          call: 'Izimdan chaqirish', more: 'Yana chaqirish', msg: t => '«' + t + "» yo'li oxirigacha bosib o'tildi. Sen-chi, uddalaysanmi? Izimdan kel:", copied: 'Havola nusxalandi', demo: "Bu namuna, hozircha yuboradigan narsa yo'q", close: 'Yopish', join: n => n ? n + ' izidan ketyapsiz' : 'Siz izdan ketyapsiz. Oxirigacha yeting!', sp: 'uchqun', gm: 'qimmatbaho tosh', nm: 'Yangi odam' },
    en: { t: 'In my footsteps', cnt: n => n ? n + (n === 1 ? ' person is' : ' people are') + ' following you' : 'Nobody is following you yet', row: 'Who follows your certificates', none: 'Call the first one and earn rewards',
          fin: n => n + ' made it to the end', prog: 'Rewards for every step they take', pro: 'A month of PRO', proS: 'When three reach the end', proN: n => 'Months earned: ' + n, of: (a, b) => a + ' of ' + b,
          wait: 'Waiting for the first report', done: 'Certificate earned', n1: 'First report: +300 for you', n2: k => k + ' more report' + (k === 1 ? '' : 's') + ': +600 for you', n3: k => k + ' more report' + (k === 1 ? '' : 's') + ': +1,000 for you', n4: 'Plus 500 gems for you', quiet: 'No report for a while. Send a kind word',
          emT: 'Leave the first footprint', em: 'Show a friend your certificate. They scan the QR or open the link and take the same path, and the rewards come to you.', lad: 'For everyone who follows', l1: 'First report accepted', l2: 'Reached the middle', l3: 'Earned the certificate', rule: 'Only people new to LifeChange count.',
          call: 'Call someone to follow', more: 'Call another', msg: t => '“' + t + '” is done, start to finish. Can you do it? Follow my footsteps:', copied: 'Link copied', demo: 'This is a sample, nothing to send yet', close: 'Close', join: n => n ? 'You are following ' + n : 'You are on the trail. Go all the way!', sp: 'sparks', gm: 'gems', nm: 'Someone new' }
  };
  const lm = () => { try { return langMode(); } catch(e) { return 'ru'; } }, TR = () => T[lm()] || T.ru;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const logged = () => { try { return !!sbUid; } catch(e) { return false; } }, droid = document.documentElement.classList.contains('lc-android');
  const ic = (s, a, z) => '<img src="' + s + '" alt="' + esc(a || '') + '" width="' + (z || 20) + '" height="' + (z || 20) + '">';
  const num = n => String(n).replace(/\B(?=(\d{3})+$)/g, ' ');
  const C = () => window.__lcCert, priv = k => /^(r|w)\d/.test(k), half = d => Math.ceil(d / 2);
  let D = null, demo = false, off = false, at = 0;   // D: ответ cert_walk_list { done, pro, list }

  const st = document.createElement('style'); st.textContent = `
.wk-pl{display:flex;align-items:center;gap:12px;width:100%;box-sizing:border-box;margin:14px 0 0;padding:11px 14px;border:1.5px solid #f5b82e;border-radius:16px;color:#f8fafc;text-align:left;font:inherit;cursor:pointer;background:radial-gradient(120% 160% at 0 0,rgba(251,191,36,.2),transparent 55%),linear-gradient(135deg,#33215f,#1d1446);box-shadow:inset 0 1px 0 rgba(255,243,196,.25),0 8px 22px rgba(0,0,0,.35)}
.wk-pl:after{content:"›";font-size:1.6rem;line-height:1;color:#fcd98a}.wk-pl>span:nth-child(2){flex:1;min-width:0}.wk-pl b{display:block;font-size:1rem;line-height:1.25;color:#fff3c4}.wk-pl small{display:block;margin-top:2px;font-size:.8rem;line-height:1.3;color:#d6cff0}
.wk-avs{display:flex;flex:none}.wk-avs>*+*{margin-left:-13px!important}.wk-avs>img.wk-seal{width:44px;height:44px;filter:drop-shadow(0 2px 5px rgba(0,0,0,.5))}
#ctView.wk .ct-img img{max-height:52vh;max-height:52dvh}#ctView.wk .ct-btns{flex-direction:column}#ctView.wk .ct-btns .btn{flex:none;width:100%}
#wkWin{position:fixed;inset:0;z-index:99100;overflow-y:auto;overscroll-behavior:contain;background:radial-gradient(80% 50% at 50% 0,rgba(88,48,140,.55),transparent),rgba(6,4,16,.93);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
#wkWin .fr{position:relative;width:min(100%,460px);margin:0 auto;padding:10px 6px calc(14px + env(safe-area-inset-bottom,0px));box-sizing:border-box;color:#f8fafc;font-family:Inter,sans-serif;animation:wkIn .45s cubic-bezier(.2,.9,.3,1.08) both}
@keyframes wkIn{from{opacity:0;transform:translateY(26px) scale(.96)}to{opacity:1;transform:none}}
#wkWin .bx{position:relative;filter:drop-shadow(0 18px 40px rgba(0,0,0,.65))}#wkWin .bx:before{content:"";position:absolute;inset:2% 5% 2.2%;background:url(${B + IMG.silk}) center/cover,#26103f}
#wkWin .top,#wkWin .bot{position:relative;display:block;width:100%;height:auto;pointer-events:none}#wkWin .md{position:relative;background:url(${B + IMG.mid}) 0 0/100% auto;background-repeat:no-repeat round;padding:0 11.2%}
#wkWin .x{position:absolute;right:10px;top:12px;z-index:3;width:44px;height:44px;padding:0;border:1.5px solid #f5b82e;border-radius:50%;background:linear-gradient(160deg,#3a2468,#190f3a);color:#fff3c4;font:400 25px/40px Inter,sans-serif;cursor:pointer}
#wkWin h3{margin:-6px 0 0;text-align:center;font:700 1.75rem/1.15 LCpf,Georgia,serif;background:linear-gradient(180deg,#fff7d6,#ecc25a 60%,#b8862b);-webkit-background-clip:text;background-clip:text;color:transparent}
#wkWin .sub{margin:5px 0 15px;text-align:center;font-size:.92rem;line-height:1.35;color:#e3dcf5}
#wkWin .cd{position:relative;margin:0 0 11px;padding:12px;border-radius:15px;border:1px solid rgba(236,194,90,.42);background:linear-gradient(160deg,rgba(66,38,112,.88),rgba(24,13,52,.92));box-shadow:inset 0 1px 0 rgba(255,243,196,.16)}
#wkWin .pro{border:1.5px solid #f5b82e;background:radial-gradient(110% 150% at 0 0,rgba(251,191,36,.34),transparent 60%),linear-gradient(150deg,#4a2c78,#1f1145)}#wkWin .hd{display:flex;align-items:center;gap:11px}#wkWin .hd>div{flex:1;min-width:0}
#wkWin .hd b{display:block;font-size:1rem;line-height:1.25;overflow-wrap:anywhere}#wkWin .pro b{font-size:1.12rem;color:#fde68a}#wkWin .hd small{display:block;margin-top:2px;font-size:.8rem;line-height:1.3;color:#d6cff0}
#wkWin .gt{display:flex;align-items:center;gap:5px;font-weight:800;color:#fde68a;white-space:nowrap}#wkWin img{vertical-align:middle;flex:none}
#wkWin .sg{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;margin-top:11px}#wkWin .sg i{height:9px;border-radius:6px;background:rgba(255,255,255,.14);box-shadow:inset 0 1px 2px rgba(0,0,0,.5)}#wkWin .sg i.on{background:linear-gradient(90deg,#f59e0b,#fde68a);box-shadow:0 0 12px rgba(251,191,36,.6)}
#wkWin .tr{position:relative;height:9px;margin:17px 13px 15px 9px;border-radius:6px;background:rgba(255,255,255,.14);box-shadow:inset 0 1px 2px rgba(0,0,0,.5)}#wkWin .tr>i{position:absolute;left:0;top:0;bottom:0;border-radius:6px;background:linear-gradient(90deg,#f59e0b,#fde68a);box-shadow:0 0 12px rgba(251,191,36,.55)}
#wkWin .tr span{position:absolute;top:-8px;width:25px;height:25px;margin-left:-12px;border-radius:50%;background:#1c1040;box-shadow:0 0 0 1.5px #7c6fa6}#wkWin .tr span img{width:25px;height:25px;display:block;filter:grayscale(1) brightness(.6)}#wkWin .tr span.on{box-shadow:0 0 0 1.5px #fde68a,0 0 12px rgba(251,191,36,.75)}#wkWin .tr span.on img{filter:none}
#wkWin .nx{font-size:.84rem;line-height:1.35;color:#e3dcf5}#wkWin .nx.q{color:#fdba74}
#wkWin .lad h4{margin:0 0 8px;font-size:.92rem;color:#fde68a}#wkWin .lad p{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0;padding:7px 0;border-top:1px solid rgba(236,194,90,.2);font-size:.87rem;line-height:1.3;color:#e9e4f7}#wkWin .lad .gt{font-size:.9rem;color:#fff3c4}
#wkWin .em{text-align:center;padding:16px 14px}#wkWin .em b{display:block;font-size:1.08rem;color:#fde68a;margin-bottom:6px}#wkWin .em span{font-size:.88rem;line-height:1.45;color:#e3dcf5}
#wkWin .go,#ctView.wk .ct-btns .btn-gold{min-height:54px;border:0;border-radius:15px;font:800 1.05rem/1.2 Inter,sans-serif;color:#2a1304;cursor:pointer;background:linear-gradient(180deg,#fff0b8,#f7c545 45%,#d98f14);box-shadow:inset 0 1px 0 rgba(255,255,255,.75),inset 0 -2px 0 rgba(120,66,4,.35),0 8px 24px rgba(245,158,11,.38)}#wkWin .go{display:block;width:100%;margin:4px 0 0}#wkWin .go:active{transform:translateY(1px)}
#wkWin .rl{margin:10px 2px 0;text-align:center;font-size:.77rem;line-height:1.4;color:#c6bce0}
#wkWin .bw{position:relative;margin-top:-4px}#wkWin .bw b{position:absolute;left:50%;top:58.4%;transform:translate(-50%,-50%);font:700 1.3rem/1 Inter,sans-serif;color:#5a3c08;text-shadow:0 1px 0 rgba(255,255,255,.4)}
#wkWin button:focus-visible,.wk-pl:focus-visible{outline:3px solid #a5b4fc;outline-offset:2px}@media (prefers-reduced-motion:reduce){#wkWin .fr{animation:none}}`;
  document.head.appendChild(st);

  const av = (f, z) => { const n = f.name || TR().nm; try { return window.lcAvatar.circle(f.av, n, z); } catch(e) { return ''; } };
  const got = f => (f.n >= 1 ? 300 : 0) + (f.n >= half(f.d) ? 600 : 0) + (f.fin ? 1000 : 0);
  const ready = () => !!D;

  // ---------- плашка под сертификатом и в профиле ----------
  function plate(no){
    if(!D) return ''; const t = TR(), l = D.list.filter(f => !no || f.no === no), fin = l.filter(f => f.fin).length;
    return '<button type="button" class="wk-pl" data-notr data-noic onclick="lcWalk.open()"><span class="wk-avs">' + (l.length ? l.slice(0, 3).map(f => av(f, 44)).join('') : ic(CROWN, '', 44)) + '</span><span><b>' + esc(t.t) + (l.length ? ': ' + l.length : '') + '</b><small>' + esc(!l.length ? t.none : fin ? t.fin(fin) : t.prog) + '</small></span></button>';
  }

  // ---------- окно ----------
  function friend(f){
    const t = TR(), h = half(f.d), L = (C() && C().title(f.k)) || '', days = f.last ? Math.floor((Date.now() - Date.parse(f.last + 'T00:00:00+05:00')) / 864e5) : 0, q = !f.fin && f.n > 0 && days >= 2;
    const nx = f.fin ? t.n4 : q ? t.quiet : f.n < 1 ? t.n1 : f.n < h ? t.n2(h - f.n) : t.n3(f.d - f.n), g = got(f);
    const dot = (p, on, s) => '<span class="' + (on ? 'on' : '') + '" style="left:' + p + '%">' + ic(s, '', 25) + '</span>';
    return '<div class="cd"><div class="hd">' + av(f, 48) + '<div><b>' + esc(f.name || t.nm) + '</b><small>' + (L ? esc('«' + L + '»') + '<br>' : '') + esc(f.fin ? t.done : f.n < 1 ? t.wait : t.of(f.n, f.d)) + '</small></div>' + (g ? '<span class="gt">+' + num(g) + ic(BOLT, t.sp, 22) + '</span>' : '') + '</div>'
      + '<div class="tr"><i style="width:' + Math.min(100, f.n / f.d * 100) + '%"></i>' + dot(1 / f.d * 100, f.n >= 1, BOLT) + dot(h / f.d * 100, f.n >= h, BOLT) + dot(100, f.fin, GEM) + '</div><div class="nx' + (q ? ' q' : '') + '">' + esc(nx) + '</div></div>';
  }
  function body(){
    const el = document.getElementById('wkWin'); if(!el || !D) return; const t = TR(), l = D.list, m = D.done % 3, done = D.pro && !m ? 0 : m;
    el.querySelector('.fr').innerHTML = '<button type="button" class="x" aria-label="' + esc(t.close) + '">×</button><div class="bx"><img class="top" src="' + B + IMG.top + '" alt="" width="794" height="322"><div class="md"><h3 id="wkH">' + esc(t.t) + '</h3><p class="sub">' + esc(t.cnt(l.length)) + '</p>'
      + (droid ? '' : '<div class="cd pro"><div class="hd">' + ic(CROWN, '', 52) + '<div><b>' + esc(t.pro) + '</b><small>' + esc(t.proS) + (D.pro ? '<br>' + esc(t.proN(D.pro)) : '') + '</small></div><span class="gt">' + esc(t.of(done, 3)) + '</span></div><div class="sg">' + [0, 1, 2].map(i => '<i class="' + (i < done ? 'on' : '') + '"></i>').join('') + '</div></div>')
      + (l.length ? l.map(friend).join('') : '<div class="cd em"><b>' + esc(t.emT) + '</b><span>' + esc(t.em) + '</span></div>')
      + '<div class="cd lad"><h4>' + esc(t.lad) + '</h4><p>' + esc(t.l1) + '<span class="gt">300' + ic(BOLT, t.sp) + '</span></p><p>' + esc(t.l2) + '<span class="gt">600' + ic(BOLT, t.sp) + '</span></p><p>' + esc(t.l3) + '<span class="gt">1 000' + ic(BOLT, t.sp) + ' 500' + ic(GEM, t.gm) + '</span></p></div>'
      + '<button type="button" class="go">' + esc(l.length ? t.more : t.call) + '</button><p class="rl">' + esc(t.rule) + '</p></div><div class="bw"><img class="bot" src="' + B + IMG.bot + '" alt="" width="794" height="250"><b aria-hidden="true">' + l.length + '</b></div></div>';
    el.querySelector('.x').onclick = close; el.querySelector('.go').onclick = () => { const s = C() && C().state(), c = s && s.certs.find(x => !priv(x.k)); if(c) share(c); };
  }
  let back = null; const key = e => { if(e.key === 'Escape') { e.stopPropagation(); close(); } };
  function close(){ const e = document.getElementById('wkWin'); if(e) e.remove(); document.removeEventListener('keydown', key, true); if(back && back.isConnected) back.focus(); back = null; }
  function open(){
    if(!D) return; close(); back = document.activeElement; const el = document.createElement('div'); el.id = 'wkWin'; el.setAttribute('data-notr', ''); el.setAttribute('data-noic', ''); el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-labelledby', 'wkH');
    el.innerHTML = '<div class="fr"></div>'; el.addEventListener('click', e => { if(e.target === el) close(); }); document.body.appendChild(el); document.addEventListener('keydown', key, true); try { window.lcCertDraw.fonts(); } catch(e) {} body(); el.querySelector('.x').focus(); load(true);
  }

  // ---------- позвать: картинка сертификата (если есть) и ссылка ----------
  const say = m => { try { toast(m); } catch(e) {} };
  async function share(c, file){
    const t = TR(); if(demo) { say(t.demo); return; } if(!C()) return;
    const url = 'https://lifechange.uz/sertifikat/?c=' + C().link(c), text = t.msg(C().title(c.k, c.t)) + ' ' + url;
    try { if(file && navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], text }); return; } if(navigator.share) { await navigator.share({ text }); return; } } catch(e) { if(e && e.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(text); say(t.copied); } catch(e) { prompt(t.call, url); }
  }

  // ---------- данные ----------
  async function load(force){
    if(demo || off || !logged() || (!force && Date.now() - at < 60000)) return; const s = C() && C().state(); if(!s || !s.certs.some(c => !priv(c.k))) return;
    const u = sbUid; at = Date.now();
    try { const r = await rpc('cert_walk_list'); if(!logged() || sbUid !== u || !r || !Array.isArray(r.list)) return; D = r; C().shelf(); body(); }
    catch(e) { if(/cert_walk|PGRST202|schema cache/i.test(String(e && (e.code + ' ' + e.message)))) off = true; }
  }
  // гость пришёл по сертификату: помним код до входа, потом встаём на след
  const KEY = 'lc_walk'; let joining = false;
  try { const q = new URLSearchParams(location.search).get('walk'); if(q && /^[0-9a-f]{16}$/.test(q)) localStorage.setItem(KEY, JSON.stringify({ c: q, at: Date.now() })); } catch(e) {}
  async function join(){
    let w = null; try { w = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch(e) {} if(!w || joining || !logged()) return;
    const drop = () => { try { localStorage.removeItem(KEY); } catch(e) {} }; if(!w.c || Date.now() - w.at > 7 * 864e5) { drop(); return; }
    joining = true; try { const r = await rpc('cert_walk_join', { p_code: w.c }); drop(); if(r && r.ok) say('👣 ' + TR().join(r.name)); } catch(e) {} joining = false;
  }
  try { const _r = rpc; rpc = async function(name){ const r = await _r.apply(this, arguments); if(name === 'get_state') join(); if(name === 'cert_sync') setTimeout(load, 50); return r; }; } catch(e) {}
  try { const _s = resetGameState; resetGameState = function(){ if(!demo) { D = null; at = 0; close(); } return _s.apply(this, arguments); }; } catch(e) {}
  const re = () => setTimeout(body, 220);
  try { const _t = toggleLanguage; toggleLanguage = function(){ const r = _t.apply(this, arguments); re(); return r; }; } catch(e) {}
  { const _l = window.setLang; if(typeof _l === 'function') window.setLang = function(){ const r = _l.apply(this, arguments); re(); return r; }; }

  // уведомления в базе на русском: узбекский текст подставляем здесь
  const M = [
    [/^👣 (.+): первый отчёт по твоим следам$/, (n, x) => [n + ': izingizdan birinchi hisobot', 'Sizga +300 uchqun. Yarmigacha ' + x[1] + ' ta hisobot qoldi, u yerda yana +600.']],
    [/^👣 (.+): сдан (\d+)-й отчёт$/, (n, x, g) => [n + ': ' + g + '-hisobot topshirildi', 'Yarmigacha ' + x[0] + " ta hisobot qoldi va sizga +600 uchqun. Qo'llab-quvvatlang."]],
    [/^👣 (.+): половина пути$/, (n, x) => [n + ": yo'lning yarmi", 'Sizga +600 uchqun. Sertifikatgacha ' + x[1] + ' ta hisobot qoldi, u yerda +1 000 uchqun va 500 qimmatbaho tosh.']],
    [/^👣 (.+): финиш рядом$/, (n, x) => [n + ': marra yaqin', 'Sertifikatgacha ' + x[0] + ' ta hisobot qoldi va sizga +1 000 uchqun va 500 qimmatbaho tosh.']],
    [/^👣 (.+): сертификат получен!$/, (n, x, g, b) => { const k = /дошедших: (\d)/.exec(b); return [n + ': sertifikat olindi!', 'Sizga +1 000 uchqun va 500 qimmatbaho tosh.' + (k ? ' Bir oylik PRO uchun yana ' + k[1] + ' kishi yetib borishi kerak.' : '')]; }],
    [/^👣 (.+): второй день без отчёта$/, (n, x) => [n + ': ikkinchi kun hisobotsiz', "Yo'lni tashlab qo'ymasidan yozing. Topshirilgan hisobotlar: " + x[0] + '.']],
    [/^👑 Тебе месяц PRO$/, () => ['👑 Sizga bir oylik PRO', "Izingizdan uch kishi oxirigacha yetdi. PRO 30 kunga yoqildi."]]];
  try { const _m = window.mergeNotifs; window.mergeNotifs = function(){ try { USER_NOTIFS.forEach(o => { if(o.title_uz) return; for(const [r, f] of M) { const m = r.exec(o.title || ''); if(m) { const z = f(m[1], String(o.text || '').match(/\d+/g) || [], m[2], o.text || ''); o.title_uz = (m[1] ? '👣 ' : '') + z[0]; o.text_uz = z[1]; break; } } }); } catch(e) {} return _m.apply(this, arguments); }; } catch(e) {}

  window.lcWalk = { css: st.textContent, img: IMG, ready, plate, open, share, call: () => TR().call };

  // ---------- пример: /?sled=demo ----------
  try { if(new URLSearchParams(location.search).get('sled') === 'demo') {
    demo = true; { const h = document.createElement('style'); h.textContent = '#lcWelcome,#lcGreet,.lsp,.modal{display:none!important}'; document.head.appendChild(h); } const day = n => new Date(Date.now() + 5 * 36e5 - n * 864e5).toISOString().slice(0, 10), k = 'c20_title';
    let n = 0; const go = setInterval(() => { if(++n > 80) return clearInterval(go); if(document.readyState !== 'complete' || !C() || typeof CHALLENGES === 'undefined') return; clearInterval(go);
      const key = Object.keys(CHALLENGES).find(x => /Путь самурая/.test(C().title(x) || CHALLENGES[x].title || '')) || k;
      D = { done: 1, pro: 0, list: [ { name: 'Диёр', av: 'g:boxer', k: key, n: 14, d: 21, no: 7, last: day(0), fin: false }, { name: 'Азиз', av: 'g:blackcat', k: key, n: 7, d: 21, no: 7, last: day(1), fin: false }, { name: 'Мадина', av: 'g:archer', k: key, n: 21, d: 21, no: 7, last: day(3), fin: true } ] };
      C().demo({ no: 7, k: key, t: 's', d: 21, p: true, on: day(3), c: '0000000000000000', seen: true }, 'Султан'); }, 250);
  } } catch(e) {}
})();
