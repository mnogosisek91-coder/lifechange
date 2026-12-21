// ===================== Отзывы участников: блок на главной, окно «Оставить отзыв», модерация в админке =====================
// Сервер: tools/reviews/reviews.sql. Отзыв — только после 3 дней с отчётами, показывается после одобрения админом.
(function(){
  const T = {
    ru: { title: 'Отзывы участников', cnt: n => n + ' ' + plural(n, ['отзыв', 'отзыва', 'отзывов']),
      leave: 'Оставить отзыв', edit: 'Изменить мой отзыв', first: 'Отзывов пока нет. Будь первым — расскажи, что изменилось с LifeChange.',
      days: n => n + ' ' + plural(n, ['день', 'дня', 'дней']) + ' с отчётами', more: 'ещё', less: 'свернуть',
      need: 'Отзыв можно оставить после 3 дней с отчётами — так все отзывы остаются честными.',
      mtitle: 'Твой отзыв', mhint: 'Оценка и пара предложений: что изменилось, что понравилось, чего не хватает.',
      ph: 'Например: за месяц бросил курить, держит стрик и дракон…', send: 'Отправить', sending: 'Отправляем…',
      sent: 'Спасибо! Отзыв появится на сайте после проверки.', star: 'Поставь оценку от 1 до 5', short: 'Напиши хотя бы пару предложений (от 10 символов).',
      st: { pending: '⏳ На проверке', approved: '✅ Опубликован', rejected: '✋ Не прошёл проверку — можно исправить' } },
    uz: { title: 'Ishtirokchilar fikrlari', cnt: n => n + ' ta fikr',
      leave: 'Fikr qoldirish', edit: 'Fikrimni o‘zgartirish', first: 'Hozircha fikrlar yo‘q. Birinchi bo‘ling — LifeChange bilan nima o‘zgarganini aytib bering.',
      days: n => n + ' kun hisobot bilan', more: 'yana', less: 'yig‘ish',
      need: 'Fikrni 3 kun hisobot topshirgandan keyin qoldirish mumkin — shunda barcha fikrlar halol bo‘ladi.',
      mtitle: 'Sizning fikringiz', mhint: 'Baho va bir-ikki gap: nima o‘zgardi, nima yoqdi, nima yetishmaydi.',
      ph: 'Masalan: bir oyda chekishni tashladim, seriya va ajdaho ushlab turadi…', send: 'Yuborish', sending: 'Yuborilmoqda…',
      sent: 'Rahmat! Fikr tekshiruvdan keyin saytda paydo bo‘ladi.', star: '1 dan 5 gacha baho qo‘ying', short: 'Kamida bir-ikki gap yozing (10 belgidan).',
      st: { pending: '⏳ Tekshiruvda', approved: '✅ E’lon qilingan', rejected: '✋ Tekshiruvdan o‘tmadi — tuzatish mumkin' } },
    en: { title: 'Member reviews', cnt: n => n + ' review' + (n === 1 ? '' : 's'),
      leave: 'Leave a review', edit: 'Edit my review', first: 'No reviews yet. Be the first — tell what changed with LifeChange.',
      days: n => n + ' day' + (n === 1 ? '' : 's') + ' of reports', more: 'more', less: 'less',
      need: 'You can leave a review after 3 days of reports — this keeps every review honest.',
      mtitle: 'Your review', mhint: 'A rating and a couple of sentences: what changed, what you liked, what is missing.',
      ph: 'For example: quit smoking in a month, the streak and the dragon keep me going…', send: 'Send', sending: 'Sending…',
      sent: 'Thank you! Your review will appear after moderation.', star: 'Choose a rating from 1 to 5', short: 'Write at least a couple of sentences (10+ characters).',
      st: { pending: '⏳ Under review', approved: '✅ Published', rejected: '✋ Not approved — you can edit it' } }
  };
  function plural(n, f){ const m = n % 10, h = n % 100; return (m === 1 && h !== 11) ? f[0] : (m >= 2 && m <= 4 && (h < 12 || h > 14)) ? f[1] : f[2]; }
  const lm = () => { try { return langMode(); } catch(e) { return 'ru'; } };
  const tr = () => T[lm()] || T.ru;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const logged = () => { try { return !!sbUid; } catch(e) { return false; } };
  const stars = n => '<span class="rv-stars" aria-label="' + n + '/5">' + '★★★★★'.slice(0, n) + '<i>' + '★★★★★'.slice(n) + '</i></span>';
  const say = t => { const d = document.createElement('div'); d.className = 'rv-toast'; d.setAttribute('data-notr', ''); d.textContent = t; document.body.appendChild(d); setTimeout(() => { try { d.remove(); } catch(e) {} }, 4500); };
  const err = e => { try { return errMsg(e); } catch(x) { return String((e && e.message) || e); } };

  try { const st = document.createElement('style'); st.textContent =
    '#lcRevBox{margin-top:2rem}#lcRevBox .rv-box{position:relative;border-radius:22px;padding:18px 0 16px;border:1.5px solid transparent;background:linear-gradient(150deg,rgba(62,38,140,.92),rgba(27,18,70,.94) 60%,rgba(18,14,48,.95)) padding-box,linear-gradient(135deg,#fde68a,#b45309 40%,#fbbf24 65%,#7c3aed) border-box;box-shadow:0 10px 30px rgba(8,4,30,.5)}' +
    '#lcRevBox .rv-head{display:flex;align-items:flex-end;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:0 18px 10px}#lcRevBox h3{margin:0;font-size:1.2rem;background:linear-gradient(180deg,#fff7d6,#f6dc9a 55%,#e9b949);-webkit-background-clip:text;background-clip:text;color:transparent}' +
    '#lcRevBox .rv-avg{font-size:.85rem;color:#e9d5ff}#lcRevBox .rv-avg b{color:#fde68a;font-size:1rem}' +
    '#lcRevBox .rv-list{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding:4px 18px 8px;scrollbar-width:none;-webkit-overflow-scrolling:touch}#lcRevBox .rv-list::-webkit-scrollbar{display:none}' +
    '#lcRevBox .rv-card{flex:0 0 min(82%,320px);scroll-snap-align:start;background:rgba(10,8,32,.55);border:1px solid rgba(246,220,154,.28);border-radius:16px;padding:14px;display:flex;flex-direction:column;gap:8px}' +
    '#lcRevBox .rv-who{display:flex;align-items:center;gap:10px}#lcRevBox .rv-who b{color:#fff;font-size:.95rem;display:block}#lcRevBox .rv-who small{color:var(--text-secondary);font-size:.76rem}' +
    '#lcRevBox .rv-av{flex:none;border-radius:50%;padding:2px;background:linear-gradient(135deg,#fde68a,#b45309,#7c3aed)}#lcRevBox .rv-av .lc-av{display:block}' +
    '.rv-stars{color:#fbbf24;letter-spacing:1px;font-size:.95rem}.rv-stars i{font-style:normal;color:rgba(255,255,255,.2)}' +
    '#lcRevBox .rv-text{color:#e5e7eb;font-size:.9rem;line-height:1.45;white-space:pre-line;overflow:hidden;display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical}#lcRevBox .rv-card.open .rv-text{-webkit-line-clamp:unset;display:block}' +
    '#lcRevBox .rv-list.has-open{align-items:flex-start}#lcRevBox .rv-more[hidden]{display:none}#lcRevBox .rv-more{align-self:flex-start;background:none;border:none;color:#c4b5fd;font-size:.8rem;padding:0;cursor:pointer;width:auto}' +
    '#lcRevBox .rv-empty{padding:4px 18px 10px;color:#ddd6fe;font-size:.9rem}#lcRevBox .rv-act{padding:6px 18px 0;display:flex;gap:10px;align-items:center;flex-wrap:wrap}#lcRevBox .rv-act .btn{width:auto;border-radius:12px}#lcRevBox .rv-mine{font-size:.8rem;color:#ddd6fe}' +
    '#lcRevModal .rv-pick{display:flex;gap:6px;justify-content:center;margin:12px 0}#lcRevModal .rv-pick button{background:none;border:none;font-size:2rem;line-height:1;color:rgba(255,255,255,.22);cursor:pointer;width:auto;padding:2px}#lcRevModal .rv-pick button.on{color:#fbbf24;text-shadow:0 0 10px rgba(251,191,36,.6)}' +
    '#lcRevModal textarea{width:100%;min-height:120px;padding:10px 12px;border-radius:12px;background:rgba(10,8,32,.6);border:1px solid rgba(246,220,154,.45);color:#fff;font:inherit;font-size:.92rem;resize:vertical}#lcRevModal .rv-cnt{text-align:right;font-size:.75rem;color:var(--text-secondary);margin:4px 0 10px}' +
    '.rv-toast{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(96px + env(safe-area-inset-bottom,0px));z-index:99999;width:min(92vw,420px);background:rgba(30,27,75,.97);border:1px solid rgba(246,220,154,.6);color:#fff;padding:11px 16px;border-radius:14px;font-size:.9rem;box-shadow:0 10px 28px rgba(0,0,0,.5);text-align:center}' +
    '#lcRevAdm .rv-it{border:1px solid var(--border-color);border-radius:12px;padding:10px 12px;margin-bottom:8px;background:rgba(10,8,32,.35)}#lcRevAdm .rv-it p{margin:6px 0;white-space:pre-line;font-size:.9rem}#lcRevAdm .rv-it small{color:var(--text-secondary)}#lcRevAdm .rv-it .rem-row .btn{width:auto;padding:6px 12px;font-size:.82rem}';
    document.head.appendChild(st); } catch(e) {}

  let list = null, mine = null, failed = false;

  // ---------- блок на главной ----------
  function host(){
    let el = document.getElementById('lcRevBox'); if(el) return el;
    const mail = document.querySelector('#tab-home a[href^="mailto:"]'); const sec = mail && mail.closest('section');
    if(!sec) return null;
    el = document.createElement('section'); el.id = 'lcRevBox'; el.setAttribute('data-notr', ''); el.style.display = 'none';
    sec.parentNode.insertBefore(el, sec);
    return el;
  }
  function paint(){
    const el = host(); if(!el) return;
    const t = tr(), L = list || [];
    const canLeave = logged() && mine && mine.days >= 3;
    if(failed || (!L.length && !canLeave)) { el.style.display = 'none'; return; }
    el.style.display = '';
    let h = '<div class="rv-box"><div class="rv-head"><h3>⭐ ' + esc(t.title) + '</h3>';
    if(L.length) { const a = (L.reduce((s, r) => s + (r.rating | 0), 0) / L.length).toFixed(1).replace(/\.0$/, ''); h += '<div class="rv-avg"><b>★ ' + esc(a) + '</b> · ' + esc(t.cnt(L.length)) + '</div>'; }
    h += '</div>';
    if(L.length) {
      h += '<div class="rv-list">' + L.map(r => {
        let av = ''; try { av = window.lcAvatar ? window.lcAvatar.circle(r.av, r.name, 40) : ''; } catch(e) {}
        return '<div class="rv-card"><div class="rv-who"><span class="rv-av">' + av + '</span><div><b>' + esc(r.name) + '</b><small>' + esc(t.days(r.days | 0)) + '</small></div></div>' +
          stars(r.rating | 0) + '<div class="rv-text">' + esc(r.body) + '</div>' + '<button type="button" class="rv-more" hidden>' + esc(t.more) + '</button>' + '</div>';
      }).join('') + '</div>';
    } else h += '<div class="rv-empty">' + esc(t.first) + '</div>';
    if(logged()) {
      const my = mine && mine.review;
      h += '<div class="rv-act"><button type="button" class="btn btn-gold rv-leave">' + esc(my ? t.edit : t.leave) + '</button>' + (my ? '<span class="rv-mine">' + esc(t.st[my.status] || '') + '</span>' : '') + '</div>';
    }
    h += '</div>';
    el.innerHTML = h;
    el.querySelectorAll('.rv-more').forEach(b => b.onclick = () => { const c = b.closest('.rv-card'); c.classList.toggle('open'); b.textContent = c.classList.contains('open') ? tr().less : tr().more; const l = c.parentElement; l.classList.toggle('has-open', !!l.querySelector('.rv-card.open')); });
    // «ещё» показываем по факту: текст реально не влез в 6 строк (зависит от ширины экрана и шрифта, а не от числа букв)
    const fit = x => { const c = x.closest('.rv-card'), b = c && c.querySelector('.rv-more'); if(b && x.clientHeight && !c.classList.contains('open')) b.hidden = x.scrollHeight <= x.clientHeight + 2; };
    const texts = [...el.querySelectorAll('.rv-text')]; texts.forEach(fit);
    if(el._ro) el._ro.disconnect();
    if(window.ResizeObserver) { el._ro = new ResizeObserver(es => es.forEach(e => fit(e.target))); texts.forEach(x => el._ro.observe(x)); }
    const lb = el.querySelector('.rv-leave'); if(lb) lb.onclick = openForm;
  }
  async function load(){
    try { list = await rpc('review_list'); failed = false; } catch(e) { list = []; failed = true; }
    if(logged()) { try { mine = await rpc('review_mine'); } catch(e) { mine = null; } } else mine = null;
    paint();
  }

  // ---------- окно «Оставить отзыв» ----------
  let pick = 0;
  function modal(){
    let m = document.getElementById('lcRevModal'); if(m) return m;
    m = document.createElement('div'); m.className = 'modal'; m.id = 'lcRevModal'; m.setAttribute('data-notr', '');
    m.innerHTML = '<div class="modal-content" style="max-width:440px"><span class="close-modal" onclick="closeModal(\'lcRevModal\')">&times;</span><h3 class="rv-mt" style="margin-bottom:6px"></h3><p class="rv-mh" style="color:var(--text-secondary);font-size:.88rem;margin:0"></p>' +
      '<div class="rv-pick">' + [1, 2, 3, 4, 5].map(i => '<button type="button" data-v="' + i + '">★</button>').join('') + '</div>' +
      '<textarea maxlength="600"></textarea><div class="rv-cnt">0 / 600</div><button type="button" class="btn btn-gold rv-send" style="width:100%"></button></div>';
    document.body.appendChild(m);
    m.querySelectorAll('.rv-pick button').forEach(b => b.onclick = () => { pick = +b.dataset.v; marks(); });
    const ta = m.querySelector('textarea'); ta.oninput = () => { m.querySelector('.rv-cnt').textContent = ta.value.length + ' / 600'; };
    m.querySelector('.rv-send').onclick = send;
    return m;
  }
  function marks(){ document.querySelectorAll('#lcRevModal .rv-pick button').forEach(b => b.classList.toggle('on', +b.dataset.v <= pick)); }
  async function openForm(){
    if(!logged()) { try { authBtnClick(); } catch(e) {} return; }
    try { mine = await rpc('review_mine'); } catch(e) { say(err(e)); return; }
    const t = tr();
    if(!mine || (mine.days | 0) < 3) { say(t.need); return; }
    const m = modal(), my = mine.review;
    m.querySelector('.rv-mt').textContent = '⭐ ' + t.mtitle; m.querySelector('.rv-mh').textContent = t.mhint;
    const ta = m.querySelector('textarea'); ta.placeholder = t.ph; ta.value = my ? my.body : ''; ta.oninput();
    pick = my ? my.rating : 0; marks();
    const b = m.querySelector('.rv-send'); b.textContent = t.send; b.disabled = false;
    openModal('lcRevModal');
  }
  async function send(){
    const t = tr(), m = modal(), ta = m.querySelector('textarea'), b = m.querySelector('.rv-send');
    if(!pick) { say(t.star); return; }
    if(ta.value.trim().length < 10) { say(t.short); return; }
    b.disabled = true; b.textContent = t.sending;
    try { await rpc('review_submit', { p_rating: pick, p_body: ta.value.trim() }); closeModal('lcRevModal'); say(t.sent); load(); }
    catch(e) { say(/review_need_days/.test(String(e && e.message)) ? t.need : err(e)); }
    finally { b.disabled = false; b.textContent = t.send; }
  }

  // ---------- модерация в админке ----------
  async function admin(){
    const tab = document.getElementById('tab-admin'); const pb = tab && tab.querySelector('.page-banner'); if(!pb) return;
    let c = document.getElementById('lcRevAdm');
    if(!c) { c = document.createElement('div'); c.className = 'pcard'; c.id = 'lcRevAdm'; c.setAttribute('data-notr', ''); pb.appendChild(c); }
    c.innerHTML = '<h4>⭐ Отзывы (модерация)</h4><p class="note">Загрузка…</p>';
    let L = [];
    try { L = await rpc('review_admin_list'); } catch(e) { c.innerHTML = '<h4>⭐ Отзывы (модерация)</h4><p class="note">Не загрузилось: ' + esc(err(e)) + '</p>'; return; }
    const S = { pending: '⏳ ждёт проверки', approved: '✅ на сайте', rejected: '✋ скрыт' };
    c.innerHTML = '<h4>⭐ Отзывы (модерация) · новых: ' + L.filter(r => r.status === 'pending').length + '</h4>' + (L.length ? L.map(r =>
      '<div class="rv-it"><div>' + stars(r.rating | 0) + ' <b>' + esc(r.name) + '</b> <small>· ' + (r.days | 0) + ' дн. с отчётами · ' + esc(S[r.status] || r.status) + (r.admin ? ' · админ, на сайте не показывается' : '') + '</small></div>' +
      '<p>' + esc(r.body) + '</p><div class="rem-row">' +
      (r.status !== 'approved' ? '<button class="btn btn-gold" data-id="' + r.id + '" data-s="approved">Одобрить</button>' : '') +
      (r.status !== 'rejected' ? '<button class="btn btn-outline" data-id="' + r.id + '" data-s="rejected">Скрыть</button>' : '') +
      '</div></div>').join('') : '<p class="note">Отзывов пока нет.</p>');
    c.querySelectorAll('button[data-id]').forEach(b => b.onclick = async () => { b.disabled = true; try { await rpc('review_admin_set', { p_id: +b.dataset.id, p_status: b.dataset.s }); admin(); load(); } catch(e) { b.disabled = false; alert(err(e)); } });
  }

  { const _sw = switchTab; switchTab = function(t){ const r = _sw.apply(this, arguments); if(t === 'admin') setTimeout(admin, 50); return r; }; }
  { const _tg = window.toggleLanguage; if(typeof _tg === 'function') window.toggleLanguage = function(){ const r = _tg.apply(this, arguments); setTimeout(paint, 180); return r; }; }
  { const _sl = window.setLang; if(typeof _sl === 'function') window.setLang = function(){ const r = _sl.apply(this, arguments); setTimeout(paint, 180); return r; }; }
  // после входа/выхода перечитываем «мой отзыв»
  try { const _r = rpc; rpc = async function(name){ const r = await _r.apply(this, arguments); if(name === 'get_state') setTimeout(load, 200); return r; }; } catch(e) {}
  if(document.readyState === 'complete') setTimeout(load, 1200); else window.addEventListener('load', () => setTimeout(load, 1200));
})();
