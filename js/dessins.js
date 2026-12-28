// Les dessins des exemples : un cadre de 360 de large, des mots, des blocs et des flèches, dans la couleur de la partie.
// Classes utiles : r (trait rouge), eteint (pointillés), vif (boîte rouge), plein (boîte teintée), nom (mot en gras), mono (code), debut-ligne et fin-ligne (alignement).
const dessin = (hauteur, description, ...contenu) => `<svg class="figure" viewBox="0 0 360 ${hauteur}" role="img" aria-label="${h(description)}">${contenu.flat(9).join("")}</svg>`;
const mot = (x, y, t, classe = "") => `<text class="${classe}" x="${x}" y="${y}">${h(t)}</text>`;
const trace = (d, classe = "") => `<path class="${classe}" d="${d}"/>`;
const numero = (x, y, n) => `<rect class="numero" x="${x - 10}" y="${y - 10}" width="20" height="20"/>${mot(x, y + 5, n, "nom")}`;
const croix = (x, y) => trace(`M${x - 7} ${y - 7}L${x + 7} ${y + 7}M${x + 7} ${y - 7}L${x - 7} ${y + 7}`, "r");
const fleche = (x1, y1, x2, y2, classe = "") => {
  const a = Math.atan2(y2 - y1, x2 - x1), p = (d, e) => `${(x2 - d * Math.cos(a) - e * Math.sin(a)).toFixed(1)} ${(y2 - d * Math.sin(a) + e * Math.cos(a)).toFixed(1)}`;
  return trace(`M${x1} ${y1}L${p(8, 0)}`, `trait ${classe}`) + trace(`M${p(10, 6)}L${x2} ${y2}L${p(10, -6)}Z`, `pointe ${classe}`);
};
// Un bloc et ses mots centrés : le premier en gras, les suivants en note. Sa face porte le texte, son dessus et son côté portent la couleur.
const RELIEF = 7;
const boite = (x, y, l, ht, mots, { classe = "" } = {}) => {
  const r = RELIEF, L = l - r, H = ht - r, t = [].concat(mots), bas = y + r + H / 2 + 5 - (t.length - 1) * 9;
  return `<g class="bloc ${classe}"><path class="dessus" d="M${x} ${y + r}l${r} ${-r}h${L}l${-r} ${r}Z"/><path class="cote" d="M${x + L} ${y + r}l${r} ${-r}v${H}l${-r} ${r}Z"/><path class="d" d="M${x} ${y + r}h${L}v${H}h${-L}Z"/>${t.map((m, i) => mot(x + L / 2, bas + i * 18, m, i ? "" : "nom")).join("")}</g>`;
};
