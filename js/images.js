// Les objets en pixel art. Un objet est une seule image, finie. Ce qui est appris s'y lit de gauche à droite : le dessin net et en couleur
// d'un côté, la même image en gros pixels gris de l'autre. Entre les deux, les gros pixels se divisent et prennent leur couleur un par un,
// sans ligne de coupe. Les dessins viennent de js/objets.js.
// part : ce qui est appris, de 0 à 1. faits : une suite de 0 et de 1, une étape par chiffre, pour le programme découpé en lignes.
const objet = (nom, taille, part, faits = "") => `<canvas class="objet ${taille}" data-nom="${nom}" data-taille="${taille}" data-part="${part}" data-faits="${faits}" aria-hidden="true"></canvas>`;

// La taille des pixels, du plus gros au plus fin. Les lignes du programme sont fines : leurs gros pixels le sont aussi.
const TAILLES = { petite: [3, 1], grande: [4, 2, 1], etape: [4, 2, 1] }, TAILLES_PROGRAMME = [2, 1];
// La part de l'image prise par le passage de l'un à l'autre, et la part de hasard dans la division des blocs.
const PASSAGE = 0.6, HASARD = 0.6;
const hasard = (x, y) => { let v = Math.imul(x + 11, 374761393) ^ Math.imul(y + 7, 668265263); v = Math.imul(v ^ (v >>> 13), 1274126177); return ((v ^ (v >>> 16)) >>> 0) / 2 ** 32 - 0.5; };
// Entre le gris et la couleur, quatre crans. Les pixels fins sont tramés de l'un à l'autre, les gros blocs passent par des tons intermédiaires.
const CRANS = 4, TRAME = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);
// Dans la palette, 1 est transparent et 2 est l'ombre au sol, absente en thème sombre. Les couleurs suivent.
const OMBRE = 2, TEINTES = PALETTE.map((c) => c && [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)));
const lumiere = ([r, v, b]) => 0.3 * r + 0.59 * v + 0.11 * b;
const couleur = ([r, v, b]) => ((255 << 24) | (b << 16) | (v << 8) | r) >>> 0;
const deplier = (s) => {
  const paires = atob(s), L = [];
  for (let i = 0; i < paires.length; i += 2) for (let n = paires.charCodeAt(i + 1); n; n--) L.push(paires.charCodeAt(i));
  return Uint8Array.from(L);
};
// Prépare un objet : son rythme, la colonne où il commence, et peindre(part, pas, nuit, sortie), qui donne la couleur de chaque pixel.
function composer(taille, nom, faits) {
  const o = OBJETS[taille][nom], { w, h } = o, n = w * h, base = deplier(o.i[0]), complet = (s) => deplier(s).map((v, q) => v || base[q]), images = [base, ...o.i.slice(1).map(complet)];
  const lignes = o.s && deplier(o.s), apprise = (q) => lignes && lignes[q] && faits[lignes[q] - 1] === "1";
  // Les gris vont du plus sombre au plus clair de l'objet : il reste lisible quelle que soit sa couleur.
  const tons = [...base].filter((v) => v > OMBRE).map((v) => lumiere(TEINTES[v])).sort((a, b) => a - b), bas = tons[Math.floor(tons.length * 0.1)], haut = tons[Math.floor(tons.length * 0.95)];
  const gris = (c, nuit) => { const l = Math.max(0, Math.min(1, (lumiere(c) - bas) / (haut - bas))), g = nuit ? 40 + 72 * l : 138 + 92 * l; return nuit ? [g, g, g * 1.08] : [g, g, g * 0.985]; };
  // L'image en pixels de taille k : sa couleur et son gris, en chaque point. Un gros pixel est à l'objet, à son ombre ou au fond, selon ce qui le remplit.
  const reduire = (image, k, nuit) => {
    const S = new Array(n).fill(null);
    for (let y = 0; y < h; y += k) for (let x = 0; x < w; x += k) {
      const total = [0, 0, 0], cases = [];
      let plein = 0, ombre = 0;
      for (let j = y; j < y + k; j++) for (let i = x; i < x + k; i++) {
        const q = j * w + i, v = image[q];
        cases.push(q);
        if (k > 1 && apprise(q)) continue;
        if (v === OMBRE) ombre++;
        else if (v > OMBRE) { plein++; TEINTES[v].forEach((c, e) => { total[e] += c; }); }
      }
      const c = plein >= k * k * 0.4 ? total.map((t) => t / plein) : plein + ombre >= k * k * 0.5 && !nuit ? TEINTES[OMBRE] : null;
      if (c) { const paire = [c, plein >= k * k * 0.4 ? gris(c, nuit) : c]; cases.forEach((q) => { S[q] = paire; }); }
    }
    return S;
  };
  const prets = new Map(), rendu = (image, k, nuit) => {
    const cle = `${images.indexOf(image)} ${k} ${nuit}`;
    if (!prets.has(cle)) prets.set(cle, reduire(image, k, nuit));
    return prets.get(cle);
  };
  // La couleur d'un point, à mi-chemin m entre son gris (0) et sa couleur (1).
  const teinte = (p, m) => (!p ? 0 : couleur(m >= 1 ? p[0] : p[0].map((v, i) => p[1][i] + (v - p[1][i]) * m)));
  if (o.k) {
    // Le programme se lit ligne par ligne. Les lignes apprises s'exécutent l'une après l'autre, puis le curseur clignote devant la suivante, à mi-chemin.
    const nombre = o.k.length / 3, curseur = faits.indexOf("0"), attente = curseur < 0 ? [base, base] : [complet(o.k[2 * curseur]), complet(o.k[2 * curseur + 1])];
    const passage = Array.from({ length: nombre }, (_, i) => i).filter((i) => faits[i] === "1");
    images.push(...attente, ...passage.map((i) => complet(o.k[2 * nombre + i])));
    const pause = curseur < 0 ? [[0, 2600]] : [0, 1, 0, 1, 0, 1].map((e) => [e, 520]);
    return { w, h, temps: [...pause, ...passage.map((_, i) => [2 + i, 110])], peindre(part, [i], nuit, sortie) {
      const [allume, eteint] = attente, image = images[images.length - passage.length - 2 + i], [gros, fin] = TAILLES_PROGRAMME, net = rendu(i > 1 ? image : base, fin, nuit), brut = rendu(eteint, gros, nuit), ligne = rendu(eteint, fin, nuit), trait = rendu(allume, fin, nuit);
      for (let q = 0; q < n; q++) {
        const acquis = apprise(q) || (i > 1 && !lignes[q] && image[q] !== base[q]);
        sortie[q] = i !== 1 && allume[q] !== eteint[q] ? teinte(trait[q], 1) : acquis ? teinte(net[q], 1) : curseur > 0 && lignes[q] === curseur + 1 ? teinte(ligne[q], 0.5) : teinte(brut[q], 0);
      }
    } };
  }
  // avant[x] : la part du dessin qui se trouve à gauche de la colonne x.
  const avant = new Float32Array(w + 1), tailles = TAILLES[taille];
  for (let x = 0; x < w; x++) { let c = 0; for (let y = 0; y < h; y++) if (base[y * w + x] > OMBRE) c++; avant[x + 1] = avant[x] + c / tons.length; }
  return { w, h, temps: o.t, gauche: avant.findIndex((v) => v > 0) - 1, peindre(part, [i], nuit, sortie) {
    const vues = tailles.map((k) => rendu(images[i], k, nuit));
    // Le passage traverse l'image. La couleur y monte peu à peu, et chaque bloc se divise à son propre moment.
    const couvrir = (x, y, e) => {
      const k = tailles[e], m = Math.max(0, Math.min(1, (part * (1 + PASSAGE) - avant[x + (k >> 1)]) / PASSAGE));
      if (k > 1 && m + (m > 0 && m < 1 ? hasard(x + e * 997, y) * HASARD : 0) >= (e + 1) / tailles.length) { const d = tailles[e + 1]; for (let j = 0; j < k; j += d) for (let l = 0; l < k; l += d) couvrir(x + l, y + j, e + 1); return; }
      const c = m * m * (3 - 2 * m) * CRANS, cran = (k > 1 ? c : Math.floor(c + TRAME[(y & 3) * 4 + (x & 3)])) / CRANS;
      for (let j = y; j < y + k; j++) for (let q = j * w + x; q < j * w + x + k; q++) sortie[q] = teinte(vues[e][q], cran);
    };
    for (let y = 0; y < h; y += tailles[0]) for (let x = 0; x < w; x += tailles[0]) couvrir(x, y, 0);
  } };
}

const calme = matchMedia("(prefers-reduced-motion: reduce)");
const TOILES = new Map();
// La largeur du plus grand objet de l'accueil, sans son ombre, en pixels du dessin.
const LARGEUR_PETITE = 60;
const teinter = () => TOILES.forEach((t) => t.dessiner());

function toile(el, rang) {
  const { nom, taille, faits } = el.dataset, o = composer(taille, nom, faits), { w, temps } = o, lien = el.closest("a"), ctx = el.getContext("2d"), fixe = temps.length < 2;
  el.width = w; el.height = o.h;
  const points = ctx.createImageData(w, o.h), tampon = new Uint32Array(points.data.buffer);
  let part = Number(el.dataset.part), cible = part, pas = 0, minuteur = 0, image = 0, visible = false;

  const dessiner = () => {
    o.peindre(part, temps[pas], document.documentElement.className === "dark", tampon);
    ctx.putImageData(points, 0, 0);
  };
  // Sur l'accueil, un objet pas encore commencé reste au repos. Il s'anime au survol.
  const eveille = () => visible && !fixe && !calme.matches && !document.hidden && (taille !== "petite" || part > 0 || lien?.matches(":hover, :focus-visible"));
  const tourner = () => {
    clearTimeout(minuteur);
    minuteur = 0;
    if (!eveille()) { if (pas) { pas = 0; dessiner(); } return; }
    minuteur = setTimeout(() => { pas = (pas + 1) % temps.length; dessiner(); tourner(); }, temps[pas][1]);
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
    // Côte à côte, les objets partagent la même échelle, et chacun commence au bord de sa colonne. Seule l'ombre dépasse.
    const place = taille === "petite" ? el.parentElement.clientWidth / LARGEUR_PETITE : el.parentElement.clientWidth / w;
    const z = Math.max(1, Math.floor(Math.min(voulu, place) * dpr + 0.01)) / dpr;
    el.style.width = `${w * z}px`;
    if (taille === "petite") el.style.marginLeft = `${-o.gauche * z}px`;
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
  TOILES.forEach((t, el) => { if (!el.isConnected) { t.arreter(); TOILES.delete(el); } });
  document.querySelectorAll("canvas.objet").forEach((el, i) => { if (!TOILES.has(el)) TOILES.set(el, toile(el, i)); });
}
const colorer = (part) => TOILES.forEach((t) => t.colorer(part));
addEventListener("resize", () => TOILES.forEach((t) => t.ajuster()));
document.addEventListener("visibilitychange", () => TOILES.forEach((t) => t.tourner()));
calme.addEventListener("change", () => TOILES.forEach((t) => t.tourner()));
