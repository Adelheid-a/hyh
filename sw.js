// HYH: guarda los archivos para que la app abra sin internet.
// Con red, siempre pide la versión nueva (así la rutina llega en cuanto se publica);
// sin red o con señal muy lenta, usa la copia guardada.
const CACHE = 'hyh-v3';
const FILES = [
  './', 'index.html', 'styles.css', 'onboard.js', 'app.js', 'data.js', 'illus.js', 'sync.js', 'comida.js', 'manifest.webmanifest',
  'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png',
  'assets/fonts/big-shoulders-display-latin.woff2', 'assets/fonts/big-shoulders-display-latin-ext.woff2',
];

self.addEventListener('install', (e) => {
  // cache: 'reload' salta la caché HTTP del navegador para no guardar archivos viejos
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  // mismo dominio que Rutina: solo borra cachés de HYH
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('hyh-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  // la nube (Supabase) va directo a la red, nunca desde el caché
  if (new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(e.request, { ignoreSearch: true });
    const net = fetch(e.request, { cache: 'no-cache' }).then((res) => {
      if (res && res.ok) cache.put(e.request, res.clone());
      return res;
    });
    if (!hit) return net;
    // red primero, pero sin esperar más de 2.5 s en el gym
    const slow = new Promise((resolve) => setTimeout(() => resolve(hit), 2500));
    return Promise.race([net.catch(() => hit), slow]);
  })());
});
