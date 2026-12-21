// ===================== Админка: разделы-аккордеоны и единая форма «Выдать» =====================
// Разметка разделов в index.html (#tab-admin). Сервер: tools/admin/LifeChange_admin_1_vydacha.sql
(function(){
  const root = document.getElementById('admGive'), tab = document.getElementById('tab-admin'); if(!root || !tab) return;
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const f = n => Number(n || 0).toLocaleString('ru-RU');
  const css = document.createElement('style');
  css.textContent = '.adm-tiles{display:grid;grid-template-columns:repeat(6,1fr);gap:8px;margin-bottom:14px}.adm-tile{grid-column:span 2}.adm-tile:nth-child(-n+2){grid-column:span 3}@media(min-width:700px){.adm-tiles{grid-template-columns:repeat(5,1fr)}.adm-tile,.adm-tile:nth-child(-n+2){grid-column:span 1}}@media(max-width:600px){#tab-admin .page-banner{padding-left:10px!important;padding-right:10px!important}.adm-sec>summary{padding:13px 12px}.adm-body{padding:0 8px 10px}.adm-sub>summary,.adm-g>summary{padding:12px}.adm-sb,.adm-gb{padding:2px 12px 12px}}#tab-admin input{max-width:100%;min-width:0}#tab-admin input::placeholder{white-space:nowrap;text-overflow:ellipsis;color:#8f93b8;opacity:1}.adm-tile{border:1px solid var(--border-color);background:var(--card-bg);border-radius:14px;padding:10px 6px;color:inherit;font:inherit;cursor:pointer;text-align:center;min-height:0;width:auto}.adm-tile[data-go=""]{cursor:default}.adm-tile b{display:block;font-size:1.45rem;color:#f6dc9a;line-height:1.2}.adm-tile small{color:var(--text-secondary);font-size:.72rem;display:block}.adm-tile.hot{border-color:#e9b949;box-shadow:0 0 14px rgba(233,185,73,.25)}'
    + '.adm-sec{border:1.5px solid rgba(246,220,154,.28);background:rgba(20,22,48,.9);border-radius:18px;margin-bottom:10px;text-align:left}.adm-sec[open]{border-color:#e9b949}.adm-sec summary,.adm-sub summary,.adm-g summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:12px;-webkit-tap-highlight-color:transparent}.adm-sec summary::-webkit-details-marker,.adm-sub summary::-webkit-details-marker,.adm-g summary::-webkit-details-marker{display:none}.adm-sec>summary{padding:14px 16px}.adm-ic{font-size:1.5rem;flex:none;width:34px;text-align:center}.adm-tt{flex:1;min-width:0}.adm-tt b{display:block;font-size:1.08rem;color:#f6dc9a}.adm-tt small{display:block;color:var(--text-secondary);font-size:.78rem;line-height:1.3}'
    + '.adm-bd,.adm-sub .adm-dot{flex:none;min-width:24px;padding:2px 8px;border-radius:99px;background:#ef4444;color:#fff;font-weight:800;font-size:.8rem;text-align:center}.adm-ch{flex:none;width:9px;height:9px;border-right:2.5px solid #f6dc9a;border-bottom:2.5px solid #f6dc9a;transform:rotate(45deg);transition:transform .2s;margin:0 4px 4px}details[open]>summary>.adm-ch{transform:rotate(-135deg);margin:4px 4px 0}.adm-body{padding:0 14px 14px}'
    + '.adm-sub,.adm-g{border:1px solid var(--border-color);border-radius:13px;background:rgba(255,255,255,.035);margin-top:8px}.adm-sub>summary,.adm-g>summary{padding:12px 14px}.adm-sub>summary b{flex:1}.adm-sb{padding:2px 14px 14px}.adm-sb .rem-row{margin-top:8px}.adm-sb .note,.adm-body .note{font-size:.8rem;color:var(--text-secondary);line-height:1.5;margin-top:8px}#lcRevAdm>h4{display:none}'
    + '.adm-in{width:100%;box-sizing:border-box;padding:11px 12px;background:var(--bg-color);border:1px solid var(--border-color);border-radius:11px;color:#fff;font:inherit;font-size:16px;outline:none}.adm-in:focus{border-color:#e9b949}.adm-st{font-weight:800;color:#f6dc9a;margin:14px 0 6px;font-size:.92rem}.adm-st:first-child{margin-top:2px}.adm-row{display:flex;gap:8px;align-items:center}.adm-row .btn{width:auto;flex:none}.adm-u{display:flex;width:100%;text-align:left;align-items:center;gap:10px;padding:10px 12px;margin-top:6px;border-radius:12px;background:rgba(255,255,255,.05);border:1px solid var(--border-color);color:inherit;font:inherit;cursor:pointer}.adm-u span{min-width:0;flex:1}.adm-u small,.adm-who small{display:block;color:var(--text-secondary);font-size:.78rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'
    + '.adm-who{border:1.5px solid #34d399;background:rgba(16,185,129,.09);border-radius:14px;padding:12px}.adm-who.ask{border-color:#ef4444}.adm-bal{display:flex;flex-wrap:wrap;gap:6px;margin-top:9px}.adm-bal span{padding:4px 10px;border-radius:99px;background:rgba(255,255,255,.07);font-size:.82rem;font-weight:700}.adm-g.off{opacity:.5}.adm-g>summary .adm-gi{font-size:1.25rem;width:26px;text-align:center}.adm-g>summary b{flex:1}.adm-g>summary small{color:var(--text-secondary);font-weight:700}.adm-g[open]{border-color:rgba(246,220,154,.6)}.adm-gb{padding:0 14px 14px}.adm-chips{display:flex;flex-wrap:wrap;gap:7px;margin-bottom:8px}.adm-chips button{padding:8px 13px;border-radius:99px;border:1.5px solid rgba(246,220,154,.35);background:rgba(20,22,48,.88);color:#f6dc9a;font:inherit;font-weight:700;font-size:.86rem;cursor:pointer;width:auto;min-height:0}.adm-chips button.on{background:linear-gradient(135deg,#f6dc9a,#e9b949);color:#1b1442;border-color:#e9b949}.adm-act{display:flex;gap:8px;margin-top:9px}.adm-act .btn{flex:1;width:auto}.adm-act .btn-outline{flex:0 1 auto;border-color:#ef4444;color:#f87171}.adm-h{padding:8px 0;border-top:1px solid rgba(255,255,255,.07);font-size:.85rem;line-height:1.4}.adm-h small{color:var(--text-secondary)}';
  document.head.appendChild(css);
  const ERR = { not_enough_balance: 'У человека столько нет: в минус уйти нельзя.', too_much_heat: 'Столько тепла не влезет: у дракона есть потолок 1 560.', bad_amount: 'Недопустимое количество.', no_user: 'Человек не найден.', not_admin: 'Нужны права администратора.' };
  const er = e => { const m = String((e && e.message) || e || ''); for(const k in ERR) if(m.includes(k)) return ERR[k]; return errMsg(e); };

  // ---------- что можно выдать ----------
  const K = {
    points: { ic: '⚡', t: 'Искры', u: 'искр', q: [100, 500, 1000, 5000, 10000], max: 100000, take: 1, ph: 'За что (увидит человек)' },
    gems: { ic: '💎', t: 'Самоцветы', u: 'самоцветов', q: [[100, '100 · 15 000 сум'], [330, '330 · 45 000'], [750, '750 · 89 000'], [1600, '1 600 · 179 000']], max: 100000, take: 1, mode: [['paid', 'Оплатил'], ['', 'Подарок']], ph: 'Номер чека или за что' },
    drops: { ic: '💧', t: 'Капли для дерева', u: 'капель', q: [10, 50, 100, 500, 2000], max: 10000, ph: 'За что (увидит человек)' },
    heat: { ic: '🔥', t: 'Тепло для дракона', u: 'тепла', q: [10, 50, 100, 300], max: 1560, ph: 'За что (увидит человек)' },
    xp: { ic: '⭐', t: 'Опыт', u: 'опыта', q: [300, 3000, 30000], max: 200000, ph: 'За что (увидит человек)' },
    plan: { ic: '👑', t: 'Тариф', u: 'дней', q: [[3, '3 дня'], [30, '30 дней'], [90, '3 месяца'], [365, '12 месяцев']], max: 400, mode: [['pro', 'PRO'], ['vip', 'VIP']], take: 1, ph: 'Заметка для себя' }
  };
  let U = null, busy = false;
  const st = {}; Object.keys(K).forEach(k => { st[k] = { opt: K[k].mode ? K[k].mode[0][0] : '' }; });
  const planTx = u => u.plan === 'free' ? 'бесплатный' : u.plan.toUpperCase() + ' до ' + new Date(u.plan_until).toLocaleDateString('ru-RU');
  const bal = k => !U ? '' : k === 'plan' ? planTx(U) : k === 'heat' ? (U.heat == null ? 'дракона ещё нет' : f(U.heat) + ' / ' + f(U.heat_max)) : f(U[k]);
  const con = u => [u.email && !/@telegram|@tg\./i.test(u.email) ? u.email : '', (u.tg || u.tg_username) ? '@' + (u.tg || u.tg_username) : ''].filter(Boolean).join(' · ') || u.email || '';

  root.setAttribute('data-notr', '');
  root.innerHTML = '<div class="adm-st">1. Кому</div><div id="agWho"></div><div class="adm-st">2. Что и сколько</div><div id="agKinds">'
    + Object.keys(K).map(k => { const c = K[k]; return '<details class="adm-g off" data-k="' + k + '"><summary><span class="adm-gi">' + c.ic + '</span><b>' + c.t + '</b><small data-bal></small><i class="adm-ch"></i></summary><div class="adm-gb">'
      + (c.mode ? '<div class="adm-chips" data-mode>' + c.mode.map((m, i) => '<button type="button" data-v="' + m[0] + '"' + (i ? '' : ' class="on"') + '>' + m[1] + '</button>').join('') + '</div>' : '')
      + '<div class="adm-chips" data-q>' + c.q.map(q => Array.isArray(q) ? '<button type="button" data-n="' + q[0] + '">' + q[1] + '</button>' : '<button type="button" data-n="' + q + '">+' + f(q) + '</button>').join('') + '</div>'
      + '<input class="adm-in" data-n type="number" inputmode="numeric" min="1" max="' + c.max + '" placeholder="Своё число (' + c.u + ')">'
      + '<input class="adm-in" data-note type="text" maxlength="80" placeholder="' + c.ph + '" style="margin-top:7px">'
      + '<div class="adm-act"><button type="button" class="btn btn-gold" data-give>Выдать</button>' + (c.take ? '<button type="button" class="btn btn-outline" data-take>' + (k === 'plan' ? 'Забрать тариф' : 'Забрать') + '</button>' : '') + '</div></div></details>'; }).join('')
    + '</div><details class="adm-g" id="agHist" style="margin-top:14px"><summary><span class="adm-gi">🕘</span><b>Последние выдачи</b><i class="adm-ch"></i></summary><div class="adm-gb"><div id="agHistL"></div><button type="button" class="btn btn-outline" style="width:auto;margin-top:10px" onclick="adminGemHistory()">Все операции с самоцветами</button><div id="gemHist" class="note"></div></div></details>';

  // ---------- шаг 1: кому ----------
  function who(){
    const b = $('agWho');
    if(U) {
      b.innerHTML = '<div class="adm-who"><div class="adm-row"><span style="flex:1;min-width:0"><b>' + esc(U.name || 'Без имени') + (U.me ? ' (это ты)' : '') + '</b><small>' + esc(con(U)) + '</small></span><button type="button" class="btn btn-outline" style="padding:7px 12px" id="agCh">Сменить</button></div><div class="adm-bal"><span>⚡ ' + f(U.points) + '</span><span>💎 ' + f(U.gems) + '</span><span>💧 ' + f(U.drops) + '</span>' + (U.heat == null ? '' : '<span>🔥 ' + f(U.heat) + '</span>') + '<span>⭐ ' + f(U.xp) + '</span><span>👑 ' + planTx(U) + '</span><span>📅 ' + f(U.days) + ' дн. с отчётами</span></div></div>';
      $('agCh').onclick = () => { U = null; who(); $('agQ').focus(); };
    } else {
      b.innerHTML = '<div class="adm-row"><input class="adm-in" id="agQ" type="search" autocomplete="off" placeholder="Имя, email, @ник"><button type="button" class="btn btn-outline" id="agMe">Себе</button></div><div id="agRes"></div>';
      let tm = null; const q = $('agQ');
      q.oninput = () => { clearTimeout(tm); tm = setTimeout(find, 350); };
      q.onkeydown = e => { if(e.key === 'Enter') { clearTimeout(tm); find(); } };
      $('agMe').onclick = () => { let id = null; try { id = sbUid; } catch(e) {} if(id) pick(id); };
    }
    root.querySelectorAll('.adm-g[data-k]').forEach(d => { d.classList.toggle('off', !U); d.querySelector('[data-bal]').textContent = bal(d.dataset.k); });
  }
  let seq = 0;
  async function find(){
    const q = ($('agQ') || {}).value, r = $('agRes'); if(!r) return; const my = ++seq;
    if(!q || q.trim().replace('@', '').length < 2) { r.innerHTML = ''; return; }
    r.innerHTML = '<p class="note">Ищу…</p>';
    let l; try { l = await rpc('admin_user_find', { p_q: q.trim() }); } catch(e) { if(my === seq) r.innerHTML = '<p class="note" style="color:#f87171">' + esc(er(e)) + '</p>'; return; }
    if(my !== seq || !$('agRes')) return;
    r.innerHTML = (l || []).length ? l.map(u => '<button type="button" class="adm-u" data-u="' + esc(u.id) + '"><span><b>' + esc(u.name || 'Без имени') + '</b><small>' + esc(con(u)) + '</small></span><i class="adm-ch" style="transform:rotate(-45deg)"></i></button>').join('') : '<p class="note">Никого не нашёл. Человек должен быть зарегистрирован.</p>';
    r.querySelectorAll('[data-u]').forEach(b => b.onclick = () => pick(b.dataset.u));
  }
  async function pick(id){ seq++; try { U = await rpc('admin_user_card', { p_user: id }); who(); } catch(e) { alert(er(e)); } }

  // ---------- шаг 2: что и сколько ----------
  const say = m => { try { toast(m); } catch(e) { alert(m); } };
  root.querySelectorAll('.adm-g[data-k]').forEach(d => {
    const k = d.dataset.k, c = K[k], inp = d.querySelector('input[data-n]'), note = d.querySelector('input[data-note]');
    d.addEventListener('toggle', () => { if(d.open) root.querySelectorAll('.adm-g[data-k]').forEach(o => { if(o !== d) o.open = false; }); });
    const mark = () => d.querySelectorAll('[data-q] button').forEach(b => b.classList.toggle('on', b.dataset.n === inp.value));
    d.querySelectorAll('[data-q] button').forEach(b => b.onclick = () => { inp.value = b.dataset.n; mark(); });
    d.querySelectorAll('[data-mode] button').forEach(b => b.onclick = () => { st[k].opt = b.dataset.v; d.querySelectorAll('[data-mode] button').forEach(x => x.classList.toggle('on', x === b)); });
    inp.oninput = mark;
    async function go(take){
      if(busy) return;
      if(!U) { say('Сначала выбери, кому выдаём'); const q = $('agQ'); if(q) { q.scrollIntoView({ block: 'center' }); q.focus(); } return; }
      const off = k === 'plan' && take, n = off ? 0 : parseInt(inp.value, 10);
      if(!off && (!n || n < 1 || n > c.max)) { say('Укажи количество: от 1 до ' + f(c.max)); inp.focus(); return; }
      const nm = (U.name || 'без имени') + (con(U) ? ' (' + con(U) + ')' : '');
      const what = off ? 'Забрать тариф?' : k === 'plan' ? 'Выдать ' + st[k].opt.toUpperCase() + ' на ' + f(n) + ' дн.?' : (take ? 'Забрать ' : 'Выдать ') + f(n) + ' ' + c.u + (k === 'gems' && !take ? (st[k].opt ? ' (покупка)' : ' (подарок)') : '') + '?';
      if(!(await lcConfirm(what + '\n' + nm, take ? { danger: true } : undefined))) return;
      busy = true; const bs = d.querySelectorAll('[data-give],[data-take]'); bs.forEach(b => b.disabled = true);
      try {
        U = await rpc('admin_give', { p_user: U.id, p_kind: off ? 'plan_off' : k, p_n: take ? -n : n, p_note: note.value.trim(), p_opt: st[k].opt });
        inp.value = ''; note.value = ''; mark(); who(); say(off ? 'Тариф снят' : (take ? 'Забрано: ' : 'Выдано: ') + f(n) + ' ' + c.u);
        if($('agHist').open) hist(); if(U.me) { try { await hydrate(); } catch(e) {} }
      } catch(e) { alert(er(e)); }
      busy = false; bs.forEach(b => b.disabled = false);
    }
    d.querySelector('[data-give]').onclick = () => go(false);
    const tk = d.querySelector('[data-take]'); if(tk) tk.onclick = () => go(true);
  });
  async function hist(){
    const o = $('agHistL'); o.innerHTML = '<p class="note">Загружаю…</p>';
    try { const l = await rpc('admin_give_history');
      o.innerHTML = l.length ? l.map(x => { const c = K[x.kind] || {}; const t = x.kind === 'plan_off' ? '👑 тариф снят' : c.ic + ' ' + (x.amount > 0 ? '+' : '') + f(x.amount) + ' ' + c.u; return '<div class="adm-h"><b>' + t + '</b> · ' + esc(x.name || x.email || '') + (x.tg ? ' @' + esc(x.tg) : '') + '<br><small>' + new Date(x.at).toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) + (x.note ? ' · ' + esc(x.note) : '') + '</small></div>'; }).join('') : '<p class="note">Здесь появится всё, что ты выдашь через эту форму.</p>';
    } catch(e) { o.innerHTML = '<p class="note">' + esc(er(e)) + '</p>'; }
  }
  $('agHist').addEventListener('toggle', () => { if($('agHist').open) hist(); });
  who();

  // ---------- разделы: запоминаем открытые, плитки сводки ведут в нужное место, счётчики ----------
  const LS = 'lc_adm_open'; let mem = null; try { mem = JSON.parse(localStorage.getItem(LS) || 'null'); } catch(e) {}
  const secs = [...tab.querySelectorAll('.adm-sec')];
  secs.forEach(d => { d.open = mem ? mem.includes(d.id) : d.id === 'admS-give'; d.addEventListener('toggle', () => { try { localStorage.setItem(LS, JSON.stringify(secs.filter(x => x.open).map(x => x.id))); } catch(e) {} }); });
  window.lcAdmGo = id => { const e = $(id); if(!e) return; const s = e.closest('.adm-sec'); if(s) s.open = true; e.open = true; setTimeout(() => { const y = e.getBoundingClientRect().top + scrollY - 130; scrollTo({ top: y, behavior: 'smooth' }); }, 60); };
  $('adminStats').addEventListener('click', e => { const b = e.target.closest('[data-go]'); if(b && b.dataset.go) lcAdmGo(b.dataset.go); });
  function badges(){
    if(!tab.classList.contains('active') && getComputedStyle(tab).display === 'none') return;
    const chat = parseInt(($('admChatBadge') || {}).textContent, 10) || 0, m = /новых: (\d+)/.exec((($('lcRevAdm') || {}).textContent) || ''), rev = m ? +m[1] : 0, ord = window.lcAdmOrders || 0;
    const put = (sel, n) => { const b = tab.querySelector(sel); if(b) { b.hidden = !n; if(b.textContent !== String(n)) b.textContent = n; } };
    put('[data-bd="orders"]', ord); put('[data-bd="reviews"]', rev); put('.adm-bd[data-bd="admS-inbox"]', chat + ord + rev);
    [['admChatBox', chat], ['admRev', rev], ['admOrd', ord]].forEach(([id, n]) => { const t = tab.querySelector('.adm-tile[data-go="' + id + '"]'); if(t) { const b = t.querySelector('b'); if(b.textContent !== String(n)) b.textContent = n; t.classList.toggle('hot', n > 0); } });
  }
  setInterval(badges, 1200);
})();
