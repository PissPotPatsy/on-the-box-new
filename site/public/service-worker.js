// On the Box: offline copy for the installed app.
// Pages and guides come from the network first, so an update is never hidden by
// an old copy. The home page is only ever replaced by the home page.
const CACHE = 'on-the-box-v7';
const SHELL = ['./', 'app-manifest.json', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
const HOME = new URL('./', self.location).href;

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (request.headers.has('range') || url.pathname.endsWith('.zip')) return;

  const isHome = url.origin + url.pathname === HOME || url.pathname.endsWith('/index.html');
  const key = isHome ? HOME : url.origin + url.pathname;

  event.respondWith(
    fetch(request).then(response => {
      // Only good answers are kept, each under its own address.
      if (response.status === 200 && response.type === 'basic' && !(isHome && response.redirected)) {
        const copy = response.clone();
        event.waitUntil(caches.open(CACHE).then(cache => cache.put(key, copy)));
      }
      return response;
    }).catch(() => caches.match(key).then(hit =>
      hit || (request.mode === 'navigate' ? caches.match(HOME) : undefined) || Response.error()))
  );
});
