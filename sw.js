// Service worker dos Laboratórios Virtuais: rede primeiro, cópia local se estiver sem internet.
// Como busca sempre na rede quando há conexão, não precisa subir versão a cada mudança no site.
const V = 'lv-v6-textos';
const BASE = ['./', 'index.html', 'covers.json', 'manifest.webmanifest', 'favicon.svg', 'icon-192.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(BASE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r).then(res => {
    if (res.ok) { const c = res.clone(); caches.open(V).then(ca => ca.put(r, c)); }
    return res;
  }).catch(() => caches.match(r).then(m => m || caches.match('index.html'))));
});
