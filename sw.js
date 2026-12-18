'use strict';

// Service worker for Reservas Castelo de Bode.
//
// - Caches the app shell (same-origin HTML, CSS, JS, manifest, icons) so the
//   app opens and installs as a PWA, and still loads offline.
// - Network first for the shell: when online you always get the files just
//   deployed to GitHub Pages; the cache is only the offline fallback.
// - Never touches other origins: Supabase (API, auth, realtime), Google
//   sign-in and the Supabase script on the CDN all go straight to the network.
//
// Bump VERSION when the list of shell files changes; old caches are deleted
// on activate.
var VERSION = 'v1';
var CACHE = 'cdb-shell-' + VERSION;
var SHELL = [
  './',
  'index.html',
  'app.css',
  'app.js',
  'config.js',
  'manifest.webmanifest',
  'favicon.png',
  'apple-touch-icon.png',
  'icon-192.png',
  'icon-512.png'
];

self.addEventListener('install', function(event){
  event.waitUntil(
    caches.open(CACHE)
      .then(function(cache){ return cache.addAll(SHELL); })
      .then(function(){ return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function(event){
  event.waitUntil(
    caches.keys().then(function(keys){
      return Promise.all(keys.map(function(key){
        if (key.indexOf('cdb-shell-') === 0 && key !== CACHE) return caches.delete(key);
      }));
    }).then(function(){ return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function(event){
  var req = event.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  // Supabase, Google and the CDN: network only, not intercepted at all.
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(req).then(function(res){
      // Keep a copy of plain shell files. Skip URLs with a query string
      // (e.g. the OAuth ?code= return) so no one-off URL ends up cached.
      if (res.ok && !url.search){
        var copy = res.clone();
        caches.open(CACHE).then(function(cache){ cache.put(req, copy); });
      }
      return res;
    }).catch(function(){
      return caches.match(req, { ignoreSearch: true }).then(function(hit){
        if (hit) return hit;
        if (req.mode === 'navigate') return caches.match('index.html');
        return Response.error();
      });
    })
  );
});
