// Les images en pixel art : des illustrations finies et animées, un fichier par format et par thème, dans images/.
// source : le nom du fichier sans son format ni son thème. texte : ce qu'elle montre, ou rien si une légende le dit déjà.
const illustration = (source, texte = "") => `<img class="illustration" data-source="${source}" alt="${h(texte)}">`;

// L'image d'un exemple, dans un contenu. nom : celui de son fichier dans objets/exemples/. texte : ce qu'elle montre.
const image = (nom, texte) => `<div class="cadre">${illustration(`exemples/${nom}`, texte)}</div>`;

// Un petit dessin en gros pixels, une lettre par couleur. Les couleurs viennent du style, ou de la liste donnée.
const animal = (nom, dessin, couleurs = "") => {
  const lignes = dessin.split("|");
  return `<svg class="animal ${nom}" viewBox="0 0 ${lignes[0].length} ${lignes.length}" aria-hidden="true"${couleurs ? ` style="${couleurs}"` : ""}><g>${lignes.flatMap((l, y) => [...l].map((c, x) => (c === "." ? "" : `<path class="${{ "#": "corps", s: "sombre", k: "oeil", w: "clair", r: "eclat", p: "plus", q: "autre", o: "barbe", l: "livre", d: "dos", g: "page", t: "corps haut", u: "corps bas", v: "sombre main-levee" }[c]}" d="M${x} ${y}h1v1h-1z"/>`))).join("")}</g></svg>`;
};
// Les singes, posés sur le bord des cartes. Même construction pour tous : le singe du logo, puis ses cousins d'autres espèces. Leurs couleurs sont celles de vrais pelages.
const ASSIS = "...########.......|..##########......|.###ww##ww###.....|s##wwwwwwww##s....|ss#wkwwwwkw#ss....|s##wwwwwwww##s.##.|..#wwwsswww#..#..#|..##wwwwww##.....#|...########......#|..###wwww###....##|.##.#wwww#.#####..|.ss.sss.sss.ss....";
const SINGES = [
  ["brun", ASSIS, "#9a6240", "#633a26", "#f0c795"],
  ["atele", ASSIS, "#5e5550", "#38312e", "#cfa48c"],
  ["capucin", "...########.......|..##########......|.##www##www##.....|s##wwwwwwww##s....|ss#wkwwwwkw#ss....|s##wwwwwwww##s.##.|..#wwwsswww#..#..#|..#wwwwwwww#.....#|..wwwwwwwwww.....#|..#wwwwwwww#....##|.##.#wwww#.#####..|.ss.sss.sss.ss....", "#5e4a3e", "#3a2d26", "#f0d6ae"],
  ["gibbon", "...########...|..##########..|.###ww##ww###.|.##wwwwwwww##.|.##wkwwwwkw##.|.##wwwwwwww##.|..#wwwppwww#..|..##wwwwww##..|.ss########ss.|ss##########ss|ss.########.ss|.ss.wwwwww.ss.", "#d9b27a", "#ab8450", "#3a302c", "#d9a45c", "#8a766a"],
  ["tamarin", "...########.......|..##########......|.###ww##ww###.....|s##wwwwwwww##s....|ss#wkwwwwkw#ss....|s##wwwsswww##s.##.|..#wppppppw#..#..#|.#pppwwwwppp#....#|#pp########pp#...#|#p###wwww###p#..##|.##.#wwww#.#####..|.ss.sss.sss.ss....", "#7d766f", "#4f4a45", "#d3aa94", "#0d0d0e", "#e6dfd2"],
  ["macaque", ASSIS, "#b3a28c", "#7d6d5a", "#d8968a"],
  ["orang-outan", "....#.##.#....|...########...|..##########..|.##pww##wwp##.|.#ppwwwwwwpp#.|.#ppkwwwwkpp#.|.#ppwwwwwwpp#.|.##pwwsswwp##.|.s#wwwwwwww#s.|ss##########ss|ss#s######s#ss|ss.ss....ss.ss", "#c4602a", "#8a3d18", "#cf9f7e", "#0d0d0e", "#74493a"],
  ["vervet", "...########.......|..##########......|.##pppwwppp##.....|s##wwwwwwww##s....|ss#wkwwwwkw#ss....|s##wwwwwwww##s.##.|..#pwwsswwp#..#..#|..##pppppp##.....#|...########......#|..###pppp###....##|.##.#pppp#.#####..|.ss.sss.sss.ss....", "#9c9678", "#5f5a46", "#3b3430", "#d9a45c", "#efe6d3"],
  ["tamarin-lion", "..##########......|.############.....|###sww##wws###....|##swwwwwwwws##....|##swkwwwwkws##....|##swwwwwwwws##.##.|###swwppwws###...#|.###swwwws###....#|..##########.....#|..###wwww###....##|.##.#wwww#.#####..|.ss.sss.sss.ss....", "#dd8a2c", "#a85f18", "#7d5646", "#fff3d8", "#43281e"],
  ["saimiri", ASSIS, "#ab9150", "#655632", "#f4e6cd"],
  ["mandrill", "...########...|..##########..|.###ww##ww###.|s##wwwppwww##s|ss#wkqppqkw#ss|s##wwqppqww##s|..#wwqppqww#..|..##wqppqw##..|..oooooooooo..|..##oooooo##..|.##.##oo##.##.|.ss.sss.sss.ss", "#82714a", "#55482f", "#3e3734", "#e0a84e", "#c93a2a", "#7fa3d1"],
];
// Les postures. poser remplace un bout de ligne : [ligne, colonne, lettres]. Une main levée demande trois colonnes de plus, à gauche.
const poser = (lignes, morceaux) => morceaux.forEach(([y, x, m]) => { lignes[y] = lignes[y].slice(0, x) + m + lignes[y].slice(x + m.length); });
const POSTURES = {
  assis: () => {},
  // Il dépasse à moitié de derrière la carte, les mains sur le bord et la queue dressée à côté de lui.
  guette: (l) => {
    l.length = 7;
    poser(l, [[6, 2, "ss"], [6, 10, "ss"]]);
    if (l[0].length === 18) poser(l, [[2, 14, ".##."], [3, 14, "s..#"], [4, 14, "...#"], [5, 14, "...#"], [6, 14, "...#"]]);
  },
  // Caché derrière la carte : il s'agrippe au bord du haut, les doigts devant, ou laisse pendre sa queue par le bas. Près de la queue, la dernière colonne reste vide, pour remuer sans être coupée.
  mains: (l) => l.splice(0, l.length, ".###.....###.", "#####...#####", "#.#.#...#.#.#", "s.s.s...s.s.s"),
  queue: (l) => l.splice(0, l.length, ".#.....", ".#.....", ".#.....", ".#.....", ".#..ss.", ".#...#.", ".##.##.", "..###.."),
  // Il pend sous la carte, la tête en bas, ou dépasse seulement de dessous.
  envers: (l) => l.reverse(),
  dessous: (l) => { POSTURES.guette(l); l.reverse(); },
  // Il est assis au bord : ses jambes et sa queue pendent devant la carte, sur trois rangs.
  bord: (l) => {
    const queue = l[0].length === 18;
    if (queue) for (let y = 5; y < 10; y++) poser(l, [[y, 14, "...."]]);
    l.push(l[11], ".".repeat(l[0].length), ".".repeat(l[0].length));
    l[11] = l[11].replaceAll("s", "#");
    if (queue) poser(l, [[10, 14, "###."], [11, 16, "#"], [12, 16, "#"], [13, 16, "#"], [14, 15, "u.t"]]);
  },
  // Il passe la tête sur le côté : un œil dehors, le reste derrière la carte, et une main posée devant.
  droite: (l) => { l.length = 9; l.forEach((x, y) => { l[y] = (y > 6 ? "ss" : "..") + x.slice(9, 14); }); },
  gauche: (l) => { l.length = 9; l.forEach((x, y) => { l[y] = x.slice(0, 5) + (y > 6 ? "ss" : ".."); }); },
  lit: (l) => poser(l, [[8, 2, "gggggggggg"], [9, 2, "llllddllll"], [10, 1, "sslllddlllss"], [11, 1, "sslllddlllss"]]),
  pense: (l) => poser(l, [[3, 5, "k"], [3, 10, "k"], [4, 4, "ww"], [4, 9, "w"], [7, 9, "ss"], [8, 10, "ss"], [9, 10, "ss"]]),
  salue: (l) => { l.forEach((x, y) => { l[y] = "..." + x; }); poser(l, [[3, 0, "vv"], [4, 0, "vv"], [5, 0, "##"], [6, 0, "##"], [7, 0, "##"], [8, 0, "##"], [9, 0, "######"], [10, 1, "#####"]]); },
};
/* Chaque étape a son singe, près des notions. Celui de la conclusion est déjà celui de l'étape suivante.
   Seuls les singes dessinés comme celui du logo réfléchissent, les grands bras du gibbon et de l'orang-outan ne se lèvent pas, et trois espèces n'ont pas de queue : ils prennent une posture voisine. */
function singe(n, posture) {
  const [nom, dessin, corps, sombre, clair, oeil = "#0d0d0e", plus = "none", autre = "none"] = SINGES[n % SINGES.length], l = dessin.split("|"), queue = l[0].length === 18;
  // La queue a deux positions, l'une cachée : son bout descend d'un pixel de temps en temps.
  if (queue) poser(l, [[5, 15, "tt"], [6, 14, l[6][14] === "#" ? "tuut" : ".uut"], [7, 14, "u"]]);
  const p = posture === "pense" && dessin !== ASSIS ? "lit" : posture === "salue" && !queue && nom !== "mandrill" ? "assis" : posture === "queue" && !queue ? "dessous" : posture;
  POSTURES[p](l);
  return animal(`singe ${nom} ${p}" data-singe="${n}" data-posture="${p}`, l.join("|"), `--lignes:${l.length};--corps:${corps};--sombre:${sombre};--clair:${clair};--oeil:${oeil};--plus:${plus};--autre:${autre};--retard:${-(n * 1.7 % 7).toFixed(1)}s`);
}

// Au clic, un singe change de posture sans changer de côté : la place est prévue là où il se trouve. Assis, il saute ; caché, il rentre derrière la carte et ressort autrement.
const TOURS = [["mains", "guette", "assis", "salue", "lit", "pense", "bord"], ["queue", "dessous", "envers"], ["gauche", "droite"]];
const POSES = ["assis", "salue", "lit", "pense", "bord"];
function jouer(a) {
  if (a.dataset.joue) return;
  a.dataset.joue = "oui";
  const n = +a.dataset.singe, de = a.dataset.posture, tour = TOURS.find((t) => t.includes(de)), boite = document.createElement("div");
  let i = tour.indexOf(de);
  do boite.innerHTML = singe(n, tour[i = (i + 1) % tour.length]); while (boite.firstChild.dataset.posture === de);
  const b = boite.firstChild, vers = b.dataset.posture, saute = POSES.includes(de) && POSES.includes(vers);
  // Le survol ne reprend qu'après la sortie du pointeur, sinon il s'ajouterait à l'arrivée.
  b.classList.add("vient");
  b.addEventListener("pointerleave", () => b.classList.remove("vient"), { once: true });
  if (calme.matches) return a.replaceWith(b);
  const loin = (x) => { const { width: l, height: h } = x.viewBox.baseVal, p = x.dataset.posture; return p === "droite" ? [-l, 0] : p === "gauche" ? [l, 0] : [0, TOURS[1].includes(p) ? -h : h]; };
  const bouger = (x, [dx, dy], sens) => {
    x.classList.toggle("derriere", !saute);
    return x.firstChild.animate([{ transform: "none" }, { transform: `translate(${dx}px, ${dy}px)` }], { duration: saute ? 120 : 240, easing: `steps(${saute ? 3 : 6})`, direction: sens, fill: "both" });
  };
  bouger(a, saute ? [0, -3] : loin(a), "normal").onfinish = () => {
    a.replaceWith(b);
    const arrivee = bouger(b, saute ? [0, -3] : loin(b), "reverse");
    arrivee.onfinish = () => { arrivee.cancel(); b.classList.remove("derriere"); };
  };
}
// Au doigt, la zone à toucher fait au moins 44 pixels de côté, même pour deux petites mains, mais jamais aux dépens d'un lien ou d'un bouton.
const singeTouche = (e) => (e.target.closest("a, button, input, summary, label") ? null : [...document.querySelectorAll(".singe")].find((a) => {
  const r = a.getBoundingClientRect(), x = Math.max(8, (44 - r.width) / 2), y = Math.max(8, (44 - r.height) / 2);
  return e.clientX > r.left - x && e.clientX < r.right + x && e.clientY > r.top - y && e.clientY < r.bottom + y;
}));

// La main du pointeur, au bout du titre d'un exemple qui se manipule.
const main = animal("main", "...rr.......|r..rr..r....|.r....r.....|...kk.......|..kwwk......|..kwwk......|..kwwkkk....|..kwwkwwkkk.|kkkwwkwwkwwk|kwkwwwwwwwwk|kwwwwwwwwwsk|.kwwwwwwwwsk|.kswwwwwwwsk|..kwwwwwwsk.|..kkkkkkkkk.");
const seManipule = (x) => ["curseurs", "planche", "mosaique"].includes(x.moule) || !!x.reagir;

// Une image reste fixe si l'appareil demande moins d'animations.
const calme = matchMedia("(prefers-reduced-motion: reduce)");
const TOILES = new Map();
const teinter = () => TOILES.forEach((dessiner) => dessiner());

// Un pixel du dessin couvre toujours un nombre entier de pixels de l'écran : il reste net et carré.
// Sur un téléphone étroit, une grande image peut déborder dans les marges de la page, jusqu'aux bords de l'écran.
function echelle(el, largeur, place) {
  const dpr = devicePixelRatio || 1, voulu = Number(getComputedStyle(el).getPropertyValue("--z")) || 1, dispo = el.closest(".cadre:not(.plein)") && largeur <= document.documentElement.clientWidth + 2 ? Math.max(1, place) : place;
  // Sur un écran ordinaire, une image trop grande pour sa place est réduite, et lissée.
  if (dispo * dpr < 1) return dispo;
  // Sur un écran très fin, un demi-pixel de l'écran ne se voit pas : il donne un palier de plus.
  const pas = dpr >= 3 ? 0.5 : 1;
  return Math.max(1, Math.floor(Math.min(voulu, dispo) * dpr / pas + 0.01) * pas) / dpr;
}
// Charge une image dans le bon thème. Immobile, elle garde sa première vue seulement.
function charger(el, source, format, w, h) {
  const adresse = `images/${source}-${format}-${document.documentElement.className === "dark" ? "nuit" : "jour"}.png`, voulue = adresse + calme.matches;
  if (el.dataset.vue === voulue) return;
  el.dataset.vue = voulue;
  // Une planche ne bouge pas seule : elle garde toutes ses vues.
  if (!calme.matches || el.closest(".planche")) { el.src = adresse; return; }
  const image = new Image();
  image.onload = () => {
    if (el.dataset.vue !== voulue) return;
    const c = document.createElement("canvas");
    c.width = w; c.height = h;
    c.getContext("2d").drawImage(image, 0, 0);
    el.src = c.toDataURL();
  };
  image.src = adresse;
}
// Une illustration : le pavé quand il a la place, le cube sinon.
function vignette(el) {
  const { source } = el.dataset, tailles = ILLUSTRATIONS[source];
  const dessiner = () => {
    const boite = el.closest(".cadre"), haut = boite.matches(".plein") ? boite.clientHeight : Infinity, place = boite.clientWidth, format = tailles.pave && place >= tailles.pave[0] ? "pave" : "cube", [w, h] = tailles[format], z = echelle(el, w, Math.min(place / w, haut / h));
    el.classList.toggle("lisse", z * (devicePixelRatio || 1) < 1);
    el.width = w; el.height = h;
    el.style.width = `${w * z}px`; el.style.height = `${h * z}px`;
    el.style.marginInline = `${Math.min(0, (place - w * z) / 2)}px`;
    charger(el, source, format, w, h);
  };
  dessiner();
  return dessiner;
}

// À appeler après chaque changement d'écran.
function monterObjets() {
  TOILES.forEach((_, el) => { if (!el.isConnected) TOILES.delete(el); });
  document.querySelectorAll("img.illustration").forEach((el) => { if (!TOILES.has(el)) TOILES.set(el, vignette(el)); });
}
addEventListener("resize", teinter);
calme.addEventListener("change", teinter);
