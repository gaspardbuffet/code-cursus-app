// Outils partagés par les contenus, les moules et l'application.
const COURS = [];
const partie = (p) => COURS.push(p);

// Espace insécable de la typographie française, hors code.
const insecable = (s) => String(s).replace(/« /g, "«\u00a0").replace(/ (?=[»?!:;%€])/g, "\u00a0");
const brut = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const h = (s) => brut(insecable(s));
// Dans un titre, un mot composé ne se coupe pas : « traverse-t-il » reste entier.
const souder = (s) => s.replace(/-(?=\p{L})/gu, "-\u2060");
// Texte de contenu : **gras**, `code`, ligne vide = nouveau paragraphe.
const ligne = (s) => h(s).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
const texte = (s) => s.split(/\n\n+/).map((p) => `<p>${ligne(p)}</p>`).join("");

// Icônes en points, comme les titres. « # » : un point. e : taille d'un point.
const POINTS = {
  retour: "....#....|...#.....|..#......|.########|..#......|...#.....|....#....",
  suite: "....#....|.....##..|......##.|#########|......##.|.....##..|....#....",
  theme: "...###...|.##.####.|.#..#####|#...#####|#...#####|#...#####|.#..#####|.##.####.|...###...",
  bon: ".........|........#|.......#.|......#..|#....#...|.#..#....|..##.....",
  faux: "#.....#|.#...#.|..#.#..|...#...|..#.#..|.#...#.|#.....#",
};
const pixels = (nom, e = 3) => {
  const L = POINTS[nom].split("|"), w = L[0].length;
  const d = L.flatMap((l, y) => [...l].map((c, x) => (c === "#" ? (e < 3 ? `M${x} ${y}h1v1h-1z` : `M${x + 0.07} ${y + 0.07}h.86v.86h-.86z`) : ""))).join("");
  return `<svg class="points" width="${w * e}" height="${L.length * e}" viewBox="0 0 ${w} ${L.length}" aria-hidden="true"><path d="${d}"/></svg>`;
};

// Petites vues utilisées dans les scènes.
const grand = (s, note = "") => `<div class="grand">${h(s)}</div>${note ? `<p class="note">${ligne(note)}</p>` : ""}`;
const codeVue = (s) => `<pre class="code"><code>${brut(s)}</code></pre>`;
const puces = (liste, actives = []) => `<div class="puces">${liste.map((x, i) => `<span class="puce${actives.includes(i) ? " on" : ""}">${h(x)}</span>`).join("")}</div>`;
const barres = (liste) => `<div class="barres">${liste.map(([nom, pct, val]) =>
  `<div class="barre"><span>${h(nom)}</span><i><b style="width:${Math.max(1, Math.min(100, pct))}%"></b></i><em>${h(val ?? Math.round(pct) + " %")}</em></div>`).join("")}</div>`;
const tableau = (tete, lignes, classe = () => "") => `<div class="defile"><table><thead><tr>${tete.map((c) => `<th>${h(c)}</th>`).join("")}</tr></thead><tbody>${lignes.map((l, i) =>
  `<tr class="${classe(l, i)}">${l.map((c) => `<td>${h(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
// La mémoire vive est l'écran, le stockage est l'armoire.
const ecranEtArmoire = (memoire, stockage) => {
  const lignes = (t, x, y) => t.split("\n").map((l, i) => `<text x="${x}" y="${y + i * 18}">${h(l)}</text>`).join("");
  return `<svg class="figure" viewBox="0 0 360 214" role="img" aria-label="Mémoire vive : ${h(memoire.replace("\n", " ") || "vide")}. Stockage : ${h(stockage.replace("\n", " "))}.">
    <g class="${memoire ? "" : "eteint"}"><path class="d" d="M12 22H168V126H12ZM20 30H160V118H20Z"/><path d="M80 126V146M100 126V146M64 156V146H116V156M4 156H176M16 156V186M164 156V186"/>${lignes(memoire, 90, 70)}</g>
    <path class="d" d="M232 12H352V186H232ZM240 20H344V70H240ZM240 76H344V126H240ZM240 132H344V178H240Z"/><path d="M282 62H302M282 118H302M282 170H302"/>${lignes(stockage, 292, 38)}
    <path class="r" d="M184 78H222M214 71L222 78L214 85"/><text class="nom" x="90" y="208">Mémoire vive</text><text class="nom" x="292" y="208">Stockage</text></svg>`;
};
const nombre = (n) => n.toLocaleString("fr-FR");

function melange(liste) {
  const a = [...liste];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Une question : la bonne réponse est écrite en premier, l'ordre est mélangé à l'affichage.
const qcm = (q, options, pourquoi, code) => ({ q, options, a: 0, pourquoi, code });
