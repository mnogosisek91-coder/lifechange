
// ===================== Supabase: аккаунты и серверная логика =====================
const SB_URL = 'https://eknhitligfpoqmoxaect.supabase.co';
const SB_KEY = 'sb_publishable_qGOiIts0uyg9xjU0QC_AWg_OEJ1ElOB'; // публичный ключ: безопасен в браузере (защита — RLS в базе)
const sb = (window.supabase && window.supabase.createClient) ? window.supabase.createClient(SB_URL, SB_KEY) : null;
let sbUid = null, srvToday = '', authMode = 'signup', busy = false;

Object.assign(UZ_EXACT, {
  "Пароль (минимум 6 символов)": "Parol (kamida 6 belgi)", "Создать профиль": "Profil yaratish", "Войти": "Kirish",
  "Уже есть профиль? Войти": "Profilingiz bormi? Kiring", "Нет профиля? Зарегистрироваться": "Profilingiz yo'qmi? Ro'yxatdan o'ting",
  "Введите email и пароль.": "Email va parolni kiriting.", "Пароль должен быть не короче 6 символов.": "Parol kamida 6 belgidan iborat bo'lishi kerak.",
  "Неверный email или пароль.": "Email yoki parol noto'g'ri.", "Этот email уже зарегистрирован. Нажмите «Войти».": "Bu email allaqachon ro'yxatdan o'tgan. «Kirish» ni bosing.",
  "Подтвердите email по ссылке из письма и войдите снова.": "Xatdagi havola orqali emailni tasdiqlang va qayta kiring.",
  "Слишком много попыток. Подождите немного и повторите.": "Urinishlar juda ko'p. Biroz kutib, qayta urinib ko'ring.",
  "Нет связи с сервером. Проверьте интернет и повторите.": "Server bilan aloqa yo'q. Internetni tekshirib, qayta urinib ko'ring.",
  "Не удалось выполнить действие. Попробуйте ещё раз.": "Amalni bajarib bo'lmadi. Qayta urinib ko'ring.",
  "Мы отправили письмо для подтверждения. Подтвердите email и войдите.": "Tasdiqlash xati yuborildi. Emailni tasdiqlab, kiring.",
  "Проверьте email: он выглядит некорректно.": "Emailni tekshiring: u noto'g'ri ko'rinadi.",
  "Файл слишком большой (до 10 МБ).": "Fayl juda katta (10 MB gacha).", "Выйти из аккаунта?": "Akkauntdan chiqasizmi?",
  "Пока никого нет. Станьте первым!": "Hozircha hech kim yo'q. Birinchi bo'ling!", "Участник": "Ishtirokchi",
  "Профиль хранится на сервере: войти можно с любого устройства.": "Profil serverda saqlanadi: istalgan qurilmadan kirish mumkin."
});

const ERRMAP = {
  already_reported: 'Отчёт по этому челленджу за сегодня уже принят. Приходите завтра!',
  daily_cap: 'На сегодня достаточно: максимум 12 отчётов в день. Продолжим завтра!',
  free_limit: 'В бесплатном тарифе можно проходить по одному челленджу в каждой группе, и в этой группе он уже выбран. Оформите PRO, чтобы проходить сколько угодно одновременно.',
  no_file_found: 'Файл не загрузился. Прикрепите фото или видео ещё раз.',
  dup_file: 'Этот файл уже использован в другом отчёте. Загрузите новое фото или видео.',
  no_file: 'Прикрепите фото или видео-подтверждение.',
  already_claimed: 'Награда за сегодня уже получена. Приходите завтра!', already_spun: 'Вы уже крутили колесо сегодня!',
  not_enough: 'Недостаточно искр!', already_watched: 'Искры за это видео уже получены. Повторный просмотр награду не даёт.',
  bad_code: 'Неверный код. Проверьте и введите ещё раз.', used_code: 'Этот код уже использован.', file_big: 'Файл слишком большой (до 10 МБ).'
};
function errMsg(e) {
  const m = String((e && (e.message || e.error_description)) || e || '');
  for(const k in ERRMAP) if(m.includes(k)) return ERRMAP[k];
  if(/Invalid login credentials/i.test(m)) return 'Неверный email или пароль.';
  if(/already registered|already been registered/i.test(m)) return 'Этот email уже зарегистрирован. Нажмите «Войти».';
  if(/at least 6|weak/i.test(m)) return 'Пароль должен быть не короче 6 символов.';
  if(/not confirmed/i.test(m)) return 'Подтвердите email по ссылке из письма и войдите снова.';
  if(/rate limit|too many/i.test(m)) return 'Слишком много попыток. Подождите немного и повторите.';
  if(/invalid.*email|email.*invalid/i.test(m)) return 'Проверьте email: он выглядит некорректно.';
  if(/fetch|network/i.test(m)) return 'Нет связи с сервером. Проверьте интернет и повторите.';
  return 'Не удалось выполнить действие. Попробуйте ещё раз.';
}
async function rpc(name, args) {
  if(!sb) throw new Error('Failed to fetch');
  const { data, error } = await sb.rpc(name, args || {});
  if(error) throw error;
  return data;
}

// ---------- состояние ----------
function resetGameState() {
  points = 0; streak = 0; histDays = new Set(); window.lcFreeze = new Set(); try { if(window.lcFreezeUI) lcFreezeUI(null); } catch(e) {} activeChallenges.clear(); reportedToday.clear(); watchedVideos.clear();
  userPlan = 'free'; planUntil = 0; dailyClaimed = false; canSpin = true; currentDailyDay = 1; dailyCount = 0; lastClaim = ''; checkins = {}; user = null;
}
const prevDay = s => { const d = new Date(s + 'T00:00:00'); d.setDate(d.getDate() - 1); return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); };
function applyState(st) {
  srvToday = st.today;
  points = st.points;
  user = { name: st.name || 'Участник', goal: st.goal || '', support: st.support || '', code: st.ref_code || '' };
  planUntil = st.plan_until ? Date.parse(st.plan_until) : 0; userPlan = planUntil > Date.now() ? 'pro' : 'free';
  activeChallenges.clear(); if(userPlan === 'free') (st.free_challenges && st.free_challenges.length ? st.free_challenges : (st.free_challenge ? [st.free_challenge] : [])).forEach(x => activeChallenges.add(x));
  reportedToday.clear(); (st.reported_today || []).forEach(x => reportedToday.add(x));
  watchedVideos.clear(); (st.videos || []).forEach(x => watchedVideos.add(x));
  histDays = new Set(st.days || []); window.lcFreeze = new Set(st.freezes || []); streak = computeStreak(); try { setTimeout(() => { if(window.lcFreezeUI) lcFreezeUI(st); }, 0); } catch(e) {}
  lastClaim = st.last_claim || ''; dailyCount = st.daily_count || 0;
  dailyClaimed = lastClaim === st.today;
  currentDailyDay = dailyClaimed ? ((dailyCount - 1) % 7) + 1 : (lastClaim === prevDay(st.today) ? (dailyCount % 7) + 1 : 1);
  canSpin = st.last_spin !== st.today;
  checkins = st.checkins || {}; if(checkins[st.today]) checkins[TODAY] = checkins[st.today];
  syncUI(); renderDailyRewards(); initHabitGrid(); renderMood(); renderPartners(); refreshLocks(); tickTimer();
}
async function hydrate() {
  try { try { const d = await rpc('challenge_dropped'); if(Array.isArray(d)) { droppedCh.clear(); d.forEach(x => droppedCh.add(x)); dropSave(); } else dropLoad(); } catch(e) { dropLoad(); } applyState(await rpc('get_state')); loadLeaderboard(); }
  catch(e) { if(!/not_auth/.test(String(e && e.message))) console.warn('hydrate', e); }
}
if(sb) {
  resetGameState(); syncUI();
  sb.auth.onAuthStateChange((ev, session) => {
    if(session && session.user) {
      if(sbUid !== session.user.id) { sbUid = session.user.id; setTimeout(hydrate, 0); }
    } else if(sbUid) { sbUid = null; resetGameState(); syncUI(); renderDailyRewards(); initHabitGrid(); }
  });
  loadLeaderboard();
}

// ---------- вход / регистрация ----------
function setAuthMode(m) {
  authMode = m;
  document.querySelectorAll('.auth-reg').forEach(e => e.style.display = m === 'signup' ? '' : 'none');
  document.getElementById('authSubmit').textContent = m === 'signup' ? 'Создать профиль' : 'Войти';
  document.getElementById('authToggle').textContent = m === 'signup' ? 'Уже есть профиль? Войти' : 'Нет профиля? Зарегистрироваться';
}
function toggleAuthMode() { setAuthMode(authMode === 'signup' ? 'login' : 'signup'); }
function authBtnClick() {
  if(user) return switchTab('profile');
  document.getElementById('authNotice').style.display = 'none'; openModal('authModal');
}
async function processRegistration() {
  if(busy) return;
  if(!sb) return alert('Нет связи с сервером. Проверьте интернет и повторите.');
  const email = document.getElementById('authEmail').value.trim(), pass = document.getElementById('authPass').value;
  if(!email || !pass) return alert('Введите email и пароль.');
  if(pass.length < 6) return alert('Пароль должен быть не короче 6 символов.');
  busy = true;
  try {
    if(authMode === 'signup') {
      if(!document.getElementById('agreeTerms').checked) return alert('Подтвердите возраст 18+ и согласие с офертой и политикой конфиденциальности.');
      const name = document.getElementById('regName').value.trim();
      if(!name) return alert('Введите имя или никнейм.');
      /* анкета (цель и формат поддержки) теперь показывается сразу после регистрации, отдельным окном */
      const { data, error } = await sb.auth.signUp({ email, password: pass, options: { data: { name, src: (function(){ try { return localStorage.getItem('lc_src') || ''; } catch(e) { return ''; } })() } } });
      if(error) return alert(errMsg(error));
      if(!data.session) { alert('Мы отправили письмо для подтверждения. Подтвердите email и войдите.'); setAuthMode('login'); return; }
      sbUid = data.session.user.id; await hydrate(); /* цель register шлёт lcRegTrack в index.html, для всех способов входа */
      closeModal('authModal'); document.getElementById('authNotice').style.display = 'none'; playSound('win');
      try { toast('🎉 Добро пожаловать, ' + name + '!'); } catch(e) {}
      try { window.lcOnbCheck && window.lcOnbCheck(true); } catch(e) {}
    } else {
      const { data, error } = await sb.auth.signInWithPassword({ email, password: pass });
      if(error) return alert(errMsg(error));
      sbUid = data.session.user.id; await hydrate(); track('login'); try { localStorage.setItem('lc_last_auth', 'mail'); } catch(e) {}
      closeModal('authModal'); document.getElementById('authNotice').style.display = 'none';
    }
    document.getElementById('authPass').value = '';
  } catch(e) { alert(errMsg(e)); }
  finally { busy = false; }
}
async function logoutLocal() {
  if(!(await lcConfirm('Выйти из аккаунта?'))) return;
  window.__noSave = true;
  try { await sb.auth.signOut(); } catch(e) {}
  try { localStorage.removeItem('lc_state_v2'); } catch(e) {}
  location.reload();
}

// ---------- колесо ----------
function animateWheel(idx) {
  return new Promise(res => {
    const arc = Math.PI * 2 / sectors.length;
    let target = -Math.PI / 2 - (idx + 0.5) * arc;
    while(target < startAngle + 8 * Math.PI) target += 2 * Math.PI;
    const from = startAngle, t0 = performance.now(), dur = 4000;
    function frame(now) {
      const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      startAngle = from + (target - from) * e; drawWheel();
      if(k < 1) requestAnimationFrame(frame); else res();
    }
    requestAnimationFrame(frame);
  });
}
async function spinWheel() {
  if(!requireAuth()) return;
  if(!canSpin) return alert('Вы уже крутили колесо сегодня!');
  canSpin = false; playSpin();
  let r;
  try { r = await rpc('spin_wheel'); } catch(e) { stopSpin(); canSpin = !/already_spun/.test(String(e.message)); return alert(errMsg(e)); }
  await animateWheel(r.idx);
  playSound('win');
  if(r.kind === 'gems') {
    try { if(typeof r.gems === 'number') window.lcGems = r.gems; window.treeSkinsLoad && window.treeSkinsLoad(); } catch(e) {}
    return alert('🎉 Вы выиграли +' + r.gain + ' самоцветов!');
  }
  xpAdd(r.gain); points = r.points; syncUI();
  alert('🎉 Вы выиграли +' + r.gain + ' искр!');
}

// ---------- мистери-боксы ----------
async function openBox(key) {
  if(!requireAuth()) return;
  const b = BOXES[key], out = document.getElementById('boxResult');
  if(points < b.cost) return alert('Недостаточно искр!');
  try {
    const r = await rpc('open_box', { p_tier: key });
    points = r.points; syncUI(); playSound(r.win >= r.cost ? 'win' : 'success');
    out.style.color = r.win >= r.cost ? '#34d399' : '#f59e0b';
    out.textContent = `${b.name} бокс: выпало ${r.win.toLocaleString('ru-RU')} ⚡ (стоимость ${r.cost.toLocaleString('ru-RU')} ⚡)`;
  } catch(e) { alert(errMsg(e)); }
}

// ---------- награда за вход ----------
function claimDailyReward() {
  if(!requireAuth()) return;
  if(dailyClaimed) return alert('Награда за сегодня уже получена. Приходите завтра!');
  const dp = dailyRewards[currentDailyDay - 1].p, v = PARTNER_VIDEOS[(new Date().getDate() + currentDailyDay) % PARTNER_VIDEOS.length];
  document.getElementById('dailyBonusText').innerHTML = `Посмотрите короткое видео нашего партнёра до конца и получите <b style="color:#f6dc9a">+${dp * 2}</b> вместо +${dp}.`;
  mountPlayer(document.getElementById('dailyPlayer'), videoSrc(v), () => { if(v.src) logVideo(v.id, 'daily'); finishDaily(true); });
  openModal('dailyBonusModal');
}
function logVideo(id, src) { try { rpc('log_video_view', { p_video: id, p_source: src }).catch(() => {}); } catch(e) {} }
function claimDailyPlain() { finishDaily(false); }
async function finishDaily(double) {
  if(dailyClaimed || busy) return;
  busy = true;
  try {
    const r = await rpc('claim_daily', { p_double: !!double });
    xpAdd(r.gain); points = r.points; dailyClaimed = true; dailyCount += 1; lastClaim = srvToday; currentDailyDay = r.day;
    syncUI(); renderDailyRewards(); playSound('win'); closeVideoModal('dailyBonusModal');
    alert('🎉 Ежедневная награда получена: +' + r.gain + ' искр!');
  } catch(e) { closeVideoModal('dailyBonusModal'); alert(errMsg(e)); }
  finally { busy = false; }
}

// ---------- видео партнёров ----------
function openPartnerVideo(id) {
  if(!requireAuth()) return;
  const v = PARTNER_VIDEOS.find(x => x.id === id), got = watchedVideos.has(id);
  document.getElementById('pvTitle').textContent = v.title;
  document.getElementById('pvDesc').textContent = got ? 'Искры за это видео уже получены. Повторный просмотр награду не даёт.' : v.desc + ' Награда: +' + v.points + ' искр, один раз навсегда.';
  mountPlayer(document.getElementById('partnerPlayer'), videoSrc(v), async () => {
    if(v.src) logVideo(id, 'section');
    if(watchedVideos.has(id)) return;
    try {
      const r = await rpc('watch_video', { p_id: id });
      xpAdd(r.gain); watchedVideos.add(id); points = r.points; syncUI(); renderPartners(); playSound('win');
      alert('🎉 Видео просмотрено: +' + r.gain + ' искр!');
    } catch(e) { alert(errMsg(e)); }
  });
  openModal('partnerVideoModal');
}

// ---------- магазин ----------
const ITEM_BY_COST = { 5000: 'expander', 6000: 'market10', 8000: 'books', 10000: 'gym', 50000: 'hoodie' };
async function buyItem(cost, itemName) {
  if(!requireAuth()) return;
  const id = ITEM_BY_COST[cost];
  if(!id) return alert('Награда недоступна.');
  if(points < cost) return alert('Недостаточно искр!');
  try {
    const r = await rpc('buy_item', { p_item: id });
    points = r.points; syncUI(); playSound('success');
    alert(`Вы приобрели «${itemName}»! Сейчас откроется Telegram: отправьте сообщение, чтобы мы выдали награду.`);
    window.open(`https://t.me/${TG_USERNAME}?text=${encodeURIComponent('Здравствуйте! Хочу получить награду: ' + itemName + ' (' + cost.toLocaleString('ru-RU') + ' искр)')}`, '_blank');
  } catch(e) { alert(errMsg(e)); }
}

// ---------- код активации ----------
async function activateCode() {
  if(!requireAuth()) return;
  const v = document.getElementById('actCode').value.trim();
  if(!v) return;
  try {
    const r = await rpc('activate_code', { p_code: v });
    planUntil = Date.parse(r.plan_until); userPlan = 'pro'; activeChallenges.clear(); refreshLocks(); syncUI(); track('code_activated');
    alert('✅ PRO активирован до ' + new Date(planUntil).toLocaleDateString('ru-RU') + '. Доступны все челленджи и x2 искры.');
    document.getElementById('actCode').value = '';
    if(!surveyDone) openModal('surveyModal');
  } catch(e) { alert(errMsg(e)); }
}

// ---------- чек-ин ----------
async function saveCheckin() {
  if(!ciVals.e || !ciVals.s || !ciVals.m) return alert('Выберите значение в каждой строке.');
  try { await rpc('save_checkin', { p_e: ciVals.e, p_s: ciVals.s, p_m: ciVals.m }); }
  catch(e) { return alert(errMsg(e)); }
  checkins[TODAY] = ciVals; if(srvToday) checkins[srvToday] = ciVals;
  renderMood(); closeModal('checkinModal'); track('checkin_saved');
  if(pendingChallenge) openChallengeModal(pendingChallenge);
}

// ---------- отчёт: сжатие фото, загрузка, начисление ----------
function downscale(file) {
  return new Promise((res, rej) => {
    const img = new Image(), url = URL.createObjectURL(file);
    img.onload = () => {
      const k = Math.min(1, 1280 / Math.max(img.width, img.height)), c = document.createElement('canvas');
      c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
      c.toBlob(b => b ? res(b) : rej(new Error('blob')), 'image/jpeg', 0.72);
    };
    img.onerror = () => rej(new Error('image')); img.src = url;
  });
}
async function uploadProof(file, key) {
  let blob = file, ext = (file.name.split('.').pop() || 'bin').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 5) || 'bin';
  if(file.type && file.type.startsWith('image/')) { blob = await downscale(file); ext = 'jpg'; }
  else if(file.size > 10 * 1024 * 1024) throw new Error('file_big');
  const path = `${sbUid}/${srvToday || TODAY}-${key}-${Date.now()}.${ext}`;
  const { error } = await sb.storage.from('reports').upload(path, blob, { contentType: blob.type || 'application/octet-stream' });
  if(error) throw error;
  return path;
}
async function submitChallengeReport() {
  if(busy) return;
  const key = currentChallenge;
  if(!Array.from(document.querySelectorAll('.task-check')).every(c => c.checked)) return alert('Искры начисляются только после выполнения всех 3 заданий. Отметьте каждое выполненное задание.');
  const note = window.lcNote ? lcNote.value(key) : null; // отчёт текстом (js/lcNote.js): null — обычный, с фото
  if(note && note.err) return alert(note.err);
  const file = note ? null : document.getElementById('reportFile').files[0];
  const optional = /^(r\d|w\d+(s[23])?)_title$/.test(String(key)); // «Восстановление» и «Для двоих 18+»: подтверждение необязательно // «Восстановление»: подтверждение необязательно
  if(!file && !optional && !note) return alert('Прикрепите фото или видео-подтверждение.');
  if(reportedToday.has(key)) return alert('Отчёт по этому челленджу за сегодня уже принят. Приходите завтра!');
  const fk = file ? fileKey(file) : null;
  if(fk && usedFiles.has(fk)) return alert('Этот файл уже использован в другом отчёте. Загрузите новое фото или видео.');
  busy = true;
  const btn = document.querySelector('#challengeModal .btn-gold'); if(btn) btn.disabled = true;
  try {
    const path = file ? await uploadProof(file, key) : null;
    const r = note ? await rpc('submit_report_text', { p_challenge: key, p_note: note.text }) : await rpc('submit_report', { p_challenge: key, p_file_key: fk, p_hash: file ? pendingHash : null, p_file_path: path });
    if(note) lcNote.sent(key);
    if(fk) usedFiles.add(fk); reportedToday.add(key);
    if(file && pendingHash) { usedHashes.push(pendingHash); if(usedHashes.length > 300) usedHashes.shift(); pendingHash = null; }
    try { stats.rep_by = stats.rep_by || {}; stats.rep_by[key] = (stats.rep_by[key] || 0) + 1; stats.rep_total = (stats.rep_total || 0) + 1; } catch(e) {}
    xpAdd(r.gain); points = r.points; histDays.add(srvToday || TODAY); streak = computeStreak();
    if(userPlan === 'free') activeChallenges.add(key);
    syncUI(); initHabitGrid(); tickTimer(); playSound('success'); track('report_accepted');
    closeModal('challengeModal'); hydrate(); setTimeout(askCheckin, 4000);
    if(!r.gain && !r.ref_bonus) alert('Отчёт принят! ✅ Прогресс засчитан. На бесплатном тарифе искры начисляются за 5 отчётов в день, сегодняшний лимит уже набран. В PRO лимита нет и искры x2.'); else alert('Отчёт принят! Вам начислено ' + r.gain + ' искр. 🔥' + (r.ref_bonus ? '\n🎁 Плюс ' + r.ref_bonus + ' искр бонус по приглашению: 3 дня с нами!' : ''));
  } catch(e) { alert(errMsg(e)); }
  finally { busy = false; if(btn) btn.disabled = false; }
}

// ---------- анкета (сохраняем и в базу) ----------
{ const _ss = submitSurvey;
  submitSurvey = async function() {
    const g = id => document.getElementById(id).value.trim();
    const need = ['svName', 'svGoal', 'svAge', 'svExp', 'svTime', 'svBlock', 'svFocus', 'svPsy'];
    if(sb && sbUid && !need.some(id => !g(id))) {
      const answers = { name: g('svName'), goal: g('svGoal'), age: g('svAge'), experience: g('svExp'), time: g('svTime'), obstacle: g('svBlock'), focus: g('svFocus'), psychologist: g('svPsy'), health: g('svHealth') || null };
      try { await sb.from('surveys').insert({ user_id: sbUid, answers }); } catch(e) {}
    }
    return _ss.apply(this, arguments);
  };
}

// ---------- рейтинг недели ----------
async function loadLeaderboard() {
  loadWeek();
  try {
    let rows; try { rows = await rpc('leaderboard_v2'); } catch(e1) { rows = await rpc('leaderboard'); }  // v2 — с аватарками
    const box = document.querySelector('#tab-leaderboard div[style*="max-width: 750px"]'); if(!box) return;
    box.querySelectorAll('.leaderboard-row, .lb-empty').forEach(e => e.remove());
    document.querySelectorAll('#tab-leaderboard .notice').forEach(e => e.remove());
    if(!rows || !rows.length) { box.insertAdjacentHTML('beforeend', '<p class="notice lb-empty" style="margin:1rem auto;">Пока никого нет. Станьте первым!</p>'); return; }
    box.insertAdjacentHTML('beforeend', rows.map((r, i) => {
      const mhref = n => { const e = document.querySelector(n + ' image'); return e ? e.getAttribute('href') : ''; };
      const mi = [mhref('#i-medal'), mhref('#i-medal2'), mhref('#i-medal3')][i] || ''; const medal = i < 3 && mi ? '<span style="position:relative;display:inline-block;width:34px;height:34px"><img src="' + mi + '" alt="" style="width:34px;height:34px;object-fit:contain;display:block"><b style="position:absolute;right:-4px;bottom:-3px;width:16px;height:16px;border-radius:50%;background:#0b1020;border:1px solid #f6dc9a;color:#fde68a;font-size:.62rem;display:flex;align-items:center;justify-content:center">' + (i + 1) + '</b></span>' : ((i + 1) + '.');
      return `<div class="leaderboard-row ${i < 3 ? 'top-3' : ''}" style="display:flex;justify-content:space-between;align-items:center;gap:12px;padding:12px 16px;margin-bottom:8px;border:1px solid var(--border-color);border-radius:12px;background:var(--card-bg);"><div style="display:flex;align-items:center;gap:12px;"><span style="font-size:1.4rem;min-width:34px;">${medal}</span>${(r.av && window.lcAvatar && lcAvatar.url(r.av)) ? '<span class="lc-avw">' + lcAvatar.circle(r.av, r.name, 38) + (r.rk != null ? '<span class="lc-avr">' + rkImg(r.rk, 'rkb-sm') + '</span>' : '') + '</span>' : (r.rk != null ? rkImg(r.rk, 'rkb-sm') : '')}<b>${esc(r.name || 'Участник')}</b>${(r.uid && window.lcAvatar && r.av) ? lcAvatar.admBtn(r.uid, r.av) : ''}</div><span style="font-weight:800;color:#f6dc9a;">${Number(r.points).toLocaleString('ru-RU')} ⚡</span></div>`;
    }).join(''));
    try { paintLb(); } catch(e2) {}
  } catch(e) {}
}
setAuthMode('signup');
