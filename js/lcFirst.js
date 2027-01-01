// Первые минуты новичка: цель в одно касание → «первая искра» (3 лёгких дела, +10 один раз) → план на завтра с напоминанием.
// Заменяет старую анкету (#onbModal) и экран «В тебе есть искра». Сервер: tools/first/*.sql (first_spark, first_plan), напоминание шлёт supabase-functions/first-remind.ts.
(function(){
  const IM = { sun: 'fcb3014b04', globe: 'c2aa85f103', books: '2d714a792d', arm: 'c08995b2b5', chain: '9812f90fb5', lotus: 'c834bac126', water: '9d0719291a', wind: '86e51f27cd', note: 'ca3e535ff0' };
  const img = k => '<img src="assets/i/' + IM[k] + '.webp" alt="" width="44" height="44">';
  const SPARK = 'assets/i/spark512.19ee2892.webp';
  // значения goal читают кабинет и старые экраны, поэтому где можно оставлены прежние
  const GOALS = [
    { i: 'sun', ch: 'c5_title', v: 'Дисциплина и подъём', tm: ['06:30', '06:45', '07:00'], d: 0 },
    { i: 'globe', ch: 'l1_title', v: 'Языки и экзамены', tm: ['08:00', '12:00', '20:00'], d: 2 },
    { i: 'books', ch: 'c13_title', v: 'Развить дисциплину и чтение', tm: ['08:00', '12:00', '20:00'], d: 2 },
    { i: 'arm', ch: 'c11_title', v: 'Сбросить вес / Похудеть', tm: ['08:00', '12:00', '20:00'], d: 0 },
    { i: 'chain', ch: 'c3_title', v: 'Бросить курить / Вредные привычки', tm: ['08:00', '12:00', '20:00'], d: 0 },
    { i: 'lotus', ch: 'c15_title', v: 'Улучшить ментальное здоровье', tm: ['08:00', '12:00', '20:00'], d: 2 }
  ];
  const T = {
    ru: { gh: 'Что хочешь изменить первым?', gs: 'Нажми на одно, остальное добавишь потом', g: ['Дисциплина и подъём', 'Языки и экзамены', 'Больше читать', 'Тело и питание', 'Бросить вредную привычку', 'Меньше стресса'], look: 'Пока просто смотрю',
      sh: 'Зажги искру за 2 минуты', ss: 'Три простых дела прямо сейчас, без фото', m: [['Выпей стакан воды', 'прямо сейчас'], ['Сделай 10 глубоких вдохов', 'это около минуты'], ['Напиши, зачем ты здесь', 'хватит трёх слов']], ph: 'Например: хочу больше энергии', go: 'Зажечь искру', skip: 'Пропустить',
      lh: 'Твоя искра зажглась!', gain: '+10 искр', ls: 'Видишь, начать было несложно. Завтра закрепим.', next: 'Что будет завтра',
      ph1: 'Завтра день 1', pd: n => (n ? n + ' ' + (n % 10 === 1 && n % 100 !== 11 ? 'день' : n % 10 > 1 && n % 10 < 5 && (n % 100 < 11 || n % 100 > 14) ? 'дня' : 'дней') + ', ' : '') + 'три задания в день. Первый этап бесплатный.', when: 'Когда напомнить?', rem: t => 'Напомнить в ' + t, cal: t => 'Добавить в календарь на ' + t, calN: 'На этом телефоне уведомления недоступны, поэтому напомнит твой календарь.', now: 'Начать уже сегодня', other: 'Выбрать другой челлендж',
      okTg: t => 'Готово! Напишу тебе в Telegram завтра в ' + t, okPush: t => 'Готово! Напомню завтра в ' + t, okCal: 'Файл для календаря готов: открой его и сохрани', okNo: 'Без напоминания, но челлендж ждёт тебя завтра на главной', icsT: 'LifeChange: день 1' },
    uz: { gh: "Avval nimani o'zgartirmoqchisan?", gs: "Bittasini tanla, qolganini keyin qo'shasan", g: ['Intizom va erta turish', 'Tillar va imtihonlar', "Ko'proq kitob o'qish", 'Tana va ovqatlanish', 'Yomon odatni tashlash', 'Kamroq stress'], look: 'Hozircha shunchaki qarayapman',
      sh: '2 daqiqada uchquningni yoq', ss: "Hoziroq uchta oddiy ish, suratsiz", m: [['Bir stakan suv ich', 'hoziroq'], ['10 marta chuqur nafas ol', 'taxminan bir daqiqa'], ['Nega shu yerda ekaningni yoz', "uchta so'z yetadi"]], ph: "Masalan: ko'proq kuch-quvvat xohlayman", go: 'Uchqunni yoqish', skip: "O'tkazib yuborish",
      lh: 'Uchquning yondi!', gain: '+10 uchqun', ls: "Ko'rdingmi, boshlash qiyin emas ekan. Ertaga mustahkamlaymiz.", next: "Ertaga nima bo'ladi",
      ph1: 'Ertaga 1-kun', pd: n => (n ? n + ' kun, ' : '') + "kuniga uchta vazifa. Birinchi bosqich bepul.", when: 'Qachon eslatay?', rem: t => t + ' da eslatish', cal: t => "Taqvimga qo'shish: " + t, calN: "Bu telefonda bildirishnomalar ishlamaydi, shuning uchun taqviming eslatadi.", now: 'Bugunoq boshlash', other: 'Boshqa chellenj tanlash',
      okTg: t => 'Tayyor! Ertaga ' + t + " da Telegram'da yozaman", okPush: t => 'Tayyor! Ertaga ' + t + ' da eslataman', okCal: 'Taqvim fayli tayyor: uni och va saqla', okNo: 'Eslatmasiz, lekin chellenj ertaga bosh sahifada kutadi', icsT: 'LifeChange: 1-kun' },
    en: { gh: 'What do you want to change first?', gs: 'Tap one, you can add the rest later', g: ['Discipline and early rising', 'Languages and exams', 'Read more', 'Body and food', 'Quit a bad habit', 'Less stress'], look: 'Just looking for now',
      sh: 'Light your spark in 2 minutes', ss: 'Three simple things right now, no photo', m: [['Drink a glass of water', 'right now'], ['Take 10 deep breaths', 'about a minute'], ['Write why you are here', 'three words are enough']], ph: 'For example: I want more energy', go: 'Light the spark', skip: 'Skip',
      lh: 'Your spark is lit!', gain: '+10 sparks', ls: 'See, starting was easy. Tomorrow we build on it.', next: 'What happens tomorrow',
      ph1: 'Tomorrow is day 1', pd: n => (n ? n + ' days, ' : '') + 'three tasks a day. Stage 1 is free.', when: 'When should I remind you?', rem: t => 'Remind me at ' + t, cal: t => 'Add to calendar for ' + t, calN: 'Notifications are not available on this phone, so your calendar will remind you.', now: 'Start today', other: 'Pick another challenge',
      okTg: t => 'Done! I will message you on Telegram tomorrow at ' + t, okPush: t => 'Done! I will remind you tomorrow at ' + t, okCal: 'Calendar file is ready: open and save it', okNo: 'No reminder, but the challenge will wait on your home page tomorrow', icsT: 'LifeChange: day 1' }
  };
  const lang = () => { try { return langMode(); } catch(e) { return 'ru'; } }, L = () => T[lang()] || T.ru;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const ls = { get: k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch(e) { return null; } }, set: (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch(e) {} } };
  const K = () => 'lc_first_' + (sbUid || 'x');
  const full = k => { let t = ''; try { t = translations[currentLang][k] || (CHALLENGES[k] && CHALLENGES[k].title) || ''; if(lang() !== 'ru' && typeof trAny === 'function') t = trAny(t); } catch(e) {} return t; };
  const chName = k => full(k).replace(/\s*\([^)]*\)\s*$/, '');
  const chDays = k => { const m = full(k).match(/\((\d+)[^)]*\)\s*$/); if(m) return +m[1]; try { return +(CHALLENGES[k].days || 0) || 0; } catch(e) { return 0; } };

  // человек пришёл по ссылке на конкретный челлендж (/?ch=…): помним его через вход, предлагаем именно его
  try { const c = new URLSearchParams(location.search).get('ch'); if(c && /^[a-z0-9]+_title$/.test(c)) ls.set('lc_want_ch', { c, t: Date.now() }); } catch(e) {}
  function want(){
    const w = ls.get('lc_want_ch'); if(!w || Date.now() - w.t > 2 * 864e5) return null;
    try {
      if(!CHALLENGES[w.c] || /s[23]_title$|^[rw]\d+_title$/.test(w.c)) return null; // этапы 2–3, «Восстановление» и 18+ сами не предлагаем
      const b = [...document.querySelectorAll('#tab-challenges [onclick]')].find(x => (x.getAttribute('onclick') || '').includes("'" + w.c + "'"));
      if(!b || /PRO/.test(b.textContent)) return null; // закрыт для бесплатного тарифа
      return w.c;
    } catch(e) { return null; }
  }

  let o = null, st = null, goalObj = null, busy = false, onEnd = null;
  const save = () => ls.set(K(), st);
  function screen(html, cls){
    if(!o) { o = document.createElement('div'); o.id = 'lcFirst'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true'); o.setAttribute('data-notr', ''); o.setAttribute('data-noic', ''); document.body.appendChild(o); document.documentElement.classList.add('lcf-lock'); }
    o.className = 'lsp lcf ' + (cls || ''); o.innerHTML = '<div class="lsp-in">' + html + '</div>'; o.scrollTop = 0;
  }
  function end(){
    if(o) { const x = o; o = null; x.classList.add('out'); setTimeout(() => x.remove(), 300); }
    document.documentElement.classList.remove('lcf-lock');
    try { localStorage.setItem('lc_tour_seen', '1'); } catch(e) {} window.__tourPending = false;
    ls.set('lc_want_ch', null); if(st) { st.done = 1; save(); }
    const f = onEnd; onEnd = null; if(f) f();
  }
  const row = (ic, a, b, k, on, box) => '<button type="button" class="lcf-row' + (on ? ' on' : '') + '" data-k="' + k + '"' + (box ? ' aria-pressed="' + !!on + '"' : '') + '>' + img(ic) + '<span>' + esc(a) + (b ? '<small>' + esc(b) + '</small>' : '') + '</span>' + (box ? '<i>' + (on ? '✓' : '') + '</i>' : '') + '</button>';
  const setGoalObj = () => { goalObj = GOALS.find(g => g.ch === st.ch) || Object.assign({}, GOALS[1], { i: null, ch: st.ch }); };

  function goalStep(){
    const t = L();
    screen('<h2>' + t.gh + '</h2><p class="lsp-sub">' + t.gs + '</p><div class="lcf-list">' + GOALS.map((g, i) => window.LC_ANDROID && /^(arm|chain|lotus)$/.test(g.i) ? '' : row(g.i, t.g[i], '', i)).join('') + '</div><button type="button" class="lsp-skip" data-look>' + t.look + '</button>');
    const pick = async (i, real) => {
      if(busy) return; const g = GOALS[i]; st.ch = g.ch; st.goal = 1; save();
      if(real) { user.goal = g.v; rpc('set_goal', { p_goal: g.v }).catch(() => {}); try { syncUI(); } catch(e) {} }
      try { track('onboarding_survey'); } catch(e) {}
      st.spark ? planStep() : sparkStep();
    };
    o.querySelectorAll('[data-k]').forEach(b => b.onclick = () => pick(+b.dataset.k, true));
    o.querySelector('[data-look]').onclick = () => pick(0, false);
  }

  function sparkStep(){
    const t = L(); let done = [0, 0, 0], note = '';
    screen('<div class="lsp-glow lcf-glow"><img class="lsp-spark" src="' + SPARK + '" alt="" width="96" height="96"></div><h2>' + t.sh + '</h2><p class="lsp-sub">' + t.ss + '</p><div class="lcf-list">'
      + row('water', t.m[0][0], t.m[0][1], 0, 0, 1) + row('wind', t.m[1][0], t.m[1][1], 1, 0, 1) + row('note', t.m[2][0], t.m[2][1], 2, 0, 1)
      + '<input type="text" class="lcf-in" maxlength="200" enterkeyhint="done" autocomplete="off" placeholder="' + esc(t.ph) + '" aria-label="' + esc(t.m[2][0]) + '"></div><div class="lsp-sp"></div><button type="button" class="lsp-go" disabled>' + t.go + '</button><button type="button" class="lsp-skip">' + t.skip + '</button>', 'lcf-off');
    const inp = o.querySelector('.lcf-in'), go = o.querySelector('.lsp-go');
    const paint = () => { o.querySelectorAll('.lcf-row').forEach((b, i) => { b.classList.toggle('on', !!done[i]); b.setAttribute('aria-pressed', !!done[i]); b.querySelector('i').textContent = done[i] ? '✓' : ''; }); go.disabled = !done.every(Boolean); o.classList.toggle('lcf-off', !done.some(Boolean)); };
    inp.oninput = () => { note = inp.value; done[2] = note.trim() ? 1 : 0; paint(); };
    inp.onkeydown = e => { if(e.key === 'Enter') { e.preventDefault(); inp.blur(); } };
    o.querySelectorAll('.lcf-row').forEach((b, i) => b.onclick = () => { if(i === 2 && !note.trim()) return inp.focus(); if(i === 2) return; done[i] ^= 1; paint(); });
    go.onclick = async () => {
      if(busy) return; busy = true; go.disabled = true; let r = null;
      try { r = await rpc('first_spark', { p_note: note.trim() }); } catch(e) { console.warn('first_spark', e); }
      busy = false; st.spark = 1; save();
      if(r && r.gain) { points = r.points; try { syncUI(); } catch(e) {} }
      try { track('first_spark'); playSound('success'); } catch(e) {}
      litStep(!!(r && r.gain));
    };
    o.querySelector('.lsp-skip').onclick = end;
    try { track('spark_screen'); } catch(e) {}
  }

  function litStep(gain){
    const t = L();
    screen('<div class="lsp-sp"></div><div class="lsp-glow"><img class="lsp-spark" src="' + SPARK + '" alt="" width="128" height="128"></div><h2>' + t.lh + '</h2>' + (gain ? '<div class="lsp-gain">' + t.gain + '</div>' : '') + '<p class="lsp-sub">' + t.ls + '</p><div class="lsp-sp"></div><button type="button" class="lsp-go">' + t.next + '</button>', 'lsp-lit');
    o.querySelector('.lsp-go').onclick = planStep;
  }

  // чем напомнить: Telegram, если привязан; иначе уведомление браузера; иначе файл в календарь
  const chan = () => { if(window.lcTgLinked) return 'tg'; try { const s = window.lcPushState && window.lcPushState(); if(s === 'on' || s === 'off') return 'push'; } catch(e) {} return 'cal'; };
  function ics(tm){
    const d = new Date(Date.now() + 864e5), p = n => String(n).padStart(2, '0'), ds = d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()), e = s => String(s).replace(/([,;\\])/g, '\\$1');
    const s = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//LifeChange//RU', 'BEGIN:VEVENT', 'UID:lifechange-first-' + ds + '@lifechange', 'DTSTAMP:' + ds + 'T000000', 'DTSTART:' + ds + 'T' + tm.replace(':', '') + '00', 'DURATION:PT15M', 'SUMMARY:' + e(L().icsT + ', ' + chName(st.ch)), 'URL:https://lifechange.uz/?ch=' + st.ch, 'BEGIN:VALARM', 'TRIGGER:PT0S', 'ACTION:DISPLAY', 'DESCRIPTION:' + e(L().icsT), 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([s], { type: 'text/calendar' })); a.download = 'lifechange-day1.ics'; document.body.appendChild(a); a.click(); a.remove();
  }
  function planStep(){
    setGoalObj(); const t = L(), g = goalObj; let ti = g.d;
    const lab = () => chan() === 'cal' ? t.cal(g.tm[ti]) : t.rem(g.tm[ti]);
    screen('<div class="lcf-art">' + (g.i ? img(g.i) : '<img src="' + SPARK + '" alt="">') + '</div><h2>' + t.ph1 + ':<br>' + esc(chName(g.ch)) + '</h2><p class="lsp-sub">' + t.pd(chDays(g.ch)) + '</p><p class="lcf-when">' + t.when + '</p><div class="lcf-tm">' + g.tm.map((x, i) => '<button type="button" data-t="' + i + '">' + x + '</button>').join('') + '</div>' + (chan() === 'cal' ? '<p class="lcf-hint">' + t.calN + '</p>' : '')
      + '<div class="lsp-sp"></div><button type="button" class="lsp-go"></button><button type="button" class="lsp-skip" data-now>' + t.now + '</button><button type="button" class="lsp-skip" data-other>' + t.other + '</button>');
    const go = o.querySelector('.lsp-go'), paint = () => { o.querySelectorAll('[data-t]').forEach((b, i) => { b.classList.toggle('on', i === ti); b.setAttribute('aria-pressed', i === ti); }); go.textContent = lab(); };
    o.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { ti = +b.dataset.t; paint(); }); paint();
    const keep = () => ls.set('lc_first_plan', { u: sbUid, ch: g.ch, day: TODAY });
    go.onclick = async () => {
      if(busy) return; busy = true; const c = chan(), tm = g.tm[ti]; let ok = c !== 'push';
      if(c === 'push') { try { ok = window.lcPushState() === 'on' || !!(await window.lcPushEnable()); } catch(e) { ok = false; } } // разрешение спрашиваем сразу по нажатию
      if(c === 'cal') ics(tm);
      let saved = true; if(ok && c !== 'cal') { try { await rpc('first_plan', { p_ch: g.ch, p_time: tm }); } catch(e) { saved = false; console.warn('first_plan', e); } }
      busy = false; keep(); try { track('first_plan'); } catch(e) {}
      end(); try { switchTab('home'); window.lcGreetRender && window.lcGreetRender(); } catch(e) {}
      toast(c === 'cal' ? t.okCal : ok && saved ? (c === 'tg' ? t.okTg(tm) : t.okPush(tm)) : t.okNo);
    };
    o.querySelector('[data-now]').onclick = () => { keep(); try { track('first_now'); } catch(e) {} end(); try { switchTab('challenges'); } catch(e) {} setTimeout(() => openChallengeModal(g.ch), 350); };
    o.querySelector('[data-other]').onclick = goalStep;
  }

  // cb вызывается, когда человек закончил или пропустил
  window.lcFirstStart = function(cb){
    if(o || !user) return; onEnd = cb || null; st = ls.get(K()) || {};
    if(st.done) { end(); return; }
    const w = want(); if(w && !st.ch) { st.ch = w; st.goal = 1; }
    if(!st.ch && user.goal) { const g = GOALS.find(x => x.v === user.goal) || (/масс/i.test(user.goal) ? GOALS[3] : null); if(g) { st.ch = g.ch; st.goal = 1; } }
    save(); try { track('first_start'); } catch(e) {}
    !st.goal ? goalStep() : st.spark ? planStep() : sparkStep();
  };
  // человек с целью, но без отчётов, вернулся: вместо старого экрана «В тебе есть искра» продолжаем с места, где остановился
  tourOpen = function(){ window.lcFirstStart(); };
  { const _as = applyState; applyState = function(s){ window.lcTgLinked = !!(s && s.tg_linked); return _as.apply(this, arguments); }; }

  const css = document.createElement('style');
  css.textContent = `.lcf-lock,.lcf-lock body{overflow:hidden}
.lcf .lsp-in{padding-top:4px}.lcf h2{margin-top:14px;text-wrap:balance}.lcf .lsp-sub{max-width:340px}
.lcf-list{width:100%;margin-top:20px;display:flex;flex-direction:column;gap:10px}
.lcf-row{display:flex;align-items:center;gap:14px;width:100%;min-height:64px;padding:9px 14px;border-radius:18px;border:1.5px solid rgba(251,191,36,.35);background:rgba(43,28,102,.75);color:#f8fafc;font:600 16px/1.3 Inter,sans-serif;text-align:left;cursor:pointer}
.lcf-row img{flex:none;width:44px;height:44px;object-fit:contain}.lcf-row span{flex:1;min-width:0}.lcf-row small{display:block;margin-top:2px;color:#c4b5fd;font-weight:400;font-size:13.5px}
.lcf-row i{flex:none;width:28px;height:28px;border:2px solid #fbbf24;border-radius:9px;display:flex;align-items:center;justify-content:center;font-style:normal;font-weight:900;color:#2a1500}
.lcf-row.on{border-color:#fbbf24}.lcf-row.on i{background:#fbbf24}.lcf-row:active{transform:scale(.985)}
.lcf-in{width:100%;box-sizing:border-box;padding:13px 14px;border-radius:14px;border:1.5px solid rgba(251,191,36,.35);background:rgba(14,10,38,.7);color:#fff;font:400 16px Inter,sans-serif}.lcf-in::placeholder{color:#9d92cc}
.lcf .lsp-go{flex:none;margin-top:18px;padding:0 12px}.lcf .lsp-go:disabled{filter:grayscale(.8);opacity:.5;box-shadow:none;cursor:default}
.lcf .lsp-skip{min-height:44px;margin-top:6px;text-decoration:underline;font-size:15px}.lcf .lsp-skip+.lsp-skip{margin-top:0}
.lcf-glow{width:140px;height:140px;margin-top:0;transition:filter .5s}.lcf-off .lcf-glow{filter:grayscale(1) brightness(.55);animation:none}
.lcf-art{margin-top:18px}.lcf-art img{width:128px;height:128px;object-fit:contain;filter:drop-shadow(0 0 22px rgba(251,191,36,.35))}
.lcf-when{margin:24px 0 8px;width:100%;font-weight:700;font-size:16px}.lcf-tm{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:100%}
.lcf-tm button{min-height:50px;border-radius:14px;border:1.5px solid rgba(251,191,36,.35);background:rgba(43,28,102,.75);color:#fff;font:700 16px Inter,sans-serif;cursor:pointer}.lcf-tm button.on{background:#fbbf24;border-color:#fbbf24;color:#2a1500}
.lcf-hint{margin:12px 0 0;font-size:14px;line-height:1.45;color:#c4b5fd;width:100%}
.lcf button:focus-visible,.lcf input:focus-visible{outline:3px solid #fff;outline-offset:2px}
@media (max-height:700px){.lcf-glow{width:96px;height:96px}.lcf-glow img{width:72px;height:72px}.lcf h2{font-size:25px}.lcf-row{min-height:56px;padding:6px 12px}.lcf-list{margin-top:14px;gap:8px}.lcf-art img{width:96px;height:96px}}
@media (prefers-reduced-motion:reduce){.lcf *{animation:none!important;transition:none!important}}`;
  document.head.appendChild(css);
})();
