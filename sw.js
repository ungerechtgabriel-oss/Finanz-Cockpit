
sw.js
100 %
const CACHE_NAME = 'fc-shell-v32';
const SHELL_ASSETS = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(SHELL_ASSETS.map((u) => new Request(u, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  const rawUrl = req.url || '';
  if (req.method !== 'GET') {
    event.respondWith(fetch(req));
    return;
  }
  let parsed = null;
  try { parsed = new URL(rawUrl); } catch (e) {}
  const isApiOrSensitive =
    !parsed ||
    parsed.origin !== self.location.origin ||
    rawUrl.includes('script.google.com') ||
    rawUrl.includes('script.googleusercontent.com') ||
    rawUrl.includes('/exec') ||
    parsed.searchParams.has('action') ||
    parsed.searchParams.has('token');
  if (isApiOrSensitive) {
    event.respondWith(fetch(req));
    return;
  }

  const isHtmlNav =
    req.mode === 'navigate' ||
    parsed.pathname === '/' ||
    parsed.pathname.endsWith('/index.html') ||
    parsed.pathname.endsWith('/');

  if (isHtmlNav) {
    event.respondWith(
      fetch(req, { cache: 'no-store' })
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match(req).then((hit) => hit || caches.match('./index.html')))
    );
    return;
  }

  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req))
  );
});
"sw.js" wird angezeigt. 
