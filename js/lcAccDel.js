// ===================== Удаление аккаунта (требование Google Play) =====================
// Кнопка в профиле и вход по ссылке /?delete=1 со страницы /delete-account/. Сервер: Edge Function account-delete + tools/account/*.sql
(function(){
  const T = {
    ru: { btn: 'Удалить аккаунт', h: 'Удалить аккаунт?', p: 'Это навсегда, восстановить не получится даже через поддержку.', l: ['профиль, имя и вход на сайт', 'прогресс, искры, самоцветы, дракон и игры', 'фото отчётов, сертификаты и отзывы', 'оставшиеся дни PRO или VIP, деньги за них не возвращаются'], w: 'УДАЛИТЬ', t: w => 'Чтобы подтвердить, напиши слово ' + w, y: 'Удалить навсегда', n: 'Оставить аккаунт', go: 'Удаляем…', ok: 'Аккаунт удалён. Спасибо, что был с нами.', adm: 'Это аккаунт администратора, его удалить нельзя.', auth: 'Войди заново и попробуй ещё раз.', err: 'Не получилось удалить. Попробуй позже или напиши на lifechangee@mail.ru.', login: 'Чтобы удалить аккаунт, сначала войди в него.' },
    uz: { btn: "Akkauntni o'chirish", h: "Akkaunt o'chirilsinmi?", p: "Bu butunlay, uni qo'llab-quvvatlash xizmati ham tiklay olmaydi.", l: ['profil, ism va saytga kirish', "natijalar, uchqunlar, javohirlar, ajdaho va o'yinlar", 'hisobot suratlari, sertifikatlar va sharhlar', "PRO yoki VIP ning qolgan kunlari, ular uchun pul qaytarilmaydi"], w: "O'CHIRISH", t: w => 'Tasdiqlash uchun ' + w + " so'zini yozing", y: "Butunlay o'chirish", n: 'Akkauntni qoldirish', go: "O'chirilmoqda…", ok: "Akkaunt o'chirildi. Biz bilan bo'lganingiz uchun rahmat.", adm: "Bu administrator akkaunti, uni o'chirib bo'lmaydi.", auth: "Qayta kirib, yana urinib ko'ring.", err: "O'chirib bo'lmadi. Keyinroq urinib ko'ring yoki lifechangee@mail.ru manziliga yozing.", login: "Akkauntni o'chirish uchun avval unga kiring." },
    en: { btn: 'Delete account', h: 'Delete your account?', p: 'This is permanent. Even support cannot restore it.', l: ['profile, name and sign-in', 'progress, sparks, gems, dragon and games', 'report photos, certificates and reviews', 'remaining PRO or VIP days, which are not refunded'], w: 'DELETE', t: w => 'To confirm, type ' + w, y: 'Delete forever', n: 'Keep my account', go: 'Deleting…', ok: 'Your account has been deleted. Thank you for being with us.', adm: 'This is an administrator account and cannot be deleted.', auth: 'Sign in again and retry.', err: 'Could not delete the account. Try later or write to lifechangee@mail.ru.', login: 'Sign in first to delete your account.' }
  };
  const lm = () => { try { return langMode(); } catch(e) { return 'ru'; } }, TR = () => T[lm()] || T.ru, on = () => { try { return !!sbUid; } catch(e) { return false; } };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  try { Object.assign(UZ_EXACT, { 'Как удалить аккаунт самому': "Akkauntni o'zingiz qanday o'chirasiz" }); if(window.EN_EXACT) window.EN_EXACT['Как удалить аккаунт самому'] = 'How to delete your account yourself'; } catch(e) {}
  try { const st = document.createElement('style'); st.textContent = '#accDelBtn{display:block;width:auto;min-height:40px;margin:14px 0 0;padding:6px 0;border:0;background:none;color:var(--text-secondary);font:inherit;font-size:.82rem;text-decoration:underline;cursor:pointer}' +
    '#accDel{position:fixed;inset:0;z-index:99000;display:flex;overflow-y:auto;padding:16px;background:rgba(3,5,14,.85);box-sizing:border-box}#accDel>div{margin:auto;width:100%;max-width:420px;padding:22px 20px;border:1px solid #7f1d1d;border-radius:16px;background:#111a33;color:#e5e7eb;box-sizing:border-box}#accDel h3{margin:0 0 8px;color:#fecaca}#accDel p,#accDel li{font-size:.9rem;line-height:1.45}#accDel ul{margin:10px 0 14px;padding-left:20px;color:#cbd5e1}#accDel label{display:block;margin-bottom:6px;font-size:.9rem;font-weight:700}#accDel input{width:100%;padding:12px;border:1px solid #475569;border-radius:10px;background:rgba(255,255,255,.06);color:#fff;font-size:16px;box-sizing:border-box}#accDel .btn{width:100%;margin:12px 0 0}#accDel .ad-y{border:1px solid #ef4444;background:#b91c1c;color:#fff}#accDel .ad-y:disabled{opacity:.4;cursor:default}#accDel .ad-e{min-height:1.2em;margin:10px 0 0;color:#fca5a5}';
    document.head.appendChild(st); } catch(e) {}
  function btn(){
    const c = document.getElementById('accountCard'); if(!c) return; let b = document.getElementById('accDelBtn');
    if(!b) { b = document.createElement('button'); b.type = 'button'; b.id = 'accDelBtn'; b.setAttribute('data-notr', ''); b.onclick = open; c.appendChild(b); }
    b.textContent = TR().btn; b.style.display = on() ? '' : 'none';
  }
  function open(){
    if(!on() || document.getElementById('accDel')) return; const t = TR(), el = document.createElement('div'); el.id = 'accDel'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('data-notr', ''); el.setAttribute('data-noic', '');
    el.innerHTML = '<div><h3>' + esc(t.h) + '</h3><p style="margin:0">' + esc(t.p) + '</p><ul>' + t.l.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul><label for="accDelW">' + esc(t.t(t.w)) + '</label><input id="accDelW" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false"><p class="ad-e" role="alert"></p><button type="button" class="btn ad-n btn-gold">' + esc(t.n) + '</button><button type="button" class="btn ad-y" disabled>' + esc(t.y) + '</button></div>';
    document.body.appendChild(el); const inp = el.querySelector('input'), y = el.querySelector('.ad-y'), n = el.querySelector('.ad-n'), er = el.querySelector('.ad-e'); let busy = false;
    const close = () => { if(!busy) { el.remove(); document.removeEventListener('keydown', key); } }, key = e => { if(e.key === 'Escape') close(); };
    document.addEventListener('keydown', key); n.onclick = close; el.addEventListener('mousedown', e => { if(e.target === el) close(); });
    inp.oninput = () => { y.disabled = inp.value.trim().toUpperCase().replace(/[’‘ʻʼ`]/g, "'") !== t.w; };
    y.onclick = async () => {
      busy = true; y.disabled = n.disabled = inp.disabled = true; y.textContent = t.go; er.textContent = ''; let msg = '';
      try {
        const s = (await sb.auth.getSession()).data.session; if(!s) msg = t.auth;
        else { const r = await fetch(SB_URL + '/functions/v1/account-delete', { method: 'POST', headers: { apikey: SB_KEY, Authorization: 'Bearer ' + s.access_token, 'Content-Type': 'application/json' }, body: '{"confirm":"DELETE"}' });
          if(!r.ok) { const j = await r.json().catch(() => ({})); msg = j.error === 'admin_account' ? t.adm : r.status === 401 ? t.auth : t.err; } }
      } catch(e) { msg = t.err; }
      if(msg) { busy = false; n.disabled = inp.disabled = y.disabled = false; y.textContent = t.y; er.textContent = msg; return; }
      window.__noSave = true; const lang = lm();
      try { await sb.auth.signOut({ scope: 'local' }); } catch(e) {}
      try { const l = localStorage.getItem('lc_lang'); localStorage.clear(); if(l) localStorage.setItem('lc_lang', l); } catch(e) {}
      el.firstChild.innerHTML = '<h3 style="color:#86efac">' + esc((T[lang] || T.ru).ok) + '</h3>'; setTimeout(() => location.replace('/'), 2600);
    };
  }
  window.lcAccDelete = open;
  try { const _a = applyState; applyState = function(){ const r = _a.apply(this, arguments); btn(); return r; }; } catch(e) {}
  try { const _r = resetGameState; resetGameState = function(){ const r = _r.apply(this, arguments); btn(); return r; }; } catch(e) {}
  try { const _s = switchTab; switchTab = function(t){ const r = _s.apply(this, arguments); if(t === 'profile') btn(); return r; }; } catch(e) {}
  { const _l = window.setLang; if(typeof _l === 'function') window.setLang = function(){ const r = _l.apply(this, arguments); setTimeout(btn, 150); return r; }; }
  // /?delete=1: вошёл — сразу окно удаления, не вошёл — сначала вход
  if(new URLSearchParams(location.search).get('delete') === '1') {
    try { history.replaceState(null, '', location.pathname); } catch(e) {}
    let n = 0, asked = false; const w = setInterval(() => {
      if(on()) { clearInterval(w); try { closeModal('authModal'); } catch(e) {} try { switchTab('profile'); } catch(e) {} btn(); setTimeout(open, 500); return; }
      if(++n === 8 && !asked) { asked = true; try { const e = document.getElementById('authNotice'); e.textContent = TR().login; e.style.display = 'block'; openModal('authModal'); } catch(e) {} }
      if(n > 600) clearInterval(w);
    }, 500);
  }
  btn();
})();
