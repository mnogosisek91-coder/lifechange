
(function(){
  const $ = id => document.getElementById(id);
  const TX = {
   'Искрамэн':['Iskramen','Iskramen'],'Коснись, чтобы начать':['Boshlash uchun bosing','Tap to start'],'Коснись ещё раз':['Yana bosing','Tap again'],
   'Упал!':['Yiqildi!','Fell!'],'Счёт':['Hisob','Score'],'собрано':['yig\'ildi','collected'],'рекорд':['rekord','best'],'баланс':['balans','balance'],
   'Зачислено':['Qo\'shildi','Added'],'сегодня':['bugun','today'],'Лимит искр на сегодня исчерпан: играй ради рекорда':['Bugungi uchqun limiti tugadi: rekord uchun o\'ynang','Daily spark limit reached: play for the record'],
   'Войди, чтобы искры шли на баланс':['Uchqunlar balansga tushishi uchun kiring','Log in to earn sparks'],
   'Раздавил!':['Ezdi!','Squashed!'],'Снёс!':['Sindirdi!','Smashed!'],'Щит принял удар':['Qalqon zarbani qabul qildi','Shield took the hit'],'Щит спас!':['Qalqon qutqardi!','Shield saved you!'],'лимит ⚡':['limit ⚡','limit ⚡'],'Ай!':['Voy!','Ouch!'],
   'Ракета!':['Raketa!','Rocket!'],'Супер-прыжок!':['Super sakrash!','Super jump!'],'Замедление':['Sekinlashuv','Slow-mo'],'Магнит искр':['Uchqun magniti','Spark magnet'],'Щит':['Qalqon','Shield'],'Искры ×2':['Uchqun ×2','Sparks ×2'],
   'Земля':['Yer','Earth'],'Луна':['Oy','Moon'],'Меркурий':['Merkuriy','Mercury'],'Венера':['Venera','Venus'],'Марс':['Mars','Mars'],'Пояс астероидов':['Asteroidlar belbog\'i','Asteroid belt'],'Юпитер':['Yupiter','Jupiter'],'Сатурн':['Saturn','Saturn'],'Уран':['Uran','Uranus'],'Нептун':['Neptun','Neptune'],'Плутон':['Pluton','Pluto'],'Комета':['Kometa','Comet'],'Туманность':['Tumanlik','Nebula'],'Млечный Путь':['Somon yo\'li','Milky Way'],'Чёрная дыра':['Qora tuynuk','Black hole'],'Дом Искры ✦':['Uchqun uyi ✦','Spark Home ✦'],
   'Обновление…':['Yangilanmoqda…','Updating…']
  };
  const L = s => { if(window.UI_EN) return (TX[s]||[])[1] || s; if(typeof currentLang !== 'undefined' && currentLang === 'uz') return (TX[s]||[])[0] || s; return s; };
  const DATA = () => JSON.parse($('jmpData').textContent);
  /* ---- звуки игры (файлы в assets/audio/jmp-*.mp3) ---- */
  const SFXU = {"jump": "assets/audio/jmp-jump.eb5086ff.mp3", "spring": "assets/audio/jmp-spring.a3a2e636.mp3", "crumble": "assets/audio/jmp-crumble.065584b8.mp3", "ice": "assets/audio/jmp-ice.c77a42fa.mp3", "spark": "assets/audio/jmp-spark.9e806273.mp3", "spark2": "assets/audio/jmp-spark2.bc4394b2.mp3", "rocket": "assets/audio/jmp-rocket.1fa67e90.mp3", "rocketloop": "assets/audio/jmp-rocketloop.3890c023.mp3", "superjump": "assets/audio/jmp-superjump.2c7b1007.mp3", "slowon": "assets/audio/jmp-slowon.b561ca29.mp3", "slowoff": "assets/audio/jmp-slowoff.76fc9e68.mp3", "magnet": "assets/audio/jmp-magnet.d05ec508.mp3", "shieldon": "assets/audio/jmp-shieldon.0f0a2298.mp3", "shieldhit": "assets/audio/jmp-shieldhit.78b2d8aa.mp3", "stomp": "assets/audio/jmp-stomp.3890fe20.mp3", "damage": "assets/audio/jmp-damage.c8cdc101.mp3", "smash": "assets/audio/jmp-smash.ad2c52f3.mp3", "over": "assets/audio/jmp-over.cad31c44.mp3", "save": "assets/audio/jmp-save.21d4b679.mp3", "start": "assets/audio/jmp-start.d3dd8904.mp3"};
  const SFXV = {"jump": 0.45, "spring": 0.7, "crumble": 0.6, "ice": 0.5, "spark": 0.6, "spark2": 0.65, "rocket": 0.8, "rocketloop": 0.5, "superjump": 0.8, "slowon": 0.7, "slowoff": 0.6, "magnet": 0.35, "shieldon": 0.7, "shieldhit": 0.75, "stomp": 0.7, "damage": 0.8, "smash": 0.8, "over": 0.8, "save": 0.75, "start": 0.6};
  const sfxBase = {}, sfxLast = {}, sfxLoop = {};
  function sfxOk(){ try { return !(typeof soundOn !== 'undefined' && !soundOn); } catch(e) { return true; } }
  function snd(n){
    try {
      if(!n || !sfxOk()) return;
      const now = Date.now(); if(sfxLast[n] && now - sfxLast[n] < 70) return; sfxLast[n] = now;
      if(window.lcAudio && lcAudio.play(SFXU[n], SFXV[n] || .8)) return;
      let b = sfxBase[n]; if(!b){ b = sfxBase[n] = new Audio(SFXU[n]); b.preload = 'auto'; }
      const a = b.cloneNode(true); a.volume = SFXV[n] || .8; const pr = a.play(); if(pr && pr.catch) pr.catch(() => {});
    } catch(e) {}
  }
  function loopOn(n, on){
    try {
      let a = sfxLoop[n]; if(on && !sfxOk()) on = false;
      if(on){
        if(a && a.stop && !a.live) a = sfxLoop[n] = null;
        if(!a){ const h = window.lcAudio && lcAudio.loop(SFXU[n], SFXV[n] || .5); if(h){ h.live = 1; sfxLoop[n] = h; return; } a = sfxLoop[n] = new Audio(SFXU[n]); a.loop = true; a.volume = SFXV[n] || .5; }
        if(a.paused){ const pr = a.play(); if(pr && pr.catch) pr.catch(() => {}); }
      }
      else if(a){ if(a.live){ a.stop(); a.live = 0; sfxLoop[n] = null; } else if(!a.paused){ a.pause(); a.currentTime = 0; } }
    } catch(e) {}
  }
  function sfxStop(){ loopOn('rocketloop', false); loopOn('magnet', false); }
  function sfxPreload(){ try { lcAudio.preload(Object.keys(SFXU).map(k => SFXU[k])); } catch(e) {} }
  let IMG = {}, ICI = {}, ready = false, loaded = 0, need = 0;
  let c, x, running = false, inited = false;
  const W = 380, H = 600, DAYCAP = 40, RUNCAP = 30;
  let hero, plats, parts, sparks, pups = [], enemies = [], fx, cam, best = 0, state = 'start', dir = 0, keys = {}, t = 0, shake = 0, runSp = 0, floats = [], mets = [], banner = null, lastPl = -1;
  let LIM = RUNCAP, runId = null, paidToday = 0, serverBest = 0, finRes = null, overAt = 0, guest = false;
  try { best = +localStorage.getItem('lc_jmp_best') || 0; } catch(e) {}
  const PT = {0:{k:'p_gold',off:.12},1:{k:'p_spring',off:.38},2:{k:'p_move',off:.14},3:{k:'p_crumb',off:.1}};
  const PU = [{id:'rocket',ic:'rocket',e:'🚀',c:'#ff7a3a',n:'Ракета!'},{id:'jump',ic:'jump',e:'⬆️',c:'#4fd36b',n:'Супер-прыжок!'},{id:'slow',ic:'hourglass',e:'⏳',c:'#5aaeff',n:'Замедление'},{id:'mag',ic:'magnet',e:'🧲',c:'#ff5a8a',n:'Магнит искр'},{id:'shield',ic:'shield',e:'🛡️',c:'#8a7bff',n:'Щит'},{id:'x2',ic:'x2',e:'✨',c:'#ffd23a',n:'Искры ×2'}];
  const OB = [['earth','Земля',150],['moon','Луна',85],['mercury','Меркурий',75],['venus','Венера',135],['mars','Марс',110],['aster','Пояс астероидов',200],['jupiter','Юпитер',230],['saturn','Сатурн',250],['uranus','Уран',150],['neptune','Нептун',145],['pluto','Плутон',85],['comet','Комета',190],['nebula','Туманность',270],['galaxy','Млечный Путь',210],['hole','Чёрная дыра',210],['star','Дом Искры ✦',170]];
  const STEP = 1500;

  function init(){
    if(inited) return; inited = true; sfxPreload();
    document.body.appendChild($('jmpFull'));
    const d = DATA();
    for(const [k,v] of Object.entries(Object.assign({}, d.src, Object.fromEntries(Object.entries(d.hero).map(([a,b]) => ['h_'+a, b]))))){ need++; const i = new Image(); i.onload = () => loaded++; i.src = v[0]; i.ar = v[2]/v[1]; IMG[k] = i; }
    for(const k in d.ico){ const i = new Image(); i.src = d.ico[k]; ICI[k] = i; }
    c = $('jmpC'); x = c.getContext('2d');
    c.addEventListener('pointerdown', e => { if(state !== 'play'){ if(state === 'over' && Date.now() < overAt) return; start(); } dir = pt(e) < .5 ? -1 : 1; });
    c.addEventListener('pointermove', e => { if(e.buttons || e.pointerType === 'touch') dir = pt(e) < .5 ? -1 : 1; });
    addEventListener('pointerup', () => dir = 0);
    addEventListener('keydown', e => { if(!active()) return; if(e.key === 'ArrowLeft' || e.key === 'ArrowRight' || e.key === ' ') e.preventDefault(); keys[e.key] = 1; if(state !== 'play' && !(state === 'over' && Date.now() < overAt)) start(); });
    addEventListener('keyup', e => keys[e.key] = 0);
    addEventListener('keydown', e => { if(e.key === 'Escape' && running) closeGame(); });
    document.addEventListener('visibilitychange', () => { if(document.hidden && state === 'play') over(); });
    reset();
  }
  const active = () => { const e = $('tab-jumper'); return e && e.classList.contains('active'); };
  function pt(e){ const r = c.getBoundingClientRect(); return (e.clientX - r.left) / r.width; }
  function addP(y, prev){
    const r = Math.random(); let t0 = 0;
    if(r < .08) t0 = 1; else if(r < .24) t0 = 2; else if(r < .34 && !(prev && prev.t == 3)) t0 = 3; else if(r < .46) t0 = 4;
    const p = {x: Math.random()*(W-80), y, w: 76, t: t0, dx: t0 == 2 ? (Math.random() < .5 ? -1 : 1)*1.1 : 0}; plats.push(p);
    if(runSp < LIM && sparks.length < 6 && Math.random() < .4 && t0 != 3) sparks.push({x: p.x + p.w/2 + (Math.random()-.5)*30, y: y - 55 - Math.random()*40});
    else if(Math.random() < .09 && t0 != 3 && pups.length < 2) pups.push({x: p.x + p.w/2, y: y - 60, k: PU[Math.floor(Math.random()*PU.length)]});
    return p;
  }
  function reset(){
    hero = {x: W/2, y: H-120, vx: 0, vy: -12, face: 1, land: 0, py: H-120, sc: 0}; cam = 0; plats = []; parts = []; sparks = []; pups = []; enemies = []; floats = [];
    fx = {rocket:0, slow:0, mag:0, shield:0, x2:0}; runSp = 0;
    plats.push({x: W/2-38, y: H-60, w: 76, t: 0, dx: 0}); let pr = null;
    for(let y = H-150; y > -H; y -= 70) pr = addP(y, pr);
  }
  function spark(px, py, n, sp, col){ for(let i = 0; i < n; i++){ const a = Math.random()*6.28, s = Math.random()*sp; parts.push({x:px, y:py, vx:Math.cos(a)*s, vy:Math.sin(a)*s, l:1, c:col||'#ffd86a'}); } }
  let starting = false;
  async function start(){
    if(starting) return; starting = true;
    lastPl = -1; banner = null; finRes = null; runId = null; guest = (typeof user === 'undefined' || !user);
    LIM = RUNCAP;
    if(!guest){
      try { const r = await rpc('jumper_start'); runId = r.run; paidToday = r.paid; serverBest = r.best; LIM = Math.max(0, Math.min(RUNCAP, DAYCAP - r.paid)); } catch(e) { runId = null; }
    }
    reset(); state = 'play'; starting = false; snd('start');
  }
  async function over(){
    if(state !== 'play') return;
    state = 'over'; sfxStop(); snd('over'); shake = 10; overAt = Date.now() + 700; hero.sc = hero.sc || 0;
    if(hero.sc > best){ best = hero.sc; try { localStorage.setItem('lc_jmp_best', best); } catch(e) {} }
    finRes = null;
    if(runId){
      try {
        const r = await rpc('jumper_finish', {p_run: runId, p_score: hero.sc, p_sparks: runSp});
        finRes = r; paidToday = r.today; serverBest = r.best; try { window.__funClaim && window.__funClaim(); } catch(e) {}
        if(typeof points !== 'undefined'){ points = r.points; try { syncUI(); } catch(e) {} }
        if(r.paid > 0){ try { playSound('win'); } catch(e) {} }
        refreshInfo(); loadTop();
      } catch(e) { finRes = {err: 1, paid: 0}; }
      runId = null;
    }
  }
  function ts(){ return fx.slow > 0 ? .55 : 1; }
  function step(){
    if(!running) return;
    t++;
    if(state === 'play'){
      const tsv = ts();
      const inp = (keys.ArrowLeft ? -1 : 0) + (keys.ArrowRight ? 1 : 0) || dir;
      hero.vx += (inp*5 - hero.vx) * (hero.ice ? .04 : .18) * tsv; hero.x += hero.vx * tsv;
      if(hero.x < -20) hero.x = W+20; if(hero.x > W+20) hero.x = -20;
      if(inp) hero.face = inp;
      hero.py = hero.y;
      if(fx.rocket > 0){ fx.rocket--; hero.vy = -15; hero.y += hero.vy; spark(hero.x, hero.y+10, 3, 2.5, '#ff9a3a'); if(fx.rocket == 0) hero.vy = -8; }
      else { hero.vy += .42*tsv; hero.y += hero.vy*tsv; }
      for(const k of ['slow','mag','x2']) if(fx[k] > 0){ fx[k]--; if(fx[k] == 0 && k == 'slow') snd('slowoff'); }
      loopOn('rocketloop', fx.rocket > 0); loopOn('magnet', fx.mag > 0);
      if(hero.hurt > 0) hero.hurt--;
      if(fx.rocket <= 0 && hero.vy > 0) for(const p of plats){
        if(p.gone || p.fall || p.cr) continue;
        if(hero.x > p.x-8 && hero.x < p.x+p.w+8 && hero.y > p.y-6 && hero.py <= p.y+4){
          if(p.t == 3) p.cr = 7;
          snd(p.t == 1 ? 'spring' : p.t == 4 ? 'ice' : 'jump'); hero.ice = p.t == 4; hero.vy = p.t == 1 ? -17 : -12; hero.land = 10; shake = p.t == 1 ? 6 : 0;
          spark(hero.x, p.y, p.t == 1 ? 22 : 10, 3.5, p.t == 1 ? '#9ab0ff' : '#ffd86a'); if(p.t == 1) p.pulse = 12; break;
        }
      }
      for(const p of plats){
        if(p.cr > 0){ p.cr--; if(p.cr == 0){ p.fall = 1; snd('crumble'); spark(p.x+p.w/2, p.y, 18, 3, '#cfe8ff'); shake = 4; } }
        if(p.dx){ p.x += p.dx*tsv; if(p.x < 4 || p.x+p.w > W-4) p.dx *= -1; }
        if(p.fall){ p.y += p.fall; p.fall += .6; }
      }
      for(let i = pups.length-1; i >= 0; i--){
        const u = pups[i];
        if(Math.hypot(u.x-hero.x, u.y-(hero.y-30)) < 34){
          pups.splice(i,1); const k = u.k.id; spark(u.x, u.y, 18, 4, u.k.c); floats.push({x:u.x, y:u.y, l:1.6, t:L(u.k.n)}); shake = 3;
          if(k == 'rocket') fx.rocket = 100; else if(k == 'jump'){ hero.vy = -24; hero.land = 0; } else if(k == 'slow') fx.slow = 420; else if(k == 'mag') fx.mag = 480; else if(k == 'x2') fx.x2 = 600; else fx.shield = 1;
          snd(({rocket:'rocket', jump:'superjump', slow:'slowon', x2:'spark2', shield:'shieldon'})[k]);
        } else if(u.y > cam+H+40) pups.splice(i,1);
      }
      for(let i = sparks.length-1; i >= 0; i--){
        const s = sparks[i];
        if(fx.mag > 0){ const dx = hero.x-s.x, dy = hero.y-30-s.y, d = Math.hypot(dx,dy); if(d < 170){ s.x += dx/d*5; s.y += dy/d*5; } }
        if(Math.hypot(s.x-hero.x, s.y-(hero.y-30)) < 30 && runSp < LIM){
          const inc = Math.min(fx.x2 > 0 ? 2 : 1, LIM-runSp); runSp += inc; sparks.splice(i,1); snd(fx.x2 > 0 ? 'spark2' : 'spark'); spark(s.x, s.y, 14, 3.5, '#ffe9a0');
          floats.push({x:s.x, y:s.y, l:1, t: runSp >= LIM ? L('лимит ⚡') : '+'+inc+' ⚡'});
        } else if(s.y > cam+H+40) sparks.splice(i,1);
      }
      if(hero.land > 0) hero.land--;
      if(hero.sc > 40 && Math.random() < .004 + Math.min(hero.sc, 3000)/600000) enemies.push({x:30+Math.random()*(W-60), y:cam-30, vx:(Math.random()-.5)*1.6, vy:1.6+Math.random()*1.2, r:0, v:Math.floor(Math.random()*3)});
      for(let i = enemies.length-1; i >= 0; i--){
        const e = enemies[i]; e.x += e.vx*tsv; e.y += e.vy*tsv; e.r += .05*tsv;
        const d = Math.hypot(e.x-hero.x, e.y-(hero.y-30));
        if(d < 30 && !(hero.hurt > 0)){
          if(fx.rocket > 0){ enemies.splice(i,1); spark(e.x, e.y, 20, 4, '#ff9a3a'); floats.push({x:e.x, y:e.y, l:1.2, t:L('Снёс!')}); snd('smash'); continue; }
          if(hero.vy > 1 && hero.y-30 < e.y){ enemies.splice(i,1); hero.vy = -13; spark(e.x, e.y, 22, 4, '#ff9a3a'); floats.push({x:e.x, y:e.y, l:1.2, t:L('Раздавил!')}); snd('stomp'); continue; }
          enemies.splice(i,1); spark(e.x, e.y, 20, 4, '#ff6a3a'); shake = 8;
          if(fx.shield){ fx.shield = 0; snd('shieldhit'); floats.push({x:hero.x, y:hero.y-40, l:1.4, t:L('Щит принял удар')}); }
          else { snd('damage'); const lost = Math.min(3, runSp); runSp -= lost; hero.vy = 6; hero.hurt = 50; floats.push({x:hero.x, y:hero.y-40, l:1.4, t: lost ? '-'+lost+' ⚡' : L('Ай!')}); }
          continue;
        }
        if(e.y > cam+H+60) enemies.splice(i,1);
      }
      if(hero.y < cam+H*.4) cam = hero.y - H*.4;
      plats = plats.filter(p => p.y < cam+H+40);
      let top = plats.length ? Math.min(...plats.map(p => p.y)) : cam+H;
      while(top > cam-80){ top -= 60 + Math.random()*30 + Math.min(cam/-400, 25); addP(top, null); }
      hero.sc = Math.max(0, Math.round(-cam/10)); if(hero.sc > best) best = hero.sc;
      if(t % 2 == 0) spark(hero.x-hero.face*4, hero.y+10, 1, .8, '#ffcf5a');
      if(hero.y > cam+H+60){
        if(fx.shield){ fx.shield = 0; hero.y = cam+H-40; hero.vy = -20; shake = 8; spark(hero.x, hero.y, 26, 4, '#8a7bff'); floats.push({x:hero.x, y:hero.y-40, l:1.5, t:L('Щит спас!')}); snd('save'); }
        else over();
      }
    }
    for(const p of parts){ p.x += p.vx; p.y += p.vy; p.vy += .06; p.l -= .035; }
    parts = parts.filter(p => p.l > 0); for(const f of floats){ f.y -= .7; f.l -= .02; } floats = floats.filter(f => f.l > 0);
    draw();
    requestAnimationFrame(step);
  }
  function planets(){
    const h = -cam, i0 = Math.max(0, Math.floor((h-500)/STEP)-2);
    for(let i = i0; i < i0+7; i++){
      const o = OB[i % OB.length], im = IMG[o[0]]; if(!im || !im.complete) continue;
      const sy = H*.3 + (i*STEP+500-h)*.5; if(sy < -200 || sy > H+200) continue;
      const w = o[2], hh = w*im.ar, px = (i%2 ? W*.72 : W*.28) + Math.sin(t*.01+i)*4, py = sy + Math.sin(t*.015+i)*4;
      x.save(); x.shadowColor = 'rgba(255,210,120,.35)'; x.shadowBlur = 24; x.drawImage(im, px-w/2, py-hh/2, w, hh); x.restore();
      if(i > lastPl && sy > H*.2 && sy < H*.6 && state == 'play'){ lastPl = i; banner = {t:120, n:o[1]}; }
    }
  }
  function metStep(){
    if(Math.random() < .012) mets.push({x:Math.random()*W*1.2, y:-20, vx:-(2+Math.random()*3), vy:3+Math.random()*3, big:Math.random() < .3});
    for(const m of mets){ m.x += m.vx; m.y += m.vy; } mets = mets.filter(m => m.y < H+60 && m.x > -80);
  }
  function drawMets(){
    for(const m of mets){
      const Ln = m.big ? 110 : 60, a = Math.atan2(m.vy, m.vx); x.save(); x.translate(m.x, m.y); x.rotate(a);
      const g = x.createLinearGradient(0,0,Ln,0); g.addColorStop(0, m.big ? 'rgba(255,140,40,.95)' : 'rgba(255,255,255,.95)'); g.addColorStop(1, 'rgba(255,100,20,0)');
      x.fillStyle = g; x.beginPath(); x.moveTo(0,0); x.lineTo(Ln, -(m.big?7:3)); x.lineTo(Ln, m.big?7:3); x.closePath(); x.fill();
      x.shadowColor = m.big ? '#ff8a2a' : '#fff'; x.shadowBlur = m.big ? 22 : 10; x.fillStyle = m.big ? '#ffd29a' : '#fff'; x.beginPath(); x.arc(0,0,m.big?7:3,0,6.28); x.fill(); x.restore();
    }
  }
  function bolt(px, py, sz){ const im = ICI.bolt; if(im && im.complete && im.naturalWidth) x.drawImage(im, px-sz/2, py-sz/2, sz, sz); else { x.fillStyle = '#ffe9a0'; x.fillRect(px-3, py-6, 6, 12); } }
  function drawSpark(px, py){ const s = 1 + Math.sin(t*.12+px)*.1; x.save(); x.shadowColor = '#ffd86a'; x.shadowBlur = 18; bolt(px, py, 30*s); x.restore(); }
  function drawX2(px, py, sz){ bolt(px-sz*.12, py+sz*.05, sz*.85); bolt(px+sz*.3, py-sz*.25, sz*.55); }
  function draw(){
    x.save(); if(shake > 0){ x.translate((Math.random()-.5)*shake, (Math.random()-.5)*shake); shake *= .85; if(shake < .5) shake = 0; }
    const g = x.createLinearGradient(0,0,0,H); g.addColorStop(0,'#10134a'); g.addColorStop(1,'#1d1b5e'); x.fillStyle = g; x.fillRect(-10,-10,W+20,H+20);
    for(let i = 0; i < 40; i++){ const sx = (i*97)%W, sy = ((i*53) - cam*.15*(1+i%3*.3) + t*.02)%H; x.fillStyle = 'rgba(255,230,160,'+(.2+(i%4)*.1)+')'; x.fillRect(sx, (sy+H)%H, 2, 2); }
    planets(); metStep(); drawMets();
    x.translate(0, -cam);
    for(const p of plats){
      if(p.t == 4){
        const im = IMG.p_ice;
        if(im && im.complete){ const w = 96, hh = w*im.ar; x.drawImage(im, p.x+p.w/2-w/2, p.y-hh*.1, w, hh); }
        continue;
      }
      const d = PT[p.t], im = IMG[d.k]; if(!im || !im.complete) continue;
      const w = p.t == 1 ? 92 : 90, hh = w*im.ar, pu = p.pulse ? (p.pulse--, 3) : 0;
      x.save(); if(p.fall){ x.globalAlpha = Math.max(0, 1-p.fall/14); x.translate(p.x+p.w/2, p.y); x.rotate(p.fall*.03); x.translate(-(p.x+p.w/2), -p.y); }
      x.drawImage(im, p.x+p.w/2-w/2, p.y-hh*d.off-pu, w, hh); x.restore();
    }
    for(const e of enemies){
      const im = IMG['met'+e.v]; if(!im || !im.complete) continue; const w = 88, hh = w*im.ar;
      x.save(); x.translate(e.x, e.y); x.rotate(Math.atan2(-e.vy, -e.vx) + Math.PI/4); x.shadowColor = '#ff6a2a'; x.shadowBlur = 16; x.drawImage(im, -w*.38, -hh*.62, w, hh); x.restore();
    }
    for(const s of sparks) drawSpark(s.x, s.y);
    for(const u of pups){
      const yy = u.y + Math.sin(t*.08+u.x)*4; x.save(); x.shadowColor = u.k.c; x.shadowBlur = 20;
      const g2 = x.createRadialGradient(u.x-4, yy-4, 2, u.x, yy, 17); g2.addColorStop(0,'#fff'); g2.addColorStop(.35,u.k.c); g2.addColorStop(1,'rgba(10,10,40,.9)'); x.fillStyle = g2; x.beginPath(); x.arc(u.x, yy, 17, 0, 6.28); x.fill(); x.shadowBlur = 0;
      const ii = u.k.ic && ICI[u.k.ic];
      if(u.k.id == 'x2') drawX2(u.x, yy, 30);
      else if(ii && ii.complete && ii.naturalWidth){ const ar = ii.naturalHeight/ii.naturalWidth, hh2 = Math.min(30, 26*Math.max(1,ar)), ww2 = hh2/ar; x.drawImage(ii, u.x-ww2/2, yy-hh2/2, ww2, hh2); }
      else { x.font = '17px system-ui'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(u.k.e, u.x, yy+1); }
      x.restore();
    }
    for(const p of parts){ x.globalAlpha = Math.max(0, p.l); x.fillStyle = p.c; x.fillRect(p.x, p.y, 3, 3); } x.globalAlpha = 1;
    for(const f of floats){ x.globalAlpha = Math.max(0, f.l); x.fillStyle = '#ffe9a0'; x.font = 'bold 14px system-ui'; x.textAlign = 'center'; x.fillText(f.t, f.x, f.y); } x.globalAlpha = 1;
    if(loaded >= need){
      let k = hero.vy < -1.5 ? 'jump' : hero.vy > 2 ? 'fall' : 'stand'; if(hero.land > 0) k = 'stand';
      const im = IMG['h_'+k]; let hh = 84, sx = 1, sy = 1;
      if(hero.land > 0){ const q = hero.land/10; sy = 1-.28*q; sx = 1+.22*q; }
      else if(hero.vy < -1.5){ const q = Math.min(1, -hero.vy/14); sy = 1+.14*q; sx = 1-.08*q; }
      else if(hero.vy > 2){ const q = Math.min(1, hero.vy/12); sy = 1-.04*q; sx = 1+.06*q; }
      const w = hh/im.ar;
      x.save(); if(hero.hurt > 0 && t%6 < 3) x.globalAlpha = .4; x.translate(hero.x, hero.y+8); x.rotate(hero.vx*.03); x.scale(hero.face*sx, sy);
      x.shadowColor = 'rgba(255,200,80,.7)'; x.shadowBlur = 14;
      if(fx.shield){ x.strokeStyle = 'rgba(150,130,255,.8)'; x.lineWidth = 3; x.shadowColor = '#8a7bff'; x.shadowBlur = 18; x.beginPath(); x.arc(0, -hh/2, hh*.62, 0, 6.28); x.stroke(); x.shadowBlur = 0; }
      x.drawImage(im, -w/2, -hh, w, hh); x.restore();
    }
    x.restore();
    if(fx.slow > 0){ x.fillStyle = 'rgba(80,150,255,.10)'; x.fillRect(0,0,W,H); }
    if(banner && banner.t > 0){ banner.t--; x.globalAlpha = Math.min(1, banner.t/30); x.fillStyle = '#ffd86a'; x.font = 'bold 22px system-ui'; x.textAlign = 'center'; x.fillText(L(banner.n), W/2, 100); x.globalAlpha = 1; }
    const bal = (typeof points !== 'undefined') ? points : 0;
    x.fillStyle = '#f5e6b0'; x.textAlign = 'left'; x.font = 'bold 22px system-ui'; x.fillText(hero.sc || 0, 14, 32); x.font = '12px system-ui'; x.globalAlpha = .7; x.fillText(L('рекорд')+' '+Math.max(best, serverBest), 14, 50); x.globalAlpha = 1;
    x.textAlign = 'right'; x.font = 'bold 16px system-ui'; x.fillStyle = '#ffe9a0'; x.fillText('⚡ '+runSp+' / '+LIM, W-14, 30);
    if(!guest){ x.font = '12px system-ui'; x.fillStyle = '#f5e6b0'; x.globalAlpha = .8; x.fillText(L('баланс')+' '+bal, W-14, 50); x.globalAlpha = 1; }
    x.textAlign = 'left'; x.textBaseline = 'alphabetic';
    { let hx = 14; const HI = {rocket:'rocket', slow:'hourglass', shield:'shield', x2:'x2', mag:'magnet'};
      for(const [k, mx, e] of [['rocket',100,'🚀'],['slow',420,'⏳'],['mag',480,'🧲'],['x2',600,'✨'],['shield',1,'🛡️']]){
        if(fx[k] > 0){
          const ii = ICI[HI[k]];
          if(k == 'x2') drawX2(hx+11, H-25, 24); else if(ii && ii.complete && ii.naturalWidth) x.drawImage(ii, hx, H-36, 22, 22); else { x.font = '16px system-ui'; x.fillText(e, hx, H-16); }
          x.fillStyle = 'rgba(255,255,255,.5)'; x.fillRect(hx, H-10, 24*Math.min(1, fx[k]/mx), 3); x.fillStyle = '#ffe9a0'; hx += 34;
        }
      } }
    x.textAlign = 'center';
    if(state != 'play'){
      x.fillStyle = 'rgba(8,10,40,.66)'; x.fillRect(0,0,W,H); x.fillStyle = '#ffd86a'; x.font = 'bold 26px system-ui';
      x.fillText(state == 'start' ? L('Искрамэн') : L('Упал!'), W/2, H/2-34); x.fillStyle = '#f5e6b0'; x.font = '15px system-ui';
      let y = H/2 - 4;
      if(state == 'over'){
        x.fillText(L('Счёт')+' '+(hero.sc||0)+'  ·  '+L('собрано')+' ⚡ '+runSp, W/2, y); y += 24;
        if(guest){ x.fillStyle = '#ffd86a'; x.fillText(L('Войди, чтобы искры шли на баланс'), W/2, y); y += 24; }
        else if(runSp > 0 && !finRes){ x.fillText(L('Обновление…'), W/2, y); y += 24; }
        else if(finRes && finRes.paid > 0){ x.fillStyle = '#ffd86a'; x.fillText(L('Зачислено')+' +'+finRes.paid+' ⚡  ('+L('сегодня')+' '+finRes.today+'/'+DAYCAP+')', W/2, y); y += 24; }
        else if(LIM <= 0 || (finRes && runSp > 0 && finRes.paid == 0)){ x.fillStyle = '#9fb3ff'; x.font = '13px system-ui'; x.fillText(L('Лимит искр на сегодня исчерпан: играй ради рекорда'), W/2, y); y += 24; }
      }
      x.fillStyle = '#f5e6b0'; x.font = '15px system-ui'; x.fillText(state == 'start' ? L('Коснись, чтобы начать') : L('Коснись ещё раз'), W/2, y+8);
    }
  }

  // ---------- интерфейс вокруг игры ----------
  async function refreshInfo(){
    const el = $('jmpInfo'); if(!el) return;
    const uz = typeof currentLang !== 'undefined' && currentLang === 'uz', en = !!window.UI_EN;
    const wToday = en ? 'Today' : uz ? 'Bugun' : 'Сегодня', wBest = en ? 'Best' : uz ? 'Rekord' : 'Рекорд';
    if(typeof user === 'undefined' || !user){ el.innerHTML = wBest + ': <b>' + best + '</b>'; return; }
    try { const s = await rpc('jumper_status'); paidToday = s.paid; serverBest = s.best; el.innerHTML = '⚡ ' + wToday + ': <b>' + s.paid + '</b> / ' + s.cap + ' &nbsp;·&nbsp; ' + wBest + ': <b>' + Math.max(s.best, best) + '</b>'; } catch(e) {}
  }
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]));
  async function loadTop(){
    const box = $('jmpTop'); if(!box) return;
    if(typeof user === 'undefined' || !user){ box.innerHTML = ''; return; }
    try {
      const r = await rpc('jumper_top'); const top = r.top || [];
      if(!top.length){ box.innerHTML = ''; return; }
      box.innerHTML = '<h4 style="margin:0 0 8px;color:#f6dc9a">' + (window.UI_EN ? 'Top of the week' : (typeof currentLang !== 'undefined' && currentLang === 'uz' ? 'Hafta eng yaxshilari' : 'Лучшие недели')) + '</h4>' +
        top.map(t => '<div class="jmp-row' + (t.me ? ' me' : '') + '"><span class="jmp-pos">' + t.pos + '</span><span class="jmp-nm">' + esc(t.name) + '</span><b>' + t.score + '</b></div>').join('') +
        (r.me && r.me.pos > 10 ? '<div class="jmp-row me"><span class="jmp-pos">' + r.me.pos + '</span><span class="jmp-nm">' + (window.UI_EN ? 'You' : 'Вы') + '</span><b>' + r.me.score + '</b></div>' : '');
    } catch(e) { box.innerHTML = ''; }
  }
  function enter(){ try { const im = $('jmpCoverImg'); if(im && !im.src) im.src = DATA().cover[0]; } catch(e) {} try { document.querySelectorAll('.jmp-stars').forEach(i => { if(!i.src) i.src = DATA().ico.x2; }); } catch(e) {} refreshInfo(); loadTop(); }
  function openGame(){
    init(); const f = $('jmpFull'); f.style.display = 'flex'; document.documentElement.style.overflow = 'hidden'; document.body.style.overflow = 'hidden';
    state = 'start'; reset(); if(!running){ running = true; requestAnimationFrame(step); }
  }
  function closeGame(){
    if(state === 'play') over(); running = false; sfxStop();
    const f = $('jmpFull'); if(f) f.style.display = 'none'; document.documentElement.style.overflow = ''; document.body.style.overflow = '';
    refreshInfo(); loadTop();
  }
  function leave(){ closeGame(); }
  { const _st = switchTab; switchTab = function(tb){ if(tb !== 'jumper' && running) leave(); _st(tb); if(tb === 'jumper') enter(); }; }
  window.openJumper = () => switchTab('jumper'); window.jumperPlay = openGame; window.jumperClose = closeGame;
})();

