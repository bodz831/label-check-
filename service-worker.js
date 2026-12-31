// Lets Label Check open without internet. Online, the newest page always wins over the saved copy.
const CACHE = "label-check-app-1";
const FILES = ["./index.html", "./manifest.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith("label-check-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const r = e.request, url = new URL(r.url);
  if (r.method !== "GET" || url.origin !== location.origin) return;
  const page = r.mode === "navigate";
  if (page && !/\/(index\.html)?$/.test(url.pathname)) return;
  e.respondWith(fetch(r, page ? {cache: "no-store"} : {}).then(res => {
    if (page && res.ok) { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put("./index.html", copy))); }
    return res;
  }).catch(async () => (await caches.match(page ? "./index.html" : r)) || Response.error()));
});
