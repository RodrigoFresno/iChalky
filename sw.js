const CACHE = 'ichalky-v2';
const FILES = [
  './',
  'index.html',
  'icon512-v1.png',
  'icon180-v1.png',
  'icon167-v1.png',
  'icon152-v1.png',
  'icon120-v1.png',
  'assets/splash-hd.jpg',
  'assets/splash-hd.png',
  'assets/bb512x512.png',
  'assets/chalk512x512.png',
  'assets/cloneIcon32.png',
  'assets/deleteIcon32.png',
  'assets/thumbTack32.png',
  'assets/facemask25.png'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(hit => hit || fetch(e.request)));
});
