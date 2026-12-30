// Réseau d'abord, cache en secours : la dernière version en ligne, et toutes les cartes hors connexion.
// Changer ce nom à chaque mise en ligne : l'ancien cache est alors effacé.
const CACHE = "code-cursus-cartes-1";
const FICHIERS = ["./", "index.html", "css/app.css", "css/carte.css", "polices/figtree-latin.woff2", "polices/figtree-latin-ext.woff2",
  "js/app.js", "js/carte.js", "js/familles.js", "js/langue.js", "js/memoire.js", "donnees/cartes.json",
  "manifest.webmanifest", "icons/favicon.svg", "icons/app-192.png", "icons/app-512.png", "icons/app-ronde-512.png"];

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
  const c = await caches.open(CACHE);
  const { developpees } = await (await fetch("donnees/cartes.json", { cache: "reload" })).json();
  const file = [...FICHIERS, ...developpees.flatMap((id) => ["fr", "en"].map((l) => `cartes/developpees/${id}.${l}.html`))];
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
