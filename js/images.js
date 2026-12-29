// Les images en pixel art : des illustrations finies et animées, un fichier par format et par thème, dans images/.
// source : le nom du fichier sans son format ni son thème. texte : ce qu'elle montre, ou rien si une légende le dit déjà.
const illustration = (source, texte = "") => `<img class="illustration" data-source="${source}" alt="${h(texte)}">`;

// L'image d'un exemple, dans un contenu. nom : celui de son fichier dans objets/exemples/. texte : ce qu'elle montre.
const image = (nom, texte) => `<div class="cadre">${illustration(`exemples/${nom}`, texte)}</div>`;

// Les deux petits animaux, posés sur le bord des cartes : un singe curieux pour les notions, un éléphant pour la mémoire. Une lettre par couleur.
const animal = (nom, dessin) => {
  const lignes = dessin.split("|");
  return `<svg class="animal ${nom}" viewBox="0 0 ${lignes[0].length} ${lignes.length}" aria-hidden="true">${lignes.flatMap((l, y) => [...l].map((c, x) => (c === "." ? "" : `<path class="${{ "#": "corps", s: "sombre", k: "oeil", w: "clair", r: "eclat" }[c]}" d="M${x} ${y}h1v1h-1z"/>`))).join("")}</svg>`;
};
const singe = animal("singe", "...########.......|..##########......|.###ww##ww###.....|s##wwwwwwww##s....|ss#wkwwwwkw#ss....|s##wwwwwwww##s.##.|..#wwwsswww#..#..#|..##wwwwww##.....#|...########......#|..###wwww###....##|.##.#wwww#.#####..|.ss.sss.sss.ss....");
const elephant = animal("elephant", "....####..........|...######.######..|..##ss###########.|..#ksss##########.|.##wssss#########s|.#.wsss##########s|##..ss###########s|#....############s|#....############.|##...###...###....|.....###...###....|.....sss...sss....");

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
