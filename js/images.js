// Les objets en pixel art. Un objet est une seule image, finie. Ce qui est appris s'y lit de gauche à droite : le dessin net et en couleur
// d'un côté, la même image en gros pixels gris de l'autre, et entre les deux un palier à mi-chemin. Les dessins viennent de js/objets.js.
// part : ce qui est appris, de 0 à 1. faits : une suite de 0 et de 1, une étape par chiffre, pour le programme découpé en lignes.
const objet = (nom, taille, part, faits = "") => `<canvas class="objet ${taille}" data-nom="${nom}" data-taille="${taille}" data-part="${part}" data-faits="${faits}" aria-hidden="true"></canvas>`;

// Les trois précisions, selon la taille du plus gros pixel : la taille d'un pixel, et le chemin fait du gris vers la couleur.
// Les deux dernières servent au programme, dont les lignes sont fines : ce qui reste à apprendre, puis la ligne en cours.
const precisions = (gros) => [[gros, 0], [gros / 2, 0.5], [1, 1], [gros / 2, 0], [gros / 3, 0.5]];
const GROS = { petite: 4, grande: 6, etape: 6 };
// La part de l'image prise par le palier du milieu.
const BANDE = 0.3;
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
  const o = OBJETS[taille][nom], { w, h } = o, PRECISIONS = precisions(GROS[taille]), n = w * h, base = deplier(o.i[0]), complet = (s) => deplier(s).map((v, q) => v || base[q]), images = [base, ...o.i.slice(1).map(complet)];
  const lignes = o.s && deplier(o.s), apprise = (q) => lignes && lignes[q] && faits[lignes[q] - 1] === "1";
  // Les gris vont du plus sombre au plus clair de l'objet : il reste lisible quelle que soit sa couleur.
  const tons = [...base].filter((v) => v > OMBRE).map((v) => lumiere(TEINTES[v])).sort((a, b) => a - b), bas = tons[Math.floor(tons.length * 0.1)], haut = tons[Math.floor(tons.length * 0.95)];
  const gris = (c, nuit) => { const l = Math.max(0, Math.min(1, (lumiere(c) - bas) / (haut - bas))), g = nuit ? 40 + 72 * l : 138 + 92 * l; return nuit ? [g, g, g * 1.08] : [g, g, g * 0.985]; };
  const adoucir = (c, force, nuit) => { if (force === 1) return c; const g = gris(c, nuit); return c.map((v, i) => g[i] + (v - g[i]) * force); };
  // L'image dans une précision. Un gros pixel est à l'objet, à son ombre ou au fond, selon ce qui le remplit.
  const reduire = (image, [k, force], nuit) => {
    const S = new Uint32Array(n);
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
      const c = plein >= k * k * 0.4 ? couleur(adoucir(total.map((t) => t / plein), force, nuit)) : plein + ombre >= k * k * 0.5 && !nuit ? couleur(TEINTES[OMBRE]) : 0;
      if (c) cases.forEach((q) => { S[q] = c; });
    }
    return S;
  };
  const prets = new Map(), rendu = (image, precision, nuit) => {
    const cle = `${images.indexOf(image)} ${precision} ${nuit}`;
    if (!prets.has(cle)) prets.set(cle, reduire(image, PRECISIONS[precision], nuit));
    return prets.get(cle);
  };
  if (o.k) {
    // Le programme se lit ligne par ligne. Les lignes apprises s'exécutent l'une après l'autre, puis le curseur clignote devant la suivante, à mi-chemin.
    const nombre = o.k.length / 3, curseur = faits.indexOf("0"), attente = curseur < 0 ? [base, base] : [complet(o.k[2 * curseur]), complet(o.k[2 * curseur + 1])];
    const passage = Array.from({ length: nombre }, (_, i) => i).filter((i) => faits[i] === "1");
    images.push(...attente, ...passage.map((i) => complet(o.k[2 * nombre + i])));
    const pause = curseur < 0 ? [[0, 2600]] : [0, 1, 0, 1, 0, 1].map((e) => [e, 520]);
    return { w, h, temps: [...pause, ...passage.map((_, i) => [2 + i, 110])], peindre(part, [i], nuit, sortie) {
      const [allume, eteint] = attente, image = images[images.length - passage.length - 2 + i], net = rendu(i > 1 ? image : base, 2, nuit), brut = rendu(eteint, 3, nuit), milieu = curseur > 0 ? rendu(eteint, 4, nuit) : brut, trait = rendu(allume, 2, nuit);
      for (let q = 0; q < n; q++) sortie[q] = i !== 1 && allume[q] !== eteint[q] ? trait[q] : apprise(q) || (i > 1 && !lignes[q] && image[q] !== base[q]) ? net[q] : lignes[q] === curseur + 1 ? milieu[q] : brut[q];
    } };
  }
  // avant[x] : la part du dessin qui se trouve à gauche de la colonne x.
  const avant = new Float32Array(w + 1);
  for (let x = 0; x < w; x++) { let c = 0; for (let y = 0; y < h; y++) if (base[y * w + x] > OMBRE) c++; avant[x + 1] = avant[x] + c / tons.length; }
  return { w, h, temps: o.t, gauche: avant.findIndex((v) => v > 0) - 1, peindre(part, [i], nuit, sortie) {
    // Le front avance de la gauche, à 0, jusqu'à la droite, à 1. Un gros pixel change d'un bloc.
    const front = [part * (1 + BANDE), part * (1 + BANDE) - BANDE];
    for (let x = 0; x < w; x++) {
      let e = 0;
      while (e < 2 && avant[x - (x % PRECISIONS[e][0]) + PRECISIONS[e][0] / 2 | 0] < front[e]) e++;
      if (part >= 1) e = 2;
      const S = rendu(images[i], e, nuit);
      for (let q = x; q < n; q += w) sortie[q] = S[q];
    }
  } };
}

const calme = matchMedia("(prefers-reduced-motion: reduce)");
const TOILES = new Map();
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
    const place = taille === "petite" ? (el.parentElement.clientWidth + 34) / 100 : el.parentElement.clientWidth / w;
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
