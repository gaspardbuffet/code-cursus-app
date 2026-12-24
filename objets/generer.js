// Dessine les objets et écrit js/objets.js. À relancer après chaque changement dans ce dossier.
// node objets/generer.js : tout redessiner (30 secondes). node objets/generer.js boucles listes : ces objets seulement.
const { fork } = require("child_process"), { rendre, NUIT } = require("./moteur.js"), { parties, programme, lignes } = require("./parties.js"), etapes = require("./etapes.js"), fs = require("fs"), path = require("path"), os = require("os");

// Trois tailles : la partie sur l'accueil, la partie sur sa page, l'étape.
const TACHES = [...Object.keys(parties).map((n) => [n, "petite"]), ...Object.keys(parties).map((n) => [n, "grande"]), ...Object.keys(etapes).map((n) => [n, "etape"])];
const ECHELLE = { petite: 1, grande: 2, etape: 1.5 };
const agrandir = (formes, s) => Object.assign(formes.map((F) => ({
  ...F, saut: F.saut && F.saut * s, f: (x, y, z) => F.f(x / s, y / s, z / s) * s, sec: F.sec && ((x, y, z) => F.sec(x / s, y / s, z / s)), m: ({ x, y, z, n }) => F.m({ x: x / s, y: y / s, z: z / s, n }),
})), { apres: formes.apres && ((fin, gris, point) => formes.apres(fin, gris, (x, y, z, c) => point(x * s, y * s, z * s, c))) });

function dessiner(nom, taille) {
  const o = parties[nom] || etapes[nom], code = nom === "code" && taille === "grande", s = code ? 1 : ECHELLE[taille] * (o.echelle || 1);
  const cadre = code ? { w: 220, h: 270, cx: 110, cy: 205 } : { w: Math.ceil(80 * s) * 2, h: Math.ceil(68 * s) * 2, cx: Math.ceil(80 * s), cy: Math.ceil(102 * s) };
  const vue = (formes, couleur) => rendre(formes, { ...cadre, couleur, apres: formes.apres });
  const temps = code ? [[0, 560], [1, 560]] : o.temps, numeros = code ? [0] : [...new Set(temps.map(([i]) => i))].sort();
  const [F, G] = [true, false].map((couleur) => numeros.map((t) => vue(code ? programme() : agrandir(o(couleur, t), s), couleur)));
  const sec = F[0].sec.some((v) => v >= 0) ? F[0].sec.map((v, q) => (v >= 0 ? v : G[0].sec[q])) : null;
  // Ce que le curseur du programme change, allumé puis éteint, pour chaque étape où il peut attendre.
  const curseurs = code ? Array.from({ length: lignes }, (_, i) => [true, false].map((allume) => vue(programme(i, allume), true).S.map((c, q) => (c === (sec[q] >= 0 && sec[q] < i ? F : G)[0].S[q] ? undefined : c)))) : [];
  // Rogné au plus près, sur l'ensemble des images.
  const tout = [...F.map((f) => f.S), ...G.map((g) => g.S), ...curseurs.flat()];
  let x0 = cadre.w, x1 = 0, y0 = cadre.h, y1 = 0;
  for (let q = 0; q < cadre.w * cadre.h; q++) if (tout.some((S) => S[q])) { const x = q % cadre.w, y = Math.floor(q / cadre.w); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  if (!x0 || !y0 || x1 === cadre.w - 1 || y1 === cadre.h - 1) throw new Error(`${nom} (${taille}) touche le bord de son cadre`);
  const w = x1 - x0 + 1, h = y1 - y0 + 1, rogner = (S) => Array.from({ length: w * h }, (_, q) => S[(y0 + Math.floor(q / w)) * cadre.w + x0 + (q % w)]);
  const suite = (L) => L.slice(1).map((f) => rogner(f.S.map((c, q) => (c === L[0].S[q] ? undefined : c))));
  return { nom, taille, w, h, temps, couleur: rogner(F[0].S), gris: rogner(G[0].S), sec: sec && rogner(sec), suiteCouleur: suite(F), suiteGris: suite(G), curseurs: curseurs.map((L) => L.map(rogner)) };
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
    // w, h : taille. c, g : couleur et gris. i, j : ce que changent les images suivantes, en couleur et en gris. s : sections. k : curseurs. t : rythme.
    voulus.forEach(([nom, taille]) => {
      const r = faits[nom + taille];
      (O[taille] ||= {})[nom] = { w: r.w, h: r.h, t: r.temps, c: c(r.couleur), g: c(r.gris), i: r.suiteCouleur.map(c), j: r.suiteGris.map(c), ...(r.sec && { s: serrer(r.sec.map((v) => v + 1)) }), ...(r.curseurs.length && { k: r.curseurs.map((L) => L.map(c)) }) };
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
