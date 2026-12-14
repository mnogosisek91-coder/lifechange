
// ===================== «Живая лента» участников + карточка прогресса для сторис =====================
// Лента: события «начал / прошёл челлендж / серия N дней», реакции ⚡ и 🔥, без комментариев.
// Показываются только те, кто сам включил это в настройках ленты. Рехаб (r…) и 18+ (w…) никогда не попадают.
// Если на сервере ещё нет функций ленты (SQL не установлен), блок ленты просто не показывается.
(function(){
  const T = {
    ru: { title: '🔥 Живая лента', sub: 'Успехи участников за последние 30 дней. Поддержи тех, кто не сдаётся.', empty: 'Пока здесь тихо. Включи показ своих успехов и стань первым в ленте!',
          start: n => n + ' начал(а) челлендж', finish: n => n + ' прошёл(ла) челлендж', streak: (n, v) => n + ' — ' + v + ' ' + dw(v, 'ru') + ' подряд без пропуска',
          sh: { start: 'начал(а)', finish: 'прошёл(ла) 🏆', streak: v => v + ' ' + dw(v) + ' 🔥', row: 'подряд без пропуска' }, optT: 'Показывать мои успехи в ленте', optH: 'В ленте будет только имя и событие: начал или прошёл челлендж, серия дней. Фото отчётов не показываются никогда.',
          name: 'Имя для ленты', save: 'Сохранить', saved: 'Сохранено', nameShort: 'Имя слишком короткое (минимум 2 символа).', nameBad: 'Такое имя нельзя: без мата и без «админ», «модератор», «LifeChange».', onAs: n => '✅ Твои успехи видны в ленте под именем «' + n + '»', off: '🙈 Твои успехи в ленте скрыты', edit: 'Изменить', login: 'Войдите, чтобы поддерживать участников.',
          ago: s => s < 3600 ? Math.max(1, Math.round(s / 60)) + ' мин назад' : s < 86400 ? Math.round(s / 3600) + ' ч назад' : Math.round(s / 86400) + ' дн назад', del: 'Удалить',
          share: '📤 Поделиться прогрессом', cardStart: 'Я прохожу челлендж', cardFin: 'Я прошёл челлендж!', cardDay: (a, b) => 'День ' + a + ' из ' + b, cardJoin: 'Присоединяйся:', shareTxt: 'Мой прогресс в LifeChange' },
    uz: { title: '🔥 Jonli lenta', sub: "So'nggi 30 kundagi ishtirokchilar yutuqlari. Taslim bo'lmaganlarni qo'llab-quvvatlang.", empty: "Hozircha bu yer jim. Yutuqlaringizni ko'rsatishni yoqing va lentada birinchi bo'ling!",
          start: n => n + ' chellenjni boshladi', finish: n => n + ' chellenjni tugatdi', streak: (n, v) => n + ' — ' + v + " kun ketma-ket o'tkazib yubormasdan",
          sh: { start: 'boshladi', finish: 'tugatdi 🏆', streak: v => v + ' kun 🔥', row: "ketma-ket, o'tkazmasdan" }, optT: "Yutuqlarimni lentada ko'rsatish", optH: "Lentada faqat ism va voqea bo'ladi: chellenjni boshladi yoki tugatdi, kunlar seriyasi. Hisobot suratlari hech qachon ko'rsatilmaydi.",
          name: 'Lenta uchun ism', save: 'Saqlash', saved: 'Saqlandi', nameShort: 'Ism juda qisqa (kamida 2 belgi).', nameBad: "Bunday ism mumkin emas: so'kinishsiz va «admin», «moderator», «LifeChange»siz.", onAs: n => "✅ Yutuqlaringiz lentada «" + n + "» nomi bilan ko'rinadi", off: '🙈 Yutuqlaringiz lentada yashirin', edit: "O'zgartirish", login: "Ishtirokchilarni qo'llab-quvvatlash uchun kiring.",
          ago: s => s < 3600 ? Math.max(1, Math.round(s / 60)) + ' daq oldin' : s < 86400 ? Math.round(s / 3600) + ' soat oldin' : Math.round(s / 86400) + ' kun oldin', del: "O'chirish",
          share: '📤 Natijani ulashish', cardStart: "Chellenjdan o'tyapman", cardFin: 'Chellenjni tugatdim!', cardDay: (a, b) => a + '-kun, ' + b + ' tadan', cardJoin: "Qo'shiling:", shareTxt: "LifeChange'dagi natijam" },
    en: { title: '🔥 Live feed', sub: "Members' wins from the last 30 days. Cheer on those who don't give up.", empty: 'Quiet here for now. Turn on sharing your wins and be first in the feed!',
          start: n => n + ' started a challenge', finish: n => n + ' completed a challenge', streak: (n, v) => n + ' — ' + v + ' days in a row',
          sh: { start: 'started', finish: 'completed 🏆', streak: v => v + ' days 🔥', row: 'in a row, no misses' }, optT: 'Show my wins in the feed', optH: 'The feed shows only your name and the event: started or finished a challenge, a streak. Report photos are never shown.',
          name: 'Name for the feed', save: 'Save', saved: 'Saved', nameShort: 'Name is too short (at least 2 characters).', nameBad: 'That name is not allowed: no swearing and no «admin», «moderator», «LifeChange».', onAs: n => '✅ Your wins show in the feed as «' + n + '»', off: '🙈 Your wins are hidden from the feed', edit: 'Change', login: 'Sign in to cheer on members.',
          ago: s => s < 3600 ? Math.max(1, Math.round(s / 60)) + ' min ago' : s < 86400 ? Math.round(s / 3600) + ' h ago' : Math.round(s / 86400) + ' d ago', del: 'Delete',
          share: '📤 Share progress', cardStart: "I'm doing a challenge", cardFin: 'I completed a challenge!', cardDay: (a, b) => 'Day ' + a + ' of ' + b, cardJoin: 'Join:', shareTxt: 'My progress on LifeChange' }
  };
  function dw(v, l){ const m10 = v % 10, m100 = v % 100; return (m10 === 1 && m100 !== 11) ? 'день' : (m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20)) ? 'дня' : 'дней'; }
  const lm = () => { try { return langMode(); } catch(e) { return (typeof currentLang !== 'undefined' && currentLang) || 'ru'; } };
  const TR = () => T[lm()] || T.ru;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const BLOCK = /^(r|w)\d/;
  const logged = () => { try { return !!sbUid; } catch(e) { return false; } };
  const call = (n, a) => rpc(n, a);  // через общую обёртку
  function chTitle(k){
    let t = '';
    try { t = (translations[lm()] || {})[k] || ''; } catch(e) {}
    if(!t) { try { t = (CHALLENGES[k] || {}).title || ''; if(t && typeof trAny === 'function') t = trAny(t); } catch(e) {} }
    return String(t || '').replace(/\s*\(\d+[^)]*\)\s*$/, '');
  }

  // ---------- отправка событий после успешного отчёта ----------
  const STREAKS = [3, 7, 14, 21, 30, 60, 100, 200, 365];
  function post(kind, key, val){ if(!logged()) return; try { call('feed_post', { p_kind: kind, p_key: key, p_val: val }).catch(() => {}); } catch(e) {} }
  // перехватываем успешный rpc('submit_report'): отчёт принят сервером → события для ленты
  function onReport(key, before, st0){
    if(!key || BLOCK.test(key)) return;
    const N = (CHALLENGES[key] && CHALLENGES[key].days) || 14, after = before + 1;
    if(after === 1) post('start', key, 1);
    if(after >= N && before < N) post('finish', key, N);
    setTimeout(() => { try { const s = streak || 0; STREAKS.forEach(v => { if(s >= v && st0 < v) post('streak', null, v); }); } catch(e) {} }, 2500);
    setTimeout(addShareBtn, 400);
  }
  try {
    const _rpc = rpc;
    rpc = async function(name, args){
      let pre = null;
      if(name === 'submit_report' && args) { try { pre = { key: args.p_challenge, before: ((stats.rep_by || {})[args.p_challenge]) || 0, st0: streak || 0 }; } catch(e) { pre = { key: args.p_challenge, before: 0, st0: 0 }; } }
      const r = await _rpc.apply(this, arguments);
      if(pre) { try { onReport(pre.key, pre.before, pre.st0); } catch(e) {} }
      return r;
    };
  } catch(e) {}

  // ---------- блок ленты на вкладке «Рейтинг» ----------
  let feedOk = null, busy = false, settings = null;
  try { const st = document.createElement('style'); st.textContent =
    '#lcFeedBox{max-width:750px;margin:0 auto 2rem}#lcFeedBox .fd-it{display:flex;gap:10px;align-items:center;padding:7px 10px;margin-bottom:6px;border:1px solid var(--border-color);border-radius:12px;background:var(--card-bg)}' +
    '#lcFeedBox .fd-av{flex:0 0 30px;width:30px;height:30px;font-size:.85rem;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:800;color:#1a1205;background:linear-gradient(135deg,#fde68a,#f59e0b)}' +
    '#lcFeedBox .fd-tx{flex:1;min-width:0;line-height:1.3}#lcFeedBox .fd-ln{font-size:.9rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#lcFeedBox .fd-sub{font-size:.74rem;color:var(--text-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#lcFeedBox .fd-sub .fd-ch{font-weight:700}#lcFeedBox .fd-h{flex-shrink:0;width:auto;min-height:0;padding:3px 9px;border-radius:999px;border:1px solid var(--border-color);background:rgba(255,255,255,.04);color:var(--text-primary,#fff);font-size:.8rem;cursor:pointer;font-family:inherit}#lcFeedBox .fd-h.on{border-color:#f472b6;background:rgba(244,114,182,.15)}#lcFeedBox .fd-x{flex-shrink:0;width:auto;min-height:0;padding:2px 6px;border:none;background:none;color:var(--text-secondary);cursor:pointer;font-size:.8rem}#lcFeedBox .fd-tx b{color:var(--text-primary,#fff)}#lcFeedBox .fd-ch{color:var(--gold-color);font-weight:700}#lcFeedBox .fd-tm{font-size:.78rem;color:var(--text-secondary)}' +
    '#lcFeedBox .fd-rx{display:flex;gap:6px;margin-top:6px;flex-wrap:wrap}#lcFeedBox .fd-rx button{width:auto;min-height:0;padding:4px 10px;border-radius:999px;border:1px solid var(--border-color);background:rgba(255,255,255,.04);color:var(--text-primary,#fff);font-size:.85rem;cursor:pointer;font-family:inherit}' +
    '#lcFeedBox .fd-rx button.on{border-color:var(--gold-color);background:rgba(245,158,11,.15)}#lcFeedBox .fd-opt{padding:12px 14px;margin-bottom:12px;border:1px dashed var(--border-color);border-radius:14px}' +
    '#lcFeedBox .fd-opt label{display:flex;gap:8px;align-items:center;font-weight:700;cursor:pointer}#lcFeedBox .fd-opt input[type=text]{flex:1;min-width:140px;padding:8px 10px;border-radius:10px;border:1px solid var(--border-color);background:rgba(255,255,255,.05);color:inherit;font:inherit}' +
    '#lcShareBtn{margin-top:10px}';
    document.head.appendChild(st); } catch(e) {}

  function host(){
    const tab = document.getElementById('tab-leaderboard'); if(!tab) return null;
    let box = document.getElementById('lcFeedBox');
    if(!box) { box = document.createElement('div'); box.id = 'lcFeedBox'; box.setAttribute('data-notr', ''); const pb = tab.querySelector('.page-banner') || tab; pb.insertBefore(box, pb.firstChild); }
    return box;
  }
  // одна компактная строка: аватарка · «Имя — событие» + челлендж · время · ❤ (одна реакция; на сервере хранится как 'bolt')
  const HEART = 'assets/i/e99222a644.webp';
  function heart(){ return HEART ? '<img src="' + HEART + '" alt="" style="width:16px;height:16px;vertical-align:-3px">' : '<i data-noic style="font-style:normal">❤️</i>'; }
  function itemHtml(e){
    const t = TR(), nm = esc(e.name || '?'), ini = esc(Array.from(String(e.name || '?').trim())[0] || '?').toUpperCase();
    const ttl = e.ch_key ? chTitle(e.ch_key) : (e.kind === 'streak' ? t.sh.row : '');
    const line = '<b>' + nm + '</b> · ' + esc(e.kind === 'streak' ? t.sh.streak(e.val) : e.kind === 'finish' ? t.sh.finish : t.sh.start);
    const sec = Math.max(60, (Date.now() - Date.parse(e.created_at)) / 1000);
    const my = Array.isArray(e.my) ? e.my : [];
    const av = (e.av && window.lcAvatar && lcAvatar.url(e.av)) ? lcAvatar.circle(e.av, e.name, 30) : '<div class="fd-av">' + ini + '</div>';
    return '<div class="fd-it" data-id="' + e.id + '">' + av + '<div class="fd-tx"><div class="fd-ln">' + line + '</div>' +
      '<div class="fd-sub">' + (ttl ? '<span class="fd-ch">' + esc(ttl) + '</span> · ' : '') + esc(t.ago(sec)) + '</div></div>' +
      '<button type="button" class="fd-h' + (my.includes('bolt') ? ' on' : '') + '" onclick="lcFeedReact(' + e.id + ',\'bolt\',this)">' + heart() + ' <span>' + (e.bolt || 0) + '</span></button>' +
      (e.mine ? '<button type="button" class="fd-x" title="' + esc(t.del) + '" onclick="lcFeedDel(' + e.id + ')">✕</button>' : '') +
      ((e.uid && e.av && window.lcAvatar) ? lcAvatar.admBtn(e.uid, e.av) : '') + '</div>';
  }
  let optOpen = false;
  const BAD = /(ху[йяеёию]|пизд|еба[нлтш]|ёб|ебл[аоия]|бля|сук[аи]|мудак|муда[кч]|пид[оа]р|гандон|залуп|шлюх|admin|админ|модер|moder|lifechange|лайфчендж|support|поддержк|qotoq|jalab|fuck|shit|bitch)/i;
  window.lcFeedOpt = function(){ optOpen = true; load(); };
  function optHtml(){
    if(!logged() || !settings) return '';
    const t = TR();
    if(!optOpen && (settings.show || settings.name)) {
      return '<div class="fd-opt" style="display:flex;gap:8px;align-items:center;justify-content:space-between;flex-wrap:wrap"><span>' + esc(settings.show ? t.onAs(settings.name) : t.off) + '</span>' +
        '<button type="button" class="btn btn-outline" style="width:auto;padding:4px 12px" onclick="lcFeedOpt()">' + esc(t.edit) + '</button></div>';
    }
    let nm = settings.name; if(!nm) { try { nm = (user && user.name && user.name !== 'Участник') ? user.name : ''; } catch(e) {} }
    return '<div class="fd-opt"><label><input type="checkbox" id="fdShow" ' + (settings.show ? 'checked' : '') + ' onchange="lcFeedSave()"> ' + esc(t.optT) + '</label>' +
      '<p class="note" style="margin:6px 0">' + esc(t.optH) + '</p><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><input type="text" id="fdName" maxlength="30" placeholder="' + esc(t.name) + '" value="' + esc(nm) + '">' +
      '<button type="button" class="btn btn-outline" style="width:auto" onclick="lcFeedSave()">' + esc(t.save) + '</button><span id="fdMsg" class="note"></span></div></div>';
  }
  async function load(){
    if(busy) return; busy = true;
    try {
      const rows = await call('feed_list', { p_limit: 40 });
      feedOk = true;
      if(logged() && !settings) { try { settings = await call('feed_settings_get'); } catch(e) { settings = { show: false, name: '' }; } }
      const box = host(); if(!box) return; const t = TR();
      const list = (rows || []).filter(e => !e.ch_key || !BLOCK.test(e.ch_key));
      box.innerHTML = '<h2 style="margin-bottom:.4rem;text-align:center">' + esc(t.title) + '</h2><p style="text-align:center;color:var(--text-secondary);margin-bottom:1rem">' + esc(t.sub) + '</p>' +
        optHtml() + (list.length ? list.map(itemHtml).join('') : '<p class="note" style="text-align:center;margin:1rem 0">' + esc(t.empty) + '</p>');
    } catch(e) {
      feedOk = false; const b = document.getElementById('lcFeedBox'); if(b) b.remove();   // функций ленты на сервере ещё нет
    } finally { busy = false; }
  }
  window.lcFeedReact = async function(id, emo, btn){
    if(!logged()) { try { toast(TR().login); } catch(e) { alert(TR().login); } return; }
    try { const r = await call('feed_react', { p_event: id, p_emo: emo }); const it = btn.closest('.fd-it');
      const sp = btn.querySelector('span'); if(sp && r && r.bolt != null) sp.textContent = r.bolt;
      btn.classList.toggle('on', !!r.on); } catch(e) {}
  };
  window.lcFeedDel = async function(id){ try { await call('feed_delete_mine', { p_event: id }); load(); } catch(e) {} };
  window.lcFeedSave = async function(){
    const t = TR(), show = !!(document.getElementById('fdShow') || {}).checked, name = ((document.getElementById('fdName') || {}).value || '').trim(), msg = document.getElementById('fdMsg');
    if(show && Array.from(name).length < 2) { if(msg) msg.textContent = t.nameShort; const c = document.getElementById('fdShow'); if(c) c.checked = false; return; }
    if(BAD.test(name.replace(/[\s._\-*0-9]/g, ''))) { if(msg) msg.textContent = t.nameBad; const c = document.getElementById('fdShow'); if(c) c.checked = false; return; }
    try { settings = await call('feed_settings_set', { p_show: show, p_name: name }); if(msg) msg.textContent = t.saved; optOpen = false; setTimeout(load, 700); }
    catch(e) { if(msg) msg.textContent = /feed_name_bad/.test(String(e && (e.message || e))) ? t.nameBad : t.nameShort; }
  };
  try { const _st = switchTab; switchTab = function(tab){ const r = _st.apply(this, arguments); if(tab === 'community' || tab === 'leaderboard') load(); return r; }; } catch(e) {}
  try { const _tg = toggleLanguage; toggleLanguage = function(){ _tg.apply(this, arguments); setTimeout(() => { if(feedOk) load(); addShareBtn(); }, 150); }; } catch(e) {}
  { const _sl = window.setLang; if(typeof _sl === 'function') window.setLang = function(){ const r = _sl.apply(this, arguments); setTimeout(() => { if(feedOk) load(); addShareBtn(); }, 170); return r; }; }
  window.lcFeedReload = load;

  // ---------- карточка прогресса для сторис ----------
  function progress(k){
    let n = 0; try { n = ((stats.rep_by || {})[k]) || 0; } catch(e) {}
    const N = (CHALLENGES[k] && CHALLENGES[k].days) || 14; return { n: Math.min(n, N), N: N, fin: n >= N };
  }
  function addShareBtn(){
    const m = document.getElementById('challengeModal'); if(!m) return; const k = (typeof currentChallenge !== 'undefined') ? currentChallenge : null;
    let b = document.getElementById('lcShareBtn');
    if(!k || BLOCK.test(k) || !CHALLENGES[k] || progress(k).n < 1) { if(b) b.style.display = 'none'; return; }
    if(!b) { b = document.createElement('button'); b.type = 'button'; b.id = 'lcShareBtn'; b.className = 'btn btn-outline'; b.setAttribute('data-notr', ''); b.onclick = () => lcShareCard(currentChallenge);
      const drop = document.getElementById('chalDropBtn'); (drop ? drop.parentNode : m.querySelector('.modal-content')).insertBefore(b, drop || null); }
    b.textContent = TR().share; b.style.display = '';
  }
  try { const _o = openChallengeModal; openChallengeModal = function(){ const r = _o.apply(this, arguments); setTimeout(addShareBtn, 150); return r; }; } catch(e) {}

  function wrap(ctx, text, maxW){
    const words = String(text).split(/\s+/), lines = []; let cur = '';
    words.forEach(w => { const t = cur ? cur + ' ' + w : w; if(ctx.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t; });
    if(cur) lines.push(cur); return lines;
  }
  function loadImg(src){ return new Promise(res => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src; }); }
  async function drawCard(k){
    const t = TR(), p = progress(k), W = 1080, H = 1350, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
    const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#0b1020'); g.addColorStop(.55, '#1e1b4b'); g.addColorStop(1, '#0b1020'); x.fillStyle = g; x.fillRect(0, 0, W, H);
    const rg = x.createRadialGradient(W / 2, 360, 40, W / 2, 360, 620); rg.addColorStop(0, 'rgba(251,191,36,.22)'); rg.addColorStop(1, 'rgba(251,191,36,0)'); x.fillStyle = rg; x.fillRect(0, 0, W, H);
    x.strokeStyle = 'rgba(251,191,36,.55)'; x.lineWidth = 6; x.strokeRect(36, 36, W - 72, H - 72);
    const logo = await loadImg('/icon-512.png'); if(logo) x.drawImage(logo, W / 2 - 110, 120, 220, 220);
    const F = 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
    x.textAlign = 'center'; x.fillStyle = '#fff'; x.font = '800 64px ' + F; x.fillText('Life', W / 2 - 92, 430); x.fillStyle = '#fbbf24'; x.fillText('Change', W / 2 + 98, 430);
    x.fillStyle = '#cbd5e1'; x.font = '600 46px ' + F; x.fillText(p.fin ? t.cardFin : t.cardStart, W / 2, 560);
    x.fillStyle = '#fde68a'; x.font = '800 76px ' + F; let y = 670;
    wrap(x, chTitle(k), W - 200).slice(0, 3).forEach(l => { x.fillText(l, W / 2, y); y += 92; });
    y += 40; x.fillStyle = '#fff'; x.font = '800 60px ' + F; x.fillText(p.fin ? '🏆 ' + p.N + ' / ' + p.N : t.cardDay(p.n, p.N), W / 2, y);
    const bw = W - 260, bx = 130, by = y + 50; x.fillStyle = 'rgba(255,255,255,.12)'; x.beginPath(); x.roundRect ? x.roundRect(bx, by, bw, 34, 17) : x.rect(bx, by, bw, 34); x.fill();
    const fg = x.createLinearGradient(bx, 0, bx + bw, 0); fg.addColorStop(0, '#6366f1'); fg.addColorStop(1, '#fbbf24'); x.fillStyle = fg; x.beginPath();
    const fw = Math.max(34, bw * p.n / p.N); x.roundRect ? x.roundRect(bx, by, fw, 34, 17) : x.rect(bx, by, fw, 34); x.fill();
    x.fillStyle = '#94a3b8'; x.font = '600 40px ' + F; x.fillText(t.cardJoin, W / 2, H - 190); x.fillStyle = '#fbbf24'; x.font = '800 60px ' + F; x.fillText('lifechange.uz', W / 2, H - 120);
    return c;
  }
  window.lcShareCard = async function(k){
    try {
      const c = await drawCard(k); const blob = await new Promise(r => c.toBlob(r, 'image/png')); if(!blob) return;
      const file = new File([blob], 'lifechange-progress.png', { type: 'image/png' });
      if(navigator.canShare && navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file], text: TR().shareTxt + ' — lifechange.uz' }); return; } catch(e) { if(e && e.name === 'AbortError') return; } }
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'lifechange-progress.png'; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
    } catch(e) {}
  };
  window.__lcFeedTest = { drawCard, load, addShareBtn };
})();
