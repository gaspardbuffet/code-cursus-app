// Réseau d'abord, cache en secours : la dernière version en ligne, et tout le cursus hors connexion.
const CACHE = "code-cursus-resolution-2";
const FICHIERS = ["./", "index.html", "css/style.css", "js/outils.js", "js/objets.js", "js/images.js", "js/boutons.js", "js/dessins.js", "js/moules.js", "js/app.js",
  "js/contenu/1-machine.js", "js/contenu/2-code.js", "js/contenu/3-donnees.js", "js/contenu/4-web.js", "js/contenu/5-logiciel.js", "js/contenu/6-ia.js",
  "manifest.webmanifest", "icons/icon.svg", "icons/icon-192.png", "icons/icon-512.png"];

const POLICES = "https://fonts.googleapis.com/css2?family=Doto:wght@900&family=Onest:wght@300..700&display=swap";
// Les polices viennent de Google Fonts. Sans elles, l'application s'affiche avec une police de l'appareil.
async function polices(c) {
  try {
    const css = await fetch(POLICES);
    await c.put(POLICES, css.clone());
    const latin = [...(await css.text()).matchAll(/\/\* latin \*\/[^}]*url\(([^)]+)\)/g)].map((m) => m[1]);
    await Promise.all(latin.map((u) => c.add(u)));
  } catch { /* nouvel essai à la prochaine visite */ }
}

self.addEventListener("install", (e) => e.waitUntil(
  caches.open(CACHE).then((c) => c.addAll(FICHIERS.map((f) => new Request(f, { cache: "reload" }))).then(() => polices(c))).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(
  caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith("code-cursus") && x !== CACHE).map((x) => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  if (/^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(e.request.url)) {
    e.respondWith(caches.match(e.request.url).then((r) => r || fetch(e.request).then((n) => {
      if (n.ok) { const copie = n.clone(); caches.open(CACHE).then((c) => c.put(e.request.url, copie)); }
      return n;
    })));
    return;
  }
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(fetch(e.request, { cache: "no-cache" }).then((r) => {
    if (r.ok) { const copie = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copie)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || Response.error())));
});
