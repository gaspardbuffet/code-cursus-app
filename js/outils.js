// Outils partagés par les contenus, les moules et l'application.
const COURS = [];
const partie = (p) => COURS.push(p);

// Espace insécable de la typographie française, hors code.
const insecable = (s) => String(s).replace(/(\d) (?=\d{3}(?!\d))/g, "$1\u00a0").replace(/(\d) h (?=\d)/g, "$1\u00a0h\u00a0").replace(/« /g, "«\u00a0").replace(/ (?=[»?!:;%€])/g, "\u00a0");
const brut = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const h = (s) => brut(insecable(s));
// Dans un titre, un mot composé ne se coupe pas : « traverse-t-il » reste entier.
const souder = (s) => s.replace(/-(?=\p{L})/gu, "-\u2060");
// Texte de contenu : **gras**, `code`, ligne vide = nouveau paragraphe.
const ligne = (s) => h(s).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
  .replace(/[\p{L}]+-t-[\p{L}]+/gu, '<span class="lie">$&</span>'); // « a-t-il » ne se coupe pas
const texte = (s) => s.split(/\n\n+/).map((p) => `<p>${ligne(p)}</p>`).join("");

// Icônes en points, comme les titres. « # » : un point. e : taille d'un point.
const POINTS = {
  retour: "....#....|...#.....|..#......|.########|..#......|...#.....|....#....",
  suite: "....#....|.....##..|......##.|#########|......##.|.....##..|....#....",
  jour: "....#....|.#.....#.|...###...|..#####..|#.#####.#|..#####..|...###...|.#.....#.|....#....",
  nuit: "..####...|.####....|####.....|####.....|####.....|#####...#|.########|..######.|...####..",
  systeme: "#########|#.......#|#.......#|#.......#|#.......#|#########|....#....|....#....|..#####..",
  chevron: "#..|.#.|..#|.#.|#..",
  cadenas: "..#####..|.#.....#.|.#.....#.|#########|#########|####.####|####.####|#########|#########",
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
const tableau = (tete, lignes, classe = () => "") => `<div class="defile"><table><thead><tr>${tete.map((c) => `<th>${ligne(c)}</th>`).join("")}</tr></thead><tbody>${lignes.map((l, i) =>
  `<tr class="${classe(l, i)}">${l.map((c) => `<td>${ligne(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
const etapes = (liste) => `<ol class="etapes">${liste.map((x) => `<li>${x}</li>`).join("")}</ol>`;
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
