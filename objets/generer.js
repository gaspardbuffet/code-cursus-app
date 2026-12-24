// Dessine les objets et écrit js/objets.js. À relancer après chaque changement dans ce dossier.
// node objets/generer.js : tout redessiner (une à deux minutes). node objets/generer.js boucles listes : ces objets seulement.
const { fork } = require("child_process"), { rendre, NUIT } = require("./moteur.js"), { parties, programme, lignes, CURSEUR } = require("./parties.js"), etapes = require("./etapes.js"), fs = require("fs"), path = require("path"), os = require("os");

// Trois tailles : la partie sur l'accueil, la partie sur sa page, l'étape.
const TACHES = [...Object.keys(parties).map((n) => [n, "petite"]), ...Object.keys(parties).map((n) => [n, "grande"]), ...Object.keys(etapes).map((n) => [n, "etape"])];
const ECHELLE = { petite: 1, grande: 2, etape: 1.5 };
// Cinq niveaux, du plus brut au plus précis : les masses, plus de résolution, plus de tons et un contour, les couleurs, les détails.
const niveaux = (a, b) => [{ pixel: a, brut: true }, { pixel: b, brut: true }, { pixel: 2 }, { pixel: 2, couleur: true }, { pixel: 1, couleur: true, fin: true }];
const NIVEAUX = { petite: niveaux(3, 2), grande: niveaux(4, 3), etape: niveaux(4, 3) };
const agrandir = (formes, s) => Object.assign(formes.map((F) => ({
  ...F, saut: F.saut && F.saut * s, f: (x, y, z) => F.f(x / s, y / s, z / s) * s, sec: F.sec && ((x, y, z) => F.sec(x / s, y / s, z / s)), m: ({ x, y, z, n }) => F.m({ x: x / s, y: y / s, z: z / s, n }),
})), { apres: formes.apres && ((fin, gris, point) => formes.apres(fin, gris, (x, y, z, c) => point(x * s, y * s, z * s, c))) });

function dessiner(nom, taille) {
  const o = parties[nom] || etapes[nom], code = nom === "code" && taille === "grande", s = code ? 1 : ECHELLE[taille] * (o.echelle || 1), rond = (v) => Math.ceil(v / 12) * 12;
  // Le cadre se divise par 2, 3 et 4 : les pixels de tous les niveaux tombent en face.
  const cadre = code ? { w: 240, h: 276, cx: 120, cy: 204 } : { w: rond(80 * s) * 2, h: rond(68 * s) * 2, cx: rond(80 * s), cy: rond(102 * s) }, total = cadre.w * cadre.h;
  const vue = (formes, { pixel: k, brut, couleur = false }) => {
    const F = agrandir(formes, s / k), r = rendre(F, { w: cadre.w / k, h: cadre.h / k, cx: cadre.cx / k, cy: cadre.cy / k, couleur, brut: brut ? s / k : 0, portee: 12 / k, apres: brut ? null : F.apres });
    const etaler = (L) => Array.from({ length: total }, (_, q) => L[Math.floor(Math.floor(q / cadre.w) / k) * r.w + Math.floor((q % cadre.w) / k)]);
    return { S: etaler(r.S), sec: r.sec.some((v) => v >= 0) && etaler(r.sec) };
  };
  const temps = code ? [[0, 1000]] : o.temps, images = [...new Set(temps.map(([i]) => i))].sort((a, b) => a - b), N0 = NIVEAUX[taille], voulus = code ? [{ pixel: 3, brut: true }, N0[4]] : N0;
  const V = voulus.map((N) => ({ N, vues: images.map((t) => vue(code ? programme() : o(!!N.fin || (!!N.couleur && !!o.plein), t), N)) }));
  // La section d'un pixel est celle du dessin le plus précis qui le remplit.
  const secs = V.map(({ vues }) => vues[0].sec).reverse().filter(Boolean), sec = secs.length ? Array.from({ length: total }, (_, q) => (secs.find((L) => L[q] >= 0) || [])[q] ?? -1) : null;
  // Le programme : le curseur, allumé puis éteint, devant chaque ligne, et chaque ligne qui s'avance à son tour.
  const extras = [], fond = (i, q) => V[sec[q] >= 0 && sec[q] < i ? 1 : 0].vues[0].S[q], ecart = (S, base) => S.map((c, q) => (c === base(q) ? undefined : c));
  if (code) {
    for (let i = 0; i < lignes; i++) {
      const brut = vue(programme({ curseur: i }), voulus[0]);
      [true, false].forEach((allume) => { const fin = vue(programme({ curseur: i, allume }), N0[4]); extras.push(ecart(fin.S.map((c, q) => (fin.sec[q] === CURSEUR ? c : sec[q] >= 0 && sec[q] < i ? fond(i, q) : brut.S[q])), (q) => fond(i, q))); });
    }
    for (let i = 0; i < lignes; i++) extras.push(ecart(vue(programme({ active: i }), N0[4]).S, (q) => V[1].vues[0].S[q]));
  }
  // Rogné au plus près, sur l'ensemble des images.
  const tout = [...V.flatMap(({ vues }) => vues.map((v) => v.S)), ...extras];
  let x0 = cadre.w, x1 = 0, y0 = cadre.h, y1 = 0;
  for (let q = 0; q < total; q++) if (tout.some((S) => S[q])) { const x = q % cadre.w, y = Math.floor(q / cadre.w); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  if (!x0 || !y0 || x1 === cadre.w - 1 || y1 === cadre.h - 1) throw new Error(`${nom} (${taille}) touche le bord de son cadre`);
  const w = x1 - x0 + 1, h = y1 - y0 + 1, rogner = (S) => Array.from({ length: w * h }, (_, q) => S[(y0 + Math.floor(q / w)) * cadre.w + x0 + (q % w)]);
  // Un niveau ne garde qu'une valeur par gros pixel. dx, dy : le décalage de sa grille.
  const niveau = ({ N: { pixel: k }, vues }) => {
    const dx = x0 % k, dy = y0 % k, lw = Math.ceil((w + dx) / k), lh = Math.ceil((h + dy) / k);
    const reduire = (S) => Array.from({ length: lw * lh }, (_, q) => S[(Math.floor(y0 / k) + Math.floor(q / lw)) * k * cadre.w + (Math.floor(x0 / k) + (q % lw)) * k]);
    return { k, dx, dy, base: reduire(vues[0].S), suite: vues.slice(1).map((v) => reduire(ecart(v.S, (q) => vues[0].S[q]))) };
  };
  return { nom, taille, w, h, temps, niveaux: V.map(niveau), sec: sec && rogner(sec), extras: extras.map(rogner) };
}

if (process.send) {
  process.on("message", (t) => { if (!t) process.exit(); process.send(dessiner(...t)); });
} else {
  const sortie = path.join(__dirname, "../js/objets.js"), noms = process.argv.slice(2), voulus = TACHES.filter(([n]) => !noms.length || noms.includes(n));
  // Les objets qui ne changent pas sont repris du fichier existant, avec sa palette.
  const { P: palette, O: ancien } = noms.length ? new Function(`${fs.readFileSync(sortie, "utf8")}; return { P: PALETTE, O: OBJETS };`)() : { P: ["", null], O: {} };
  const file = [...voulus].sort((a, b) => ECHELLE[b[1]] - ECHELLE[a[1]]), faits = {}, debut = Date.now();
  // Suite de paires (valeur, répétitions). Valeur 0 : rien à changer ; 1 : transparent ; ensuite, les couleurs de la palette.
  const rang = (c) => { if (c === undefined) return 0; if (!palette.includes(c)) palette.push(c); return palette.indexOf(c); };
  const serrer = (L) => { const B = []; for (let i = 0; i < L.length;) { let n = 1; while (n < 255 && L[i + n] === L[i]) n++; B.push(L[i], n); i += n; } return Buffer.from(B).toString("base64"); };
  const finir = () => {
    const O = ancien, c = (L) => serrer(L.map(rang));
    // w, h : taille. t : rythme. n : les niveaux, [taille du pixel, décalages, première image, ce que changent les suivantes].
    // s : la section de chaque pixel. k : pour le programme, le curseur allumé puis éteint devant chaque ligne, puis chaque ligne avancée.
    voulus.forEach(([nom, taille]) => {
      const r = faits[nom + taille];
      (O[taille] ||= {})[nom] = { w: r.w, h: r.h, t: r.temps, n: r.niveaux.map((N) => [N.k, N.dx, N.dy, c(N.base), N.suite.map(c)]), ...(r.sec && { s: serrer(r.sec.map((v) => v + 1)) }), ...(r.extras.length && { k: r.extras.map(c) }) };
    });
    if (palette.length > 256) throw new Error(`Trop de couleurs : ${palette.length}`);
    const lignes = Object.entries(O).map(([t, L]) => `  ${t}: {\n${Object.entries(L).map(([n, o]) => `    ${JSON.stringify(n)}: ${JSON.stringify(o)},`).join("\n")}\n  },`);
    fs.writeFileSync(sortie, `// Fichier généré par « node objets/generer.js » : ne pas le modifier à la main.\nconst PALETTE = ${JSON.stringify(palette)};\nconst NUIT = ${JSON.stringify(NUIT)};\nconst OBJETS = {\n${lignes.join("\n")}\n};\n`);
    console.log(`${voulus.length} objets, ${palette.length - 2} couleurs, ${Math.round(fs.statSync(sortie).size / 1024)} Ko, ${((Date.now() - debut) / 1000).toFixed(1)} s`);
  };
  for (let i = 0; i < Math.max(1, Math.min(8, os.cpus().length - 2)); i++) {
    const p = fork(__filename, [], { serialization: "advanced" }), suite = () => p.send(file.shift() || null);
    p.on("message", (r) => { faits[r.nom + r.taille] = r; suite(); if (Object.keys(faits).length === voulus.length) finir(); });
    p.on("exit", (code) => { if (code) { console.error("Le dessin d'un objet a échoué."); process.exit(1); } });
    suite();
  }
}
