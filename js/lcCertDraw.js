// ===================== «Сертификат дисциплины»: рисование на canvas =====================
// Используется на главной (js/lcCert.js) и на странице проверки /sertifikat/. Картинки и шрифты грузятся только при показе.
// lcCertDraw.draw({ t, name, title, d, p, on, no, code }, { lang, scale, preview }) → Promise<canvas>
window.lcCertDraw = (function(){
  const F = {"b": "b.a5a8c783.webp", "b-th": "b-th.054b7018.webp", "s": "s.8e3413b3.webp", "s-th": "s-th.07cb7001.webp", "g": "g.68646536.webp", "g-th": "g-th.2fbdef53.webp", "k": "k.48cabad6.webp", "k-th": "k-th.9962f485.webp", "pfL": "pfL.9401d021.woff2", "pfC": "pfC.0f681c34.woff2", "gvL": "gvL.51c0e8c2.woff2", "gvC": "gvC.cd8bff7a.woff2", "cgL": "cgL.bf1e09fb.woff2", "cgC": "cgC.e63a7b59.woff2", "m5L": "m5L.f96e8aab.woff2", "m5C": "m5C.69660091.woff2", "m7L": "m7L.1c0792ac.woff2", "m7C": "m7C.1775f046.woff2", "qr": "qr.fbb6b69b.js"}, DIR = '/assets/cert/', W = 864, H = 1152;
  const C = { b: ['#ffe3c4', '#d99a68', '#a8683c', '#4a2511', 1045], s: ['#ffffff', '#c9d2de', '#8d99a8', '#3b424c', 1050],
              g: ['#fff3c4', '#ecc25a', '#b8862b', '#5a3c08', 1031], k: ['#fff3c4', '#e5b84e', '#a87a24', '#543806', 1028] };
  const dRu = (n, a) => { const x = n % 10, y = n % 100; return a[(x === 1 && y !== 11) ? 0 : (x >= 2 && x <= 4 && (y < 12 || y > 14)) ? 1 : 2]; };
  const T = {
    ru: { h: 'СЕРТИФИКАТ', h2: 'ДИСЦИПЛИНЫ', to: 'Награждается', for: 'за полное прохождение челленджа', neutral: 'Личная победа', you: 'Твоё имя', lv: { b: 'БРОНЗОВЫЙ УРОВЕНЬ', s: 'СЕРЕБРЯНЫЙ УРОВЕНЬ', g: 'ЗОЛОТОЙ УРОВЕНЬ', k: 'ЧЁРНЫЙ УРОВЕНЬ · ВЫСШИЙ' },
          line: n => n + ' ' + dRu(n, ['день', 'дня', 'дней']) + ', ' + n + ' ' + dRu(n, ['отчёт', 'отчёта', 'отчётов']) + ' из ' + n, all: n => 'Все 3 этапа, ' + n + ' ' + dRu(n, ['день', 'дня', 'дней']), day: n => dRu(n, ['ДЕНЬ', 'ДНЯ', 'ДНЕЙ']), date: 'Дата', chk: 'Проверить', pf: ['БЕЗ ЕДИНОГО', 'ПРОПУСКА'] },
    uz: { h: 'SERTIFIKAT', h2: 'INTIZOM', to: 'Taqdim etiladi', for: "chellenjni to'liq yakunlagani uchun", neutral: "Shaxsiy g'alaba", you: 'Ismingiz', lv: { b: 'BRONZA DARAJA', s: 'KUMUSH DARAJA', g: 'OLTIN DARAJA', k: 'QORA DARAJA · ENG YUQORI' },
          line: n => n + ' kun, ' + n + ' ta hisobot', all: n => 'Barcha 3 bosqich, ' + n + ' kun', day: () => 'KUN', date: 'Sana', chk: 'Tekshirish', pf: ['BIROR KUN', 'QOLDIRMAY'] },
    en: { h: 'CERTIFICATE', h2: 'OF DISCIPLINE', to: 'Awarded to', for: 'for completing the challenge', neutral: 'A personal victory', you: 'Your name', lv: { b: 'BRONZE LEVEL', s: 'SILVER LEVEL', g: 'GOLD LEVEL', k: 'BLACK LEVEL · HIGHEST' },
          line: n => n + ' days, ' + n + ' of ' + n + ' reports', all: n => 'All 3 stages, ' + n + ' days', day: () => 'DAYS', date: 'Date', chk: 'Verify', pf: ['WITHOUT', 'A MISS'] }
  };
  const tier = d => d >= 30 ? 'g' : d >= 21 ? 's' : 'b';
  let fontsP = null; const imgs = {};
  function fonts(){
    if(fontsP) return fontsP;
    const defs = [['LCpf', 'pf', '700'], ['LCgv', 'gv', '400'], ['LCcg', 'cg', '600'], ['LCm', 'm5', '500'], ['LCm', 'm7', '700']], cyr = 'U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116', all = [];
    defs.forEach(([fam, k, w]) => { [['L', 'U+0000-00FF,U+0131,U+0152-0153,U+2000-206F'], ['C', cyr]].forEach(([s, r]) => { try { const f = new FontFace(fam, 'url(' + DIR + F[k + s] + ')', { weight: w, unicodeRange: r }); document.fonts.add(f); all.push(f.load()); } catch(e) {} }); });
    return fontsP = Promise.all(all).catch(() => { fontsP = null; });
  }
  function img(src){ return imgs[src] || (imgs[src] = new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => { delete imgs[src]; no(new Error('cert_img')); }; i.src = src; })); }
  let qrP = null;
  function qr(){ if(window.qrcode) return Promise.resolve(); return qrP || (qrP = new Promise((ok, no) => { const s = document.createElement('script'); s.src = DIR + F.qr; s.onload = ok; s.onerror = () => { qrP = null; no(new Error('cert_qr')); }; document.head.appendChild(s); })); }
  function spaced(x, s, cx, y, sp){ const a = Array.from(s), w = a.reduce((n, c) => n + x.measureText(c).width + sp, -sp); let p = cx - w / 2; x.textAlign = 'left'; a.forEach(c => { x.fillText(c, p, y); p += x.measureText(c).width + sp; }); x.textAlign = 'center'; }
  function fit(x, font, s, size, max, min){ do { x.font = font.replace('$', size); if(x.measureText(s).width <= max) break; size -= 1; } while(size > min); return size; }
  function lines(x, s, max){ const out = []; let c = ''; s.split(/\s+/).forEach(w => { const t = c ? c + ' ' + w : w; if(c && x.measureText(t).width > max) { out.push(c); c = w; } else c = t; }); if(c) out.push(c); return out; }
  function grad(x, c, a, b){ const g = x.createLinearGradient(0, a, 0, b); g.addColorStop(0, c[0]); g.addColorStop(.55, c[1]); g.addColorStop(1, c[2]); return g; }
  function arc(x, s, cx, cy, r, mid, flip){ const a = Array.from(s), ws = a.map(c => x.measureText(c).width + 1.6), tot = ws.reduce((p, c) => p + c, 0) / r, d = flip ? -1 : 1; let ang = mid - d * tot / 2;
    a.forEach((c, i) => { ang += d * ws[i] / r / 2; x.save(); x.translate(cx + Math.cos(ang) * r, cy + Math.sin(ang) * r); x.rotate(ang + d * Math.PI / 2); x.fillText(c, 0, 0); x.restore(); ang += d * ws[i] / r / 2; }); }
  async function draw(c, o){
    o = o || {}; const t = T[o.lang] || T.ru, S = o.scale || 1.5, col = C[c.t] || C.b, m = col[1];
    const [bg] = await Promise.all([img(DIR + F[c.t]), fonts(), c.code && !o.preview ? qr() : 0]);
    const cv = document.createElement('canvas'); cv.width = W * S; cv.height = H * S; const x = cv.getContext('2d'); x.scale(S, S); x.imageSmoothingQuality = 'high'; x.drawImage(bg, 0, 0, W, H);
    const M = 432; x.textAlign = 'center'; x.textBaseline = 'alphabetic';
    x.font = '700 25px LCm, sans-serif'; { const a = x.measureText('Life').width, b = x.measureText('Change').width, l = M - (a + b) / 2; x.textAlign = 'left'; x.fillStyle = '#fff'; x.fillText('Life', l, 311); x.fillStyle = m; x.fillText('Change', l + a, 311); x.textAlign = 'center'; }
    const UZ = o.lang === 'uz', small = () => { x.fillStyle = m; x.font = '500 19px LCm, sans-serif'; };
    const big = y => { x.fillStyle = grad(x, col, y - 50, y); x.font = '700 67px LCpf, serif'; let sp = 4; if(x.measureText(t.h).width > 560) x.font = '700 60px LCpf, serif'; spaced(x, t.h, M, y, sp); };
    if(UZ) { small(); spaced(x, t.h2, M, 345, 11); big(410); } else { big(388); small(); spaced(x, t.h2, M, 424, o.lang === 'en' ? 9 : 11); }
    { const y = 459; [[M - 166, M - 16], [M + 166, M + 16]].forEach(p => { const g = x.createLinearGradient(p[0], 0, p[1], 0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, m); x.strokeStyle = g; x.lineWidth = 1; x.beginPath(); x.moveTo(p[0], y); x.lineTo(p[1], y); x.stroke(); }); x.save(); x.translate(M, y); x.rotate(Math.PI / 4); x.fillStyle = m; x.fillRect(-4.5, -4.5, 9, 9); x.restore(); }
    x.fillStyle = '#d5d9e2'; x.font = '600 25px LCcg, serif'; x.fillText(t.to, M, 501); x.fillText(t.for, M, 638);
    const nm = String(c.name || t.you).replace(/[’‘ʻʼ`]/g, "'");
    // в рукописном шрифте нет узбекских букв ў қ ғ ҳ: такое имя рисуем шрифтом с засечками
    const F2 = /[ўқғҳЎҚҒҲ]/.test(nm) ? 'italic 700 $px "Times New Roman", Georgia, serif' : '400 $px LCgv, cursive';
    const ns = fit(x, F2, nm, /Times/.test(F2) ? 52 : 78, 590, 26); x.fillStyle = grad(x, col, 515, 590); x.fillText(nm, M, 583 - Math.max(0, 66 - ns) * .3);
    const ttl = '«' + (c.title || t.neutral) + '»'; x.fillStyle = '#fff'; let z = 40; x.font = '700 40px LCpf, serif'; let ls = [ttl];
    if(x.measureText(ttl).width > 590) { z = 30; x.font = '700 30px LCpf, serif'; ls = lines(x, ttl, 590); while(ls.length > 2 && z > 18) { z--; x.font = '700 ' + z + 'px LCpf, serif'; ls = lines(x, ttl, 590); } }
    ls.forEach((l, i) => x.fillText(l, M, (ls.length > 1 ? 676 + i * (z + 6) : 691)));
    x.fillStyle = m; x.font = '500 18px LCm, sans-serif'; x.fillText(c.t === 'k' ? t.all(c.d) : t.line(c.d), M, 742);
    { x.font = '700 14px LCm, sans-serif'; const a = Array.from(t.lv[c.t]), w = a.reduce((n, q) => n + x.measureText(q).width + 2.5, -2.5) + 48; x.strokeStyle = m; x.lineWidth = 1; x.beginPath(); x.roundRect ? x.roundRect(M - w / 2, 766, w, 34, 17) : x.rect(M - w / 2, 766, w, 34); x.stroke(); x.fillStyle = col[0]; spaced(x, t.lv[c.t], M, 788, 2.5); }
    if(!o.preview) {
      if(c.on) { x.fillStyle = '#fff'; x.font = '500 19px LCm, sans-serif'; x.fillText(String(c.on).split('-').reverse().join('.'), 217, 856); x.strokeStyle = m; x.beginPath(); x.moveTo(137, 868); x.lineTo(297, 868); x.stroke(); x.fillStyle = m; x.font = '500 13px LCm, sans-serif'; x.fillText(t.date, 217, 887);
        if(c.no) { x.fillStyle = '#cfd4de'; x.fillText('№ LC-' + String(c.no).padStart(6, '0'), 217, 909); } }
      if(c.code) { const q = window.qrcode(0, 'M'); q.addData('https://lifechange.uz/sertifikat/?c=' + c.code); q.make(); const n = q.getModuleCount(), B = 112, pad = 9, L = 647 - B / 2, Y = 812, u = (B - pad * 2) / n; x.fillStyle = col[0]; x.beginPath(); x.roundRect ? x.roundRect(L, Y, B, B, 8) : x.rect(L, Y, B, B); x.fill(); x.fillStyle = '#14110d';
        for(let r = 0; r < n; r++) for(let k = 0; k < n; k++) if(q.isDark(r, k)) { const x0 = Math.round((L + pad + k * u) * S) / S, x1 = Math.round((L + pad + (k + 1) * u) * S) / S, y0 = Math.round((Y + pad + r * u) * S) / S, y1 = Math.round((Y + pad + (r + 1) * u) * S) / S; x.fillRect(x0, y0, x1 - x0, y1 - y0); }
        x.fillStyle = m; x.font = '500 13px LCm, sans-serif'; x.fillText(t.chk, 647, 943); }
      if(c.p) { const cy = 868, r = 47; x.save(); x.strokeStyle = m; x.lineWidth = 2; x.beginPath(); x.arc(M, cy, r, 0, 7); x.stroke(); x.lineWidth = 1; x.beginPath(); x.arc(M, cy, r - 17, 0, 7); x.stroke(); x.fillStyle = col[0]; x.font = '700 9.5px LCm, sans-serif'; x.textBaseline = 'middle'; arc(x, t.pf[0], M, cy, r - 8.5, -Math.PI / 2, false); arc(x, t.pf[1], M, cy, r - 8.5, Math.PI / 2, true);
        x.fillStyle = grad(x, col, cy - 18, cy + 18); x.beginPath(); for(let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? 8 : 19; x.lineTo(M + Math.cos(a) * q, cy + Math.sin(a) * q); } x.closePath(); x.fill(); x.restore(); }
    }
    { const y = col[4]; x.save(); x.shadowColor = 'rgba(255,255,255,.35)'; x.shadowOffsetY = S; x.fillStyle = col[3]; x.font = '700 38px LCm, sans-serif'; x.fillText(String(c.d), M, y - 14); x.font = '700 12px LCm, sans-serif'; spaced(x, t.day(c.d), M, y + 6, 2); x.restore(); }
    return cv;
  }
  return { draw, tier, thumb: t => DIR + F[t + '-th'], T };
})();
