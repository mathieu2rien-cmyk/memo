// Garde l'interface disponible hors connexion. Les données ne passent jamais par ce cache.
const V = 'memo-1', F = ['./', 'index.html', 'style.css?v=1', 'donnees.js?v=1', 'recos.js?v=1', 'app.js?v=1', 'manifest.webmanifest', 'icone-180.png', 'icone-192.png', 'icone-512.png'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(V).then((c) => c.addAll(F.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith('memo-') && x !== V).map((x) => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  // Le réseau d'abord, mais pas plus de 3 secondes : en magasin, l'appli s'ouvre quand même.
  const garde = () => caches.open(V).then((c) => c.match(e.request, { ignoreSearch: true })).then((r) => r || caches.open(V).then((c) => c.match('index.html')));
  const reseau = fetch(e.request.url, { cache: 'no-cache', credentials: 'same-origin' }).then((r) => { if (r.ok) { const c = r.clone(); caches.open(V).then((x) => x.put(e.request, c)); } return r; });
  e.respondWith(Promise.race([reseau.catch(garde), new Promise((ok) => setTimeout(ok, 3000)).then(garde)]));
});
