/* AcilX service worker: uygulama dosyalarını önbelleğe alır, internetsiz açılır.
   Dosyalar ya da içerik değişince VERSION'ı artır. */
const VERSION = "acilx-0.22.0";
const FONTS = "acilx-fonts-2";
const FILES = ["./", "index.html", "vaka.html", "akademi.html", "shell.css", "styles.css", "yamac.css", "yamac.js", "yamac.webp", "app.js", "data.js", "algos.js", "sorular.js", "konular.js", "yeni-sorular.js", "kaynaklar.js", "yapi.js", "ust.js", "arama.js", "manifest.webmanifest",
  "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "icons/apple-touch-icon.png", "icons/favicon-64.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION && k !== FONTS).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  // Yazı tipleri: önce önbellek (bir kez inince internetsiz de görünür)
  if (url.host === "fonts.googleapis.com" || url.host === "fonts.gstatic.com") {
    e.respondWith(caches.open(FONTS).then(c => c.match(e.request).then(m => m || fetch(e.request).then(r => { c.put(e.request, r.clone()); return r; }))));
    return;
  }
  if (url.origin !== location.origin) return;
  // Uygulama dosyaları: önce ağ (güncel içerik), olmazsa önbellek (çevrimdışı)
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then(m => m || caches.match("index.html"))));
});
