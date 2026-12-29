const CLE = "code-cursus-v2";
const app = document.getElementById("app");
const SUJETS = COURS.flatMap((p, k) => p.sujets.map((s, i) => ({ ...s, k, i })));
// Le nom de chaque partie dans les images, dans l'ordre du parcours.
const OBJETS_PARTIES = ["machine", "code", "langages", "donnees", "reseaux", "logiciel", "ia", "metiers"];
// Les mêmes mots partout pour ouvrir une étape, selon son état.
const ACTIONS = { lire: "Commencer", encours: "Reprendre", lue: "Reprendre", validee: "Relire" };
const ETATS = { encours: "En cours", lue: "Quiz à faire", validee: "Validée" };

/* Progression : fait = quiz terminés, dans l'ordre, avec leur meilleur score, lu = où la lecture s'est arrêtée, et la part déjà vue, rappels = les questions déjà revues, et celles à revoir. */
["code-cursus-progress-v1", "code-cursus-pause"].forEach((c) => localStorage.removeItem(c));
function lire() {
  const vide = { fait: {}, lu: {}, rappels: {} };
  try {
    // Avant, un quiz terminé avec des erreurs restait à part, dans « essais ». Il compte maintenant comme fait.
    const { essais, ...p } = { ...vide, ...JSON.parse(localStorage.getItem(CLE)) };
    return { ...p, fait: { ...p.fait, ...essais } };
  } catch { return vide; }
}
function ecrire(changer) {
  const p = lire();
  changer(p);
  try { localStorage.setItem(CLE, JSON.stringify(p)); } catch { /* stockage indisponible : la lecture reste possible */ }
}
const etat = (p, s) => (p.fait[s.id] ? "validee" : p.lu[s.id]?.fini ? "lue" : p.lu[s.id]?.i > 0 ? "encours" : "lire");
// Les étapes s'ouvrent dans l'ordre : seule la première qui n'est pas validée est à faire. Une étape validée reste ouverte.
const suivant = (p) => SUJETS.find((s) => !p.fait[s.id]);
function ouverte(p, s) { return !!p.fait[s.id] || s === suivant(p); }

/* Thème : jour, nuit, ou celui de l'appareil. Sans choix, l'appareil décide. */
const racine = document.documentElement;
const appareil = matchMedia("(prefers-color-scheme: dark)");
const MODES = { systeme: "système", jour: "jour", nuit: "nuit" };
let mode = "systeme";
try { mode = { light: "jour", dark: "nuit" }[localStorage.getItem("code-cursus-theme")] || mode; } catch { /* le choix vaut pour cette visite */ }
const modeSuivant = () => { const m = Object.keys(MODES); return m[(m.indexOf(mode) + 1) % m.length]; };
const nomMode = () => `Thème : ${MODES[mode]}. Passer à : ${MODES[modeSuivant()]}`;
const boutonTheme = () => `<button type="button" class="ic theme" aria-label="${nomMode()}" title="${nomMode()}">${pixels(mode)}</button>`;
function theme() {
  const sombre = mode === "nuit" || (mode === "systeme" && appareil.matches);
  racine.className = sombre ? "dark" : "light";
  teinter();
  document.querySelector('meta[name="theme-color"]').content = sombre ? "#0d0d0e" : "#ffffff";
}
appareil.addEventListener("change", theme);
app.addEventListener("click", (e) => {
  const b = e.target.closest(".theme");
  if (!b) return;
  mode = modeSuivant();
  try { mode === "systeme" ? localStorage.removeItem("code-cursus-theme") : localStorage.setItem("code-cursus-theme", mode === "nuit" ? "dark" : "light"); } catch { /* le choix vaut pour cette visite */ }
  b.setAttribute("aria-label", nomMode());
  b.title = nomMode();
  b.innerHTML = pixels(mode);
  theme();
});

/* Morceaux partagés */
// La tête de page est la même partout, à la largeur du contenu qu'elle surmonte. filet : un trait, dessous, suit l'avancée.
const tete = (texte, retour = "", filet = false) => `<header class="tete${filet ? " filet" : ""}">${retour}<p>${texte}</p>${boutonTheme()}</header>`;
const RETOUR = (href, nom) => `<a class="ic" href="${href}" aria-label="Retour : ${h(nom)}">${pixels("retour")}</a>`;
const VERS_ACCUEIL = () => RETOUR("#/", "toutes les étapes");
const nomPartie = (s) => OBJETS_PARTIES[s.k];
const trouver = (id) => SUJETS.find((s) => s.id === id);
// Le résultat du quiz reprend l'image de l'accueil. La page, elle, s'ouvre sur l'image du concept quand l'autre montre l'exemple.
// En tête d'une étape, l'image est posée sur un fond de toute la largeur, à sa couleur (js/fonds.js).
const surFond = (source, texte) => `<div class="cadre heros" style="--jour:${FONDS[source][0]};--nuit:${FONDS[source][1]}">${illustration(source, texte)}</div>`;
const imageEtape = (s) => `<div class="cadre heros">${illustration(s.id, LEGENDES[s.id].image)}</div>`;
const imageOuverture = (s) => LEGENDES[s.id].cas === "image" ? surFond(`concepts/${s.id}`, LEGENDES[s.id].concept) : surFond(s.id, LEGENDES[s.id].image);
// L'image de l'exemple : une scène faite pour lui, ou l'une des deux illustrations de l'étape.
function imageCas(s) {
  const l = LEGENDES[s.id], source = l.cas ? (l.cas === "concept" ? `concepts/${s.id}` : s.id) : `cas/${s.id}`;
  return `<div class="cadre">${illustration(source, l[l.cas || "scene"])}</div>`;
}
// L'ouverture : la situation de départ, puis les notions et leur rôle, comme une distribution avant la pièce.
const presentation = (s) => `<section class="ouverture" data-titre="${h(s.titreCadre)}"><h2>${h(souder(s.titreCadre))}</h2>${passages(s.cadre)}
        <div class="notions encart passage">${singe(rang(s) - 1, ["gauche", "assis", "guette", "droite", "salue", "mains", "bord"][rang(s) % 7])}<dl aria-label="Les notions">${s.notions.map(([nom, sigle, role]) => `<div><dt>${h(nom)}${sigle ? `<small>${h(sigle)}</small>` : ""}</dt><dd>${ligne(role)}</dd></div>`).join("")}</dl></div></section>`;
// Le temps de lecture, à 200 mots par minute, exemples et pratiques compris.
const duree = (s) => (s.minutes ||= Math.max(2, Math.round(JSON.stringify([s.cadre, s.notions, s.recit, s.retenir]).split(/\s+/).length / 200)));
const temps = (n) => `${n} min`;
function afficher(titre, html) {
  document.title = titre ? `${titre} · Code Cursus` : "Code Cursus";
  app.innerHTML = html;
  monterObjets();
}
// Le bouton principal, à la largeur de son texte.
const etiquette = (texte) => `<span>${h(texte)}</span>${pixels("suite", 2)}`;
const bouton = (texte, href) => `<a class="bouton" href="${href}">${etiquette(texte)}</a>`;
/* Le bas de page d'une étape : le bouton du quiz, puis une ligne avec l'étape précédente et la suivante. La suivante reste verrouillée tant que le quiz n'est pas terminé. */
// L'icône reste collée au dernier mot. Sur téléphone, seule la note se voit, avec sa propre icône : « Étape suivante ».
const avecIcone = (nom, icone) => { const i = nom.lastIndexOf(" ") + 1; return `${h(nom.slice(0, i))}<span class="lie">${h(nom.slice(i))}${pixels(icone, 2)}</span>`; };
const lienFin = (href, note, nom, classe = "") => href ? `<a class="${classe}" href="${href}"><small>${note}${classe ? pixels("suite", 2) : ""}</small><span class="nom">${classe ? avecIcone(nom, "suite") : h(nom)}</span></a>`
  : `<p class="${classe} fermee"><small>${note}${pixels("cadenas", 2)}</small><span class="nom">${avecIcone(nom, "cadenas")}<span class="cache">, à venir</span></span></p>`;
function fin(p, s) {
  const fait = p.fait[s.id], avant = SUJETS[SUJETS.indexOf(s) - 1], apres = SUJETS[SUJETS.indexOf(s) + 1];
  const suite = apres ? lienFin(ouverte(p, apres) && `#/${apres.id}`, "Étape suivante", apres.titre, "suivante") : "";
  return `<nav class="fin${fait ? " fait" : ""}" aria-label="Quiz et étapes voisines">${bouton(fait ? `Refaire le quiz (${fait.score} sur ${fait.total})` : "Faire le quiz", `#/${s.id}/quiz`)}
    <div class="autres">${avant && ouverte(p, avant) ? lienFin(`#/${avant.id}`, "Étape précédente", avant.titre) : ""}${suite}</div></nav>`;
}

/* Accueil : une étape par écran, comme une couverture. On passe de l'une à l'autre du doigt, à la molette, au clavier, ou avec la progression en bas. */
const TAGS = ["Machine", "Code", "Langages", "Données", "Réseaux", "Logiciel", "IA", "Métiers"];
const tag = (k) => `<span class="tag" data-partie="${OBJETS_PARTIES[k]}">#${TAGS[k]}</span>`;
const rang = (s) => SUJETS.indexOf(s) + 1;
const etatBref = (p, s) => (ouverte(p, s) && { encours: ETATS.encours, lue: ETATS.lue }[etat(p, s)] || temps(duree(s)));
const boutonEtape = (p, s) => !ouverte(p, s) ? `<button type="button" class="bouton" aria-label="À venir. Aller à la dernière étape ouverte : ${h(suivant(p).titre)}"><span>À venir</span>${pixels("cadenas", 2)}</button>` : bouton(ACTIONS[etat(p, s)], `#/${s.id}`);
function bilan(p) {
  const n = SUJETS.filter((s) => p.fait[s.id]).length;
  return `${n} sur ${SUJETS.length}<span class="mot"> ${n > 1 ? "validées" : "validée"}</span>`;
}
let defile = null; // le pas vers une autre étape, quand l'accueil est affiché
function accueil(k) {
  const p = lire(), prevue = suivant(p), ici = trouver(venuDe) || (COURS[k] ? SUJETS.find((s) => s.k === k && !p.fait[s.id]) || SUJETS.find((s) => s.k === k) : prevue) || SUJETS[0];
  afficher("", `<div class="accueil">${tete(`<strong>Code Cursus</strong><small>${bilan(p)}</small>`)}
    <main><h1 tabindex="-1" class="cache">Code Cursus, les ${SUJETS.length} étapes</h1>
      <ol class="cartes">${SUJETS.map((s) => `<li data-id="${s.id}" data-partie="${nomPartie(s)}" class="${p.fait[s.id] ? "fait" : ouverte(p, s) ? "" : "avenir"}"><div class="carte">${p.fait[s.id] ? `<p class="validee">${pixels("bon", 2)}Validée</p>` : ""}<div class="cadre plein">${illustration(s.id).replace("<img", '<img loading="lazy"')}</div>
        <div class="mots"><h2>${h(s.titre)}</h2><p class="description">${h(LEGENDES[s.id].d)}</p><div class="agir"><p>${tag(s.k)}<small>${etatBref(p, s)}</small></p>${boutonEtape(p, s)}</div></div></div></li>`).join("")}</ol></main>
    <div class="progression" style="--n:${SUJETS.length}"><div aria-hidden="true">${COURS.map((x, i) => `<span data-partie="${OBJETS_PARTIES[i]}" style="flex-grow:${x.sujets.length}"><b>${TAGS[i]}</b>${x.sujets.map((s) => `<i${p.fait[s.id] ? ' class="fait"' : ""}></i>`).join("")}</span>`).join("")}</div>
      <input type="range" min="1" max="${SUJETS.length}" value="${rang(ici)}" aria-label="Étape"></div></div>`);
  const C = app.querySelector(".cartes"), L = [...C.children], R = app.querySelector(".progression input"), T = app.querySelectorAll(".progression i");
  let n = -1, vise = rang(ici) - 1, tenu = false, geste = null;
  const pas = () => L[1].offsetLeft - L[0].offsetLeft, borner = (x, max) => Math.max(0, Math.min(max, x));
  // Tout mouvement passe par ici : la rangée rejoint « but » en douceur, et le calage du navigateur reprend à l'arrivée.
  let but = 0, x = 0, image = 0, heure = 0, elan = 0, rythme = 90;
  const lacher = () => { cancelAnimationFrame(image); image = 0; C.style.scrollSnapType = ""; };
  const glisse = (t) => {
    if (!C.isConnected) return;
    const dt = Math.min(50, t - heure);
    heure = t;
    // Un ressort sans rebond : la rangée part et s'arrête en douceur, sans à-coup quand le but change en route.
    const e = Math.exp(-dt / rythme), d = x - but, w = elan + d / rythme;
    x = but + (d + w * dt) * e;
    elan = (elan - w * dt / rythme) * e;
    const la = Math.abs(but - x) < 0.5;
    C.scrollLeft = la ? but : x;
    if (la && !geste) lacher(); else image = requestAnimationFrame(glisse);
  };
  const rejoindre = (b, r = 90) => {
    rythme = r;
    but = borner(b, pas() * (L.length - 1));
    if (image) return;
    x = C.scrollLeft; elan = 0; heure = performance.now(); C.style.scrollSnapType = "none";
    image = requestAnimationFrame(glisse);
  };
  const aller = (i, doux) => {
    vise = borner(i, L.length - 1);
    if (doux && !calme.matches) return rejoindre(vise * pas());
    lacher();
    C.scrollTo({ left: vise * pas(), behavior: "instant" });
  };
  const deborde = () => L[n].firstChild.scrollHeight > L[n].firstChild.clientHeight + 1;
  const noter = () => {
    if (!C.isConnected) return;
    const m = borner(Math.round(C.scrollLeft / pas()), L.length - 1);
    if (m === n) return;
    n = m;
    if (!tenu) R.value = (image && !geste ? vise : n) + 1;
    R.setAttribute("aria-valuetext", `${n + 1} sur ${L.length}, ${SUJETS[n].titre}, ${TAGS[SUJETS[n].k]}`);
    T.forEach((t, i) => t.classList.toggle("ici", i === n));
    L.forEach((li, i) => { li.inert = i !== n; if (Math.abs(i - n) < 3) li.querySelector("img").loading = "eager"; });
    // Un texte très agrandi peut dépasser : la carte défile alors de haut en bas.
    C.classList.toggle("depasse", deborde());
  };
  defile = (d) => aller(vise + d, true);
  C.addEventListener("scroll", noter, { passive: true });
  C.addEventListener("scrollend", () => { if (!image) vise = n; });
  R.addEventListener("pointerdown", () => { tenu = true; });
  for (const fin of ["pointerup", "pointercancel"]) R.addEventListener(fin, () => { tenu = false; });
  R.addEventListener("input", () => {
    const i = R.value - 1;
    for (const li of L.slice(Math.max(0, i - 1), i + 2)) li.querySelector("img").loading = "eager";
    aller(i, true);
  });
  // Les voisines ne reçoivent pas le clic : c'est la rangée qui le reçoit.
  C.addEventListener("click", (e) => {
    if (e.target === C) return defile(e.clientX > innerWidth / 2 ? 1 : -1);
    // Toute la carte ouvre son étape, comme son bouton. Un mouvement en cours ou un texte sélectionné n'ouvre rien.
    if (!e.target.closest(".avenir")) {
      if (!e.target.closest("a") && !image && getSelection().isCollapsed) L[n].querySelector(".bouton").dispatchEvent(new MouseEvent("click", e));
      return;
    }
    // Une carte verrouillée ramène à la dernière étape ouverte. Au clavier, le focus y va aussi.
    const cible = rang(prevue) - 1, clavier = e.detail === 0;
    aller(cible, !clavier);
    if (clavier) { noter(); L[cible].querySelector(".bouton").focus({ preventScroll: true }); }
  });
  // De haut en bas, la rangée suit le geste, puis se cale sur une carte. Une carte trop longue défile d'abord elle-même.
  const occupee = (d) => { const c = L[n].firstChild; return C.classList.contains("depasse") && (d > 0 ? c.scrollTop + c.clientHeight < c.scrollHeight - 1 : c.scrollTop > 1); };
  const commencer = () => { geste = { de: image ? vise : n, base: image ? but : C.scrollLeft, total: 0, nombre: 0 }; };
  // Chaque carte retient la rangée : le geste la décolle à peine, puis elle file vers la suivante passé la moitié du chemin.
  const cran = (f) => { const r = Math.round(f), e = f - r; return r + Math.sign(e) * 2 * e * e; };
  const suivreGeste = (total) => { geste.total = total; geste.f = borner((geste.base + total) / pas(), L.length - 1); rejoindre(cran(geste.f) * pas(), 45); };
  const caler = (seuil) => {
    const { de, total, f = de } = geste, sens = Math.sign(total);
    geste = null;
    // Un geste avance d'une carte au moins. Au-delà, la rangée s'arrête sur la carte la plus proche.
    aller(Math.abs(total) < seuil ? de : sens > 0 ? Math.max(de + 1, Math.round(f)) : Math.min(de - 1, Math.round(f)), true);
  };
  // Molette et trackpad. L'élan qui suit un geste ne compte pas : la rangée se cale dès qu'il commence.
  let avant = 0, reste = 0, dernier = 0, force = 0, pic = 0, baisse = 0, sourd = false, minuteur;
  app.querySelector(".accueil").addEventListener("wheel", (e) => {
    if (e.ctrlKey) return;
    if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) { if (!geste) lacher(); return; }
    const d = Math.abs(e.deltaY) * (e.deltaMode === 1 ? 30 : e.deltaMode ? 700 : 1), sens = Math.sign(e.deltaY), ecart = e.timeStamp - avant, nouveau = ecart > 140;
    // Un geste lent continue parfois après le calage, avec de petites pauses : cette suite n'ouvre pas un nouveau geste.
    if (ecart > 400 || d >= 30 || sens !== dernier) reste = 0;
    if (!geste && reste > 0) { reste -= d; avant = e.timeStamp; force = d; e.preventDefault(); return; }
    if (!geste && nouveau && occupee(sens)) { sourd = "carte"; }
    else if (nouveau || (sourd === "elan" && d > force * 1.3 + 3)) { sourd = false; pic = baisse = 0; }
    avant = e.timeStamp;
    if (sourd === "carte") return;
    e.preventDefault();
    baisse = d < force ? baisse + 1 : d > force ? 0 : baisse;
    force = d; pic = Math.max(pic, d);
    if (sourd) return;
    if (!geste) commencer();
    geste.nombre++;
    suivreGeste(geste.total + sens * d * pas() / 700);
    clearTimeout(minuteur);
    dernier = sens;
    const fin = () => { reste = 300; if (geste) caler(geste.nombre < 3 ? 0 : pas() / 40); };
    if (pic >= 20 && baisse >= 3 && d < pic * 0.7) { sourd = "elan"; fin(); }
    else minuteur = setTimeout(fin, 140);
  }, { passive: false });
  // Le doigt. De gauche à droite, le navigateur s'en charge seul.
  let doigt = null;
  C.addEventListener("touchstart", (e) => {
    doigt = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
    if (geste) caler(0);
  }, { passive: true });
  C.addEventListener("touchmove", (e) => {
    if (!doigt) return;
    const dx = doigt.x - e.touches[0].clientX, dy = doigt.y - e.touches[0].clientY;
    if (!doigt.suivi) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 6) return;
      if (Math.abs(dy) <= Math.abs(dx) || occupee(dy) || !e.cancelable) { doigt = null; lacher(); return; }
      doigt.suivi = true;
      commencer();
    }
    e.preventDefault();
    suivreGeste(dy * pas() / (C.clientHeight * 0.7));
  }, { passive: false });
  for (const fin of ["touchend", "touchcancel"]) C.addEventListener(fin, () => { if (doigt?.suivi && geste) caler(pas() * 0.06); doigt = null; });
  C.replacer = () => { aller(n, false); C.classList.toggle("depasse", deborde()); };
  aller(vise, false);
  noter();
}
addEventListener("resize", () => app.querySelector(".cartes")?.replacer());
document.addEventListener("keydown", (e) => {
  const pas = { ArrowRight: 1, ArrowDown: 1, PageDown: 1, ArrowLeft: -1, ArrowUp: -1, PageUp: -1 }[e.key];
  if (!pas || !app.querySelector(e.key.match(/Left|Right/) ? ".cartes" : ".cartes:not(.depasse)") || e.target.matches("input") || e.metaKey || e.ctrlKey || e.altKey) return;
  e.preventDefault();
  defile(pas);
});
// Pendant la lecture, un trait sous la tête de page suit la part déjà lue.
function avancer() {
  const reste = racine.scrollHeight - innerHeight;
  app.querySelector(".tete").style.setProperty("--lu", reste > 0 ? Math.min(1, scrollY / reste) : 1);
}

/* Étape : une page à faire défiler, avec mémoire de la position */
let lecture = null;
const passages = (s) => texte(s).replaceAll("<p>", '<p class="passage">');
// Le récit : paragraphes, exemples et pratiques se suivent. Un « titre » ouvre une section.
const recit = (suite, s) => suite.map((b, i) => glisser(s, i) + (typeof b === "string" ? passages(b)
  : b.titre ? `</section><section data-titre="${h(b.titre)}"><h2>${h(souder(b.titre))}</h2>`
  : b.cas ? `<div class="cas-illustre encart passage"><h3>${h(b.cas.titre)}</h3>${imageCas(s)}${texte(b.cas.texte)}</div>`
  : b.exemple ? `<div class="exemple encart passage${seManipule(b.exemple) ? " manipulable" : ""}">${seManipule(b.exemple) ? main : ""}<h3>${h(b.exemple.titre)}</h3>${b.exemple.consigne ? `<div class="consigne">${texte(b.exemple.consigne)}</div>` : ""}<div class="scene"></div></div>`
  : `<div class="pratique passage"><h3>${h(b.pratique.titre)}</h3><div class="exercice"></div></div>`)).join("") + glisser(s, suite.length);
// La seconde image d'une étape, glissée dans son récit.
const glisser = (s, i) => { const { place, titre, concept } = LEGENDES[s.id]; return place === i ? `<div class="exemple encart passage"><h3>${h(titre)}</h3><div class="vue"><div class="cadre">${illustration(`concepts/${s.id}`, concept)}</div></div></div>` : ""; };
function sujet(s) {
  const p = lire(), pos = p.lu[s.id], reprendre = ["encours", "lue"].includes(etat(p, s)) && pos.i > 0;
  afficher(s.titre, `${tete(`${h(s.titre)}<small>${rang(s)}/${SUJETS.length}</small>`, VERS_ACCUEIL(), true)}<div class="ecran lecon page-cours">
    <main class="texte">${imageOuverture(s)}
      <section data-titre="${h(s.titre)}"><h1 tabindex="-1">${h(s.titre)}</h1>
        <p class="description">${h(LEGENDES[s.id].d)}</p>
        <p class="doux">${tag(s.k)}${temps(duree(s))} de lecture${p.fait[s.id] ? ", validée" : ""}</p>
        ${reprendre ? `<button type="button" class="lien debut">Revenir au début</button>` : ""}
        </section>${presentation(s)}
      <section data-titre="${h(s.titre)}"><p class="question passage">${ligne(souder(s.question))}</p>
        ${recit(s.recit, s)}</section>
      <section data-titre="${h(s.titreRetenir)}"><div class="retenir encart">${singe(rang(s), ["droite", "lit", "queue", "bord", "envers", "guette", "pense", "dessous"][rang(s) % 8])}<h2>${h(souder(s.titreRetenir))}</h2>${passages(s.retenir)}</div>
        <details><summary>${pixels("chevron")}Sources</summary><ul>${s.sources.map(([nom, url]) => `<li><a href="${h(url)}" target="_blank" rel="noopener">${h(nom)}</a></li>`).join("")}</ul></details></section>
    </main>
    ${fin(p, s)}</div>`);
  app.querySelector(".ecran").dataset.partie = nomPartie(s);
  const scenes = app.querySelectorAll(".exemple .scene"), exercices = app.querySelectorAll(".exercice");
  s.recit.filter((b) => b.exemple).forEach(({ exemple: x }, i) => MOULES[x.moule](scenes[i], x));
  s.recit.filter((b) => b.pratique).forEach(({ pratique: q }, i) => PRATIQUES[q.ordre ? "ordre" : q.lignes ? "ligne" : "choix"](exercices[i], q));
  // Les exemples viennent d'apporter leurs images.
  monterObjets();

  const blocs = [...app.querySelectorAll(".passage")];
  lecture = { s, blocs, i: 0, fini: !!pos?.fini };
  const cible = reprendre && blocs[Math.min(pos.i, blocs.length - 1)];
  if (cible) {
    const aller = () => window.scrollTo(0, cible.getBoundingClientRect().top + scrollY - innerHeight * 0.3);
    aller();
    const y = scrollY;
    document.fonts?.ready.then(() => { if (lecture?.s === s && Math.abs(scrollY - y) < 4) aller(); });
    cible.classList.add("marque");
    setTimeout(() => cible.classList.remove("marque"), 3000);
    app.querySelector(".debut").addEventListener("click", (e) => { window.scrollTo({ top: 0, behavior: calme.matches ? "auto" : "smooth" }); e.currentTarget.remove(); });
  }
  suivre();
}
function suivre() {
  if (!lecture) return;
  avancer();
  const reste = racine.scrollHeight - innerHeight;
  lecture.i = scrollY < 60 ? 0 : Math.max(0, lecture.blocs.findLastIndex((b) => b.getBoundingClientRect().top <= innerHeight * 0.32));
  // La lecture est finie quand le bouton du quiz apparaît.
  if (reste > 0 && app.querySelector(".fin").getBoundingClientRect().top < innerHeight - 60) lecture.fini = true;
  clearTimeout(lecture.minuteur);
  lecture.minuteur = setTimeout(retenir, 250);
}
function retenir() {
  if (!lecture) return;
  const { s, i, blocs, fini } = lecture;
  clearTimeout(lecture.minuteur);
  ecrire((p) => { p.lu[s.id] = { i, titre: blocs[i].closest("section").dataset.titre, fini }; });
}
window.addEventListener("scroll", suivre, { passive: true });
// « Refaire le quiz », depuis son résultat : l'adresse est déjà la bonne, il faut seulement recommencer.
app.addEventListener("click", (e) => { const a = e.target.closest("a"); if (a?.hash && a.hash === location.hash && !a.target) { e.preventDefault(); router(); } });
app.addEventListener("click", (e) => { const a = singeTouche(e); if (a) jouer(a); });
window.addEventListener("pagehide", retenir);

/* Rappels : chaque quiz commence par des questions sur des étapes déjà validées. Aucune au premier, une aux deux suivants, puis deux.
   Celles qui ont été manquées passent d'abord. Sinon, une étape récente et une plus ancienne, si possible d'une autre partie. */
const nombreRappels = (p, s) => [0, 1, 1][Object.keys(p.fait).map(trouver).filter((t) => t && t !== s).length] ?? 2;
function rappelsPour(p, s) {
  const valides = Object.keys(p.fait).map(trouver).filter((t) => t && t !== s), n = nombreRappels(p, s);
  // L'étape tout juste apprise attend, sauf s'il n'y a qu'elle.
  const proche = (t) => t === valides.at(-1) || SUJETS.indexOf(t) === SUJETS.indexOf(s) - 1;
  const reste = valides.some((t) => !proche(t)) ? valides.filter((t) => !proche(t)) : valides;
  const vue = (t, i) => p.rappels[`${t.id}:${i}`] || { vu: 0 };
  const cartes = melange(reste).flatMap((t) => t.rappels.map((q, i) => ({ t, q, cle: `${t.id}:${i}`, ...vue(t, i), deja: vue(t, 0).vu + vue(t, 1).vu })))
    .sort((a, b) => a.deja - b.deja || a.vu - b.vu);
  const pris = [], prendre = (liste) => { const c = liste.find((x) => pris.every((y) => y.t !== x.t)); if (c && pris.length < n) pris.push(c); };
  const recentes = reste.slice(-5), dans = (liste) => cartes.filter((c) => liste.includes(c.t));
  prendre(cartes.filter((c) => c.rate));
  prendre(cartes.filter((c) => c.rate));
  if (!pris.length) prendre(dans(recentes));
  const anciennes = dans(reste.filter((t) => !recentes.includes(t))), ailleurs = (l) => l.filter((c) => c.t.k !== s.k && pris.every((y) => y.t.k !== c.t.k));
  for (const liste of [ailleurs(anciennes), anciennes, ailleurs(cartes), cartes]) prendre(liste);
  return pris;
}

/* Quiz : une question manquée revient à la fin. */
function quiz(s) {
  ecrire((p) => { p.lu[s.id] = { i: 0, ...p.lu[s.id], fini: true }; });
  const rappels = rappelsPour(lire(), s), notes = [], total = s.quiz.length;
  const file = [...rappels.map((rappel) => ({ q: rappel.q, rappel })), ...s.quiz.map((q, n) => ({ q, n }))], toutes = file.length;
  const poser = () => {
    const { q, n, reprise, rappel } = file[0];
    const place = rappel ? `Rappel${reprise ? ", nouvel essai" : ""}` : reprise ? "Nouvel essai" : `Question ${n + 1} sur ${total}`;
    afficher(`Quiz, ${s.titre}`, `${tete(`${h(s.titre)}<small>Quiz</small>`, RETOUR(`#/${s.id}`, `relire « ${s.titre} »`), true)}<div class="ecran quiz page-cours">
        <main><p class="doux">${place}</p><div class="exercice"></div><div class="suite-quiz"></div></main></div>`);
    const suivreQuiz = () => app.querySelector(".tete").style.setProperty("--lu", (toutes - file.length) / toutes);
    suivreQuiz();
    PRATIQUES.choix(app.querySelector(".exercice"), { ...q, q: souder(q.q) }, (juste) => {
      file.shift();
      // Un rappel compte à part : il ne change pas le score de l'étape.
      if (rappel && !reprise) { rappel.juste = juste; ecrire((p) => { p.rappels[rappel.cle] = { vu: rappel.vu + 1, rate: !juste }; }); }
      else if (!reprise) notes[n] = juste;
      if (!juste) file.push({ q, n, rappel, reprise: true });
      suivreQuiz();
      if (rappel) app.querySelector(".bulle").insertAdjacentHTML("beforeend", `<p class="origine">Question tirée de l'étape « ${h(rappel.t.titre)} ».</p>`);
      const zone = app.querySelector(".suite-quiz");
      zone.innerHTML = `<button type="button" class="bouton">${etiquette(file.length ? "Question suivante" : "Voir le résultat")}</button>`;
      zone.firstChild.addEventListener("click", () => { file.length ? poser() : resultat(s, notes, rappels); window.scrollTo(0, 0); });
      app.querySelector(".retour").scrollIntoView({ block: "nearest", behavior: calme.matches ? "auto" : "smooth" });
    });
    const enonce = app.querySelector(".consigne");
    enonce.setAttribute("role", "heading");
    enonce.setAttribute("aria-level", "1");
    enonce.tabIndex = -1;
    enonce.focus({ preventScroll: true });
  };
  poser();
}
/* Le résultat. Un quiz terminé valide l'étape, quel que soit le score. Le score compte les questions réussies du premier coup, sans les rappels. */
function resultat(s, notes, rappels) {
  const score = notes.filter(Boolean).length, total = s.quiz.length;
  ecrire((p) => {
    p.fait[s.id] = { score: Math.max(score, p.fait[s.id]?.score || 0), total };
    delete p.lu[s.id];
  });
  const apres = SUJETS[SUJETS.indexOf(s) + 1];
  const manquees = [...s.quiz.filter((_, i) => !notes[i]).map((q) => ({ q, t: s })), ...rappels.filter((r) => !r.juste)];
  afficher(`${s.titre}, étape validée`, `${tete(h(s.titre), VERS_ACCUEIL())}<div class="ecran quiz resultat page-cours" data-partie="${nomPartie(s)}">
      <main>${imageEtape(s)}<p class="doux">${h(s.titre)}</p><h1 tabindex="-1">Étape validée</h1>
        <p>${score} ${score > 1 ? "bonnes réponses" : "bonne réponse"} sur ${total}</p>
        <p class="refaire"><a class="lien" href="#/${s.id}/quiz">Refaire le quiz</a></p>
        ${manquees.length ? `<section class="revoir"><h2>À revoir</h2>${manquees.map(({ q, t }) => `<div><strong>${ligne(q.q)}</strong>${texte(q.pourquoi)}${t === s ? "" : `<a class="lien" href="#/${t.id}">Relire « ${h(t.titre)} »</a>`}</div>`).join("")}</section>` : ""}</main>
      <nav class="sortie" aria-label="Après le quiz"><a class="bouton discret" href="#/${s.id}"><span>Relire</span></a>${apres ? bouton("Étape suivante", `#/${apres.id}`) : ""}</nav></div>`);
  app.querySelector("h1").focus({ preventScroll: true });
}

let venuDe = null, etapeVue = null; // l'étape quittée, et celle qui est ouverte
/* Adresses : #/, #/partie-1, #/binaire, #/binaire/quiz */
function router() {
  retenir();
  lecture = null;
  window.scrollTo(0, 0);
  let [, id, suite] = location.hash.split("/");
  // Une étape encore fermée : son adresse mène à sa carte, sur l'accueil.
  if (trouver(id) && !ouverte(lire(), trouver(id))) { etapeVue = id; id = ""; history.replaceState(null, "", "#/"); }
  venuDe = etapeVue;
  etapeVue = trouver(id) ? id : null;
  const k = /^partie-\d+$/.test(id) ? Number(id.slice(7)) - 1 : -1, s = SUJETS.find((x) => x.id === id);
  if (s) suite === "quiz" ? quiz(s) : sujet(s);
  else accueil(k);
  theme();
}
history.scrollRestoration = "manual";
// Le titre reçoit le focus après chaque changement de page : un lecteur d'écran l'annonce.
window.addEventListener("hashchange", () => {
  router();
  if (location.hash.endsWith("/quiz")) return;
  // De retour à l'accueil, l'étape quittée le reçoit.
  (app.querySelector(".cartes li:not([inert]) a") || app.querySelector("h1"))?.focus({ preventScroll: true });
});
router();

if ("serviceWorker" in navigator && location.protocol !== "file:") navigator.serviceWorker.register("sw.js");
document.addEventListener("touchstart", () => {}, { passive: true }); // Safari sur iPhone montre alors l'appui sur le bouton
