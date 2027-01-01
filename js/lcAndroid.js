// ===================== Android-приложение (Google Play, личный аккаунт): без здоровья и финансов =====================
// Google дважды (01.01.2027) отклонил приложение: функции здоровья и финансов разрешены только аккаунту организации.
// В приложении нет: психолога, «Восстановления», курения, спорта и тела, питания, сна, стресса и эмоций, офисного Wellness, чек-ина состояния,
// денег и крипты, призов за искры (мерч, техника, скидки), промокода, клиник, спортзалов и питания. Так отвечено в анкетах Play Console. На сайте всё остаётся.
// Работает только при window.LC_ANDROID (см. #lcAppMode). Подключён до main0.js: правит разметку до перевода; lcAndroidEnd() вызывается последним и правит данные и словари.
// Телефон 103 и окно «Вы не одни» остаются: это безопасность, а не услуга.
(function(){
  if(!window.LC_ANDROID) return;
  // ---------- что закрыто ----------
  const OFF = new Set('c1 c2 c3 c6 c8 c9 c10 c11 c17 c18 c19 c20 c21 c22 c23 c25 c27 c31 c33 c37 c38 c43 v4 v3 b3 a8 a9 a10 m6'.split(' ')); // спорт, тело, питание, сон, стресс и эмоции; v3, b3, a8-a10 — накопления, бюджет семьи, финансы бизнеса; m6 — кредиты и здоровье в цифрах
  const closed = window.lcAppClosed = k => { const b = String(k).replace(/_title$/, '').replace(/^([a-z]+\d+)s\d$/, '$1'); return OFF.has(b) || /^(r|o|d|k)\d+$/.test(b); }; // r — «Восстановление», o — Wellness в офисе, d — деньги, k — крипта
  { const A = [...OFF].map(b => b + '_title'), sel = A.map(k => '[onclick*="\'' + k + '\'"],[data-stk="' + k + '"]').join(',');
    const st = document.createElement('style'); st.id = 'lcAppCss';
    st.textContent = '#tab-challenges .card:has(' + sel + '),' + sel + ',#tab-challenges details.lc-empty,#grp_office,#grp_money,#grp_crypto,#lcFltBar [data-f="health"],#lcFltBar [data-f="office"],'
      + '#checkinModal,#petChkBtn,.pcard:has(#moodChart),#tab-expander,[onclick*="\'expander\'"],[onclick*="\'shop\'"],#parCats,#tab-clinics .clin-note,.clin-disc,#challengeModal .notice,.bk-promo,section:has(>.exp-hero .exp-img),.support-widget-btn[onclick*="crisisModal"]{display:none!important}';
    st.textContent += '#tab-clinics .par-hero{background-image:none!important;min-height:0!important;aspect-ratio:auto!important}'; // на картинке клиника и гантели
    document.head.appendChild(st); }

  // новые тексты целиком: было (ru) → стало ru / uz / en
  const NEW = [
    ['Выбирай направления: от похудения и тренировок до отказа от курения и ежедневного чтения.', 'Выбирай направления: дисциплина, чтение, речь, языки, работа и учёба.', "Yo'nalishni tanla: intizom, kitob, nutq, tillar, ish va o'qish.", 'Choose a direction: discipline, reading, speech, languages, work and study.', 'f1_desc'],
    ['LifeChange — это экосистема для формирования полезных привычек, дисциплины и борьбы с зависимостями. Преврати работу над собой в увлекательную игру: выполняй челленджи, подтверждай результат отчетами, получай искры и меняй их на реальные призы.', 'LifeChange помогает вырабатывать полезные привычки и дисциплину. Преврати работу над собой в увлекательную игру: выполняй челленджи, сдавай отчёты, получай искры и расти своего дракона.', "LifeChange foydali odatlar va intizomni shakllantirishga yordam beradi. O'z ustingda ishlashni qiziqarli o'yinga aylantir: chellenjlarni bajar, hisobot topshir, uchqun ol va ajdahongni o'stir.", 'LifeChange helps you build good habits and discipline. Turn working on yourself into an exciting game: complete challenges, submit reports, earn sparks and grow your dragon.', 'hero_desc'],
    ['10 минут зарядки или чтения', '10 минут чтения', "10 daqiqa o'qish", '10 minutes of reading'],
    ['Выберите одно: лёгкая зарядка (вращения, наклоны, приседания) или 10 минут чтения книги.', 'Прочитайте книгу 10 минут, до телефона и соцсетей.', "10 daqiqa kitob o'qing, telefon va ijtimoiy tarmoqlardan oldin.", 'Read a book for 10 minutes before your phone and social media.'],
    ['🆘 Мне плохо', '📞 Экстренный телефон: 103', '📞 Shoshilinch telefon: 103', '📞 Emergency phone: 103'], // плавающей кнопки «Мне плохо» нет, окно «Вы не одни» открывается отсюда и из чата
    ['Занимаюсь регулярно, хочу результат лучше', 'Делаю регулярно, хочу результат лучше', 'Muntazam qilaman, natijani yaxshilamoqchiman', 'I do it regularly and want a better result'],
    ['Срывы и стресс', 'Срывы', 'Uzilishlar', 'Relapses'],
    ['Искры, мистери-боксы, подарки и награды партнёров за постоянство.', 'Искры, мистери-боксы и новый облик дракона за постоянство.', "Barqarorlik uchun uchqunlar, sirli qutilar va ajdahoning yangi ko'rinishi.", 'Sparks, mystery boxes and new dragon looks for consistency.'],
    ['🛍️ Магазин наград', '🎁 Мистери-боксы', '🎁 Sirli qutilar', '🎁 Mystery Boxes']
  ];
  const NM = new Map(NEW.map(a => [a[0], a]));

  // что вырезаем из текстов на трёх языках (остальная часть фразы остаётся)
  const CUT = [
    [': в LifeChange есть консультации с Сабиной.', '.'], [": LifeChange'da Sabina bilan maslahatlar bor.", '.'], [": LifeChange'da Sabina bilan konsultatsiyalar bor.", '.'], [': LifeChange offers consultations with Sabina.', '.'],
    [' Ещё можно записаться к психологу в разделе «Психолог».', ''], [" Shuningdek, «Psixolog» bo'limida psixologga yozilish mumkin.", ''],
    [' в разделе «Психолог»', ''], ["«Psixolog» bo'limida psixolog bilan", 'psixolog bilan'],
    ['саморазрушения: курение, лишний вес, бесконечные', 'саморазрушения: бесконечные'], [': chekish, ortiqcha vazn, telefonda', ': telefonda'], [': smoking, excess weight, endless', ': endless'],
    ['Похудение, сила, отказ от курения, чтение или общая', 'Чтение, языки, речь или общая'], ["Ozish, kuch, chekishni tashlash, kitob o'qish yoki", "Kitob o'qish, tillar, nutq yoki"], ['Weight loss, strength, quitting smoking, reading or', 'Reading, languages, speech or'],
    ['срыв, стресс, прогресс', 'срыв, прогресс'], ['sinish, stress, yutuq', 'sinish, yutuq'],
    [', консультации психолога носят психологический, а не медицинский характер', ''], [', psixolog maslahatlari tibbiy emas, psixologik xarakterga ega', ''], ['; psychologist consultations are psychological, not medical, in nature', ''],
    [' / Помощь психолога', ''], [' / Psixolog yordami', ''], [' / Psychologist help', ''],
    [' и поддержка психолога', '']
  ];
  const S = s => { for(const [a, b] of CUT) if(s.indexOf(a) >= 0) s = s.split(a).join(b); return s; };
  const PSY = /сихолог|Сабин|психокорр/, BODY = /Бросить курить|Брось курить|Сбросить вес|мышечную массу|ментальное здоровье|Снизить стресс|Похудение и кардио|Набор массы|Здоровье и самочувствие|чек-ин|Чек-ин/;
  const hide = e => { if(e.tagName === 'OPTION') return e.remove(); e.classList.add('lc-noapp'); const r = e.querySelector('input:checked'); if(r) { r.checked = false; const n = [...document.querySelectorAll('input[name="' + r.name + '"]')].find(x => !x.closest('.lc-noapp')); if(n) n.checked = true; } };

  // ---------- 1) разметка, ещё на русском ----------
  const skip = '#tab-psychology,#tab-psycab,#psychologyModal,#tab-admin,[id^="legal"],.legal-doc,script,style';
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); const list = []; while(w.nextNode()) list.push(w.currentNode);
  list.forEach(n => { const p = n.parentElement; if(!p || p.closest(skip)) return; const r = NM.get(n.nodeValue.trim()), t = r ? r[1] : S(n.nodeValue); if(t !== n.nodeValue) n.nodeValue = t; });
  document.querySelectorAll('option,label.survey-option,li,.about p,#tab-about p,button').forEach(e => { if(!e.closest(skip) && (PSY.test(e.textContent) || BODY.test(e.textContent)) && !e.querySelector('button')) hide(e); });
  ['svPsy', 'svHealth'].forEach(i => { const e = document.getElementById(i); if(e) hide(e); });
  { const b = document.querySelector('#tab-shop .page-banner'); if(b) { const h = b.querySelector('h2'); if(h) [...b.children].slice([...b.children].indexOf(h) + 1, [...b.children].indexOf(b.querySelector(':scope > h3')) + 1).forEach(hide); } } // в «Потратить» остаются только боксы (искры на искры)
  document.querySelectorAll('button.chip').forEach(b => { if(/Стресс/.test(b.textContent)) hide(b); });

  // ---------- 2) данные, словари и переходы ----------
  window.lcAndroidEnd = function(){
    const deep = o => { if(!o || typeof o !== 'object') return; Object.keys(o).forEach(k => { const v = o[k]; if(typeof v === 'string') { const r = NM.get(v), t = r ? r[1] : S(v); if(t !== v) o[k] = t; } else deep(v); }); };
    const dict = d => { Object.keys(d).forEach(k => { const v = d[k], t = typeof v === 'string' ? S(v) : v, q = S(k); d[k] = t; if(q !== k && !(q in d)) d[q] = t; }); };
    try { deep(CHALLENGES); } catch(e) { console.warn(e); }
    try { deep(translations); } catch(e) { console.warn(e); }
    // при сохранённом узбекском главная уже переведена старым текстом
    NEW.forEach(a => { try { UZ_EXACT[a[1]] = a[2]; } catch(e) {} try { EN_EXACT[a[1]] = a[3]; } catch(e) {} if(a[4]) try { translations.ru[a[4]] = a[1]; translations.uz[a[4]] = a[2]; if(currentLang === 'uz') document.querySelectorAll('[data-i18n="' + a[4] + '"]').forEach(e => { e.textContent = a[2]; }); } catch(e) {} });
    try { dict(UZ_EXACT); } catch(e) { console.warn(e); }
    try { dict(EN_EXACT); } catch(e) { console.warn(e); }
    try { deep(MENTOR); for(let i = MENTOR_RX.length - 1; i >= 0; i--) if(/^(psy|smoke|weight|sport|sleep|stress)$/.test(MENTOR_RX[i][0])) MENTOR_RX.splice(i, 1); } catch(e) { console.warn(e); }
    const st = window.switchTab; window.switchTab = function(t){ if(t === 'psychology' || t === 'psycab') t = 'challenges'; if(t === 'expander') t = 'rewards'; return st.call(this, t); };
    const oc = window.openChallengeModal; window.openChallengeModal = function(k){ if(closed(k)) { window.switchTab('challenges'); return; } return oc.apply(this, arguments); };
    // чек-ин энергии, сна и настроения: данные о здоровье, в приложении не спрашиваем
    try { window.askCheckin = function(){}; window.petCheckin = function(){}; for(let i = BADGES.length - 1; i >= 0; i--) if(BADGES[i].m === 'checkins') BADGES.splice(i, 1); } catch(e) { console.warn(e); }
    const om = window.openModal; window.openModal = function(id){ if(id === 'checkinModal') return; return om.apply(this, arguments); };
    // счётчики групп и пустые группы
    const box = document.getElementById('tab-challenges'); let q = 0;
    const count = () => { q = 0; box.querySelectorAll('details.grp').forEach(d => { const c = [...d.querySelectorAll('.card')]; if(!c.length) return; let off = 0, all = 0; c.forEach(x => { const b = x.querySelector('[onclick*="openChallengeModal("]'), m = b && b.getAttribute('onclick').match(/'([a-z0-9]+_title)'/), s = x.querySelector('[data-stk]'); const k = m ? m[1] : s && s.dataset.stk; if(k) { all++; if(closed(k)) off++; } }); if(!off) return; const e = d.querySelector(':scope > summary .grp-count'), n = '(' + (all - off) + ')'; d.classList.toggle('lc-empty', all === off); if(e && e.textContent !== n) { e.textContent = n; delete e.dataset.full; } }); };
    if(box) { count(); new MutationObserver(() => { if(!q) q = setTimeout(count, 60); }).observe(box, { childList: true, subtree: true }); }
    try { if(['psychology', 'psycab', 'expander'].includes(sessionStorage.getItem('lc_tab'))) { sessionStorage.setItem('lc_tab', 'home'); } if(document.querySelector('#tab-psychology.active,#tab-psycab.active')) window.switchTab('home'); } catch(e) {}
    try { syncUI(); } catch(e) {}
  };
})();
