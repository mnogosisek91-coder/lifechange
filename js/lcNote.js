// ===================== Отчёт текстом или голосом (вместо фото записи) и строка «С нами с…» в профиле =====================
// Только для челленджей, где отчёт и так запись: список KEYS должен совпадать с submit_report на сервере (tools/note/*.sql).
// Отправляет js/main1.js (submitChallengeReport) через lcNote.value(). Текст лежит в reports.note, админ видит его в «Отчётах».
(function(){
  const KEYS = /^(c46|c47(s[23])?)_title$/, MIN = 20;
  const T = {
    ru: { txt: 'Текстом', pho: 'Фото', intro: 'Отметь 3 задания и отправь короткую запись.', ph: 'Что сегодня нашёл или понял?', left: n => 'ещё ' + n + ' симв.', ok: 'можно отправлять ✓', words: 'напиши хотя бы 3 слова', tip: 'Напиши или наговори', mic: 'Наговорить', rec: 'Слушаю, говори…', deny: 'Разреши микрофон в браузере', fail: 'Диктовка тут не работает, напиши текстом', none: 'Не расслышал, попробуй ещё раз', old: 'Мои записи', err: 'Напиши итог дня: хотя бы 3 слова и 20 символов.', since: 'С нами с', day: n => n + '-й день', rep: 'Отчётов:' },
    uz: { txt: 'Matn', pho: 'Surat', intro: "3 ta topshiriqni belgilang va qisqa yozuv yuboring.", ph: 'Bugun nimani topdingiz yoki tushundingiz?', left: n => 'yana ' + n + ' belgi', ok: 'yuborish mumkin ✓', words: "kamida 3 ta so'z yozing", tip: 'Yozing yoki aytib bering', mic: 'Aytib berish', rec: 'Tinglayapman, gapiring…', deny: 'Brauzerda mikrofonga ruxsat bering', fail: 'Bu yerda ovozli yozish ishlamaydi, matn yozing', none: "Eshitmadim, yana urinib ko'ring", old: 'Yozuvlarim', err: "Kun xulosasini yozing: kamida 3 ta so'z va 20 ta belgi.", since: 'Biz bilan:', day: n => n + '-kun', rep: 'Hisobotlar:' },
    en: { txt: 'Text', pho: 'Photo', intro: 'Tick the 3 tasks and send a short note.', ph: 'What did you find or realise today?', left: n => n + ' more characters', ok: 'ready to send ✓', words: 'write at least 3 words', tip: 'Type or dictate', mic: 'Dictate', rec: 'Listening, speak…', deny: 'Allow the microphone in your browser', fail: "Dictation doesn't work here, please type", none: "Didn't catch that, try again", old: 'My notes', err: 'Write your summary: at least 3 words and 20 characters.', since: 'With us since', day: n => 'day ' + n, rep: 'Reports:' }
  };
  const lm = () => { try { return langMode(); } catch(e) { return 'ru'; } }, t = () => T[lm()] || T.ru;
  const $ = id => document.getElementById(id), esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const clean = s => String(s || '').replace(/\s+/g, ' ').trim(), words = s => clean(s).split(' ').filter(w => /[^\W_]|[а-яёўқғҳ]/i.test(w)).length;
  const good = s => clean(s).length >= MIN && words(s) >= 3;
  try { Object.assign(ERRMAP, { note_short: 'Запись слишком короткая. Напишите хотя бы 3 слова.', note_dup: 'Такая запись у вас уже была. Напишите, что нового сегодня.' });
    Object.assign(UZ_EXACT, { 'Запись слишком короткая. Напишите хотя бы 3 слова.': "Yozuv juda qisqa. Kamida 3 ta so'z yozing.", 'Такая запись у вас уже была. Напишите, что нового сегодня.': "Bunday yozuv avval bo'lgan. Bugun nima yangilik bo'lganini yozing." });
    if(window.EN_EXACT) Object.assign(window.EN_EXACT, { 'Запись слишком короткая. Напишите хотя бы 3 слова.': 'The note is too short. Write at least 3 words.', 'Такая запись у вас уже была. Напишите, что нового сегодня.': 'You already sent this note. Write what is new today.' }); } catch(e) {}

  const css = document.createElement('style'); css.textContent = `
#lcNote{margin:10px 0 12px}#lcNote [hidden]{display:none!important}
.ln-seg{display:inline-flex;gap:3px;padding:3px;border-radius:12px;background:rgba(8,6,30,.55);border:1px solid rgba(251,191,36,.22);margin-bottom:8px}
.ln-seg button{border:0;border-radius:9px;padding:6px 13px;font:700 .82rem/1.2 inherit;font-family:inherit;color:#c7c3e6;background:none;cursor:pointer}
.ln-seg button.on{color:#2a1150;background:linear-gradient(180deg,#fde68a,#f0b13a);box-shadow:0 2px 8px rgba(245,158,11,.3)}
.ln-box{border:1px solid transparent;border-radius:14px;padding:9px 10px 8px 12px;background:linear-gradient(160deg,#241a55,#17123a) padding-box,linear-gradient(135deg,#fde68a,#b45309 45%,#fbbf24 72%,#7c3aed) border-box}
.ln-box textarea{display:block;width:100%;height:46px;min-height:46px;max-height:150px;padding:0;border:0;outline:0;resize:none;background:none;color:#fff;font:400 16px/1.42 inherit;font-family:inherit}
.ln-box textarea::placeholder{color:#9c95c9}
.ln-bar{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:5px}
.ln-h{font-size:.76rem;color:#a9a3d1;min-width:0}.ln-h.ok{color:#fde68a}.ln-h.bad{color:#fca5a5}
.ln-mic{flex:none;width:36px;height:36px;border-radius:50%;border:0;cursor:pointer;display:flex;align-items:center;justify-content:center;color:#2a1150;background:linear-gradient(180deg,#fde68a,#f0b13a)}
.ln-mic svg{width:19px;height:19px}.ln-mic.on{color:#fff;background:#dc2647;animation:lnP 1.3s infinite}
@keyframes lnP{0%{box-shadow:0 0 0 0 rgba(244,63,94,.55)}100%{box-shadow:0 0 0 12px rgba(244,63,94,0)}}
@media(prefers-reduced-motion:reduce){.ln-mic.on{animation:none}}
.ln-old{margin-top:8px;font-size:.84rem}.ln-old summary{cursor:pointer;color:#c4b5fd;font-weight:600}
.ln-old ul{list-style:none;margin:6px 0 0;padding:0;max-height:168px;overflow:auto}.ln-old li{padding:6px 0;border-top:1px solid rgba(165,180,252,.14);line-height:1.4;overflow-wrap:anywhere}.ln-old b{color:#fde68a;margin-right:6px;font-weight:700}
.lc-since{display:flex;width:fit-content;max-width:100%;flex-wrap:wrap;align-items:center;gap:3px 8px;margin-top:8px;padding:5px 12px;border-radius:12px;font-size:.82rem;color:#e9e3ff;background:linear-gradient(135deg,rgba(124,58,237,.28),rgba(251,191,36,.13));border:1px solid rgba(251,191,36,.35)}.lc-since b{color:#fde68a}.lc-since i{width:3px;height:3px;border-radius:50%;background:#fbbf24}`;
  document.head.appendChild(css);

  // ---------- поле в окне челленджа ----------
  let box = null, mode = 'txt', rec = null, msg = '', oldFor = '';
  const DK = k => 'lc_note_' + k;
  const draft = { get(k){ try { const d = JSON.parse(localStorage.getItem(DK(k)) || 'null'); return d && d.d === TODAY ? d.t : ''; } catch(e) { return ''; } }, set(k, v){ try { v ? localStorage.setItem(DK(k), JSON.stringify({ d: TODAY, t: v })) : localStorage.removeItem(DK(k)); } catch(e) {} } };
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  function build(){
    box = document.createElement('div'); box.id = 'lcNote'; box.setAttribute('data-notr', '');
    box.innerHTML = '<div class="ln-seg"><button type="button" data-m="txt"></button><button type="button" data-m="pho"></button></div><div class="ln-box"><textarea maxlength="600" rows="2"></textarea><div class="ln-bar"><span class="ln-h" aria-live="polite"></span><button type="button" class="ln-mic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/></svg></button></div></div><details class="ln-old" hidden><summary></summary><ul></ul></details>';
    const a = $('aiScanner'); a.parentNode.insertBefore(box, a);
    box.querySelectorAll('.ln-seg button').forEach(b => b.onclick = () => { mode = b.dataset.m; stop(); paint(); });
    ta().addEventListener('input', () => { msg = ''; draft.set(currentChallenge, ta().value); hint(); });
    const m = box.querySelector('.ln-mic'); if(!SR) m.hidden = true; else m.onclick = () => rec ? stop() : listen();
  }
  const ta = () => box.querySelector('textarea');
  function size(){ const e = ta(); e.style.height = '46px'; e.style.height = Math.min(150, Math.max(46, e.scrollHeight)) + 'px'; }
  function hint(){
    const h = box.querySelector('.ln-h'), v = clean(ta().value), x = t(); size();
    h.className = 'ln-h' + (msg && !rec ? ' bad' : good(v) && !rec ? ' ok' : '');
    h.textContent = rec ? x.rec : msg ? msg : !v ? (SR ? x.tip : x.left(MIN)) : v.length < MIN ? x.left(MIN - v.length) : words(v) < 3 ? x.words : x.ok;
    const m = box.querySelector('.ln-mic'); m.classList.toggle('on', !!rec); m.setAttribute('aria-label', x.mic); m.title = x.mic;
  }
  function photoParts(show){ ['proofHint', 'lcCamRow', 'fileName'].forEach(id => { const e = $(id); if(e) e.style.display = show ? (id === 'lcCamRow' ? 'flex' : '') : 'none'; });
    const l = document.querySelector('label[for="reportFile"]'); if(l) l.style.display = show ? '' : 'none'; if(!show) $('aiScanner').style.display = 'none'; }
  function paint(){
    const k = typeof currentChallenge !== 'undefined' ? currentChallenge : null, on = KEYS.test(String(k));
    if(!on) { if(box) box.style.display = 'none'; photoParts(true); return; }
    if(!box) build(); const x = t(); box.style.display = '';
    box.querySelectorAll('.ln-seg button').forEach(b => { b.textContent = x[b.dataset.m]; b.classList.toggle('on', b.dataset.m === mode); b.setAttribute('aria-pressed', b.dataset.m === mode); });
    box.querySelector('.ln-box').hidden = mode !== 'txt'; ta().placeholder = x.ph; ta().setAttribute('aria-label', x.ph); photoParts(mode === 'pho');
    const p = document.querySelector('#challengeModal .modal-content > p'); if(p && mode === 'txt') { p.textContent = x.intro; p.setAttribute('data-notr', ''); } else if(p) { p.removeAttribute('data-notr'); p.textContent = 'Отметь 3 задания, приложи фото или видео и отправь отчёт.'; }
    hint(); const o = box.querySelector('.ln-old summary'); o.textContent = x.old + (o.dataset.n ? ' · ' + o.dataset.n : '');
  }
  async function loadOld(k){
    const d = box.querySelector('.ln-old'); d.hidden = true; d.open = false; oldFor = k;
    if(typeof sbUid === 'undefined' || !sbUid || !sb) return;
    try { const r = await sb.from('reports').select('day,note').eq('user_id', sbUid).eq('challenge', k).not('note', 'is', null).order('day', { ascending: false }).limit(30);
      if(oldFor !== k || !r.data || !r.data.length) return;
      const s = d.querySelector('summary'); s.dataset.n = r.data.length; s.textContent = t().old + ' · ' + r.data.length;
      d.querySelector('ul').innerHTML = r.data.map(q => '<li><b>' + esc(String(q.day).slice(8, 10) + '.' + String(q.day).slice(5, 7)) + '</b>' + esc(q.note) + '</li>').join(''); d.hidden = false;
    } catch(e) {}
  }
  // ---------- диктовка: фраза за фразой, текст дописывается к уже набранному ----------
  function stop(){ if(rec) { const r = rec; rec = null; try { r.stop(); } catch(e) {} if(box) hint(); } }
  function listen(){
    let r; try { r = new SR(); } catch(e) { msg = t().fail; return hint(); }
    const base = clean(ta().value), k = currentChallenge; let got = '', bad = '';
    r.lang = ({ ru: 'ru-RU', uz: 'uz-UZ', en: 'en-US' })[lm()] || 'ru-RU'; r.interimResults = true; r.continuous = false; msg = '';
    r.onresult = e => { if(currentChallenge !== k) return; got = clean([...e.results].map(q => q[0].transcript).join(' ')); ta().value = (base ? base + ' ' : '') + (base ? got : got.charAt(0).toUpperCase() + got.slice(1)); draft.set(k, ta().value); size(); };
    r.onerror = e => { bad = e.error; };
    r.onend = () => { if(rec === r) rec = null; if(!got) msg = /not-allowed/.test(bad) ? t().deny : /network|service|language|audio-capture/.test(bad) ? t().fail : bad === 'aborted' ? '' : t().none; hint(); };
    try { r.start(); rec = r; } catch(e) { msg = t().fail; } hint();
  }
  window.lcNote = {
    value(k){ if(!KEYS.test(String(k)) || mode !== 'txt' || !box) return null; const v = clean(ta().value); return good(v) ? { text: v } : { err: t().err }; },
    sent(k){ stop(); draft.set(k, ''); if(box) ta().value = ''; }
  };
  { const _o = openChallengeModal; openChallengeModal = function(k){ stop(); const r = _o.apply(this, arguments); if(currentChallenge === k) { mode = 'txt'; msg = ''; paint(); if(KEYS.test(String(k))) { const bk = document.querySelector('#challengeModal .bk-ch'), rf = $('chResFold'); if(bk && rf) { rf.before(bk); bk.style.marginTop = '14px'; } /* книги под кнопкой, чтобы запись была сразу после заданий */ ta().value = draft.get(k); hint(); setTimeout(hint, 60); loadOld(k); } } return r; }; }
  { const _c = closeModal; closeModal = function(id){ if(id === 'challengeModal') stop(); return _c.apply(this, arguments); }; }

  // ---------- профиль: «С нами с 28 декабря 2026 · 14-й день · Отчётов: 9» ----------
  let since = '';
  const MON = { ru: ['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'], uz: ['yanvar','fevral','mart','aprel','may','iyun','iyul','avgust','sentabr','oktabr','noyabr','dekabr'], en: ['January','February','March','April','May','June','July','August','September','October','November','December'] };
  async function sinceUI(){
    let e = $('lcSince'); const out = typeof sbUid === 'undefined' || !sbUid;
    if(out) { since = ''; if(e) e.remove(); return; }
    if(!since) { try { const s = await sb.auth.getSession(); since = s.data.session.user.created_at || ''; } catch(x) {} } if(!since) return;
    const at = $('profileGoalsDisplay'); if(!at) return; const d = new Date(since); if(isNaN(d)) return;
    e = $('lcSince'); if(!e) { e = document.createElement('div'); e.id = 'lcSince'; e.className = 'lc-since'; e.setAttribute('data-notr', ''); ($('goalPick') || at).insertAdjacentElement('afterend', e); }
    const l = lm(), x = t(), n0 = q => Date.UTC(q.getFullYear(), q.getMonth(), q.getDate()) / 864e5, n = Math.max(1, n0(new Date()) - n0(d) + 1);
    const m = (MON[l] || MON.ru)[d.getMonth()], dt = l === 'uz' ? d.getFullYear() + '-yil ' + d.getDate() + '-' + m : d.getDate() + ' ' + m + ' ' + d.getFullYear();
    let rp = 0; try { rp = stats.rep_total || 0; } catch(q) {}
    e.innerHTML = '<span>' + x.since + ' <b>' + dt + '</b></span><i></i><span>' + x.day(n) + '</span>' + (rp ? '<i></i><span>' + x.rep + ' <b>' + rp + '</b></span>' : '');
  }
  { const _a = applyState; applyState = function(){ const r = _a.apply(this, arguments); setTimeout(sinceUI, 0); return r; }; }
  { const _s = syncUI; syncUI = function(){ const r = _s.apply(this, arguments); setTimeout(sinceUI, 0); return r; }; }
  const re = () => { if(typeof currentChallenge !== 'undefined' && box) paint(); sinceUI(); };
  ['toggleLanguage', 'setLang'].forEach(f => { const o = window[f]; if(typeof o === 'function') window[f] = function(){ const r = o.apply(this, arguments); setTimeout(re, 160); return r; }; });
})();
