// On the Box: offline copy for the installed app.
// Pages and guides come from the network first, so an update is never hidden by
// an old copy. If the network has not answered after three seconds, the saved
// copy is shown and the new one is kept for next time.
// The home page is only ever replaced by the home page.
const CACHE = 'on-the-box-v8';
const SHELL = ['./', 'app-manifest.json', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
const HOME = new URL('./', self.location).href;
const PATIENCE = 3000;

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE)
    .then(cache => cache.addAll(SHELL.map(f => new Request(f, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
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

  // Only good answers are kept, each under its own address.
  const network = fetch(request).then(response => {
    if (response.status !== 200 || response.type !== 'basic' || (isHome && response.redirected)) return { response };
    const copy = response.clone();
    return { response, saved: caches.open(CACHE).then(cache => cache.put(key, copy)) };
  });
  event.waitUntil(network.then(n => n.saved).catch(() => {}));

  event.respondWith(caches.match(key).then(hit => {
    const answer = network.then(n => n.response);
    if (hit) return Promise.race([answer.catch(() => hit), new Promise(r => setTimeout(r, PATIENCE, hit))]);
    return answer.catch(async () => (request.mode === 'navigate' && await caches.match(HOME)) || Response.error());
  }));
});
