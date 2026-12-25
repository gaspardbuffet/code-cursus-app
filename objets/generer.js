// Dessine les objets et écrit js/objets.js. À relancer après chaque changement dans ce dossier.
// node objets/generer.js : tout redessiner (moins d'une minute). node objets/generer.js boucles listes : ces objets seulement.
const { fork } = require("child_process"), { rendre, OMBRE } = require("./moteur.js"), { parties, programme, lignes, CURSEUR } = require("./parties.js"), etapes = require("./etapes.js"), fs = require("fs"), path = require("path"), os = require("os");

// Trois tailles : la partie sur l'accueil, la partie sur sa page, l'étape. À l'échelle 1, une unité du dessin vaut un pixel.
const TACHES = [...Object.keys(parties).map((n) => [n, "petite"]), ...Object.keys(parties).map((n) => [n, "grande"]), ...Object.keys(etapes).map((n) => [n, "etape"])];
const ECHELLE = { petite: 2 / 3, grande: 1, etape: 1 }, PROGRAMME = 2 / 3;
// Le cadre est un multiple du plus gros pixel affiché, le même que dans js/images.js : aucun n'est coupé au bord.
const GROS = { petite: 3, grande: 4, etape: 4 };
const agrandir = (formes, s) => formes.map((F) => ({
  ...F, saut: F.saut && F.saut * s, f: (x, y, z) => F.f(x / s, y / s, z / s) * s, sec: F.sec && ((x, y, z) => F.sec(x / s, y / s, z / s)), m: ({ x, y, z, n }) => F.m({ x: x / s, y: y / s, z: z / s, n }),
}));

function dessiner(nom, taille) {
  const o = parties[nom] || etapes[nom], code = nom === "code" && taille === "grande", s = code ? PROGRAMME : ECHELLE[taille] * (o.echelle || 1), rond = (v) => Math.ceil(v + 8), fin = Math.max(1, 1 / s);
  const cadre = code ? { w: rond(120 * s) * 2, h: rond(138 * s) * 2, cx: rond(120 * s), cy: rond(204 * s) } : { w: rond(80 * s) * 2, h: rond(68 * s) * 2, cx: rond(80 * s), cy: rond(102 * s) }, { w: W, h: H } = cadre;
  const vue = (formes) => rendre(agrandir(formes, s), { ...cadre, portee: 8 * s, apres: formes.apres && ((point) => formes.apres((x, y, z, c) => point(x * s, y * s, z * s, c))) });
  const temps = code ? [[0, 1000]] : o.temps, images = [...new Set(temps.map(([i]) => i))].sort((a, b) => a - b), vues = images.map((t) => vue(code ? programme() : o(t, fin)));
  // Le programme : le curseur, allumé puis éteint, devant chaque ligne, puis chaque ligne qui s'avance à son tour.
  const extras = [], rangs = Array.from({ length: code ? lignes : 0 }, (_, i) => i);
  rangs.forEach((i) => { const eteint = vue(programme({ curseur: i })).S, v = vue(programme({ curseur: i, allume: true })); extras.push(eteint.map((c, q) => (v.sec[q] === CURSEUR ? v.S[q] : c)), eteint); });
  rangs.forEach((i) => extras.push(vue(programme({ active: i })).S));
  // Rogné au plus près, sur l'ensemble des images.
  const tout = [...vues.map((v) => v.S), ...extras], arrondi = (v) => Math.ceil(v / GROS[taille]) * GROS[taille];
  let x0 = W, x1 = 0, y0 = H, y1 = 0;
  for (let q = 0; q < W * H; q++) if (tout.some((S) => S[q])) { const x = q % W, y = Math.floor(q / W); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  if (!x0 || !y0 || x1 === W - 1 || y1 === H - 1) throw new Error(`${nom} (${taille}) touche le bord de son cadre`);
  const w = arrondi(x1 - x0 + 1), h = arrondi(y1 - y0 + 1), gauche = x0 - ((w - (x1 - x0 + 1)) >> 1), haut = y1 - h + 1;
  const rogner = (S, vide) => Array.from({ length: w * h }, (_, q) => { const x = gauche + (q % w), y = haut + Math.floor(q / w); return x < 0 || y < 0 || x >= W ? vide : S[y * W + x]; });
  // Après la première image, seuls les changements sont gardés.
  const ecart = (S) => rogner(S.map((c, q) => (c === tout[0][q] ? undefined : c)));
  return { nom, taille, w, h, temps, base: rogner(tout[0], null), suite: vues.slice(1).map((v) => ecart(v.S)), sec: code && rogner(vues[0].sec, -1), extras: extras.map(ecart) };
}

if (process.send) {
  process.on("message", (t) => { if (!t) process.exit(); const r = dessiner(...t); if (process.connected) process.send(r); else process.exit(); });
} else {
  const sortie = path.join(__dirname, "../js/objets.js"), noms = process.argv.slice(2), voulus = TACHES.filter(([n]) => !noms.length || noms.includes(n));
  // Les objets qui ne changent pas sont repris du fichier existant, avec sa palette.
  const { P: palette, O: ancien } = noms.length ? new Function(`${fs.readFileSync(sortie, "utf8")}; return { P: PALETTE, O: OBJETS };`)() : { P: ["", null, OMBRE], O: {} };
  const file = [...voulus].sort((a, b) => ECHELLE[b[1]] - ECHELLE[a[1]]), faits = {}, debut = Date.now();
  // Suite de paires (valeur, répétitions). Valeur 0 : rien à changer ; 1 : transparent ; 2 : l'ombre au sol ; ensuite, les couleurs.
  const rang = (c) => { if (c === undefined) return 0; if (!palette.includes(c)) palette.push(c); return palette.indexOf(c); };
  const serrer = (L) => { const B = []; for (let i = 0; i < L.length;) { let n = 1; while (n < 255 && L[i + n] === L[i]) n++; B.push(L[i], n); i += n; } return Buffer.from(B).toString("base64"); };
  const finir = () => {
    const O = ancien, c = (L) => serrer(L.map(rang));
    // w, h : taille. t : rythme. i : la première image, puis ce que changent les suivantes.
    // Pour le programme, s : la ligne de chaque pixel. k : le curseur allumé puis éteint devant chaque ligne, puis chaque ligne avancée.
    voulus.forEach(([nom, taille]) => {
      const r = faits[nom + taille];
      (O[taille] ||= {})[nom] = { w: r.w, h: r.h, t: r.temps, i: [r.base, ...r.suite].map(c), ...(r.sec && { s: serrer(r.sec.map((v) => v + 1)) }), ...(r.extras.length && { k: r.extras.map(c) }) };
    });
    if (palette.length > 256) throw new Error(`Trop de couleurs : ${palette.length}`);
    const lignes = Object.entries(O).map(([t, L]) => `  ${t}: {\n${Object.entries(L).map(([n, o]) => `    ${JSON.stringify(n)}: ${JSON.stringify(o)},`).join("\n")}\n  },`);
    fs.writeFileSync(sortie, `// Fichier généré par « node objets/generer.js » : ne pas le modifier à la main.\nconst PALETTE = ${JSON.stringify(palette)};\nconst OBJETS = {\n${lignes.join("\n")}\n};\n`);
    console.log(`${voulus.length} objets, ${palette.length - 2} couleurs, ${Math.round(fs.statSync(sortie).size / 1024)} Ko, ${((Date.now() - debut) / 1000).toFixed(1)} s`);
  };
  for (let i = 0; i < Math.max(1, Math.min(8, os.cpus().length - 2)); i++) {
    const p = fork(__filename, [], { serialization: "advanced" }), suite = () => p.send(file.shift() || null);
    p.on("message", (r) => { faits[r.nom + r.taille] = r; suite(); if (Object.keys(faits).length === voulus.length) finir(); });
    p.on("exit", (code) => { if (code) { console.error("Le dessin d'un objet a échoué."); process.exit(1); } });
    suite();
  }
}
