// Lets Label Check open without internet. Online, the newest page always wins over the saved copy.
const CACHE = "label-check-app-2";
const FILES = ["./index.html", "./manifest.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png", "./fonts/geist.woff2", "./fonts/plex-ar-400.woff2", "./fonts/plex-ar-500.woff2", "./fonts/plex-ar-600.woff2", "./fonts/plex-ar-700.woff2"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith("label-check-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const r = e.request, url = new URL(r.url);
  if (r.method !== "GET" || url.origin !== location.origin) return;
  const page = r.mode === "navigate";
  if (page && !/\/(index\.html)?$/.test(url.pathname)) return;
  // Fonts never change, so the saved copy is used at once.
  if (/\/fonts\//.test(url.pathname)) return e.respondWith(caches.match(r).then(hit => hit || fetch(r)));
  e.respondWith(fetch(r, page ? {cache: "no-cache"} : {}).then(res => {
    if (page && res.ok) { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put("./index.html", copy))); }
    return res;
  }).catch(async () => (await caches.match(page ? "./index.html" : r)) || Response.error()));
});
