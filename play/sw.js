// Офлайн-кэш: сначала сеть (чтобы обновления доходили), без сети — из кэша.
const CACHE = 'mini-spaceflight-3d-8cd411072e';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];
// Музыка большая и меняется редко: свой кэш, который переживает обновления игры. Без неё игра тоже ставится.
const MUSIC = 'mini-spaceflight-3d-music-f6c3ff01', TRACKS = ["./music/bluedot.js","./music/dark.js","./music/empty.js","./music/home.js","./music/horizon.js","./music/last.js","./music/launch.js","./music/letters.js","./music/light.js","./music/red.js","./music/signal.js","./music/stars.js","./music/station.js","./music/theme.js","./music/weightless.js"];
const getMusic = () => caches.open(MUSIC).then(c => Promise.all(TRACKS.map(u => c.match(u).then(r => r || c.add(u)).catch(() => 0))));
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('mini-spaceflight-3d-') && x !== CACHE && x !== MUSIC).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('message', e => { if (e.data === 'music') e.waitUntil(getMusic()); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (/\/music\/\w+\.js$/.test(new URL(e.request.url).pathname)) return e.respondWith(caches.open(MUSIC).then(c => c.match(e.request).then(r => r || fetch(e.request).then(q => { if (q.ok) c.put(e.request, q.clone()); return q; }))));
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./index.html'))));
});
