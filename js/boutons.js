// Le bouton principal, en bas de l'écran : des gros pixels qui s'écartent sous le curseur et se referment derrière lui.
// À l'appui, une teinte foncée part du point touché. Au clavier, l'effet se place du côté de la flèche.
const FLECHE = pixels("suite", 2);
// Le texte est écrit deux fois. La copie prend l'autre teinte et n'apparaît que dans les vides, pour rester lisible.
const dansBouton = (texte) => `<svg class="pixels" preserveAspectRatio="none" shape-rendering="crispEdges" aria-hidden="true"><path class="plein"/><path class="fonce"/></svg><span class="mot">${h(texte)}${FLECHE}</span><span class="vides" aria-hidden="true"><span class="mot">${h(texte)}${FLECHE}</span></span>`;
const bouton = (texte, href) => `<a class="bouton" draggable="false" href="${href}">${dansBouton(texte)}</a>`;

const COTE = 8, RANGS = 7;                 // un bouton fait 7 pixels de haut, de 8 points chacun
const RAYON_X = 36, RAYON_Y = 38;          // la zone touchée autour du curseur
const ONDE = 260, ANNEAU = 140;            // durée de la teinte foncée, et sa durée minimale, en ms

// Le contour d'un ensemble de cases, en un seul tracé : aucune couture entre les pixels, quel que soit le zoom.
function contour(large, haut, cote, x0, y0, prise, kx = 1) {
  const L = large + 1, bords = new Map(), ajouter = (a, b) => (bords.has(a) ? bords.get(a).push(b) : bords.set(a, [b]));
  const ici = (c, l) => c >= 0 && l >= 0 && c < large && l < haut && prise(c, l);
  for (let l = 0; l < haut; l++) for (let c = 0; c < large; c++) if (prise(c, l)) {
    const v = l * L + c;
    if (!ici(c, l - 1)) ajouter(v, v + 1);
    if (!ici(c + 1, l)) ajouter(v + 1, v + 1 + L);
    if (!ici(c, l + 1)) ajouter(v + 1 + L, v + L);
    if (!ici(c - 1, l)) ajouter(v + L, v);
  }
  let d = "";
  while (bords.size) {
    const depart = bords.keys().next().value;
    let v = depart, sens = 0, signe = "M";
    do {
      const suite = bords.get(v), z = suite.pop();
      if (!suite.length) bords.delete(v);
      if (z - v !== sens) { d += `${signe}${Math.round((x0 + (v % L) * cote) * kx * 100) / 100} ${y0 + Math.floor(v / L) * cote}`; signe = "L"; }
      sens = z - v;
      v = z;
    } while (v !== depart);
    d += "z";
  }
  return d;
}

function monterBouton(b) {
  const dessin = b.querySelector(".pixels"), [plein, fonce] = dessin.children, mot = b.querySelector(".mot"), vides = b.querySelector(".vides"), hasard = (de) => (Math.random() - 0.5) * de;
  let P = [], colonnes = 0, W = 0, H = 0, kx = 1, largeur = 0, cadre = null, souris = null, ondes = [], avant = 0, image = 0, oubli = 0;

  // La grille a un nombre entier de colonnes. Elle est étirée de moins d'un demi-point par colonne (kx) pour remplir le bouton.
  // cadre : la place du texte, en cases de 2 points. C'est là que les vides comptent.
  const mesurer = () => {
    const style = getComputedStyle(b), l = parseFloat(style.width);
    if (!l) return;
    if (l !== largeur) {
      largeur = l; H = Math.round(parseFloat(style.height)); colonnes = Math.max(8, Math.round(l / COTE)); W = colonnes * COTE; kx = l / W;
      P = Array.from({ length: colonnes * RANGS }, (_, i) => ({ c: i % colonnes, l: Math.floor(i / colonnes), bord: Math.random(), elan: 0.35 + Math.random() * 0.65, jx: hasard(9), jy: hasard(9), retard: Math.random() * 60, x: 0, y: 0 }));
      dessin.setAttribute("viewBox", `0 0 ${W} ${H}`);
      plein.setAttribute("d", `M0 0H${W}V${H}H0z`);
      fonce.setAttribute("d", "");
    }
    const x = Math.floor(mot.offsetLeft / kx / 2) - 1, y = Math.floor(mot.offsetTop / 2) - 1;
    cadre = { x, y, w: Math.ceil((mot.offsetLeft + mot.offsetWidth) / kx / 2) + 1 - x, h: Math.ceil((mot.offsetTop + mot.offsetHeight) / 2) + 1 - y };
  };

  const estFonce = (p, t) => ondes.some((o) => {
    const attente = calme.matches ? 0 : Math.hypot(p.c * COTE + 4 - o.x, p.l * COTE + 4 - o.y) / o.vitesse + p.retard;
    return t - o.debut >= attente && !(o.fin && t - Math.max(o.fin, o.debut + ANNEAU) >= attente);
  });
  const but = (p) => {
    if (!souris || p.fonce) return [0, 0];
    const dx = (p.c * COTE + 4 - souris.x) / RAYON_X, dy = (p.l * COTE + 4 - souris.y) / RAYON_Y, d = Math.hypot(dx, dy);
    if (d > 0.62 + p.bord * 0.5) return [0, 0];
    const e = (2 + (Math.max(0, 1 - d) * 15 + 2) * p.elan) * souris.force, cote = p.c < 3 ? -1 : p.c > colonnes - 4 ? 1 : 0;
    if (cote) return [cote * (3 + e) + p.jx * 0.3, ((p.l - 3) / 3) * e * 0.8 + p.jy * 0.8 * souris.force];
    // Derrière le texte, un pixel sort franchement de la ligne, vers le haut ou le bas : les lettres restent entières.
    const sens = p.l === 3 ? (p.jy < 0 ? -1 : 1) : Math.sign(p.l - 3), saut = [13, 7, 4, 4][Math.abs(p.l - 3)];
    return [p.jx * 0.7 + dx * 4, sens * (saut + e * 0.7)];
  };

  const decouper = () => {
    const pris = new Uint8Array(cadre.w * cadre.h);
    P.forEach((p) => {
      const x = (p.c * COTE + p.X) / 2 - cadre.x, y = (p.l * COTE + p.Y) / 2 - cadre.y;
      for (let l = Math.max(0, y); l < Math.min(cadre.h, y + 4); l++) for (let c = Math.max(0, x); c < Math.min(cadre.w, x + 4); c++) pris[l * cadre.w + c] = 1;
    });
    const d = pris.includes(0) ? contour(cadre.w, cadre.h, 2, cadre.x * 2, cadre.y * 2, (c, l) => !pris[l * cadre.w + c], kx) : "";
    vides.style.clipPath = d && `path("${d}")`;
    vides.style.visibility = d ? "visible" : "hidden";
  };
  const carre = (p) => `M${p.c * COTE + p.X} ${p.l * COTE + p.Y}h8v8h-8z`;
  const dessiner = (t) => {
    image = 0;
    if (!cadre) return;
    const dt = Math.min(40, avant ? t - avant : 16);
    let bouge = false;
    avant = t;
    ondes = ondes.filter((o) => !o.fin || t - Math.max(o.fin, o.debut + ANNEAU) < ONDE + 60);
    P.forEach((p) => {
      p.fonce = estFonce(p, t);
      const [x, y] = but(p), sort = x || y, k = calme.matches ? 1 : 1 - Math.exp(-dt / (p.fonce ? 45 : sort ? 55 : 120));
      p.x += (x - p.x) * k; p.y += (y - p.y) * k;
      if (Math.abs(x - p.x) + Math.abs(y - p.y) > 0.4) bouge = true; else { p.x = x; p.y = y; }
      p.X = Math.round(p.x / 2) * 2; p.Y = Math.round(p.y / 2) * 2;
      if (!sort && Math.max(Math.abs(p.x), Math.abs(p.y)) < 3) p.X = p.Y = 0;
      p.range = !p.X && !p.Y;
    });
    const loin = P.filter((p) => !p.range), ici = (c, l) => P[l * colonnes + c];
    plein.setAttribute("d", contour(colonnes, RANGS, COTE, 0, 0, (c, l) => ici(c, l).range) + loin.map(carre).join(""));
    fonce.setAttribute("d", P.some((p) => p.fonce) ? contour(colonnes, RANGS, COTE, 0, 0, (c, l) => ici(c, l).range && ici(c, l).fonce) + loin.filter((p) => p.fonce).map(carre).join("") : "");
    decouper();
    if (bouge || ondes.some((o) => o.fin || t - o.debut < ONDE + 80)) reveiller(); else avant = 0;
  };
  const reveiller = () => { if (!image) image = requestAnimationFrame(dessiner); };

  const fleche = () => (mot.offsetLeft + mot.offsetWidth) / kx + 15;
  // Sans animation, l'effet garde une seule place, près de la flèche.
  const viser = (x, y, force = 1) => { souris = calme.matches ? { x: fleche(), y: H / 2, force } : { x, y, force }; reveiller(); };
  const appuyer = (x, y) => {
    const loin = Math.max(...[[0, 0], [W, 0], [0, H], [W, H]].map(([a, z]) => Math.hypot(a - x, z - y)));
    ondes = [...ondes.slice(-2), { x, y, debut: performance.now(), fin: 0, vitesse: loin / ONDE }];
    reveiller();
  };
  const lacher = () => { ondes.forEach((o) => { o.fin ||= performance.now(); }); reveiller(); };
  const lieu = (e) => { const r = b.getBoundingClientRect(); return [((e.clientX - r.left) * W) / r.width, ((e.clientY - r.top) * H) / r.height]; };
  const sur = (noms, f) => noms.split(" ").forEach((n) => b.addEventListener(n, f));

  sur("pointerenter pointermove", (e) => { clearTimeout(oubli); if (e.type === "pointerenter") mesurer(); viser(...lieu(e)); });
  sur("pointerdown", (e) => { if (e.button) return; clearTimeout(oubli); viser(...lieu(e)); appuyer(...lieu(e)); });
  sur("pointerup", lacher);
  // Au doigt, l'effet reste visible un instant après le contact.
  sur("pointerleave pointercancel", (e) => { lacher(); clearTimeout(oubli); oubli = setTimeout(() => { souris = null; reveiller(); }, e.pointerType === "touch" && e.type === "pointerleave" ? 420 : 0); });
  sur("focus", () => { if (b.matches(":focus-visible")) viser(fleche(), H / 2, 0.5); });
  sur("blur", () => { souris = null; lacher(); });
  sur("keydown", (e) => { if ((e.key === "Enter" || (e.key === " " && b.tagName === "BUTTON")) && !e.repeat) appuyer(fleche(), H / 2); });
  sur("keyup", (e) => { if (e.key === " " || e.key === "Enter") lacher(); });
  mesurer();
  const taille = new ResizeObserver(() => { mesurer(); reveiller(); });
  taille.observe(b);
  taille.observe(mot);
}

// À appeler après chaque changement d'écran.
function monterBoutons() {
  document.querySelectorAll(".bouton:not([data-pret])").forEach((b) => { b.dataset.pret = ""; monterBouton(b); });
}
