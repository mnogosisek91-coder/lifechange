/* LifeChange · Гороскоп — расчёты (знак, асцендент, Луна, планеты, восточный год, дерево).
   Нужна библиотека astronomy-engine (глобальный Astronomy). Работает и в браузере, и в Node. */
(function (root) {
  var A = root.Astronomy || (typeof require === 'function' ? require('./astronomy.min.js') : null);
  var RAD = Math.PI / 180;
  function norm(x) { x %= 360; return x < 0 ? x + 360 : x; }

  // смещение часового пояса (минуты) для момента utcMs в зоне tz — с учётом истории (летнее время и т.п.)
  function tzOffsetMin(tz, utcMs) {
    var f = new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' });
    var p = {}; f.formatToParts(new Date(utcMs)).forEach(function (x) { p[x.type] = x.value; });
    var asUtc = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour % 24, +p.minute, +p.second);
    return Math.round((asUtc - utcMs) / 60000);
  }
  // местное время рождения → UTC (мс). place: {tz} или {off: минуты}
  function localToUtc(y, m, d, hh, mm, place) {
    var guess = Date.UTC(y, m - 1, d, hh, mm);
    if (place.tz) {
      var off = tzOffsetMin(place.tz, guess);
      var u = guess - off * 60000;
      var off2 = tzOffsetMin(place.tz, u);
      if (off2 !== off) u = guess - off2 * 60000;
      return u;
    }
    return guess - (place.off || 0) * 60000;
  }

  var SIGNS = ['aries', 'taurus', 'gemini', 'cancer', 'leo', 'virgo', 'libra', 'scorpio', 'sagittarius', 'capricorn', 'aquarius', 'pisces'];
  function signOf(lon) { return Math.floor(norm(lon) / 30); }

  function sunLon(date) { return A.SunPosition(date).elon; }
  function moonLon(date) { return A.EclipticGeoMoon(date).lon; }
  function bodyLon(body, date) {
    if (body === 'Sun') return sunLon(date);
    if (body === 'Moon') return moonLon(date);
    return A.Ecliptic(A.GeoVector(A.Body[body], date, true)).elon;
  }
  function isRetro(body, date) {
    if (body === 'Sun' || body === 'Moon') return false;
    var a = bodyLon(body, new Date(date.getTime() - 43200000)), b = bodyLon(body, new Date(date.getTime() + 43200000));
    var d = b - a; if (d > 180) d -= 360; if (d < -180) d += 360;
    return d < 0;
  }
  // асцендент и MC (градусы эклиптики)
  function angles(date, lat, lon) {
    var t = A.MakeTime(date);
    var gast = A.SiderealTime(t);             // часы
    var ramc = norm(gast * 15 + lon) * RAD;
    var eps = A.e_tilt(t).tobl * RAD;
    var phi = lat * RAD;
    var asc = Math.atan2(Math.cos(ramc), -(Math.sin(ramc) * Math.cos(eps) + Math.tan(phi) * Math.sin(eps))) / RAD;
    var mc = Math.atan2(Math.sin(ramc), Math.cos(ramc) * Math.cos(eps)) / RAD;
    return { asc: norm(asc), mc: norm(mc) };
  }

  // Восточный (китайский) Новый год: таблица 1900–2099 (символ = дней после 20 января), вне её — по новолунию
  var CNY = ';NC9K?5H=2E:MA6I>3F<OC8K@4H=3E:LA6I?4F;NC7J@5H=2E9LA7I>4G;MC8J@5H=1D:LA7J>3F;MB8K@5H=OD9LA7J?3E;NB8K@4G<2D9MB6I>3E;NC8K@5G<2E9LA6H>3F;NC8J?4G<2E:LA6I=3F<NC8J?4G=1D9L@6I>3F;NB7J@4G=2D9LA6I>4E:MB7J@5G<1';
  function chineseNewYear(y) {
    if (y >= 1900 && y < 2100) { var dt = new Date(Date.UTC(y, 0, 20 + CNY.charCodeAt(y - 1900) - 48)); return { y: y, m: dt.getUTCMonth() + 1, d: dt.getUTCDate() }; }
    var sol = A.Seasons(y - 1).dec_solstice;
    var nm1 = A.SearchMoonPhase(0, sol, 40);
    var nm2 = A.SearchMoonPhase(0, nm1.AddDays(1), 40);
    var bj = new Date(nm2.date.getTime() + 8 * 3600000);
    return { y: bj.getUTCFullYear(), m: bj.getUTCMonth() + 1, d: bj.getUTCDate() };
  }
  var ANIMALS = ['rat', 'ox', 'tiger', 'rabbit', 'dragon', 'snake', 'horse', 'goat', 'monkey', 'rooster', 'dog', 'pig'];
  var EL5 = ['metal', 'metal', 'water', 'water', 'wood', 'wood', 'fire', 'fire', 'earth', 'earth'];
  function eastern(y, m, d) {
    var c = chineseNewYear(y), yy = y;
    if (m < c.m || (m === c.m && d < c.d)) yy = y - 1;
    return { year: yy, animal: ANIMALS[((yy - 4) % 12 + 12) % 12], element: EL5[((yy % 10) + 10) % 10], yin: yy % 2 === 1 };
  }

  // Друидский гороскоп деревьев
  var TREES = [
    ['apple', '12-23', '01-01'], ['fir', '01-02', '01-11'], ['elm', '01-12', '01-24'], ['cypress', '01-25', '02-03'], ['poplar', '02-04', '02-08'],
    ['cedar', '02-09', '02-18'], ['pine', '02-19', '02-29'], ['willow', '03-01', '03-10'], ['linden', '03-11', '03-20'], ['oak', '03-21', '03-21'],
    ['hazel', '03-22', '03-31'], ['rowan', '04-01', '04-10'], ['maple', '04-11', '04-20'], ['walnut', '04-21', '04-30'], ['jasmine', '05-01', '05-14'],
    ['chestnut', '05-15', '05-24'], ['ash', '05-25', '06-03'], ['hornbeam', '06-04', '06-13'], ['fig', '06-14', '06-23'], ['birch', '06-24', '06-24'],
    ['apple', '06-25', '07-04'], ['fir', '07-05', '07-14'], ['elm', '07-15', '07-25'], ['cypress', '07-26', '08-04'], ['poplar', '08-05', '08-13'],
    ['cedar', '08-14', '08-23'], ['pine', '08-24', '09-02'], ['willow', '09-03', '09-12'], ['linden', '09-13', '09-22'], ['olive', '09-23', '09-23'],
    ['hazel', '09-24', '10-03'], ['rowan', '10-04', '10-13'], ['maple', '10-14', '10-23'], ['walnut', '10-24', '11-02'], ['jasmine', '11-03', '11-11'],
    ['chestnut', '11-12', '11-21'], ['ash', '11-22', '12-01'], ['hornbeam', '12-02', '12-11'], ['fig', '12-12', '12-21'], ['beech', '12-22', '12-22']
  ];
  function tree(m, d) {
    var k = (m < 10 ? '0' : '') + m + '-' + (d < 10 ? '0' : '') + d;
    for (var i = 0; i < TREES.length; i++) {
      var t = TREES[i];
      if (t[1] <= t[2] ? (k >= t[1] && k <= t[2]) : (k >= t[1] || k <= t[2])) return t[0];
    }
    return 'apple';
  }

  // Нумерология: число жизненного пути
  function lifeNumber(y, m, d) {
    var s = String(y) + m + d, n = 0;
    for (var i = 0; i < s.length; i++) n += +s[i];
    while (n > 9 && n !== 11 && n !== 22) n = String(n).split('').reduce(function (a, b) { return a + +b; }, 0);
    return n;
  }

  var PLANETS = ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto'];
  /* b = {y,m,d, hh,mm (или null — время неизвестно), place: {lat,lon,tz|off}} */
  function chart(b) {
    var known = b.hh !== null && b.hh !== undefined && b.place;
    var place = b.place || { tz: 'Asia/Tashkent', lat: 41.31, lon: 69.28 };
    var utc = localToUtc(b.y, b.m, b.d, known ? b.hh : 12, known ? b.mm : 0, place);
    var date = new Date(utc);
    var res = { utc: utc, timeKnown: !!known, planets: {} };
    PLANETS.forEach(function (p) {
      var L = bodyLon(p, date);
      res.planets[p] = { lon: L, sign: signOf(L), deg: L % 30, retro: isRetro(p, date) };
    });
    res.sun = res.planets.Sun.sign;
    res.moon = res.planets.Moon.sign;
    if (!known) { // Луна могла сменить знак в течение дня
      var d0 = new Date(localToUtc(b.y, b.m, b.d, 0, 0, place)), d1 = new Date(localToUtc(b.y, b.m, b.d, 23, 59, place));
      var s0 = signOf(moonLon(d0)), s1 = signOf(moonLon(d1));
      res.moonAlt = s0 !== s1 ? [s0, s1] : null;
      var z0 = signOf(sunLon(d0)), z1 = signOf(sunLon(d1));
      res.sunCusp = z0 !== z1 ? [z0, z1] : null;
    } else {
      var an = angles(date, place.lat, place.lon);
      res.asc = signOf(an.asc); res.ascLon = an.asc; res.mc = signOf(an.mc); res.mcLon = an.mc;
    }
    res.eastern = eastern(b.y, b.m, b.d);
    res.tree = tree(b.m, b.d);
    res.life = lifeNumber(b.y, b.m, b.d);
    return res;
  }

  // знак по дате без времени (для совместимости): Солнце в полдень по Ташкенту
  function sunSignByDate(y, m, d) {
    return signOf(sunLon(new Date(localToUtc(y, m, d, 12, 0, { tz: 'Asia/Tashkent' }))));
  }

  var ELEM = ['fire', 'earth', 'air', 'water'];
  function elementOf(sign) { return ELEM[sign % 4]; }
  var MODE = ['cardinal', 'fixed', 'mutable'];
  function modeOf(sign) { return MODE[sign % 3]; }

  // знак Луны на заданный день (полдень по Ташкенту)
  function moonSignOn(y, m, d) { return signOf(moonLon(new Date(localToUtc(y, m, d, 12, 0, { tz: 'Asia/Tashkent' })))); }

  // Лунный день (с восхода Луны после новолуния), фаза 0..7, дни до полнолуния / новолуния
  function lunar(now, lat, lon) {
    var obs = new A.Observer(lat == null ? 41.31 : lat, lon == null ? 69.28 : lon, 0);
    var nm = A.SearchMoonPhase(0, new Date(now.getTime() - 31 * 86400000), 40), last = nm;
    while (nm && nm.date <= now) { last = nm; nm = A.SearchMoonPhase(0, new Date(nm.date.getTime() + 86400000), 40); }
    var day = 1, t = last.date;
    for (var k = 0; k < 31; k++) { var r = A.SearchRiseSet(A.Body.Moon, obs, +1, t, 2); if (!r || r.date > now) break; day++; t = new Date(r.date.getTime() + 60000); }
    var ang = A.MoonPhase(now), ph = Math.floor(((ang + 22.5) % 360) / 45);
    var full = A.SearchMoonPhase(180, now, 31), newm = A.SearchMoonPhase(0, now, 31);
    return { day: Math.min(day, 30), phase: ph, angle: ang, waxing: ang < 180,
      toFull: full ? Math.ceil((full.date - now) / 86400000) : null, toNew: newm ? Math.ceil((newm.date - now) / 86400000) : null };
  }
  // Ретроградный Меркурий: если сейчас — даты начала и конца
  function mercuryRetro(now) {
    if (!isRetro('Mercury', now)) {
      for (var i = 1; i <= 60; i++) { var f = new Date(now.getTime() + i * 86400000); if (isRetro('Mercury', f)) return { now: false, startsIn: i, start: f }; }
      return { now: false };
    }
    var a = now, b = now;
    for (var j = 0; j < 30; j++) { var x = new Date(a.getTime() - 86400000); if (!isRetro('Mercury', x)) break; a = x; }
    for (var q = 0; q < 30; q++) { var y = new Date(b.getTime() + 86400000); if (!isRetro('Mercury', y)) break; b = y; }
    return { now: true, start: a, end: b };
  }

  var api = { lunar: lunar, mercuryRetro: mercuryRetro, moonSignOn: moonSignOn, chart: chart, angles: angles, eastern: eastern, chineseNewYear: chineseNewYear, tree: tree, lifeNumber: lifeNumber,
    sunSignByDate: sunSignByDate, signOf: signOf, elementOf: elementOf, modeOf: modeOf, localToUtc: localToUtc, tzOffsetMin: tzOffsetMin,
    SIGNS: SIGNS, PLANETS: PLANETS, TREES: TREES };
  if (typeof module === 'object' && module.exports) module.exports = api; else root.LCHoro = api;
})(typeof window !== 'undefined' ? window : globalThis);
