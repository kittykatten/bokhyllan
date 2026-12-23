// Bokhyllan service worker: the app opens fast and works offline.
// Pages are fetched fresh when online, past the browser's HTTP cache (so a new version shows on the first reload), cached copies are used offline.
// Keep in step with APP_VERSION in index.html (the build number in parentheses).
const VERSION="b161";
const CACHE = "bokhyllan-beta-" + VERSION;   // the beta keeps its own cache
const SHELL = ["./", "index.html", "../data/meta.json", "manifest.webmanifest", "../icons/icon-192.png", "../icons/icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("bokhyllan-beta-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== self.location.origin) return;
  e.respondWith(fetch(e.request, {cache:"no-cache"}).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match("index.html"))));
});
