// Админка → «Тест дерева»: начислить капли любому пользователю по email, @телеграму, имени или tg_id
(function(){
  const box = document.getElementById('trAdminBox'); if(!box || document.getElementById('admDrops')) return;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
  const w = document.createElement('div'); w.id = 'admDrops';
  w.style.cssText = 'margin-top:14px;padding:12px;border-radius:14px;background:rgba(56,189,248,.07);border:1px solid rgba(56,189,248,.3)';
  w.innerHTML = '<h4 style="margin:0 0 4px">💧 Начислить капли пользователю</h4>'
    + '<p class="note" style="margin:0 0 8px">Email, @телеграм, имя или Telegram ID</p>'
    + '<div class="rem-row" style="gap:8px;flex-wrap:wrap">'
    + '<input id="admDrQ" type="text" placeholder="leni@mail.com или @nik" style="flex:1;min-width:180px">'
    + '<input id="admDrN" type="number" value="100" min="1" max="10000" title="Сколько капель" placeholder="капель" style="width:96px">'
    + '<button class="btn btn-gold" style="width:auto" id="admDrFind">Найти</button></div>'
    + '<div id="admDrRes" style="margin-top:8px"></div>';
  box.appendChild(w);
  const toast = t => { const d = document.createElement('div'); d.setAttribute('data-notr', ''); d.textContent = t; d.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);bottom:90px;z-index:99999;background:rgba(30,27,75,.97);border:1px solid rgba(167,139,250,.6);color:#fff;padding:10px 16px;border-radius:14px;font-size:.9rem'; document.body.appendChild(d); setTimeout(() => d.remove(), 3000); };
  const $ = id => document.getElementById(id), res = $('admDrRes');
  async function find(){
    const q = $('admDrQ').value.trim();
    if(q.replace('@', '').length < 2) { res.innerHTML = '<p class="note">Введите минимум 2 символа</p>'; return; }
    res.innerHTML = '<p class="note">Ищу…</p>';
    let r; try { r = await rpc('admin_user_find', { p_q: q }); } catch(e) { res.innerHTML = '<p class="note" style="color:#f87171">Ошибка поиска</p>'; return; }
    if(!Array.isArray(r) || !r.length) { res.innerHTML = '<p class="note">Никого не нашёл</p>'; return; }
    res.innerHTML = r.map(u => '<div style="display:flex;align-items:center;gap:10px;padding:8px 10px;margin-top:6px;border-radius:12px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08)">'
      + '<div style="flex:1;min-width:0;line-height:1.35"><b>' + esc(u.name || 'Без имени') + '</b>'
      + '<div class="note" style="margin:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc([u.email, u.tg_username ? '@' + u.tg_username : ''].filter(Boolean).join(' · ')) + '</div>'
      + '<div class="note" style="margin:0">💧 ' + (u.drops | 0) + ' капель</div></div>'
      + '<button class="btn btn-gold" style="width:auto;white-space:nowrap" data-u="' + esc(u.id) + '" data-nm="' + esc(u.name || u.email || '') + '">+ капли</button></div>').join('');
  }
  res.addEventListener('click', async e => {
    const b = e.target.closest('button[data-u]'); if(!b) return;
    const n = Math.max(1, Math.min(10000, parseInt($('admDrN').value, 10) || 0));
    if(!confirmLc(n, b.dataset.nm)) return;
    b.disabled = true;
    try { const bal = await rpc('admin_grant_drops', { p_user: b.dataset.u, p_n: n });
      b.textContent = '✓ +' + n; b.closest('div').querySelector('div div:last-child').textContent = '💧 ' + bal + ' капель';
      try { toast('💧 Начислено ' + n + ' капель'); } catch(x) {}
    } catch(err) { b.disabled = false; try { toast('Не удалось начислить'); } catch(x) {} }
  });
  function confirmLc(n, nm){ return window.confirm('Начислить ' + n + ' капель: ' + nm + '?'); }
  $('admDrFind').onclick = find;
  $('admDrQ').addEventListener('keydown', e => { if(e.key === 'Enter') find(); });
})();
