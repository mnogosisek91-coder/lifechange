// ===================== Android-приложение (Google Play, личный аккаунт): без психолога, «Восстановления» и отказа от курения =====================
// Google пускает такие функции («Психическое и поведенческое здоровье») только с аккаунта организации. На сайте всё остаётся.
// Работает только при window.LC_ANDROID (см. #lcAppMode). Подключён до main0.js: правит разметку до перевода; lcAndroidEnd() вызывается последним и правит данные и словари.
// Телефон 103 и окно «Вы не одни» остаются: это безопасность, а не услуга.
(function(){
  if(!window.LC_ANDROID) return;
  // что вырезаем из текстов на трёх языках (остальная часть фразы остаётся)
  const CUT = [
    [': в LifeChange есть консультации с Сабиной.', '.'], [": LifeChange'da Sabina bilan maslahatlar bor.", '.'], [": LifeChange'da Sabina bilan konsultatsiyalar bor.", '.'], [': LifeChange offers consultations with Sabina.', '.'],
    [' Ещё можно записаться к психологу в разделе «Психолог».', ''], [" Shuningdek, «Psixolog» bo'limida psixologga yozilish mumkin.", ''],
    [' в разделе «Психолог»', ''], ["«Psixolog» bo'limida psixolog bilan", 'psixolog bilan'],
    ['от похудения и тренировок до отказа от курения и ежедневного чтения', 'от похудения и тренировок до ежедневного чтения'], ["Ozishdan tortib chekishni tashlash va kitob o'qishgacha", "Ozishdan tortib kitob o'qishgacha"], ['to quitting smoking and daily reading', 'to daily reading'],
    ['саморазрушения: курение, лишний', 'саморазрушения: лишний'], [': chekish, ortiqcha vazn', ': ortiqcha vazn'], [': smoking, excess weight', ': excess weight'],
    ['сила, отказ от курения, чтение', 'сила, чтение'], ["kuch, chekishni tashlash, kitob", 'kuch, kitob'], ['strength, quitting smoking, reading', 'strength, reading'],
    [', консультации психолога носят психологический, а не медицинский характер', ''], [', psixolog maslahatlari tibbiy emas, psixologik xarakterga ega', ''], ['; psychologist consultations are psychological, not medical, in nature', ''],
    [' / Помощь психолога', ''], [' / Psixolog yordami', ''], [' / Psychologist help', ''],
    [', дисциплины и борьбы с зависимостями', ' и дисциплины'], [' и поддержка психолога', '']
  ];
  const S = s => { for(const [a, b] of CUT) if(s.indexOf(a) >= 0) s = s.split(a).join(b); return s; };
  const PSY = /сихолог|Сабин|психокорр/, SMOKE = /Бросить курить|Брось курить/;
  const hide = e => { if(e.tagName === 'OPTION') return e.remove(); e.classList.add('lc-noapp'); const r = e.querySelector('input:checked'); if(r) { r.checked = false; const n = [...document.querySelectorAll('input[name="' + r.name + '"]')].find(x => !x.closest('.lc-noapp')); if(n) n.checked = true; } };

  // ---------- 1) разметка, ещё на русском ----------
  const skip = '#tab-psychology,#tab-psycab,#psychologyModal,#tab-admin,[id^="legal"],.legal-doc,script,style';
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); const list = []; while(w.nextNode()) list.push(w.currentNode);
  list.forEach(n => { const p = n.parentElement; if(!p || p.closest(skip)) return; const t = S(n.nodeValue); if(t !== n.nodeValue) n.nodeValue = t; });
  document.querySelectorAll('option,label.survey-option,li,.about p,#tab-about p,button').forEach(e => { if(!e.closest(skip) && (PSY.test(e.textContent) || SMOKE.test(e.textContent)) && !e.querySelector('button')) hide(e); });
  const sv = document.getElementById('svPsy'); if(sv) hide(sv);
  document.querySelectorAll('button[onclick*="c3_title"]').forEach(b => { const c = b.closest('.card'); if(c) hide(c); });

  // ---------- 2) данные, словари и переходы ----------
  window.lcAndroidEnd = function(){
    const deep = o => { if(!o || typeof o !== 'object') return; Object.keys(o).forEach(k => { const v = o[k]; if(typeof v === 'string') { const t = S(v); if(t !== v) o[k] = t; } else deep(v); }); };
    const dict = d => { Object.keys(d).forEach(k => { const v = d[k], t = typeof v === 'string' ? S(v) : v, q = S(k); d[k] = t; if(q !== k && !(q in d)) d[q] = t; }); };
    try { deep(CHALLENGES); } catch(e) { console.warn(e); }
    try { deep(translations); } catch(e) { console.warn(e); }
    // при сохранённом узбекском главная уже переведена старым текстом
    try { if(currentLang === 'uz') document.querySelectorAll('[data-i18n="f1_desc"],[data-i18n="hero_desc"]').forEach(e => { e.textContent = S(e.textContent); }); } catch(e) {}
    try { dict(UZ_EXACT); } catch(e) { console.warn(e); }
    try { dict(EN_EXACT); } catch(e) { console.warn(e); }
    try { deep(MENTOR); for(let i = MENTOR_RX.length - 1; i >= 0; i--) if(MENTOR_RX[i][0] === 'psy' || MENTOR_RX[i][0] === 'smoke') MENTOR_RX.splice(i, 1); } catch(e) { console.warn(e); }
    const closed = k => /^(c3|r\d+)(s\d)?_title$/.test(String(k));
    const st = window.switchTab; window.switchTab = function(t){ if(t === 'psychology' || t === 'psycab') t = 'challenges'; return st.call(this, t); };
    const oc = window.openChallengeModal; window.openChallengeModal = function(k){ if(closed(k)) { window.switchTab('challenges'); return; } return oc.apply(this, arguments); };
    try { if(['psychology', 'psycab'].includes(sessionStorage.getItem('lc_tab'))) { sessionStorage.setItem('lc_tab', 'home'); } if(document.querySelector('#tab-psychology.active,#tab-psycab.active')) window.switchTab('home'); } catch(e) {}
    try { syncUI(); } catch(e) {}
  };
})();
