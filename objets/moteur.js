// Moteur des objets : des volumes isométriques décrits par des fonctions de distance, rendus en pixels et en rampes de tons.
// À l'écran, x' = X - Y et y' = (X + Y) / 2 - Z. L'œil est en (1, 1, 1). La lumière vient du haut à droite, de derrière :
// le dessus est clair, le flanc droit (+X) est chaud, le flanc gauche (+Y) est froid.
const { abs, max, min, hypot, floor, round, sin, cos, atan2, PI } = Math;
const unite = (a) => { const l = hypot(...a) || 1; return a.map((v) => v / l); };
const LUMIERE = unite([0.74, -0.36, 0.57]);

/* Couleurs. Chaque matière a deux rampes, [chaude, froide], du plus sombre au plus clair. */
const RAMPES = {
  beige: [["#54333a", "#8c5f4e", "#c09270", "#e3c298", "#f7e5c4", "#fffbee"], ["#33304f", "#5c5678", "#8a829c", "#b3aab5", "#d6cdcb", "#efe8e0"]],
  rouge: [["#5a1026", "#961a22", "#d42d12", "#f2603a", "#ff9668", "#ffd0a4"], ["#3d0d2c", "#6a1432", "#9e1e2c", "#c93024", "#ea5636", "#ff8a5e"]],
  bleu: [["#20285a", "#325099", "#4a7ccb", "#74aae6", "#aad6f5", "#e4f6fc"], ["#171a45", "#263376", "#3a52a4", "#567ac8", "#80a8e2", "#b6d8f4"]],
  metal: [["#3c3547", "#6e6270", "#a4949a", "#d2c5c0", "#f0e8df", "#ffffff"], ["#242846", "#414a72", "#69769e", "#96a4c4", "#c4d0e2", "#ebf2f9"]],
  vert: [["#1c4038", "#2c6a48", "#549a4c", "#8fc558", "#cbe57a", "#f2f9b8"], ["#152f3c", "#1f5148", "#357c4c", "#5ea452", "#94c864", "#c8e688"]],
  mer: [["#17305e", "#1f5690", "#2f86ba", "#5cb6d2", "#9cdfe2", "#dff8f2"], ["#141f4c", "#1b3d78", "#26669e", "#3f92bc", "#74c0d4", "#b0e4e4"]],
  or: [["#6e351e", "#b06a2a", "#eaa838", "#ffd46c", "#fff0b0", "#fffbe2"], ["#4a2434", "#7c4632", "#b87a38", "#dea648", "#f6cc70", "#ffe8a6"]],
  encre: [["#17132a", "#221e3a", "#322d4e", "#4a4468", "#6c668a", "#9a96b2"], ["#110e22", "#1a1730", "#272342", "#3a3558", "#565076", "#7e799c"]],
  ecran: [["#0a2530", "#0d3a42", "#125257", "#1a6f6c", "#2f978a", "#6fd0b4"], ["#081d29", "#0a2d37", "#0f4249", "#155c5c", "#267f76", "#58b89e"]],
};
const TON = { rouge: -1.15, bleu: -0.9, vert: -1.2, mer: -0.8, or: -0.9, metal: -0.35 };
const TON_GRIS = { beige: 0.5, metal: 0.3, rouge: 0.6, bleu: 0.4, vert: 0.4, mer: 0.5, or: 0.6, encre: -2.6, ecran: -2.4 };
const LUEURS = { signe: "#a8ffd2", feu: "#ffd46c", vif: "#ff7a55", blanc: "#ffffff" };
const CONTOUR = "#1a1330", OMBRE = "#e4e6ee";
const GRIS = ["#a6a6a3", "#bdbdba", "#d1d1ce", "#e2e2df", "#f0f0ee", "#fafaf9"], CONTOUR_GRIS = "#a0a09d", LIGNE_GRISE = "#bdbdb8", BRUT = ["#92928e", "#adada9", "#c9c9c5", "#dfdfdc"], OMBRE_GRISE = "#f1f1ef", MESSAGE_GRIS = "#8c8c88";
// Le thème sombre garde les couleurs, change les gris et enlève l'ombre au sol.
const NUIT = { "#a6a6a3": "#1a1922", "#bdbdba": "#23222d", "#d1d1ce": "#2e2d39", "#e2e2df": "#3c3b49", "#f0f0ee": "#4e4d5d", "#fafaf9": "#666577", [CONTOUR_GRIS]: "#111018", [LIGNE_GRISE]: "#615f76", [OMBRE_GRISE]: null, [OMBRE]: null, "#92928e": "#1f1e29", "#adada9": "#2b2a36", "#c9c9c5": "#3b3a47", "#dfdfdc": "#4e4d5d", [MESSAGE_GRIS]: "#9a98b0" };

/* Formes. Chacune donne la distance d'un point à sa surface, négative à l'intérieur. « a » arrondit les arêtes. */
const boite = (x0, y0, z0, x1, y1, z1, a = 0) => {
  const c = [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], d = [(x1 - x0) / 2 - a, (y1 - y0) / 2 - a, (z1 - z0) / 2 - a];
  return (x, y, z) => arrondi(a, abs(x - c[0]) - d[0], abs(y - c[1]) - d[1], abs(z - c[2]) - d[2]);
};
const arrondi = (a, ...d) => hypot(...d.map((v) => max(v, 0))) + min(max(...d), 0) - a;
const tranche = (v, v0, v1, a) => abs(v - (v0 + v1) / 2) - (v1 - v0) / 2 + a;
// Cylindres : debout, couché le long de Y, tourné vers la droite.
const fut = (cx, cy, r, z0, z1, a = 0) => (x, y, z) => arrondi(a, hypot(x - cx, y - cy) - r + a, tranche(z, z0, z1, a));
const futY = (cx, cz, r, y0, y1) => (x, y, z) => arrondi(0, hypot(x - cx, z - cz) - r, tranche(y, y0, y1, 0));
const futX = (cy, cz, r, x0, x1, a = 0) => (x, y, z) => arrondi(a, hypot(y - cy, z - cz) - r + a, tranche(x, x0, x1, a));
// Une boule est étirée en hauteur, pour paraître ronde vue d'en haut.
const boule = (cx, cy, cz, r) => (x, y, z) => hypot(x - cx, y - cy, (z - cz) / 1.2247) - r;
const oeuf = (cx, cy, cz, a, b, c) => (x, y, z) => {
  const X = (x - cx) / a, Y = (y - cy) / b, Z = (z - cz) / c, k = hypot(X, Y, Z), g = hypot(X / a, Y / b, Z / c);
  return g < 1e-6 ? -min(a, b, c) : (k * (k - 1)) / g;
};
// Trait épais dans le plan (Y, Z), et polygone du même plan, tous deux épaissis de x0 à x1.
const versSegment = (y, z, [ay, az], [by, bz]) => {
  const u = by - ay, v = bz - az, t = max(0, min(1, ((y - ay) * u + (z - az) * v) / (u * u + v * v || 1)));
  return hypot(y - ay - u * t, z - az - v * t);
};
const trace = (P, r, x0, x1, a = 1) => (x, y, z) => {
  let m = 1e9;
  for (let i = 0; i + 1 < P.length; i++) m = min(m, versSegment(y, z, P[i], P[i + 1]));
  return arrondi(a, m - r + a, tranche(x, x0, x1, a));
};
const forme = (P, x0, x1, a = 0.8) => (x, y, z) => {
  let d = 1e9, dedans = false;
  P.forEach((p, i) => {
    const q = P[(i || P.length) - 1];
    d = min(d, versSegment(y, z, p, q));
    if (p[1] > z !== q[1] > z && y < ((q[0] - p[0]) * (z - p[1])) / (q[1] - p[1]) + p[0]) dedans = !dedans;
  });
  return arrondi(a, (dedans ? -d : d) + a, tranche(x, x0, x1, a));
};
const arc = (cy, cz, r, debut, fin, n = 10) => Array.from({ length: n + 1 }, (_, i) => { const a = debut + ((fin - debut) * i) / n; return [cy + cos(a) * r, cz + sin(a) * r]; });
// Tube le long d'une suite de points de l'espace. « long » dit où l'on en est, de 0 à 1.
function corde(P, r) {
  const segment = (i, x, y, z) => {
    const a = P[i], b = P[i + 1], u = b[0] - a[0], v = b[1] - a[1], w = b[2] - a[2];
    const t = max(0, min(1, ((x - a[0]) * u + (y - a[1]) * v + (z - a[2]) * w) / (u * u + v * v + w * w)));
    return [hypot(x - a[0] - u * t, y - a[1] - v * t, z - a[2] - w * t), i + t];
  };
  // Une grille garde, pour chaque région, les seuls segments assez proches pour compter.
  const c = 8, demi = c * 0.87, grille = new Map();
  const region = (x, y, z) => {
    const i = floor(x / c), j = floor(y / c), k = floor(z / c), cle = (i + 200) * 160000 + (j + 200) * 400 + k + 200;
    if (!grille.has(cle)) {
      const d = P.slice(1).map((_, n) => segment(n, (i + 0.5) * c, (j + 0.5) * c, (k + 0.5) * c)[0]), m = min(...d);
      grille.set(cle, { m, L: m > c * 2 ? [] : d.map((v, n) => [v, n]).filter(([v]) => v <= m + 2 * demi).map(([, n]) => n) });
    }
    return grille.get(cle);
  };
  const proche = (x, y, z) => region(x, y, z).L.reduce((b, i) => { const s = segment(i, x, y, z); return s[0] < b[0] ? s : b; }, [1e9, 0]);
  return {
    f: (x, y, z) => { const g = region(x, y, z); return g.L.length ? proche(x, y, z)[0] - r : g.m - demi - r; },
    long: (x, y, z) => proche(x, y, z)[1] / (P.length - 1),
  };
}
const moins = (a, b) => (x, y, z) => max(a(x, y, z), -b(x, y, z));
const plus = (...F) => (x, y, z) => { let m = 1e9; for (const f of F) m = min(m, f(x, y, z)); return m; };
const tourne = (f, a) => { const c = cos(a), s = sin(a); return (x, y, z) => f(x * c + y * s, y * c - x * s, z); };

/* Rendu. Une forme est { f, m } : sa distance, et sa matière en un point, [rampe, écart de ton, lueur éventuelle].
   Options d'une forme : courbe (dégradé tramé), mou (sans arête claire), pose (sans contour), plat (peu de relief en gris),
   saut (profondeur qui déclenche un contour intérieur), sec (numéro de section), gris (jamais en couleur). */
function rendre(formes, { w, h, cx, cy, couleur = true, brut = false, portee = 12, apres }) {
  const n = w * h, id = new Int16Array(n).fill(-1), prof = new Float32Array(n), N = new Float32Array(n * 3), ton = new Float32Array(n), ombre = new Uint8Array(n), mat = new Array(n), sec = new Int8Array(n).fill(-1);
  const vive = (k) => couleur && !formes[k].gris;
  const scene = (x, y, z) => { let m = 1e9, k = -1; for (let i = 0; i < formes.length; i++) { const d = formes[i].f(x, y, z); if (d < m) { m = d; k = i; } } return [m, k]; };
  const dist = (x, y, z) => scene(x, y, z)[0];
  const cache = (x, y, z, loin = 130) => {
    let t = 1.2;
    for (let k = 0; k < 60 && t < loin; k++) { const d = dist(x + LUMIERE[0] * t, y + LUMIERE[1] * t, z + LUMIERE[2] * t); if (d < 0.12) return 1; t += max(0.35, d); }
    return 0;
  };
  const sol = (i, j) => { const u = i + 0.5 - cx, v = j + 0.25 - cy; return [v + u / 2, v - u / 2]; };

  // Le dessin brut : quatre tons, sans contour ni ombre au sol. Un ton par orientation, un de moins pour une matière sombre.
  const masses = () => {
    const rang = Int8Array.from(ton, (_, q) => {
      if (id[q] < 0) return -1;
      const g = [0, 1, 2].map((k) => N[3 * q + k]), l = 0.27 + 0.25 * max(0, g[2]) + (ombre[q] ? 0 : 0.72 * max(0, g[0] * LUMIERE[0] + g[1] * LUMIERE[1] + g[2] * LUMIERE[2]));
      return (l < 0.5 ? 1 : l < 0.86 ? 2 : 3) - (mat[q][0] === "encre" || mat[q][0] === "ecran" || mat[q][1] <= -0.9 ? 1 : 0);
    });
    // Ce qui n'a pas au moins quatre points du même ton autour de lui se fond dans son volume : il ne reste que les masses.
    const net = rang.map((r, q) => {
      if (r < 0) return r;
      const n = [0, 0, 0, 0];
      for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { const k = q + b * w + a; if (id[k] === id[q]) n[rang[k]]++; }
      return n[r] < 4 ? n.indexOf(max(...n)) : r;
    });
    // Un volume qui passe derrière un autre est un ton plus bas au bord : ils restent distincts.
    return Array.from(net, (r, q) => (r < 0 ? null : BRUT[max(0, r - ([q + 1, q - 1, q + w, q - w].some((k) => id[k] >= 0 && prof[k] > prof[q] + (formes[id[k]].saut || 1.4 * brut) && !formes[id[k]].pose) ? 1 : 0))]));
  };

  // 1. Un rayon par pixel, de l'œil vers le sol.
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const q = j * w + i, [sx, sy] = sol(i, j);
    let z = 215;
    for (let pas = 0; pas < 300 && z > -2; pas++) {
      const x = sx + z, y = sy + z, [d, k] = scene(x, y, z);
      if (d >= 0.06) { z -= max(0.05, d * 0.57); continue; }
      const e = 0.12, g = unite([dist(x + e, y, z) - dist(x - e, y, z), dist(x, y + e, z) - dist(x, y - e, z), dist(x, y, z + e) - dist(x, y, z - e)]);
      const F = formes[k], o = cache(x + g[0] * 0.5, y + g[1] * 0.5, z + g[2] * 0.5), m = F.m({ x, y, z, n: g });
      const eclat = max(0, g[0] * LUMIERE[0] + g[1] * LUMIERE[1] + g[2] * LUMIERE[2]);
      const base = (0.27 + 0.25 * max(0, g[2]) + 0.72 * eclat * (1 - o)) * 5.1 - 0.35 + (TON[m[0]] || 0) - (vive(k) && z < 2.5 ? 0.6 : 0);
      id[q] = k; prof[q] = z; N.set(g, q * 3); ombre[q] = o; mat[q] = m;
      ton[q] = !vive(k) && F.plat ? 2.3 + base * 0.36 + (m[1] || 0) : base + (m[1] || 0);
      if (F.sec) sec[q] = F.sec(x, y, z);
      break;
    }
  }

  // 2. Les arêtes claires : le bord d'un dessus, et l'angle entre deux flancs.
  const clair = Float32Array.from(ton);
  if (couleur) for (let j = 1; j < h - 1; j++) for (let i = 1; i < w - 1; i++) {
    const q = j * w + i, bas = q + w, gauche = q - 1;
    if (id[q] < 0 || formes[id[q]].mou || !vive(id[q])) continue;
    if (id[bas] === id[q] && N[3 * q + 2] > N[3 * bas + 2] + 0.45) clair[q] += ombre[q] ? 0.5 : 0.9;
    else if (id[gauche] === id[q] && N[3 * q] > N[3 * gauche] + 0.45 && abs(N[3 * q + 2] - N[3 * gauche + 2]) < 0.4) clair[q] += ombre[q] ? 0.4 : 0.9;
  }

  if (brut) return { w, h, S: masses(), sec };

  // 3. Les contours, l'ombre au sol, puis la couleur.
  const S = new Array(n).fill(null), voisins = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  const contour = (q, k) => { S[q] = vive(id[k]) ? CONTOUR : CONTOUR_GRIS; if (sec[k] >= 0) sec[q] = sec[k]; };
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const q = j * w + i, autour = voisins.map(([a, b]) => [i + a, j + b]).filter(([x, y]) => x >= 0 && y >= 0 && x < w && y < h).map(([x, y]) => y * w + x).filter((k) => id[k] >= 0);
    if (id[q] < 0) {
      if (autour.length) contour(q, autour.reduce((a, b) => (prof[b] > prof[a] ? b : a)));
      else if (cache(...sol(i, j), 0, portee)) S[q] = couleur ? OMBRE : OMBRE_GRISE;
      continue;
    }
    const devant = autour.filter((k) => { const F = formes[id[k]]; return (id[k] !== id[q] || F.saut) && prof[k] > prof[q] + (F.saut || 1.6) && !F.pose; }).pop();
    if (devant !== undefined) { contour(q, devant); continue; }
    const [rampe, , lueur] = mat[q], l = clair[q];
    if (!vive(id[q])) { S[q] = GRIS[max(0, min(5, round(l * 0.92 + (TON_GRIS[rampe] || 0))))]; continue; }
    if (lueur) { S[q] = LUEURS[lueur]; continue; }
    const b = floor(l), reste = l - b, courbe = formes[id[q]].courbe;
    const cran = b + (reste > (courbe ? 0.68 : 0.5) || (courbe && reste > 0.32 && (i + j) % 2) ? 1 : 0);
    S[q] = RAMPES[rampe][N[3 * q + 1] > max(N[3 * q], 0) + 0.12 ? 1 : 0][max(0, min(5, cran))];
  }

  // 4. Un dernier dessin au trait, posé sur les volumes (les liaisons du globe).
  if (apres) {
    const avant = [...S];
    apres(couleur, [LIGNE_GRISE, MESSAGE_GRIS], (x, y, z, c) => {
      const i = floor(cx + x - y), j = floor(cy + (x + y) / 2 - z), q = j * w + i;
      if (i < 0 || j < 0 || i >= w || j >= h || (id[q] >= 0 && prof[q] > z + 0.6)) return;
      S[q] = typeof c === "function" ? c(avant[q]) : c;
    });
  }
  return { w, h, S, sec };
}
module.exports = { unite, rendre, boite, fut, futX, futY, boule, oeuf, trace, forme, arc, corde, moins, plus, tourne, NUIT };
