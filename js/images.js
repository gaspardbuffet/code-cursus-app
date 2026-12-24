// Les objets en pixel art. Un objet commence en gros pixels gris, sans détail. À mesure que le sujet est appris, il gagne en résolution, en tons,
// en couleur puis en détails. Les dessins viennent de js/objets.js.
// part : ce qui est appris, de 0 à 1. faits : une suite de 0 et de 1, une étape par chiffre, pour le programme découpé en lignes.
const objet = (nom, taille, part, faits = "") => `<canvas class="objet ${taille}" data-nom="${nom}" data-taille="${taille}" data-part="${part}" data-faits="${faits}" aria-hidden="true"></canvas>`;

// La part où chaque niveau est atteint. La lecture mène aux couleurs simples (0,5), le quiz au dessin fini (1).
const PALIERS = [0, 1 / 6, 1 / 3, 1 / 2, 1];
// Trame de 4 sur 4 : elle adoucit la limite entre deux niveaux.
const TRAME = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], LIMITE = 14;
const deplier = (s) => {
  const paires = atob(s), L = [];
  for (let i = 0; i < paires.length; i += 2) for (let n = paires.charCodeAt(i + 1); n; n--) L.push(paires.charCodeAt(i));
  return Uint8Array.from(L);
};
// Prépare un objet : son rythme, et peindre(part, pas, sortie), qui donne le numéro de couleur de chaque pixel.
function composer(o, faits) {
  const { w, h } = o, n = w * h, sections = o.s && deplier(o.s), fin = sections ? sections.reduce((a, b) => Math.max(a, b)) : 0;
  // Un niveau se prépare à sa première utilisation. « ou » : le gros pixel qui couvre un pixel. « seuil » : quand il passe au niveau suivant.
  const niveaux = o.n.map(([k, dx, dy, base, suite]) => {
    let pret;
    return () => {
      if (pret) return pret;
      const lw = Math.ceil((w + dx) / k), ou = new Uint32Array(n), seuil = new Float32Array(n), images = [deplier(base)];
      suite.forEach((d) => images.push(deplier(d).map((v, q) => v || images[0][q])));
      for (let q = 0; q < n; q++) {
        const x = Math.floor(((q % w) + dx) / k), y = Math.floor((Math.floor(q / w) + dy) / k);
        const cx = Math.max(0, Math.min(w - 1, x * k + (k >> 1) - dx)), cy = Math.max(0, Math.min(h - 1, y * k + (k >> 1) - dy)), s = fin && sections[cy * w + cx];
        ou[q] = y * lw + x;
        seuil[q] = ((s ? ((s - 1) / fin) * w : cx) + (TRAME[(y % 4) * 4 + (x % 4)] / 16) * LIMITE) / (w + LIMITE);
      }
      return (pret = { ou, seuil, images });
    };
  });
  if (o.k) {
    // Le programme : les lignes apprises s'exécutent l'une après l'autre, puis le curseur clignote devant la suivante.
    const lignes = o.k.length / 3, curseur = faits.indexOf("0"), extras = o.k.map(deplier), brut = niveaux[0](), net = niveaux[1](), apprise = (q) => sections[q] && faits[sections[q] - 1] === "1";
    const passage = Array.from({ length: lignes }, (_, i) => i).filter((i) => faits[i] === "1").map((i) => [2 * lignes + i, 110]);
    const attente = curseur < 0 ? [[-1, 2600]] : [0, 1, 0, 1, 0, 1].map((e) => [2 * curseur + e, 520]);
    return { w, h, temps: [...attente, ...passage], peindre(part, [i], sortie) {
      // Pendant l'exécution, le curseur reste allumé.
      const K = extras[i], enCours = i >= 2 * lignes, repos = enCours && curseur >= 0 ? extras[2 * curseur] : null;
      for (let q = 0; q < n; q++) sortie[q] = (K && (!enCours || !sections[q] || apprise(q)) && K[q]) || (repos && repos[q]) || (apprise(q) ? net.images[0][q] : brut.images[0][brut.ou[q]]);
    } };
  }
  return { w, h, temps: o.t, peindre(part, [i], sortie) {
    let k = PALIERS.length - 1;
    while (part < PALIERS[k]) k--;
    const avant = niveaux[k](), A = avant.images[i], suivant = k < PALIERS.length - 1 && part > PALIERS[k] ? niveaux[k + 1]() : null, B = suivant?.images[i], avance = suivant && (part - PALIERS[k]) / (PALIERS[k + 1] - PALIERS[k]);
    for (let q = 0; q < n; q++) sortie[q] = suivant && avant.seuil[q] < avance ? B[suivant.ou[q]] : A[avant.ou[q]];
  } };
}

const calme = matchMedia("(prefers-reduced-motion: reduce)");
const TOILES = new Map();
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
  const { nom, taille, faits } = el.dataset, o = composer(OBJETS[taille][nom], faits), { w, temps } = o, lien = el.closest("a"), ctx = el.getContext("2d"), fixe = temps.length < 2;
  el.width = w; el.height = o.h;
  const points = ctx.createImageData(w, o.h), tampon = new Uint32Array(points.data.buffer), couleurs = new Uint8Array(tampon.length);
  let part = Number(el.dataset.part), cible = part, pas = 0, minuteur = 0, image = 0, visible = false;

  const dessiner = () => {
    o.peindre(part, temps[pas], couleurs);
    for (let q = 0; q < tampon.length; q++) tampon[q] = teintes[couleurs[q]];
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
