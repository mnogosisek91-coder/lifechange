// ===================== Аватарки: только из галереи LifeChange (свои фото загружать нельзя) =====================
// Видны: в профиле (большая, с кнопками), в рейтинге недели (с рангом в уголке), в живой ленте.
// В шапке сайта аватарки нет — там остаётся ранг. Фото сжимается в браузере до квадрата 256×256 (webp).
// Сервер: tools/avatar/LifeChange_avatar_1_ustanovka.sql. Если SQL не установлен, ничего не показывается.
(function(){
  // Галерея: id → файл в assets/avatars/ (102 медальонов; имя файла с хешем — кэш браузера не мешает)
  const GAL = {"samurai": "samurai.254dc36b.webp", "knight": "knight.15299d32.webp", "owl": "owl.de647369.webp", "astronaut": "astronaut.8abf17ae.webp", "lion": "lion.7d4ca12b.webp", "wolf": "wolf.405e30af.webp", "phoenix": "phoenix.f66392f7.webp", "monk": "monk.b9e4a2b0.webp", "runner": "runner.aab61362.webp", "fox": "fox.ba087c86.webp", "rocket": "rocket.b71d15fb.webp", "mountain": "mountain.ef440f52.webp", "ninja": "ninja.4c3ba537.webp", "eagle": "eagle.d6233495.webp", "tiger": "tiger.f3472db1.webp", "robot": "robot.2fa6ae44.webp", "bear": "bear.a4c2bb63.webp", "crown": "crown.f5784327.webp", "warrior": "warrior.213031a5.webp", "panda": "panda.2787256e.webp", "snowleopard": "snowleopard.49080f9f.webp", "blackcat": "blackcat.fd18c9b1.webp", "turtle": "turtle.fb291c80.webp", "cobra": "cobra.256c22ba.webp", "shark": "shark.f066f056.webp", "horse": "horse.afba196d.webp", "elephant": "elephant.0a34704b.webp", "penguin": "penguin.9a477221.webp", "bull": "bull.8946f39c.webp", "boxer": "boxer.cffe6a14.webp", "yoga": "yoga.eb237e75.webp", "coder": "coder.a8e5319e.webp", "scientist": "scientist.7edb8b0f.webp", "viking": "viking.4fb2f5b2.webp", "pirate": "pirate.f33b1154.webp", "wizard": "wizard.3a41173b.webp", "hijab": "hijab.2f081ed0.webp", "doppi": "doppi.c625aa80.webp", "grandpa": "grandpa.7a5e51da.webp", "babydragon": "babydragon.edae5fb6.webp", "book": "book.f94543e6.webp", "trophy": "trophy.0b450000.webp", "sprout": "sprout.c1f249e8.webp", "gem": "gem.4177c8ba.webp", "hourglass": "hourglass.20d80f47.webp", "dog": "dog.2a04a7bc.webp", "girlrunner": "girlrunner.636451af.webp", "businessman": "businessman.83f20193.webp", "koala": "koala.984812ac.webp", "rabbit": "rabbit.29a8b4b5.webp", "elf": "elf.c704b044.webp", "mermaid": "mermaid.9dff637b.webp", "unicorn": "unicorn.bed49be8.webp", "griffin": "griffin.44944412.webp", "fairy": "fairy.dd998aca.webp", "cybergirl": "cybergirl.d665a2f2.webp", "alien": "alien.93ecf8e2.webp", "snowman": "snowman.7eea82db.webp", "otter": "otter.14b8c0bf.webp", "capybara": "capybara.7e0275f8.webp", "monkey": "monkey.3ba473f3.webp", "sphinxcat": "sphinxcat.81f9d6ff.webp", "doctor": "doctor.0a3f2044.webp", "chef": "chef.3ede1509.webp", "firefighter": "firefighter.de16a8ee.webp", "pilot": "pilot.1bc62078.webp", "artist": "artist.bf9dfcbe.webp", "guitarist": "guitarist.563905a8.webp", "gamer": "gamer.1ab226ca.webp", "detective": "detective.859c7073.webp", "archer": "archer.ee144fb5.webp", "footballer": "footballer.eba95050.webp", "basketball": "basketball.4857bdbd.webp", "skater": "skater.a1bdcdd8.webp", "surfer": "surfer.dc470e17.webp", "climber": "climber.04468bf1.webp", "cyclist": "cyclist.19e979f7.webp", "swimmer": "swimmer.bb66d216.webp", "graduate": "graduate.4f5b1585.webp", "atlasgirl": "atlasgirl.369abe73.webp", "grandma": "grandma.aaceb27d.webp", "superkid": "superkid.aee7d7e7.webp", "redpanda": "redpanda.98c6db64.webp", "hedgehog": "hedgehog.1a069e4f.webp", "sloth": "sloth.5c737f61.webp", "hippo": "hippo.3a28631c.webp", "giraffe": "giraffe.d7c4e548.webp", "zebra": "zebra.ccda16d8.webp", "rhino": "rhino.f560994e.webp", "gorilla": "gorilla.3dc4d94a.webp", "cheetah": "cheetah.00a804d1.webp", "lynx": "lynx.7f031960.webp", "deer": "deer.aeabec55.webp", "dolphin": "dolphin.cdb093de.webp", "octopus": "octopus.90c9820c.webp", "chameleon": "chameleon.596d1566.webp", "flamingo": "flamingo.772a844f.webp", "parrot": "parrot.3dc6d4bd.webp", "peacock": "peacock.753efcb8.webp", "hamster": "hamster.aef31be1.webp", "frog": "frog.d217a743.webp", "camel": "camel.5a87e3d6.webp", "admin": "admin.401b7589.webp"};
  // admin… — только для админа: в галерее не показываем остальным, сервер тоже не даст поставить
  const ADM = id => id.indexOf('admin') === 0;
  const amAdm = () => { try { return !!isAdmin; } catch(e) { return false; } };
  const T = {
    ru: { up: 'Загрузить фото', gal: 'Выбрать из галереи', rm: 'Убрать', busy: 'Загружаем…', ok: 'Аватарка обновлена', err: 'Не получилось загрузить фото. Попробуйте другое.',
          big: 'Это не похоже на картинку.', ban: 'Ставить своё фото вам запрещено модератором. Можно выбрать картинку из галереи.', galT: 'Выбери аватарку', rules: 'Без чужих лиц, обнажёнки и оскорблений — такие фото удаляются, а за повтор загрузка фото запрещается.',
          admQ: 'Убрать аватарку этого пользователя и запретить ему ставить своё фото?', admOk: 'Аватарка убрана' },
    uz: { up: 'Rasm yuklash', gal: 'Galereyadan tanlash', rm: "Olib tashlash", busy: 'Yuklanmoqda…', ok: 'Avatar yangilandi', err: "Rasmni yuklab bo'lmadi. Boshqasini sinab ko'ring.",
          big: "Bu rasmga o'xshamaydi.", ban: "Moderator o'z rasmingizni qo'yishni taqiqlagan. Galereyadan rasm tanlashingiz mumkin.", galT: 'Avatar tanlang', rules: "Boshqalarning yuzi, yalang'och va haqoratli rasmlar mumkin emas — ular o'chiriladi, takrorlansa rasm yuklash taqiqlanadi.",
          admQ: "Bu foydalanuvchining avatarini olib tashlab, o'z rasmini qo'yishni taqiqlaysizmi?", admOk: 'Avatar olib tashlandi' },
    en: { up: 'Upload photo', gal: 'Choose from gallery', rm: 'Remove', busy: 'Uploading…', ok: 'Avatar updated', err: "Couldn't upload the photo. Try another one.",
          big: "That doesn't look like an image.", ban: 'A moderator has blocked you from using your own photo. You can pick one from the gallery.', galT: 'Choose an avatar', rules: "No other people's faces, nudity or insults — such photos are removed, and repeat offenders can't upload photos.",
          admQ: "Remove this user's avatar and block them from using their own photo?", admOk: 'Avatar removed' }
  };
  const lm = () => { try { return langMode(); } catch(e) { return 'ru'; } };
  const TR = () => T[lm()] || T.ru;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const logged = () => { try { return !!sbUid; } catch(e) { return false; } };
  const say = m => { try { toast(m); } catch(e) { alert(m); } };
  let mine = null, ok = true;

  // 'u:<путь>' → ссылка на файл; 'g:<id>' → картинка галереи
  function url(av){
    if(!av || typeof av !== 'string') return '';
    if(av.indexOf('u:') === 0) { const p = av.slice(2); if(!/^[0-9a-f-]{36}\/[a-z0-9]{8,40}\.(webp|jpg|png)$/.test(p)) return ''; try { return SB_URL + '/storage/v1/object/public/avatars/' + p; } catch(e) { return ''; } }
    if(av.indexOf('g:') === 0) { const g = GAL[av.slice(2)]; return g ? 'assets/avatars/' + g : ''; }
    return '';
  }
  // кружок: картинка или первая буква имени
  function circle(av, name, size, cls){
    const u = url(av), s = size || 38;
    const L = '<span class="lc-av lc-av-l ' + (cls || '') + '" style="width:' + s + 'px;height:' + s + 'px' + (u ? ';display:none' : '') + '">' + esc(ini(name)) + '</span>';
    if(u) return '<img class="lc-av ' + (cls || '') + '" src="' + esc(u) + '" alt="" loading="lazy" style="width:' + s + 'px;height:' + s + 'px" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'inline-flex\'">' + L;
    return L;
  }
  function ini(n){ return (Array.from(String(n || '?').trim())[0] || '?').toUpperCase(); }
  window.lcAvatar = { url, circle };

  try { const st = document.createElement('style'); st.textContent =
    '.lc-av{display:inline-flex;align-items:center;justify-content:center;border-radius:50%;object-fit:cover;flex-shrink:0;border:1.5px solid rgba(246,220,154,.7);background:#1e1b4b}' +
    '.lc-av-l{font-weight:800;color:#1a1205;background:linear-gradient(135deg,#fde68a,#f59e0b);border-color:transparent}' +
    '.lc-avw{position:relative;display:inline-block;flex-shrink:0}.lc-avw .lc-avr{position:absolute;right:-6px;bottom:-5px;transform:scale(.8);transform-origin:bottom right}' +
    '#lcAvBox{display:flex;align-items:center;gap:14px;margin:0 0 12px}#lcAvBox .lc-avbig{position:relative;cursor:pointer}' +
    '#lcAvBox .lc-avbig .lc-pen{position:absolute;right:-2px;bottom:-2px;width:26px;height:26px;border-radius:50%;background:linear-gradient(180deg,#fff1b8,#fbbf24 42%,#d97706);color:#2a1500;display:flex;align-items:center;justify-content:center;font-size:.8rem;border:1px solid #fde68a}' +
    '#lcAvBox .lc-avbtns{display:flex;gap:6px;flex-wrap:wrap}#lcAvBox .lc-avbtns button{width:auto;padding:6px 12px;font-size:.82rem}' +
    '.lc-avadm{background:none;border:none;color:#f87171;cursor:pointer;font-size:.8rem;padding:0 4px;width:auto}' +
    '#lcAvGal .lc-avg{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:12px 0}#lcAvGal .lc-avg img{width:100%;aspect-ratio:1;border-radius:50%;cursor:pointer;border:2px solid transparent}#lcAvGal .lc-avg img:hover{border-color:#fbbf24}';
    document.head.appendChild(st); } catch(e) {}

  // ---------- профиль ----------
  function profBox(){
    const card = document.getElementById('accountCard'); if(!card) return null;
    let b = document.getElementById('lcAvBox');
    if(!b) { b = document.createElement('div'); b.id = 'lcAvBox'; b.setAttribute('data-notr', ''); const h = card.querySelector('h2'); if(h) h.insertAdjacentElement('afterend', b); else card.prepend(b); }
    return b;
  }
  function paintProfile(){
    const b = profBox(); if(!b) return;
    if(!logged() || !ok || !mine) { b.style.display = 'none'; return; }
    b.style.display = '';
    const t = TR(), nm = (typeof user !== 'undefined' && user && user.name) || '';
    const hasGal = Object.keys(GAL).length > 0;
    if(!hasGal) { b.style.display = 'none'; return; }
    b.innerHTML = '<div class="lc-avbig" onclick="lcAvGallery()">' + circle(mine.av, nm, 72) + '<span class="lc-pen">✎</span></div>' +
      '<div class="lc-avbtns"><button type="button" class="btn btn-outline" onclick="lcAvGallery()">' + esc(t.gal) + '</button>' +
      (mine.av ? '<button type="button" class="btn btn-outline" style="border-color:#ef4444;color:#f87171" onclick="lcAvRemove()">' + esc(t.rm) + '</button>' : '') +
      '</div>';
  }
  async function loadMine(){
    if(!logged()) { mine = null; paintProfile(); return; }
    try { mine = await rpc('avatar_mine'); ok = true; } catch(e) { ok = false; mine = null; }
    paintProfile();
  }
  window.lcAvPick = function(){ const t = TR(); if(mine && mine.banned) { say(t.ban); return; } const f = document.getElementById('lcAvFile'); if(f) f.click(); };

  // сжатие: центральный квадрат → 256×256 webp (jpeg, если браузер не умеет webp)
  function shrink(file){
    return new Promise((res, rej) => {
      if(!file || !/^image\//.test(file.type || '')) return rej(new Error('type'));
      const img = new Image(), u = URL.createObjectURL(file);
      img.onload = () => {
        try {
          const s = Math.min(img.naturalWidth, img.naturalHeight); if(!s) throw new Error('size');
          const c = document.createElement('canvas'); c.width = c.height = 256;
          c.getContext('2d').drawImage(img, (img.naturalWidth - s) / 2, (img.naturalHeight - s) / 2, s, s, 0, 0, 256, 256);
          URL.revokeObjectURL(u);
          c.toBlob(bl => { if(bl && bl.type === 'image/webp') return res({ blob: bl, ext: 'webp' }); c.toBlob(b2 => b2 ? res({ blob: b2, ext: 'jpg' }) : rej(new Error('blob')), 'image/jpeg', .85); }, 'image/webp', .85);
        } catch(e) { URL.revokeObjectURL(u); rej(e); }
      };
      img.onerror = () => { URL.revokeObjectURL(u); rej(new Error('decode')); };
      img.src = u;
    });
  }
  function rnd(){ const a = new Uint8Array(12); crypto.getRandomValues(a); return Array.from(a, x => (x % 36).toString(36)).join(''); }
  window.lcAvUpload = async function(inp){
    const t = TR(), f = inp && inp.files && inp.files[0]; if(!f) return;
    inp.value = '';
    let pic; try { pic = await shrink(f); } catch(e) { say(t.big); return; }
    const old = mine && mine.av && mine.av.indexOf('u:') === 0 ? mine.av.slice(2) : '';
    const path = sbUid + '/' + rnd() + '.' + pic.ext;
    try {
      say(t.busy);
      const { error } = await sb.storage.from('avatars').upload(path, pic.blob, { contentType: pic.blob.type, upsert: false });
      if(error) throw error;
      mine = await rpc('avatar_set', { p_kind: 'u', p_val: path });
      if(old && old !== path) { try { await sb.storage.from('avatars').remove([old]); } catch(e) {} }
      paintProfile(); refreshLists(); say(t.ok);
    } catch(e) {
      try { await sb.storage.from('avatars').remove([path]); } catch(_) {}
      say(/banned/.test(String(e && (e.message || e))) ? t.ban : t.err);
    }
  };
  window.lcAvRemove = async function(){
    const old = mine && mine.av && mine.av.indexOf('u:') === 0 ? mine.av.slice(2) : '';
    try { mine = await rpc('avatar_set', { p_kind: null, p_val: null }); if(old) { try { await sb.storage.from('avatars').remove([old]); } catch(e) {} } paintProfile(); refreshLists(); } catch(e) {}
  };
  window.lcAvGallery = function(){
    const t = TR(); let m = document.getElementById('lcAvGal');
    if(!m) { m = document.createElement('div'); m.className = 'modal'; m.id = 'lcAvGal'; m.setAttribute('data-notr', ''); m.onclick = e => { if(e.target === m) closeModal('lcAvGal'); }; document.body.appendChild(m); }
    m.innerHTML = '<div class="modal-content" style="max-width:480px;max-height:88vh;overflow-y:auto"><span class="close-modal" onclick="closeModal(\'lcAvGal\')">&times;</span><h3>' + esc(t.galT) + '</h3><div class="lc-avg">' +
      Object.keys(GAL).filter(id => !ADM(id) || amAdm()).sort((x, y) => ADM(y) - ADM(x)).map(id => '<img src="assets/avatars/' + esc(GAL[id]) + '" alt="" loading="lazy" onclick="lcAvSetGal(\'' + esc(id) + '\')">').join('') + '</div></div>';
    openModal('lcAvGal');
  };
  window.lcAvSetGal = async function(id){
    const old = mine && mine.av && mine.av.indexOf('u:') === 0 ? mine.av.slice(2) : '';
    try { mine = await rpc('avatar_set', { p_kind: 'g', p_val: id }); if(old) { try { await sb.storage.from('avatars').remove([old]); } catch(e) {} } closeModal('lcAvGal'); paintProfile(); refreshLists(); say(TR().ok); } catch(e) { say(TR().err); }
  };
  // правила под кнопками — только когда человек жмёт «Загрузить» в первый раз
  const _pick = window.lcAvPick;
  window.lcAvPick = function(){ try { if(!localStorage.getItem('lc_av_rules')) { localStorage.setItem('lc_av_rules', '1'); if(!confirm(TR().rules)) return; } } catch(e) {} _pick(); };

  // ---------- модерация (админ/модератор) ----------
  window.lcAvAdm = async function(uid){
    if(!uid || !confirm(TR().admQ)) return;
    try { await rpc('avatar_admin_clear', { p_user: uid, p_ban: true }); say(TR().admOk); refreshLists(); } catch(e) { say(String(e && e.message || e)); }
  };
  function admBtn(uid, av){ return (uid && av && String(av).indexOf('u:') === 0) ? '<button type="button" class="lc-avadm" title="Убрать аватарку" onclick="event.stopPropagation();lcAvAdm(\'' + esc(uid) + '\')">🚫</button>' : ''; }
  window.lcAvatar.admBtn = admBtn;

  function refreshLists(){ try { if(typeof loadLeaderboard === 'function') loadLeaderboard(); } catch(e) {} try { if(window.lcFeedReload) window.lcFeedReload(); } catch(e) {} }

  // профиль перерисовываем при входе/выходе и смене языка
  { const _sw = switchTab; switchTab = function(id){ const r = _sw.apply(this, arguments); if(id === 'profile') loadMine(); return r; }; }
  { const _tg = window.toggleLanguage; if(typeof _tg === 'function') window.toggleLanguage = function(){ const r = _tg.apply(this, arguments); setTimeout(paintProfile, 150); return r; }; }
  { const _sl = window.setLang; if(typeof _sl === 'function') window.setLang = function(){ const r = _sl.apply(this, arguments); setTimeout(paintProfile, 150); return r; }; }
  let lastUid = null; setInterval(() => { let u = null; try { u = sbUid; } catch(e) {} if(u !== lastUid) { lastUid = u; loadMine(); } }, 1500);
  window.lcAvatarReload = loadMine;
})();
