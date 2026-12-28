// Réseau d'abord, cache en secours : la dernière version en ligne, et tout le cursus hors connexion.
const CACHE = "code-cursus-resolution-45";
importScripts("js/illustrations.js");
const IMAGES = Object.entries(ILLUSTRATIONS).flatMap(([id, formats]) => Object.keys(formats).flatMap((f) => ["jour", "nuit"].map((t) => `images/${id}-${f}-${t}.png`)));
const FICHIERS = ["./", "index.html", "css/style.css", "polices/onest-latin.woff2", "polices/onest-latin-ext.woff2", "polices/doto-latin.woff2", "polices/doto-latin-ext.woff2", "js/outils.js", "js/illustrations.js", "js/legendes.js", "js/images.js", "js/dessins.js", "js/cas.js", "js/moules.js", "js/app.js",
  "js/contenu/1-machine.js", "js/contenu/2-code.js", "js/contenu/3-langages.js", "js/contenu/4-donnees.js", "js/contenu/5-web.js", "js/contenu/6-logiciel.js", "js/contenu/7-ia.js", "js/contenu/8-metiers.js",
  "manifest.webmanifest", "manifest-sombre.webmanifest", "icons/favicon.svg", "icons/app-clair-192.png", "icons/app-clair-512.png", "icons/app-sombre-192.png", "icons/app-sombre-512.png", ...IMAGES];

// Huit fichiers à la fois, avec de nouveaux essais : l'hébergeur refuse parfois une demande quand elles arrivent toutes ensemble.
// Ce qui est déjà gardé n'est pas redemandé si l'installation doit reprendre à la visite suivante.
async function garder(c, f) {
  if (await c.match(f)) return;
  for (let essai = 0; ; essai++) {
    try { return await c.add(new Request(f, { cache: "reload" })); } catch (erreur) {
      if (essai === 4) throw erreur;
      await new Promise((r) => setTimeout(r, 500 * 2 ** essai));
    }
  }
}
async function installer() {
  const c = await caches.open(CACHE), file = [...FICHIERS];
  await Promise.all(Array.from({ length: 8 }, async () => { while (file.length) await garder(c, file.shift()); }));
}
self.addEventListener("install", (e) => e.waitUntil(installer().then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(
  caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith("code-cursus") && x !== CACHE).map((x) => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(fetch(e.request, { cache: "no-cache" }).then((r) => {
    if (r.ok) { const copie = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copie)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || Response.error())));
});
