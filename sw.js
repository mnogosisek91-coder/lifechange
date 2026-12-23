// LifeChange service worker: офлайн-кэш и приём push-сообщений
// v6: главная берётся из сети (если успела за 3 сек), иначе мгновенно из копии в телефоне со свежей версией в фоне;
//     при обновлении самого sw.js открытая страница получает сигнал и перезагружается (или показывает «Обновить».
//     Все остальные страницы (игра, зелья, психолог, восстановление, uz-страницы) работают как раньше: сначала сеть.
const CACHE = 'lifechange-v4';
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
const SCOPE = new URL(self.registration.scope).pathname;          // обычно '/'
const MAIN_KEY = new URL('index.html', self.registration.scope).href; // одна копия главной
function notify() { return self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => list.forEach(cl => { try { cl.postMessage({ type: 'lc-update' }); } catch (x) {} })); }
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())); });
// страницы, открытые под старой версией sw.js, после обновления получают сигнал «обновись»
self.addEventListener('activate', e => { e.waitUntil(self.clients.matchAll({ type: 'window' }).then(old => caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim()).then(() => old.forEach(cl => { try { cl.postMessage({ type: 'lc-update' }); } catch (x) {} })))); });
self.addEventListener('fetch', e => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  const isMain = req.mode === 'navigate' && (url.pathname === SCOPE || url.pathname === SCOPE + 'index.html');
  if (isMain) {
    // v6: сначала пробуем свежую версию из сети (до 3 секунд, мимо 10-минутного кэша GitHub).
    // Не успела (медленный интернет/офлайн) — открываем копию из телефона, а свежую докачиваем в фоне
    // и, если она новее, говорим странице (та перезагрузится сама или покажет «Обновить»).
    const saveP = fetch(req.url, { cache: 'no-cache', credentials: 'same-origin' }).then(async r => {
      if (!(r && r.ok && r.type === 'basic' && !r.redirected)) return null;
      const old = await caches.match(MAIN_KEY);
      let changed = false;
      if (old) {
        const ea = old.headers.get('etag'), eb = r.headers.get('etag');
        if (!(ea && eb && ea === eb)) { try { changed = (await old.text()) !== (await r.clone().text()); } catch (x) {} }
      }
      const c = await caches.open(CACHE); await c.put(MAIN_KEY, r.clone());
      return { r, changed };
    }).catch(() => null);
    let served = '';
    e.respondWith((async () => {
      const first = await Promise.race([saveP, new Promise(res => setTimeout(() => res('slow'), 3000))]);
      if (first && first !== 'slow') { served = 'net'; return first.r; }
      served = 'cache';
      const hit = (await caches.match(MAIN_KEY)) || (await caches.match('./'));
      if (hit) return hit;
      const s2 = await saveP; if (s2) { served = 'net'; return s2.r; }
      return (await caches.match('index.html')) || Response.error();
    })());
    e.waitUntil(saveP.then(s2 => { if (s2 && s2.changed && served === 'cache') return notify(); }));
    return;
  }
  const fresh = req.mode === 'navigate' || req.url.includes('notifications.json');
  if (fresh) {
    e.respondWith(fetch(req).then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return r; }).catch(() => caches.match(req).then(r => r || caches.match('index.html'))));
  } else {
    e.respondWith(caches.match(req).then(r => r || fetch(req).then(n => { if (n.ok) { const copy = n.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return n; })));
  }
});
// Push с сервера (Edge Function push-send): показываем уведомление
self.addEventListener('push', e => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch (x) {}
  const setB = (self.navigator && self.navigator.setAppBadge) ? self.navigator.setAppBadge(1).catch(() => {}) : Promise.resolve(); // цифра на иконке: «есть что сделать»
  e.waitUntil(Promise.all([setB, self.registration.showNotification(d.title || 'LifeChange', { body: d.body || '', icon: 'icon-192.png', badge: 'icon-192.png', tag: d.tag || 'lc', data: { url: d.url || './' } })]));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || './', deep = url !== './'; // deep: зов в игру, открываем именно эту страницу
  e.waitUntil(clients.matchAll({ type: 'window' }).then(async list => {
    for (const c of list) {
      if (!('focus' in c)) continue;
      if (!deep) return c.focus();
      try { const f = await c.focus(); const n = await (f || c).navigate(url); if (n) return n; } catch (x) {}
    }
    return clients.openWindow(url);
  }));
});
