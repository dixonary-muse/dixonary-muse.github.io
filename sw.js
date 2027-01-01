"use strict";
/* Service worker: cache the hub shell so the installed PWA opens
   offline. This worker sits at the site root, so its scope covers
   the eight app subpaths too — the fetch handler therefore only
   touches the hub's own shell paths and leaves every app request
   (and each app's own service worker) alone. Cache cleanup likewise
   only removes older hub caches, never the apps' caches. */
var CACHE = "dixonary-hub-v20270101b";
var SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./assets/style.css?v=20270101b",
  "./assets/app.js?v=20270101b",
  "./assets/favicon.svg",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./assets/icons/icon-maskable-512.png",
  "./assets/icons/apple-touch-icon.png"
];
function isHubShell(url) {
  var path = url.pathname;
  return path === "/" || path === "/index.html" ||
    path === "/manifest.webmanifest" ||
    path.indexOf("/assets/") === 0;
}
self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) { return cache.addAll(SHELL); })
      .then(function () { return self.skipWaiting(); })
  );
});
self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        return key.indexOf("dixonary-hub-") === 0 && key !== CACHE
          ? caches.delete(key) : null;
      }));
    }).then(function () { return self.clients.claim(); })
  );
});
self.addEventListener("fetch", function (event) {
  var request = event.request;
  if (request.method !== "GET") return;
  var url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (!isHubShell(url)) return;
  event.respondWith(
    caches.match(request).then(function (cached) {
      var network = fetch(request).then(function (response) {
        if (response && response.ok) {
          var copy = response.clone();
          caches.open(CACHE).then(function (cache) { cache.put(request, copy); });
        }
        return response;
      }).catch(function () {
        return cached || caches.match("./index.html");
      });
      return request.mode === "navigate" ? network : (cached || network);
    })
  );
});
