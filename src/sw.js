// Keeps the app opening instantly, and offline for lessons. New versions load in the background.
const V = 'dojang-__VERSION__', FILES = ['./', 'index.html', 'app.js', 'engine.js', 'ears.js', 'hints.js', 'lang.js', 'pack-id.js', 'pack-ja.js', 'pack-es.js', 'pack-pt.js', 'pack-en.js', 'recording.js', 'voice.js', 'phrases.js', 'basics.js', 'ways.js', 'say.js', 'mascot.js', 'scene.js', 'ko.js', 'worklet.js', 'icon-192.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { const u = new URL(e.request.url); if (e.request.method !== 'GET' || !(u.origin === location.origin || /fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))) return;
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(V).then(x => x.put(e.request, c)); } return r; }))); });
