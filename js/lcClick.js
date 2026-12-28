
// ===================== Оплата тарифов через Click: кнопка в окне оплаты, переход на my.click.uz, проверка после возврата =====================
// Кнопка показывается, только когда на сервере заданы ключи Click (click_public_cfg().enabled). Цену и срок задаёт сервер.
(function(){
  const PLANS = { 'PRO Trial (3 дня)': 'trial3', 'PRO · первый месяц': 'intro1', 'Pro Intizom (PRO)': 'pro1', 'PRO · 3 месяца (−10%)': 'pro3', 'PRO · 12 месяцев (−20%)': 'pro12', 'VIP Transformatsiya': 'vip1', 'Тест Click (1 день)': 'test1k' };
  const T = {
    btn: ['Оплатить через Click', "Click orqali to'lash", 'Pay with Click'],
    note: ['Тариф включится автоматически сразу после оплаты, без чека.', "To'lovdan so'ng tarif avtomatik yoqiladi, chek shart emas.", 'Your plan turns on automatically right after payment, no receipt needed.'],
    or: ['или переводом на карту', "yoki kartaga o'tkazma orqali", 'or by card transfer'],
    wait: ['Проверяем оплату Click…', "Click to'lovi tekshirilmoqda…", 'Checking your Click payment…'],
    ok: ['✅ Оплата прошла! {t} включён до {d}.', "✅ To'lov o'tdi! {t} {d} gacha yoqildi.", '✅ Payment received! {t} is on until {d}.'],
    late: ['Оплата ещё не подтвердилась. Если деньги списались, тариф включится в течение нескольких минут, обновите страницу.', "To'lov hali tasdiqlanmadi. Pul yechilgan bo'lsa, tarif bir necha daqiqada yoqiladi, sahifani yangilang.", 'The payment is not confirmed yet. If you were charged, the plan will turn on within a few minutes; refresh the page.'],
    cancel: ['Оплата Click отменена. Деньги не списаны, можно попробовать ещё раз.', "Click to'lovi bekor qilindi. Pul yechilmadi, qayta urinib ko'rishingiz mumkin.", 'The Click payment was cancelled. You were not charged; you can try again.']
  };
  const lm = () => { try { return langMode(); } catch(e) { return 'ru'; } };
  const t = k => T[k][({ ru: 0, uz: 1, en: 2 })[lm()] || 0];
  Object.assign(ERRMAP, {
    click_off: 'Оплата через Click пока недоступна. Оплатите переводом на карту.',
    click_trial_used: 'Пробный период уже был использован. Выберите PRO на месяц.',
    click_intro_used: 'Цена 99 000 действует только на первый месяц PRO. У вас PRO уже был: выберите PRO на месяц за 299 000.',
    click_too_many: 'Слишком много попыток оплаты за сутки. Попробуйте завтра или оплатите переводом.',
    click_bad_plan: 'Этот тариф нельзя оплатить через Click.'
  });
  try { Object.assign(UZ_EXACT, {
    'Оплата через Click пока недоступна. Оплатите переводом на карту.': "Click orqali to'lov hozircha mavjud emas. Kartaga o'tkazma orqali to'lang.",
    'Пробный период уже был использован. Выберите PRO на месяц.': "Sinov muddati allaqachon ishlatilgan. Bir oylik PRO'ni tanlang.",
    'Цена 99 000 действует только на первый месяц PRO. У вас PRO уже был: выберите PRO на месяц за 299 000.': "99 000 narx faqat PRO'ning birinchi oyi uchun. Sizda PRO allaqachon bo'lgan: oyiga 299 000 lik PRO'ni tanlang.",
    'Слишком много попыток оплаты за сутки. Попробуйте завтра или оплатите переводом.': "Bir kunda to'lov urinishlari juda ko'p. Ertaga urinib ko'ring yoki o'tkazma orqali to'lang.",
    'Этот тариф нельзя оплатить через Click.': "Bu tarifni Click orqali to'lab bo'lmaydi."
  }); } catch(e) {}

  try { const st = document.createElement('style'); st.textContent = '#clickBox{margin:6px 0 14px}#clickBox .ck-btn{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;border:0;border-radius:12px;padding:13px 14px;font-weight:800;font-size:1rem;color:#fff;cursor:pointer;background:linear-gradient(135deg,#00aaff,#0067d8);box-shadow:0 6px 18px rgba(0,120,255,.35);font-family:inherit}#clickBox .ck-btn:disabled{opacity:.6}#clickBox .ck-dot{width:18px;height:18px;border-radius:50%;border:4px solid #fff;box-sizing:border-box}#clickBox .ck-note{font-size:.8rem;color:#a5f3fc;margin:6px 2px 0}#clickBox .ck-or{display:flex;align-items:center;gap:10px;color:var(--text-secondary);font-size:.8rem;margin-top:12px}#clickBox .ck-or:before,#clickBox .ck-or:after{content:"";flex:1;height:1px;background:var(--border-color)}'; document.head.appendChild(st); } catch(e) {}

  let cfg = null, cfgAt = 0, curPlan = null, busy = false;
  async function getCfg(){
    if(cfg && Date.now() - cfgAt < 300000) return cfg;
    try { cfg = await rpc('click_public_cfg'); cfgAt = Date.now(); } catch(e) { cfg = { enabled: false }; cfgAt = Date.now(); }
    return cfg || { enabled: false };
  }
  function box(){
    let b = document.getElementById('clickBox');
    if(!b) {
      const price = document.getElementById('payTargetPrice'); if(!price) return null;
      b = document.createElement('div'); b.id = 'clickBox'; b.style.display = 'none'; b.setAttribute('data-notr', '');
      price.insertAdjacentElement('afterend', b);
    }
    return b;
  }
  function render(){
    const b = box(); if(!b) return;
    b.innerHTML = '<button type="button" class="ck-btn" onclick="lcClickPay()"><span class="ck-dot"></span>' + t('btn') + '</button><div class="ck-note">' + t('note') + '</div><div class="ck-or">' + t('or') + '</div>';
  }
  { const _pm = openPayModal; openPayModal = function(title){
      const r = _pm.apply(this, arguments);
      curPlan = PLANS[String(title)] || null;
      const b = box(); if(b) b.style.display = 'none';
      const h = document.querySelector('#payModal h3'); if(h) { if(h.dataset.ckOrig === undefined) h.dataset.ckOrig = h.textContent; h.textContent = h.dataset.ckOrig; }
      if(curPlan) getCfg().then(c => { if(c && c.enabled && curPlan === PLANS[String(title)]) { render(); const x = box(); if(x) x.style.display = ''; if(h) h.textContent = ['💳 Оплата тарифа', "💳 Tarif to'lovi", '💳 Plan payment'][({ ru: 0, uz: 1, en: 2 })[lm()] || 0]; } });
      return r; }; }

  const KEY = 'lc_click_order';
  window.lcClickPay = async function(){
    if(busy || !curPlan) return;
    if(typeof sbUid === 'undefined' || !sbUid) { try { closeModal('payModal'); openModal('authModal'); } catch(e) {} return; }
    busy = true; const btn = document.querySelector('#clickBox .ck-btn'); if(btn) btn.disabled = true;
    try {
      const o = await rpc('click_order_create', curPlan === 'pro1' && window.lcKlad && lcKlad.on() ? { p_plan: curPlan, p_klad: true } : { p_plan: curPlan });
      try { localStorage.setItem(KEY, JSON.stringify({ id: o.order_id, at: Date.now() })); } catch(e) {}
      try { track('click_pay_start'); } catch(e) {}
      const ret = location.origin + location.pathname + '?click_order=' + o.order_id;
      const url = 'https://my.click.uz/services/pay?service_id=' + encodeURIComponent(o.service_id) + '&merchant_id=' + encodeURIComponent(o.merchant_id)
        + '&amount=' + encodeURIComponent(Number(o.amount).toFixed(2)) + '&transaction_param=' + encodeURIComponent(o.order_id) + '&return_url=' + encodeURIComponent(ret);
      location.href = url;
    } catch(e) { alert(errMsg(e)); }
    finally { busy = false; if(btn) btn.disabled = false; }
  };

  // ---------- возврат с Click: ждём подтверждения ----------
  let pending = null;
  try {
    const q = new URLSearchParams(location.search), id = (q.get('click_order') || '').replace(/\D/g, '').slice(0, 18);
    if(id) { pending = { id: +id, at: Date.now() }; localStorage.setItem(KEY, JSON.stringify(pending)); q.delete('click_order'); const s = q.toString(); history.replaceState(history.state, '', location.pathname + (s ? '?' + s : '') + location.hash); }
    else { const p = JSON.parse(localStorage.getItem(KEY) || 'null'); if(p && Date.now() - p.at < 3600000) pending = p; else localStorage.removeItem(KEY); }
  } catch(e) {}
  let polling = false;
  async function poll(){
    if(!pending || polling || typeof sbUid === 'undefined' || !sbUid) return;
    polling = true; const t0 = Date.now(); let shown = false;
    try {
      while(Date.now() - t0 < 120000) {
        let s = null; try { s = await rpc('click_order_status', { p_id: pending.id }); } catch(e) {}
        if(!s) break;
        if(s.status === 'paid') {
          try { localStorage.removeItem(KEY); } catch(e) {} pending = null;
          try { await hydrate(); } catch(e) {}
          const d = s.plan_until ? new Date(s.plan_until).toLocaleDateString('ru-RU') : '';
          alert(t('ok').replace('{t}', String(s.tier || 'pro').toUpperCase()).replace('{d}', d));
          try { track('click_pay_done'); } catch(e) {}
          return;
        }
        if(s.status === 'cancelled') { try { localStorage.removeItem(KEY); } catch(e) {} pending = null; toast(t('cancel')); return; }
        if(s.status === 'new' && Date.now() - pending.at > 1800000) { try { localStorage.removeItem(KEY); } catch(e) {} pending = null; return; } // ушёл с Click, не оплатив
        if(!shown && s.status === 'prepared') { toast(t('wait')); shown = true; }
        await new Promise(r => setTimeout(r, 3000));
      }
      if(pending && shown) toast(t('late'));
    } finally { polling = false; }
  }
  { const _as = window.applyState; if(typeof _as === 'function') window.applyState = function(){ const r = _as.apply(this, arguments); if(pending) setTimeout(poll, 500); return r; }; }
  window.lcClickCheck = poll;
  // тестовая оплата 1000 сум для админа: lifechange.uz/#clicktest (сервер пускает только админа)
  function ckTest(){ if(location.hash !== '#clicktest') return; let n = 0; const go = () => { if(typeof sbUid !== 'undefined' && sbUid && typeof openPayModal === 'function') { try { history.replaceState(null, '', location.pathname + location.search); } catch(e) {} openPayModal('Тест Click (1 день)', 1000); } else if(++n < 40) setTimeout(go, 500); }; go(); }
  window.addEventListener('hashchange', ckTest); setTimeout(ckTest, 800);
})();
