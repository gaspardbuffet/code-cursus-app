// Les objets en pixel art : gris au départ, en couleur à mesure que le sujet est appris. Les dessins viennent de js/objets.js.
// part : ce qui est appris, de 0 à 1. faits : une suite de 0 et de 1, une étape par chiffre, pour les objets découpés en sections.
const objet = (nom, taille, part, faits = "") => `<canvas class="objet ${taille}" data-nom="${nom}" data-taille="${taille}" data-part="${part}" data-faits="${faits}" aria-hidden="true"></canvas>`;

const calme = matchMedia("(prefers-reduced-motion: reduce)");
const TOILES = new Map();
// Trame de 4 sur 4 : elle adoucit la limite entre le gris et la couleur.
const TRAME = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], LIMITE = 14;
const deplier = (s) => {
  const paires = atob(s), L = [];
  for (let i = 0; i < paires.length; i += 2) L.push(...Array(paires.charCodeAt(i + 1)).fill(paires.charCodeAt(i)));
  return Uint8Array.from(L);
};
let teintes;
function teinter() {
  const nuit = document.documentElement.className === "dark";
  teintes = Uint32Array.from(PALETTE, (c) => {
    c = nuit && c in NUIT ? NUIT[c] : c;
    if (!c) return 0;
    const [r, v, b] = [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
    return ((255 << 24) | (b << 16) | (v << 8) | r) >>> 0;
  });
  TOILES.forEach((t) => t.dessiner());
}

function toile(el, rang) {
  const { nom, taille, faits } = el.dataset, o = OBJETS[taille][nom], { w, h } = o, n = w * h;
  const couleur = deplier(o.c), gris = deplier(o.g), sections = o.s && deplier(o.s), curseur = o.k ? faits.indexOf("0") : -1;
  const suiteCouleur = o.i.map(deplier), suiteGris = o.j.map(deplier), curseurs = curseur < 0 ? [] : o.k[curseur].map(deplier);
  const fixe = o.t.length < 2 || (o.k && curseur < 0), lien = el.closest("a"), ctx = el.getContext("2d");
  el.width = w; el.height = h;
  const points = ctx.createImageData(w, h), tampon = new Uint32Array(points.data.buffer);
  // Le seuil d'un pixel : la part à partir de laquelle il prend sa couleur, de gauche à droite ou le long de l'objet.
  const fin = sections && !faits ? sections.reduce((a, b) => Math.max(a, b)) : 0, seuil = new Float32Array(n);
  for (let q = 0; q < n; q++) {
    const x = q % w, y = Math.floor(q / w), place = fin && sections[q] ? ((sections[q] - 1) / fin) * w : x;
    seuil[q] = sections && faits ? (faits[Math.max(0, sections[q] - 1)] === "1" ? 0 : 9) : (place + (TRAME[(y % 4) * 4 + (x % 4)] / 16) * LIMITE) / (w + LIMITE);
  }
  let part = Number(el.dataset.part), cible = part, pas = 0, minuteur = 0, image = 0, visible = false;

  const dessiner = () => {
    const t = fixe ? 0 : o.t[pas][0], F = suiteCouleur[t - 1], G = suiteGris[t - 1], K = curseurs[t], acquis = sections && faits ? 1 : part;
    for (let q = 0; q < n; q++) tampon[q] = teintes[(K && K[q]) || (seuil[q] < acquis ? (F && F[q]) || couleur[q] : (G && G[q]) || gris[q])];
    ctx.putImageData(points, 0, 0);
  };
  // Sur l'accueil, un objet encore gris reste au repos. Il s'anime au survol.
  const eveille = () => visible && !fixe && !calme.matches && !document.hidden && (taille !== "petite" || part > 0 || lien?.matches(":hover, :focus-visible"));
  const tourner = () => {
    clearTimeout(minuteur);
    minuteur = 0;
    if (!eveille()) { if (pas) { pas = 0; dessiner(); } return; }
    minuteur = setTimeout(() => { pas = (pas + 1) % o.t.length; dessiner(); tourner(); }, o.t[pas][1]);
  };
  const avancer = () => {
    image = 0;
    part = calme.matches || Math.abs(cible - part) < 0.004 ? cible : part + (cible - part) * 0.09;
    dessiner();
    if (part !== cible) image = requestAnimationFrame(avancer);
  };
  // Un pixel du dessin couvre toujours un nombre entier de pixels de l'écran : il reste net et carré.
  const ajuster = () => {
    const dpr = devicePixelRatio || 1, voulu = Number(getComputedStyle(el).getPropertyValue("--z")) || 2;
    // Côte à côte, les objets partagent la même échelle. L'ombre peut dépasser un peu de la colonne.
    const place = taille === "petite" ? (el.parentElement.clientWidth + 34) / 100 : el.parentElement.clientWidth / w;
    el.style.width = `${(w * Math.max(1, Math.floor(Math.min(voulu, place) * dpr + 0.01))) / dpr}px`;
  };
  const vue = new IntersectionObserver(([e]) => { visible = e.isIntersecting; clearTimeout(minuteur); if (visible) minuteur = setTimeout(tourner, (rang * 430) % 1900); });
  vue.observe(el);
  ["pointerenter", "focus"].forEach((e) => lien?.addEventListener(e, () => { if (!minuteur) tourner(); }));
  ajuster();
  dessiner();
  return {
    dessiner, ajuster, tourner,
    colorer: (p) => { cible = p; if (!image) image = requestAnimationFrame(avancer); },
    arreter: () => { vue.disconnect(); clearTimeout(minuteur); cancelAnimationFrame(image); },
  };
}

// À appeler après chaque changement d'écran.
function monterObjets() {
  if (!teintes) teinter();
  TOILES.forEach((t, el) => { if (!el.isConnected) { t.arreter(); TOILES.delete(el); } });
  document.querySelectorAll("canvas.objet").forEach((el, i) => { if (!TOILES.has(el)) TOILES.set(el, toile(el, i)); });
}
const colorer = (part) => TOILES.forEach((t) => t.colorer(part));
addEventListener("resize", () => TOILES.forEach((t) => t.ajuster()));
document.addEventListener("visibilitychange", () => TOILES.forEach((t) => t.tourner()));
calme.addEventListener("change", () => TOILES.forEach((t) => t.tourner()));
