// Les six objets des parties, et le programme de la page « Le code ».
// Même règle que les étapes : une fonction (fin, t), où t est l'image de l'animation, et « temps » pour le rythme.
// « sec » rattache une forme à une étape de la partie. Sans lui, l'objet se colore de gauche à droite.
const { unite, boite, fut, futY, boule, trace, moins } = require("./moteur.js"), { hypot, abs, max, min, floor, sin, cos, atan2, asin, acos, PI } = Math;
const uni = (r, o = 0) => () => [r, o], devant = (n, k = 0.6) => n[0] > k;
const P = {};
const objet = (nom, temps, f) => { f.temps = temps; P[nom] = f; };

// 1. L'ordinateur : les bits défilent à l'écran.
const CHIFFRES = { 0: ["111", "101", "101", "101", "111"], 1: [".1.", "11.", ".1.", ".1.", "111"] };
objet("machine", [[0, 900], [1, 900], [2, 900], [3, 900]], (fin, t = 0) => {
  const bits = ["0110", "1001", "0101", "1100"].map((_, i, L) => L[(i + t) % 4]);
  const corps = ({ x, y, z, n }) => {
    const u = 24 - y;
    if (fin && devant(n)) {
      if (z > 14.5 && z < 17 && u > 25 && u < 41) return ["encre", -1];
      if (z > 13 && z < 14.5 && u > 25 && u < 41) return ["beige", 0.9];
      if (u > 6 && u < 9 && z > 14 && z < 17) return ["ecran", 0, "signe"];
      if (z > 21 && z < 22) return ["beige", -1.4];
      if (z < 8) return ["beige", -0.7];
    }
    if (fin && n[1] > 0.6 && z > 40 && z < 54 && x < 8 && x > -14 && floor(z) % 3 === 0) return ["beige", -1.3];
    if (fin && n[1] > 0.6 && abs(z - 21.5) < 0.6) return ["beige", -0.7];
    return ["beige", 0];
  };
  const ecran = ({ y, z }) => {
    if (!fin) return ["ecran", 0];
    const u = floor(18 - y) - 6, w = floor(53.5 - z) - 3, c = floor(u / 7), l = floor(w / 8);
    if (u >= 0 && c < 4 && w >= 0 && l < 3 && u % 7 < 6 && w % 8 < 5 && CHIFFRES[bits[l][c]][w % 8][floor((u % 7) / 2)] === "1") return ["ecran", 0, "signe"];
    const reflet = 18 - y + (z - 26) * 0.9;
    return ["ecran", (floor(z) % 2 ? -1.2 : -1.9) + (reflet > 44 && reflet < 52 ? 1 : 0)];
  };
  return [
    { f: boite(-17, -20, 0, 17, 20, 5), m: uni("encre", 0.4) },
    { f: moins(boite(-20, -24, 4, 20, 24, 60, 2.5), boite(17, -18, 26, 30, 18, 54, 1)), m: corps },
    { pose: 1, mou: 1, f: boite(15, -18, 26, 17.6, 18, 54), m: ecran }];
});

// 2. Les accolades : trois lignes de code s'effacent, puis s'écrivent l'une après l'autre.
const accolade = (s, y0, h, k) => {
  const L = [], q = h / 2, quart = (cx, cz, a, b) => { for (let i = 0; i <= 8; i++) { const t = a + ((b - a) * i) / 8; L.push([y0 + s * (cx + cos(t) * k * 0.9), cz + sin(t) * k * 0.9]); } };
  if (k > 9) L.push([y0 + s * k * 1.45, h - k * 0.1]);
  quart(k, h - k, PI / 2, PI); quart(-k * 0.8, q + k * 0.9, 0, -PI / 2); quart(-k * 0.8, q - k * 0.9, PI / 2, 0); quart(k, k, PI, 1.5 * PI);
  if (k > 9) L.push([y0 + s * k * 1.45, k * 0.1]);
  return L;
};
const monte = (L, e) => L.map(([y, z]) => [y, z + e]);
objet("code", [[0, 1900], [2, 90], [4, 90], [6, 420], [5, 150], [4, 150], [3, 150], [2, 150], [1, 150]], (fin, t = 0) => {
  const e = 5, h = 72 - 2 * e, L = [[13, 47, 17, "or"], [7, 35, 15, "bleu"], [13, 23, 18, "vert"]];
  return [
    ...[[-1, 27], [1, -27]].map(([s, y]) => ({ f: trace(monte(accolade(s, y, h, 8), e), e, -4.5, 4.5, 1.2), m: uni("rouge") })),
    // t compte les moitiés de ligne qui manquent, en partant de la fin.
    ...L.flatMap(([y, z, l, r], i) => { const reste = min(2, 6 - t - i * 2); return reste > 0 ? [{ f: trace([[y, z], [y - (l * reste) / 2, z]], 3, -2.5, 2.5, 0.8), m: uni(r, 0.3) }] : []; })];
});

// 3. Les disques : la pile s'ouvre, les voyants passent au jaune, elle se referme.
objet("donnees", [[0, 1500], [1, 110], [2, 1000], [1, 110]], (fin, t = 0) => [0, 1, 2].map((k) => ({ k, z0: k * (19 + [0, 4, 7][t]) })).map(({ k, z0 }) => ({
  courbe: 1, f: fut(0, 0, 28.5, z0 + (k ? 1 : 0), z0 + 16, 1.6),
  m: ({ x, y, z, n }) => {
    const w = z - z0, a = atan2(y, x), d = hypot(x, y);
    if (!fin) return ["bleu", 0];
    if (n[2] > 0.7) return ["bleu", k < 2 || d > 21.4 ? 0 : d > 20 ? -1.3 : -0.35];
    if (w < 6 || w > 11) return ["bleu", 0];
    const p = (a * 30) / 4.6, c = floor(p), u = p - c;
    if (a > 0.35 && a < 1.2 && u > 0.3 && u < 0.85 && w > 7 && w < 10) return ["encre", 0, t < 2 && (c * 7 + k * 5) % 4 ? "signe" : "feu"];
    return ["bleu", w < 7 ? -1 : a > 0.2 && a < 1.35 ? -1.6 : -0.2];
  },
})));

// 4. Le globe : des messages circulent d'une zone de contact à l'autre, tout autour.
const TERRES = [[48, -100, 26, 18], [62, -110, 34, 10], [35, -98, 15, 12], [18, -96, 7, 9], [8, -76, 6, 8], [-10, -60, 17, 16], [-30, -64, 9, 17], [70, -42, 14, 9], [50, 12, 20, 11], [62, 18, 14, 9], [40, -4, 7, 6], [20, 10, 25, 13], [2, 22, 14, 15], [-22, 24, 11, 13], [55, 70, 50, 17], [30, 85, 20, 15], [30, 105, 18, 12], [-25, 134, 17, 11]];
const VILLES = { newyork: [42, -78], paris: [46, 4], saopaulo: [-14, -50], lagos: [6, 12], angola: [-20, 18], tokyo: [36, 140], singapour: [2, 104], pacifique: [-22, -124] }, GRANDES = ["newyork", "paris", "saopaulo", "lagos"];
// [départ, arrivée, hauteur de l'arc, décalage vers le haut]
const LIENS = [["newyork", "paris", 0.16, 7], ["saopaulo", "paris", 0.12, 6], ["newyork", "saopaulo", 0.14, 0], ["paris", "lagos", 0.14, 2], ["newyork", "tokyo", 0.13, 0], ["paris", "tokyo", 0.16, 0], ["newyork", "pacifique", 0.2, 0], ["saopaulo", "angola", 0.1, 3], ["angola", "singapour", 0.13, 0]];
const fonce = (k) => (c) => (c ? "#" + [1, 3, 5].map((q) => floor(parseInt(c.slice(q, q + 2), 16) * k).toString(16).padStart(2, "0")).join("") : c);
const RAYON = 27, CENTRE = 36, ETIRE = 1.2247, TEMPS = 8;
const liaisons = (t) => (fin, gris, point) => {
  const pose = (p, k, c, z = 0) => point(p[0] * RAYON * k, p[1] * RAYON * k, CENTRE + p[2] * RAYON * k * ETIRE + z, c);
  const ville = (n) => { const [la, lo] = VILLES[n], a = ((lo - 17) * -PI) / 180, b = (la * PI) / 180; return [cos(b) * cos(a), cos(b) * sin(a), sin(b)]; };
  const arc = (d, a, f) => { const A = ville(d), B = ville(a), w = acos(A[0] * B[0] + A[1] * B[1] + A[2] * B[2]); for (let i = 0; i <= 600; i++) { const u = i / 600, k = sin((1 - u) * w) / sin(w), m = sin(u * w) / sin(w); f([0, 1, 2].map((q) => A[q] * k + B[q] * m), u); } };
  const disque = (n, r0, r1, c) => {
    const p = ville(n), e = unite([-p[1], p[0], 0]), g = [p[1] * e[2] - p[2] * e[1], p[2] * e[0] - p[0] * e[2], p[0] * e[1] - p[1] * e[0]];
    for (let r = r0; r <= r1; r += 0.004) for (let a = 0; a < 6.283; a += 0.02) pose(unite([0, 1, 2].map((q) => p[q] + (e[q] * cos(a) + g[q] * sin(a)) * r)), 1.012, c);
  };
  const noms = [...new Set(LIENS.flatMap((l) => l.slice(0, 2)))];
  if (fin) LIENS.forEach(([d, a]) => arc(d, a, (p) => pose(p, 1.01, fonce(0.7))));
  noms.forEach((n) => { const r = GRANDES.includes(n) ? 0.15 : 0.11; if (fin) disque(n, 0, r, fonce(0.62)); disque(n, r - 0.022, r, fin ? "#ffb347" : gris[0]); });
  const trait = (couleur, bas) => LIENS.forEach(([d, a, haut, saut], i) => arc(d, a, (p, u) => {
    // Un message file le long du trait : une tête épaisse, puis une traîne. Il est blanc sur le globe, rouge en dehors.
    const k = 4 * u * (1 - u), derriere = (t / TEMPS + i * 0.37 - u + 5) % 1, epais = bas || derriere > 0.2 ? 0 : derriere < 0.07 ? 1.3 : 0.6;
    if (!epais) return pose(p, 1.02 + haut * k, couleur(k), saut * k - bas);
    for (let e = -epais; e <= epais; e += 0.3) for (let g = -epais; g <= epais; g += 0.3) if (hypot(e, g) <= epais) pose([p[0] + e / RAYON / 2, p[1] - e / RAYON / 2, p[2]], 1.03 + haut * k, fin ? (c) => (c && c !== "#1a1330" ? "#ffffff" : "#f2603a") : gris[1], saut * k + g);
  }));
  if (fin) trait(() => fonce(0.5), 1);
  trait((k) => (fin ? (c) => (c && c !== "#1a1330" ? (k > 0.75 ? "#fff6cf" : "#ffd46c") : "#f59a35") : gris[0]), 0);
  noms.forEach((n) => disque(n, 0, GRANDES.includes(n) ? 0.055 : 0.03, fin ? "#ffffff" : gris[0]));
};
objet("reseaux", Array.from({ length: TEMPS }, (_, i) => [i, 150]), (fin, t = 0) => {
  const surface = ({ x, y, z }) => {
    const la = (asin(max(-1, min(1, (z - CENTRE) / ETIRE / RAYON))) * 180) / PI, lo = (((atan2(y, x) * -180) / PI + 557) % 360) - 180;
    let d = 9;
    for (const [a, b, u, v] of TERRES) { let e = lo - b; e += e > 180 ? -360 : e < -180 ? 360 : 0; d = min(d, hypot(e / u, (la - a) / v) + (sin(lo * 0.31 + la * 0.2) + sin(la * 0.5 - lo * 0.17)) * 0.08); }
    if (!fin) return ["mer", d < 1 ? -1.1 : 0.7];
    if (abs(la) > 79) return ["metal", 0.4];
    return d < 1 ? ["vert", d < 0.55 ? 0 : 0.35] : ["mer", d < 1.22 ? 0.9 : 0];
  };
  return Object.assign([{ courbe: 1, plat: 1, f: boule(0, 0, CENTRE, RAYON), m: surface }, { f: fut(0, 0, 14, 0, 3, 1), m: uni("encre", 0.6) }], { apres: liaisons(t) });
});

// 5. Une fenêtre d'application, et la pièce qui vient la compléter.
objet("logiciel", [[0, 1300], [1, 80], [2, 80], [3, 80], [4, 1500], [3, 80], [2, 80], [1, 80]], (fin, t = 0) => {
  const loin = [1, 0.8, 0.5, 0.2, 0][t], x0 = -3.4 + 16 * loin, dy = 3 * loin, dz = 8 * loin;
  const page = ({ y, z, n }) => {
    const u = 33 - y;
    if (!devant(n)) return ["metal", 0];
    if (z > 50) {
      const rond = fin && [[7, "rouge"], [13, "or"], [19, "vert"]].find(([c]) => hypot(u - c, z - 56) < 2.3);
      return rond ? [rond[1], 0] : fin ? ["bleu", -0.2] : ["metal", -1];
    }
    if (z > 49) return ["metal", -2];
    if (!fin) return ["metal", 0.4];
    if (u > 5 && u < 61 && z > 31 && z < 45) {
      if (hypot(u - 52, z - 40.5) < 2.6) return ["or", 0.6];
      return z < 40 - abs(u - 22) * 0.75 ? ["vert", -0.6] : z < 38 - abs(u - 40) * 0.6 ? ["vert", 0.3] : ["mer", 0.7];
    }
    if (u > 5 && u < 36) for (const [zz, l] of [[24, 30], [18, 26], [12, 28], [6, 16]]) if (abs(z - zz) < 1.2 && u < 5 + l) return ["metal", zz === 24 ? -2.6 : -1.5];
    return ["metal", 0.5];
  };
  const piece = ({ y, z, n }) => { const u = y - dy + 18.5, w = z - dz - 15.5; return fin && devant(n) && ((abs(w) < 1.3 && abs(u) < 4.5) || (abs(u) < 1.3 && abs(w) < 4.5)) ? ["beige", 1] : ["rouge", 0]; };
  return [{ f: moins(boite(-5, -33, 0, 5, 33, 62, 2), boite(-20, -29, 5, 20, -8, 26)), m: page }, { f: boite(x0, -28 + dy, 6 + dz, x0 + 9, -9 + dy, 25 + dz, 1.5), m: piece }];
});

// 6. La tête du robot, qui cligne des yeux.
objet("ia", [[0, 2800], [1, 110], [0, 180], [1, 110]], (fin, t = 0) => {
  const visage = ({ y, z }) => {
    const oeil = min(hypot(y - 9, z - 32), hypot(y + 9, z - 32));
    if (!fin) return oeil < 5 && !(t && abs(z - 32) > 1) ? ["metal", -1] : ["encre", 0];
    if (t ? oeil < 4.4 && abs(z - 32) < 1 : oeil < 3.6) return ["ecran", 0, "signe"];
    if (!t && oeil < 5.4) return ["ecran", 1];
    if ((abs(z - 22) < 1.1 && abs(y) < 6) || (abs(z - 23.4) < 1 && abs(abs(y) - 6.6) < 1)) return ["ecran", 0, "signe"];
    const reflet = 19 - y + (z - 17) * 0.9;
    return ["encre", reflet > 46 && reflet < 53 ? 0.4 : -0.9];
  };
  return [
    { f: boite(-11, -13, 0, 11, 13, 6, 1), m: uni("encre", 0.8) },
    { f: moins(boite(-19, -24, 7, 19, 24, 53, 5), boite(16, -19, 17, 30, 19, 43, 3)), m: ({ z, n }) => (fin && !devant(n, 0.9) && n[2] < 0.5 && abs(z - 14) < 0.6 ? ["metal", -1.5] : ["metal", 0]) },
    { pose: 1, mou: 1, f: boite(14, -19, 17, 16.6, 19, 43), m: visage },
    { courbe: 1, f: futY(0, 31, 9, 23, 28), m: ({ x, z, n }) => (fin && n[1] > 0.7 && hypot(x, z - 31) < 4.5 ? ["rouge", 1.2] : ["metal", n[1] > 0.7 ? 0.6 : 0]) },
    { f: futY(0, 31, 9, -28, -23), m: uni("metal") },
    { f: fut(0, 0, 1.6, 52, 62), m: uni("metal", -0.6) },
    { courbe: 1, f: boule(0, 0, 66, 4.4), m: uni("rouge", 0.3) }];
});

/* Le programme : une ligne par étape de « Le code ». [retrait, longueur, couleur, longueur, couleur] */
const LIGNES = [[0, 30, "or", 24, "mer"], [0, 18, "bleu", 44, "mer"], [0, 40, "vert"], [12, 16, "bleu", 34, "or"], [12, 46, "beige"], [24, 20, "or", 26, "vert"], [24, 38, "bleu"], [12, 14, "bleu", 42, "mer"], [12, 30, "or"], [0, 22, "vert", 24, "mer"]];
// curseur : la ligne à écrire, précédée d'un trait rouge qui clignote. active : la ligne en cours d'exécution, qui s'avance.
const CURSEUR = 40;
const programme = ({ curseur = -1, allume = false, active = -1 } = {}) => {
  const e = 7.5, h = 158, r = 4.1, x = 3.4, F = [];
  [[-1, 58, 0], [1, -58, 9]].forEach(([s, y, k]) => F.push({ sec: () => k, f: trace(monte(accolade(s, y, h - 2 * e, 13), e), e, -7, 7, 1.6), m: uni("rouge") }));
  LIGNES.forEach(([retrait, a, ca, b, cb], i) => {
    const z = h - 17 - i * 13.8, y = 41 - retrait - (i === curseur ? (i ? 9 : 17) : 0);
    const a0 = i === active ? 6 : 0, barre = (y0, l, c) => F.push({ sec: () => i, f: boite(a0 - x, y0 - l, z - r, a0 + x, y0, z + r, 2.2), m: uni(c, a0 ? 0.8 : 0.35) });
    if (i === curseur && allume) F.push({ mou: 1, sec: () => CURSEUR, f: boite(-x, y + 4, z - 6.4, x, y + 9, z + 6.4, 0.6), m: uni("rouge", 0.4) });
    barre(y, a, ca);
    if (b) barre(y - a - 3, b - (i === curseur ? 6 : 0), cb);
  });
  return F;
};
module.exports = { parties: P, programme, lignes: LIGNES.length, CURSEUR };
