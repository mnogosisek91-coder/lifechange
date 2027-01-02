// ===================== «Сертификат дисциплины»: полка в профиле, проявление в окне челленджа, выдача =====================
// Рисует js/lcCertDraw.js. Сервер: cert_sync / cert_name_set / cert_seen (tools/cert/*.sql). Если их нет, полка и выдача молча не показываются.
(function(){
  if(!window.lcCertDraw) return;
  const pl = (n, a) => { const x = n % 10, y = n % 100; return a[(x === 1 && y !== 11) ? 0 : (x >= 2 && x <= 4 && (y < 12 || y > 14)) ? 1 : 2]; };
  const T = {
    ru: { shelf: 'Мои сертификаты', cnt: n => n + ' ' + pl(n, ['сертификат', 'сертификата', 'сертификатов']), empty: 'Пройди любой челлендж до конца и получи именной сертификат.', first: 'Получи первый', of: (a, b) => a + ' из ' + b, all3: 'все 3 этапа',
          lv: { b: 'Коготь дракона', s: 'Взгляд дракона', g: 'Лик дракона', k: 'Дракон' }, mt: { b: 'бронза', s: 'серебро', g: 'золото', k: 'чёрный' }, hint: (n, l, m) => 'За ' + n + ' ' + pl(n, ['день', 'дня', 'дней']) + ': сертификат «' + l + '», ' + m, got: 'Сертификат получен', open: 'Открыть',
          left: n => 'До сертификата ' + n + ' ' + pl(n, ['отчёт', 'отчёта', 'отчётов']), sub: 'С каждым отчётом он ярче. Нажми, чтобы рассмотреть.', done: 'Сертификат твой!', newT: 'Твой сертификат!', newM: n => 'И ещё ' + n + ' на полке в профиле', pvT: 'Так он будет выглядеть', pvS: n => 'Осталось ' + n + ' ' + pl(n, ['отчёт', 'отчёта', 'отчётов']),
          nameL: 'Как написать имя в сертификате?', nameP: 'Имя и фамилия', nameH: 'Вписывается один раз, потом не меняется. Имя увидит тот, кому ты покажешь сертификат. Можно указать псевдоним.', nameB: 'Вписать имя', nameQ: n => 'Вписать «' + n + '»? Поменять потом нельзя.', nameE: 'Только буквы, от 2 до 32 символов, без мата и слов «админ», «LifeChange».', dl: 'Скачать', sh: 'Поделиться', close: 'Закрыть', err: 'Не получилось. Проверь интернет и попробуй ещё раз.', txt: 'Мой сертификат дисциплины LifeChange', wait: 'Готовим сертификат…' },
    uz: { shelf: 'Sertifikatlarim', cnt: n => n + ' ta sertifikat', empty: "Istalgan chellenjni oxirigacha o'ting va nomingizga sertifikat oling.", first: 'Birinchisini oling', of: (a, b) => b + ' dan ' + a, all3: 'barcha 3 bosqich',
          lv: { b: "Ajdaho tirnog'i", s: 'Ajdaho nigohi', g: 'Ajdaho chehrasi', k: 'Ajdaho' }, mt: { b: 'bronza', s: 'kumush', g: 'oltin', k: 'qora' }, hint: (n, l, m) => n + ' kun uchun: «' + l + '» sertifikati, ' + m, got: 'Sertifikat olindi', open: 'Ochish',
          left: n => 'Sertifikatgacha ' + n + ' ta hisobot', sub: "Har bir hisobot bilan u yorqinroq bo'ladi. Ko'rish uchun bosing.", done: 'Sertifikat sizniki!', newT: 'Sizning sertifikatingiz!', newM: n => 'Profildagi javonda yana ' + n + ' ta', pvT: "U shunday ko'rinadi", pvS: n => n + ' ta hisobot qoldi',
          nameL: 'Sertifikatda ismingiz qanday yozilsin?', nameP: 'Ism va familiya', nameH: "Bir marta yoziladi, keyin o'zgarmaydi. Ismni sertifikatni ko'rsatgan odamingiz ko'radi. Taxallus ham mumkin.", nameB: 'Ismni yozish', nameQ: n => '«' + n + "» deb yozilsinmi? Keyin o'zgartirib bo'lmaydi.", nameE: "Faqat harflar, 2 dan 32 belgigacha, so'kinishsiz va «admin», «LifeChange» so'zlarisiz.", dl: 'Yuklab olish', sh: 'Ulashish', close: 'Yopish', err: "Bo'lmadi. Internetni tekshirib, qayta urinib ko'ring.", txt: 'LifeChange intizom sertifikatim', wait: 'Sertifikat tayyorlanmoqda…' },
    en: { shelf: 'My certificates', cnt: n => n + (n === 1 ? ' certificate' : ' certificates'), empty: 'Finish any challenge and get a certificate with your name.', first: 'Get your first', of: (a, b) => a + ' of ' + b, all3: 'all 3 stages',
          lv: { b: "Dragon's Claw", s: "Dragon's Gaze", g: "Dragon's Face", k: 'The Dragon' }, mt: { b: 'bronze', s: 'silver', g: 'gold', k: 'black' }, hint: (n, l, m) => n + ' days: «' + l + '» certificate, ' + m, got: 'Certificate earned', open: 'Open',
          left: n => n + (n === 1 ? ' report' : ' reports') + ' to your certificate', sub: 'It gets brighter with every report. Tap to take a look.', done: 'The certificate is yours!', newT: 'Your certificate!', newM: n => 'And ' + n + ' more on your profile shelf', pvT: 'This is how it will look', pvS: n => n + (n === 1 ? ' report' : ' reports') + ' to go',
          nameL: 'What name goes on the certificate?', nameP: 'First and last name', nameH: 'You can enter it once, it cannot be changed later. Anyone you show the certificate to will see it. A nickname is fine.', nameB: 'Add my name', nameQ: n => 'Use «' + n + '»? It cannot be changed later.', nameE: 'Letters only, 2 to 32 characters, no swearing and no «admin», «LifeChange».', dl: 'Download', sh: 'Share', close: 'Close', err: 'That did not work. Check your connection and try again.', txt: 'My LifeChange certificate of discipline', wait: 'Preparing the certificate…' }
  };
  const lm = () => { try { return langMode(); } catch(e) { return 'ru'; } }, TR = () => T[lm()] || T.ru, D = window.lcCertDraw;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const priv = k => /^(r|w)\d/.test(k), logged = () => { try { return !!sbUid; } catch(e) { return false; } };
  const daysOf = k => { try { return (CHALLENGES[k] && CHALLENGES[k].days) || 14; } catch(e) { return 14; } };
  const rep = k => { try { return Math.min(((stats.rep_by || {})[k]) || 0, daysOf(k)); } catch(e) { return 0; } };
  let S = null;   // ответ cert_sync: { name, certs }
  const own = k => S && S.certs.find(c => c.k === k && c.t !== 'k');
  function title(k, t){
    let s = ''; try { s = (translations[lm()] || {})[k] || ''; } catch(e) {}
    if(!s) { const i = { ru: 0, uz: 1, en: 2 }[lm()]; s = (window.lcGrpTitle && window.lcGrpTitle(k, i)) || (window.lcDuoTitle && window.lcDuoTitle(k, i)) || ''; }
    if(!s) { try { s = (CHALLENGES[k] || {}).title || ''; if(s && typeof trAny === 'function') s = trAny(s); } catch(e) {} }
    s = String(s || '').replace(/\s*\([^)]*\d[^)]*\)\s*$/, '');
    if(t === 'k') s = s.replace(/\s*(?:[,:·]\s*(?:этап|уровень|stage|level)\s*1|[,:·]\s*1-(?:bosqich|daraja))(?:\s*[,:].*)?$/i, '');
    return s;
  }
  // на самом сертификате «Восстановление» и 18+ подписываются нейтрально
  // код в ссылке: 16 знаков сертификата + 8 знаков реферального кода владельца (кроме «Восстановления» и 18+): за друга, пришедшего по QR, искры идут владельцу
  const link = c => { let r = ''; try { r = !priv(c.k) && user && /^[a-f0-9]{8}$/.test(user.code) ? user.code : ''; } catch(e) {} return c.c + r; };
  const data = c => ({ t: c.t, name: S && S.name, title: priv(c.k) ? '' : title(c.k, c.t), d: c.d, p: c.p, on: c.on, no: c.no, code: link(c) });

  try { const st = document.createElement('style'); st.textContent =
    '#ctProg{display:flex;gap:12px;align-items:center;width:100%;margin:0 0 14px;padding:10px 12px;border:1px solid rgba(251,191,36,.35);border-radius:14px;background:rgba(251,191,36,.06);color:inherit;font:inherit;text-align:left;cursor:pointer}' +
    '#ctProg .ct-pic{position:relative;flex:0 0 72px;height:96px;border-radius:7px;overflow:hidden}#ctProg .ct-pic img{width:100%;height:100%;display:block;transition:filter .8s}' +
    '.ct-lock{position:absolute;left:50%;top:50%;width:26px;height:26px;margin:-13px 0 0 -13px;padding:5px;box-sizing:border-box;border-radius:50%;background:rgba(5,8,20,.72);color:#fde68a}' +
    '#ctProg b{display:block;font-size:.95rem;line-height:1.3}#ctProg small{display:block;margin-top:4px;color:var(--text-secondary);font-size:.78rem;line-height:1.35}#ctProg .ct-bar{height:6px;margin-top:8px;border-radius:6px;background:rgba(255,255,255,.1);overflow:hidden}#ctProg .ct-bar i{display:block;height:100%;border-radius:6px;background:linear-gradient(90deg,#b45309,#fbbf24)}#ctProg>span:last-child{flex:1;min-width:0}' +
    '.ct-hint{display:flex;align-items:center;gap:8px;margin:10px 0 0;font-size:.8rem;line-height:1.3;color:var(--text-secondary)}.ct-hint img{width:21px;height:28px;border-radius:3px;flex:none}.ct-hint.on{color:#fde68a;cursor:pointer;font-weight:700}' +
    '#ctShelf .ct-row{display:flex;align-items:flex-start;gap:12px;overflow-x:auto;padding:4px 2px 10px;-webkit-overflow-scrolling:touch;scroll-snap-type:x proximity}#ctShelf .ct-it{flex:0 0 104px;width:104px;padding:0;border:0;background:none;color:inherit;font:inherit;text-align:center;cursor:pointer;scroll-snap-align:start}' +
    '#ctShelf .ct-pic{position:relative;display:block;height:139px;border-radius:9px;overflow:hidden;box-shadow:0 6px 18px rgba(0,0,0,.45)}#ctShelf .ct-pic img{width:100%;height:100%;display:block}#ctShelf .ct-t{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;margin-top:7px;font-size:.76rem;line-height:1.25}#ctShelf .ct-s{display:block;margin-top:2px;font-size:.72rem;color:var(--gold-color)}#ctShelf .off .ct-s{color:var(--text-secondary)}' +
    '#ctShelf .ct-n{position:absolute;left:0;right:0;top:50%;transform:translateY(-50%);font-weight:800;font-size:1.7rem;line-height:1;color:#fff3c4;text-shadow:0 2px 8px #000}#ctShelf .ct-n small{display:block;margin-top:3px;font-size:.62rem;font-weight:600;letter-spacing:.5px}' +
    '#ctShelf .ct-none{display:flex;gap:14px;align-items:center}#ctShelf .ct-none .ct-pic{flex:0 0 84px;height:112px}' +
    '#ctView{position:fixed;inset:0;z-index:99000;display:flex;overflow-y:auto;background:rgba(3,5,14,.9);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);overscroll-behavior:contain}#ctView .ct-box{position:relative;margin:auto;width:100%;max-width:440px;padding:18px 16px calc(18px + env(safe-area-inset-bottom,0px));box-sizing:border-box;text-align:center;color:#fff}' +
    '#ctView h3{margin:0 34px 4px;font-size:1.25rem;color:#fde68a}#ctView .ct-m{margin:0 0 10px;font-size:.85rem;color:#cbd5e1}#ctView .ct-img{position:relative;display:inline-block;max-width:100%;min-height:120px}#ctView .ct-img img{display:block;max-width:100%;max-height:62vh;max-height:62dvh;border-radius:10px;box-shadow:0 14px 50px rgba(0,0,0,.6)}#ctView.new .ct-img img{animation:ctIn 1s cubic-bezier(.2,.9,.3,1.1)}#ctView.name .ct-img img{max-height:46vh;max-height:46dvh}' +
    '@keyframes ctIn{from{opacity:0;transform:translateY(40px) scale(.8);filter:brightness(2.4)}to{opacity:1;transform:none;filter:none}}@media (prefers-reduced-motion:reduce){#ctView.new .ct-img img{animation:none}}' +
    '#ctView .ct-img .ct-lock{top:76%;width:54px;height:54px;margin:-27px 0 0 -27px;padding:13px}#ctView .ct-x{position:absolute;right:10px;top:10px;width:38px;height:38px;padding:0;border:0;border-radius:50%;background:rgba(255,255,255,.12);color:#fff;font-size:22px;line-height:38px;cursor:pointer}' +
    '#ctView .ct-btns{display:flex;gap:10px;margin-top:14px}#ctView .ct-btns .btn{flex:1;margin:0}#ctView label{display:block;margin:12px 0 6px;font-weight:700}#ctView input{width:100%;box-sizing:border-box;padding:12px 14px;border-radius:12px;border:1px solid rgba(251,191,36,.5);background:rgba(255,255,255,.07);color:#fff;font:inherit;font-size:16px;text-align:center}#ctView .ct-h{margin:8px 0 10px;font-size:.78rem;line-height:1.4;color:#cbd5e1}#ctView .ct-e{min-height:1.2em;margin:6px 0;font-size:.82rem;color:#fca5a5}';
    document.head.appendChild(st); } catch(e) {}
  const LOCK = '<svg class="ct-lock" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11"/></svg>';
  const dim = q => 'filter:grayscale(' + (1 - q).toFixed(2) + ') brightness(' + (.38 + .62 * q).toFixed(2) + ')';
  const pic = (t, q, n) => '<span class="ct-pic"><img src="' + D.thumb(t) + '" alt="" loading="lazy" style="' + (q < 1 ? dim(q) : '') + '">' + (q < 1 ? LOCK : '') + (n ? '<span class="ct-n">' + n + '<small>' + esc(D.T[lm()].day(n).toLowerCase()) + '</small></span>' : '') + '</span>';

  // ---------- окно с сертификатом ----------
  let V = null;
  function closeView(){ if(!V) return; const v = V; V = null; if(v.url) URL.revokeObjectURL(v.url); v.el.remove(); document.removeEventListener('keydown', onKey); if(v.onclose) v.onclose(); }
  function onKey(e){ if(e.key === 'Escape') closeView(); }
  const png = cv => new Promise((ok, no) => cv.toBlob(b => b ? ok(b) : no(new Error('blob')), 'image/png'));
  async function paint(v, d, preview){
    const my = ++v.n;
    try {
      const cv = await D.draw(d, { lang: lm(), scale: preview || v.form ? 1 : 1.5, preview: preview }), b = await png(cv); if(V !== v || my !== v.n) return;
      const old = v.url; v.blob = b; v.url = URL.createObjectURL(b); const im = v.el.querySelector('.ct-img img'); im.src = v.url; im.style.display = ''; if(old) URL.revokeObjectURL(old);
      const w = v.el.querySelector('.ct-w'); if(w) w.remove(); v.el.querySelectorAll('.ct-btns .btn').forEach(x => { x.disabled = false; });
    } catch(e) { if(V === v) { const w = v.el.querySelector('.ct-w'); if(w) w.textContent = TR().err; } }
  }
  function shell(h, m, cls){
    closeView(); const t = TR(), el = document.createElement('div'); el.id = 'ctView'; el.className = cls || ''; el.setAttribute('data-notr', ''); el.setAttribute('data-noic', ''); el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true');
    el.innerHTML = '<div class="ct-box"><button type="button" class="ct-x" aria-label="' + esc(t.close) + '">×</button><h3>' + esc(h) + '</h3><p class="ct-m">' + esc(m) + '</p><div class="ct-img"><img alt="' + esc(h) + '" style="display:none"><p class="ct-w ct-m" style="padding:50px 20px">' + esc(t.wait) + '</p></div><div class="ct-f"></div></div>';
    el.querySelector('.ct-x').onclick = closeView; el.addEventListener('click', e => { if(e.target === el && !el.classList.contains('name')) closeView(); });
    document.body.appendChild(el); document.addEventListener('keydown', onKey); return V = { el, n: 0, url: null, blob: null, form: false };
  }
  function openCert(c, o){
    o = o || {}; const t = TR(), v = shell(o.fresh ? t.newT : (priv(c.k) ? D.T[lm()].neutral : title(c.k, c.t)), o.more ? t.newM(o.more) : t.lv[c.t] + ', ' + t.mt[c.t] + ', ' + (c.t === 'k' ? t.all3 : t.of(c.d, c.d)), o.fresh ? 'new' : '');
    const f = v.el.querySelector('.ct-f');
    const buttons = () => {
      v.form = false; v.el.classList.remove('name');
      const W = window.lcWalk && !priv(c.k) && lcWalk.ready() ? window.lcWalk : null; v.el.classList.toggle('wk', !!W);   // «По моим следам» (js/lcWalk.js)
      f.innerHTML = (W ? W.plate(c.no) : '') + '<div class="ct-btns"><button type="button" class="btn btn-gold" disabled>' + esc(W ? W.call() : t.sh) + '</button><button type="button" class="btn btn-outline" disabled>' + esc(t.dl) + '</button></div>';
      const [sh, dl] = f.querySelectorAll('.btn'), fn = 'lifechange-sertifikat-' + String(c.no).padStart(6, '0') + '.png';
      const save = () => { const a = document.createElement('a'); a.href = v.url; a.download = fn; document.body.appendChild(a); a.click(); a.remove(); };
      dl.onclick = save;
      sh.onclick = async () => { const file = new File([v.blob], fn, { type: 'image/png' });
        if(W) { W.share(c, file); return; }
        if(navigator.canShare && navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file], text: t.txt + ': https://lifechange.uz/sertifikat/?c=' + link(c) }); } catch(e) { if(!e || e.name !== 'AbortError') save(); } } else save(); };
      paint(v, data(c));
    };
    if(S.name) return buttons();
    v.form = true; v.el.classList.add('name');
    let def = ''; try { def = user && user.name && user.name !== 'Участник' && OKN.test(user.name) ? user.name.slice(0, 32) : ''; } catch(e) {}
    f.innerHTML = '<label for="ctName">' + esc(t.nameL) + '</label><input id="ctName" type="text" maxlength="32" autocomplete="name" placeholder="' + esc(t.nameP) + '" value="' + esc(def) + '"><p class="ct-h">' + esc(t.nameH) + '</p><p class="ct-e" role="alert"></p><button type="button" class="btn btn-gold">' + esc(t.nameB) + '</button>';
    const inp = f.querySelector('input'), er = f.querySelector('.ct-e'), b = f.querySelector('.btn'), clean = () => inp.value.replace(/\s+/g, ' ').trim(); let tm = 0;
    const live = () => paint(v, Object.assign(data(c), { name: clean() }));
    inp.oninput = () => { er.textContent = ''; clearTimeout(tm); tm = setTimeout(live, 300); };
    b.onclick = async () => {
      const n = clean(); if(n.length < 2 || !OKN.test(n)) { er.textContent = t.nameE; return; }
      const ok = typeof lcConfirm === 'function' ? await lcConfirm(t.nameQ(n)) : confirm(t.nameQ(n)); if(!ok || V !== v) return;
      b.disabled = true; clearTimeout(tm);
      try { S.name = await rpc('cert_name_set', { p_name: n }); if(V === v) buttons(); shelf(); }
      catch(e) { const m = String(e && (e.message || e)); if(/cert_name_locked/.test(m)) { await sync(); if(V === v) buttons(); return; } b.disabled = false; er.textContent = /cert_name_bad/.test(m) ? t.nameE : t.err; }
    };
    live();
  }
  const OKN = /^[A-Za-zА-Яа-яЁёЎўҚқҒғҲҳ][A-Za-zА-Яа-яЁёЎўҚқҒғҲҳ'’‘ʻʼ` .-]+$/;
  function preview(k){
    const t = TR(), N = daysOf(k), n = rep(k), v = shell(t.pvT, t.pvS(N - n)); let nm = S && S.name; if(!nm) { try { nm = user && user.name && user.name !== 'Участник' ? user.name.slice(0, 32) : ''; } catch(e) {} }
    v.el.querySelector('.ct-img').insertAdjacentHTML('beforeend', LOCK); v.el.querySelector('.ct-img img').style.cssText += ';' + dim(n / N);
    paint(v, { t: D.tier(N), name: nm, title: priv(k) ? '' : title(k), d: N }, true);
  }
  window.lcCertOpen = function(no){ const c = S && S.certs.find(x => x.no === no); if(c) openCert(c); };
  window.lcCertTap = function(k){ const c = own(k); if(c) openCert(c); else preview(k); };

  // ---------- окно челленджа: сертификат проявляется с каждым отчётом ----------
  function strip(){
    const h = document.getElementById('modalChallengeTitle'); if(!h) return; let k = null; try { k = currentChallenge; } catch(e) {}
    let b = document.getElementById('ctProg'); if(!k || !CHALLENGES[k]) { if(b) b.style.display = 'none'; const f0 = document.getElementById('chCertFold'); if(f0) f0.style.display = 'none'; return; }
    if(!b) { b = document.createElement('button'); b.type = 'button'; b.id = 'ctProg'; b.setAttribute('data-notr', ''); b.setAttribute('data-noic', ''); b.onclick = () => window.lcCertTap(currentChallenge); const cb = document.getElementById('chCertBody'); cb ? cb.appendChild(b) : h.insertAdjacentElement('afterend', b); }
    const t = TR(), N = daysOf(k), n = rep(k), q = n / N, tr = D.tier(N);
    { const f = document.getElementById('chCertFold'); if(f) { f.style.display = ''; f.querySelector('summary').textContent = '📜 ' + ({ uz: 'Sertifikat', en: 'Certificate' }[(typeof langMode === 'function' && langMode())] || 'Сертификат') + ': ' + Math.min(n, N) + ' / ' + N; } }
    b.style.display = ''; b.innerHTML = pic(tr, q) + '<span><b>' + esc(q >= 1 ? t.done : t.left(N - n)) + '</b><small>' + esc(q >= 1 ? t.open : t.hint(N, t.lv[tr], t.mt[tr]) + '. ' + t.sub) + '</small><span class="ct-bar" style="display:block"><i style="width:' + Math.round(q * 100) + '%"></i></span></span>';
  }
  try { const _o = openChallengeModal; openChallengeModal = function(){ const r = _o.apply(this, arguments); strip(); return r; }; } catch(e) {}

  // окно может открыться позже (после «Как вы сегодня?»), поэтому следим за самим окном
  try { const cm = document.getElementById('challengeModal'); new MutationObserver(() => { if(cm.style.display === 'flex') strip(); }).observe(cm, { attributes: true, attributeFilter: ['style'] }); } catch(e) {}

  // ---------- карточки челленджей: что получишь в конце ----------
  function hints(){
    const tab = document.getElementById('tab-challenges'); if(!tab || tab.offsetParent === null) return; const t = TR();
    tab.querySelectorAll('details.grp[open] .card').forEach(card => {
      const b = card.querySelector('[onclick*="openChallengeModal("]'), f = card.querySelector('[data-stk]'), m = b ? /openChallengeModal\('([a-z0-9_]+)'\)/.exec(b.getAttribute('onclick') || '') : (f ? [0, f.getAttribute('data-stk')] : null);
      if(!m || !m[1] || !CHALLENGES[m[1]]) return; const k = m[1], N = daysOf(k), tr = D.tier(N), c = own(k);
      const html = '<img src="' + D.thumb(tr) + '" alt="" loading="lazy"><span>' + esc(c ? t.got : t.hint(N, t.lv[tr], t.mt[tr])) + '</span>', key = k + (c ? 1 : 0) + html;
      let e = card.querySelector(':scope > .ct-hint'); if(!e) { e = document.createElement('div'); e.setAttribute('data-notr', ''); e.setAttribute('data-noic', ''); const st = card.querySelector(':scope > .lc-stg'); card.insertBefore(e, st || null); }
      if(e.dataset.h !== key) { e.dataset.h = key; e.className = 'ct-hint' + (c ? ' on' : ''); e.innerHTML = html; e.onclick = c ? (ev => { ev.stopPropagation(); window.lcCertTap(k); }) : null; }
    });
  }

  // ---------- полка в профиле ----------
  function shelf(){
    const at = document.getElementById('streakCard'); let el = document.getElementById('ctShelf');
    if(!S || !logged() || !at) { if(el) el.style.display = 'none'; return; }
    if(!el) { el = document.createElement('div'); el.className = 'pcard'; el.id = 'ctShelf'; el.setAttribute('data-notr', ''); el.setAttribute('data-noic', ''); at.insertAdjacentElement('afterend', el);
      const old = document.getElementById('badgesChall'), d = old && old.closest('details'); if(d) d.style.display = 'none'; }  // старый список «Пройденные челленджи» заменён полкой
    const t = TR(), certs = S.certs; let act = [];
    try { act = Object.keys(stats.rep_by || {}).filter(k => CHALLENGES[k] && !own(k) && rep(k) > 0 && rep(k) < daysOf(k) && !droppedCh.has(k)).sort((a, b) => rep(b) / daysOf(b) - rep(a) / daysOf(a)).slice(0, 12); } catch(e) {}
    const name = k => title(k) || D.T[lm()].neutral;
    el.style.display = '';
    el.innerHTML = '<h4>' + esc(t.shelf) + (certs.length ? ' <span class="note">' + certs.length + '</span>' : '') + '</h4>' +
      (certs.length || act.length ? '<div class="ct-row">' + certs.map(c => '<button type="button" class="ct-it" onclick="lcCertOpen(' + c.no + ')">' + pic(c.t, 1, c.d) + '<span class="ct-t">' + esc(title(c.k, c.t) || name(c.k)) + '</span><span class="ct-s">' + esc(t.lv[c.t]) + '</span></button>').join('') +
        act.map(k => { const N = daysOf(k), n = rep(k); return '<button type="button" class="ct-it off" onclick="lcCertTap(\'' + k + '\')">' + pic(D.tier(N), n / N * .85) + '<span class="ct-t">' + esc(name(k)) + '</span><span class="ct-s">' + esc(t.of(n, N)) + '</span></button>'; }).join('') + '</div>'
      : '<div class="ct-none">' + pic('b', 0) + '<div><p class="note" style="margin:0 0 10px">' + esc(t.empty) + '</p><button type="button" class="btn btn-gold" style="width:auto" onclick="switchTab(\'challenges\')">' + esc(t.first) + '</button></div></div>') + (window.lcWalk && certs.some(c => !priv(c.k)) ? lcWalk.plate() : '');
  }

  // ---------- выдача: ждём, пока закроются поздравления и другие окна ----------
  let waiting = 0;
  function reveal(){
    if(waiting || !S || !S.certs.some(c => !c.seen)) return; let calm = 0;
    waiting = setInterval(() => {
      if(!S || !logged()) { clearInterval(waiting); waiting = 0; return; }
      const busyUi = V || document.hidden || document.querySelector('.lcc') || Array.from(document.querySelectorAll('.modal,#lcGreet,[role=dialog]')).some(m => m.id !== 'ctView' && m.offsetWidth > 0 && getComputedStyle(m).display !== 'none' && getComputedStyle(m).visibility !== 'hidden');
      calm = busyUi ? 0 : calm + 1; if(calm < 5) return;
      clearInterval(waiting); waiting = 0;
      const fresh = S.certs.filter(c => !c.seen), R = { k: 4, g: 3, s: 2, b: 1 }; if(!fresh.length) return;
      fresh.sort((a, b) => R[b.t] - R[a.t]); fresh.forEach(c => { c.seen = true; });
      openCert(fresh[0], { fresh: true, more: fresh.length - 1 }); try { lcWin(); } catch(e) {}
      rpc('cert_seen').catch(() => {});
    }, 600);
  }
  let off = false, syncing = null;
  function sync(){
    if(!logged() || off) return Promise.resolve(); if(syncing) return syncing;
    return syncing = (async () => { const uid = sbUid;
      try { const r = await rpc('cert_sync'); if(!logged() || sbUid !== uid) return; S = r; shelf(); hints(); reveal(); }
      catch(e) { if(/cert_sync|PGRST202|schema cache/i.test(String(e && (e.code + ' ' + e.message)))) off = true; }
      finally { syncing = null; } })();
  }
  try { const _r = rpc; rpc = async function(name){ const r = await _r.apply(this, arguments); if(name === 'get_state') setTimeout(sync, 600); return r; }; } catch(e) {}
  try { const _s = resetGameState; resetGameState = function(){ S = null; closeView(); const r = _s.apply(this, arguments); shelf(); return r; }; } catch(e) {}
  try { const _st = switchTab; switchTab = function(tab){ const r = _st.apply(this, arguments); if(tab === 'profile') shelf(); if(tab === 'challenges') setTimeout(hints, 60); return r; }; } catch(e) {}
  const relang = () => setTimeout(() => { shelf(); hints(); strip(); }, 200);
  try { const _t = toggleLanguage; toggleLanguage = function(){ const r = _t.apply(this, arguments); relang(); return r; }; } catch(e) {}
  { const _l = window.setLang; if(typeof _l === 'function') window.setLang = function(){ const r = _l.apply(this, arguments); relang(); return r; }; }
  document.addEventListener('toggle', e => { if(e.target && e.target.classList && e.target.classList.contains('grp') && e.target.open) hints(); }, true);
  setInterval(hints, 3000);
  window.__lcCert = { sync, shelf, link, state: () => S, title, demo: (c, name) => { S = { name, certs: [c] }; openCert(c); }, titles: () => { const o = {}; Object.keys(CHALLENGES).forEach(k => { o[k] = daysOf(k); }); return o; } };
})();
