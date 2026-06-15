var CACHE_NAME = 'goal-tracker-v1';
var ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

function generateIconPng(size) {
  var canvas = '<canvas xmlns="http://www.w3.org/1999/svg" width="' + size + '" height="' + size + '"></canvas>';
  var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + size + '" height="' + size + '">' +
    '<rect width="' + size + '" height="' + size + '" rx="' + (size * 0.22) + '" fill="#e07a4b"/>' +
    '<text x="50%" y="52%" dominant-baseline="middle" text-anchor="middle" fill="#fff" font-size="' + (size * 0.5) + '" font-weight="bold" font-family="sans-serif">\u2713</text>' +
    '</svg>';
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml' } });
}

self.addEventListener('install', function(e) {
  e.waitUntil(
    caches.open(CACHE_NAME).then(function(cache) {
      return cache.addAll([
        './',
        './index.html',
        './manifest.json'
      ]);
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', function(e) {
  e.waitUntil(
    caches.keys().then(function(keys) {
      return Promise.all(
        keys.filter(function(k) { return k !== CACHE_NAME; })
            .map(function(k) { return caches.delete(k); })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', function(e) {
  var url = new URL(e.request.url);
  if (url.pathname.endsWith('/icon-192.png') || url.pathname.endsWith('/icon-512.png')) {
    var size = url.pathname.endsWith('192') ? 192 : 512;
    e.respondWith(generateIconPng(size));
    return;
  }
  e.respondWith(
    caches.match(e.request).then(function(r) {
      return r || fetch(e.request);
    })
  );
});
