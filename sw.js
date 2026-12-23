/* Service worker: lightweight offline support. Media (mp4/mp3) is never cached. */
const VERSION = "fm-v1";
const CORE = ["./", "index.html", "assets/css/style.css", "assets/js/app.js", "assets/images/logo.png", "meta/favicon.svg", "site.webmanifest"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin) return;
  if (/\.(mp4|mp3|pdf)$/i.test(url.pathname) || req.headers.has("range")) return;
  const isCode = req.mode === "navigate" || /\.(html|css|js|webmanifest)$/i.test(url.pathname) || url.pathname.endsWith("/");
  e.respondWith(
    isCode
      ? fetch(req).then((r) => { const copy = r.clone(); caches.open(VERSION).then((c) => c.put(req, copy)); return r; }).catch(() => caches.match(req).then((m) => m || caches.match("index.html")))
      : caches.match(req).then((m) => {
          const net = fetch(req).then((r) => { if (r.ok) { const copy = r.clone(); caches.open(VERSION).then((c) => c.put(req, copy)); } return r; }).catch(() => m);
          return m || net;
        })
  );
});
