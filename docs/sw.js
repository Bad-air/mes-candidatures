// Garde la coquille de l'appli sur le téléphone (ouverture rapide, même sans réseau).
// Les messages et la liste commune viennent toujours du réseau.
const VERSION = "candidatures-mobile-v1";
const COQUILLE = ["./", "./index.html", "./manifest.json", "./icone-192.png", "./icone-512.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(COQUILLE)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== VERSION).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;   // Google : toujours le réseau
  // réseau d'abord (mises à jour immédiates), sinon la copie gardée
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(VERSION).then(x => x.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request)));
});
