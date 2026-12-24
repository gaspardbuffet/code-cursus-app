const CLE = "code-cursus-v2";
const app = document.getElementById("app");
const SUJETS = COURS.flatMap((p, k) => p.sujets.map((s, i) => ({ ...s, k, i })));
// L'objet de chaque partie, dans l'ordre des parties. Une étape a l'objet de son id.
const OBJETS_PARTIES = ["machine", "code", "donnees", "reseaux", "logiciel", "ia"];
const ETATS = { encours: "En cours", lue: "Quiz à faire", validee: "Validée" };

/* Progression : fait = quiz réussis, lu = où la lecture s'est arrêtée, et la part déjà vue. */
localStorage.removeItem("code-cursus-progress-v1");
function lire() {
  const vide = { fait: {}, lu: {} };
  try { return { ...vide, ...JSON.parse(localStorage.getItem(CLE)) }; } catch { return vide; }
}
function ecrire(changer) {
  const p = lire();
  changer(p);
  try { localStorage.setItem(CLE, JSON.stringify(p)); } catch { /* stockage indisponible : la lecture reste possible */ }
}
const etat = (p, s) => (p.fait[s.id] ? "validee" : p.lu[s.id]?.fini ? "lue" : p.lu[s.id]?.i > 0 ? "encours" : "lire");
const faits = (p, k) => COURS[k].sujets.filter((s) => p.fait[s.id]).length;
function suivant(p) {
  const commence = (s) => ["encours", "lue"].includes(etat(p, s));
  return SUJETS.find((s) => s.id === p.dernier && commence(s)) || SUJETS.find(commence) || SUJETS.find((s) => !p.fait[s.id]);
}

/* Thème : celui de l'appareil, sauf choix contraire. */
const racine = document.documentElement;
const systeme = matchMedia("(prefers-color-scheme: dark)");
function theme(choix) {
  try {
    if (choix) localStorage.setItem("code-cursus-theme", choix);
    choix = localStorage.getItem("code-cursus-theme");
  } catch { /* le choix vaut pour cette visite */ }
  const sombre = (choix || (systeme.matches ? "dark" : "light")) === "dark";
  racine.className = sombre ? "dark" : "light";
  teinter();
  document.querySelector('meta[name="theme-color"]').content = sombre ? "#0d0d0e" : "#ffffff";
  document.querySelectorAll(".theme").forEach((b) => b.setAttribute("aria-label", sombre ? "Passer au thème clair" : "Passer au thème sombre"));
}
systeme.addEventListener("change", () => theme());
app.addEventListener("click", (e) => { if (e.target.closest(".theme")) theme(racine.className === "dark" ? "light" : "dark"); });

/* Morceaux partagés */
const THEME = `<button type="button" class="ic theme">${pixels("theme")}</button>`;
const RETOUR = (href, nom) => `<a class="ic" href="${href}" aria-label="Retour : ${h(nom)}">${pixels("retour")}</a>`;
const adresse = (k) => `#/partie-${k + 1}`;
const compter = (n, mot) => `${n} ${mot}${n > 1 ? "s" : ""}`;
const objetPartie = (p, k, taille) => { const L = COURS[k].sujets.map((s) => (p.fait[s.id] ? 1 : 0)); return objet(OBJETS_PARTIES[k], taille, faits(p, k) / L.length, L.join("")); };
// La part apprise d'une étape : la lecture mène aux couleurs simples, le quiz au dessin fini.
const part = (p, s) => (p.fait[s.id] ? 1 : p.lu[s.id]?.fini ? 0.5 : (p.lu[s.id]?.vu || 0) / 2);
function afficher(titre, html) {
  document.title = titre ? `${titre} · Code Cursus` : "Code Cursus";
  app.innerHTML = html;
  monterObjets();
}
// Le bouton principal, en bas de l'écran.
const etiquette = (texte) => `<span>${h(texte)}</span>${pixels("suite", 2)}`;
const bouton = (texte, href) => `<a class="bouton" href="${href}">${etiquette(texte)}</a>`;
// L'étape à ouvrir ensuite, avec le bouton pour y aller.
function prochaine(p, s, precision = "") {
  const e = etat(p, s), arret = p.lu[s.id]?.titre;
  const [libelle, detail, action] = {
    lire: ["Étape suivante", souder(s.question), "Commencer"],
    encours: ["Étape en cours", arret && arret !== s.titre ? `Arrêt à « ${arret} »` : souder(s.question), "Reprendre"],
    lue: ["Étape en cours", "Lecture terminée. Il reste le quiz.", "Passer au quiz"],
  }[e];
  return `<section class="etape"><div><p class="doux">${libelle}${h(precision)}</p><h2>${h(s.titre)}</h2><p>${h(detail)}</p></div>${bouton(action, `#/${s.id}${e === "lue" ? "/quiz" : ""}`)}</section>`;
}

/* Accueil : toutes les parties */
function accueil() {
  const p = lire(), s = suivant(p);
  afficher("", `<main class="ecran accueil">
    <header class="tete"><h1>Code Cursus</h1>${THEME}</header>
    <p class="intro">Comprendre l'informatique, du binaire aux agents IA.</p>
    <ol class="objets">${COURS.map((x, k) => { const n = faits(p, k), t = x.sujets.length; return `<li class="${n === t ? "fait" : k === s?.k ? "cours" : ""}"><a href="${adresse(k)}">${objetPartie(p, k, "petite")}<span><span class="nom">${h(x.titre)}</span><small>${n === t ? "Terminée" : n ? `${compter(n, "étape")} sur ${t}` : compter(t, "étape")}</small></span></a></li>`; }).join("")}</ol>
    ${s ? prochaine(p, s, `, dans « ${COURS[s.k].titre} »`) : `<section class="etape"><div><h2>Cursus terminé</h2><p>Les ${SUJETS.length} étapes sont validées. Elles restent toutes ouvertes à la relecture.</p></div></section>`}
  </main>`);
}

/* Partie : toutes ses étapes */
function partieVue(k) {
  const p = lire(), x = COURS[k], reste = SUJETS.filter((s) => s.k === k && !p.fait[s.id]), prevu = suivant(p), ici = prevu?.k === k ? prevu : reste[0], s = ici || prevu;
  afficher(x.titre, `<main class="ecran partie">
    <header class="tete">${RETOUR("#/", "Accueil")}<h1>${h(x.titre)}</h1>${THEME}</header>
    <p class="intro">${h(x.intro)}</p>
    <div class="duo"><div class="cadre">${objetPartie(p, k, "grande")}</div>
      ${s ? prochaine(p, s, s.k === k ? "" : `, dans « ${COURS[s.k].titre} »`) : ""}
      <ol class="liste">${x.sujets.map((t, i) => { const e = etat(p, t), courant = t.id === ici?.id; return `<li class="${e} ${courant ? "cours" : ""}"><a href="#/${t.id}"><span class="n">${i + 1}</span><span class="nom">${h(t.titre)}</span><small>${e === "lire" ? (courant ? "Étape suivante" : "") : ETATS[e]}</small></a></li>`; }).join("")}</ol></div>
  </main>`);
}

/* Étape : une page à faire défiler, avec mémoire de la position */
let lecture = null;
const passages = (s) => texte(s).replaceAll("<p>", '<p class="passage">');
// Le récit : paragraphes, exemples et pratiques se suivent. Un « titre » ouvre une section.
const recit = (suite) => suite.map((b) => typeof b === "string" ? passages(b)
  : b.titre ? `</section><section data-titre="${h(b.titre)}"><h2>${h(souder(b.titre))}</h2>`
  : b.exemple ? `<div class="exemple passage"><h3>${h(b.exemple.titre)}</h3>${b.exemple.consigne ? `<div class="consigne">${texte(b.exemple.consigne)}</div>` : ""}<div class="scene"></div></div>`
  : `<div class="pratique passage"><h3>${h(b.pratique.titre)}</h3><div class="exercice"></div></div>`).join("");
function sujet(s) {
  const p = lire(), pos = p.lu[s.id], reprendre = etat(p, s) === "encours";
  afficher(s.titre, `<div class="ecran lecon">
    <header class="tete">${RETOUR(adresse(s.k), COURS[s.k].titre)}<p>${h(COURS[s.k].titre)}</p>${reprendre ? `<button type="button" class="lien debut">Revenir au début</button>` : ""}${THEME}</header>
    <div class="colonnes"><div class="cadre">${objet(s.id, "etape", part(p, s))}</div>
      <main class="texte">
        <section data-titre="${h(s.titre)}"><h1>${h(s.titre)}</h1>${passages(s.accroche)}<p class="question passage">${ligne(souder(s.question))}</p>
        ${recit(s.recit)}</section>
        <section data-titre="À retenir"><h2>À retenir</h2><div class="retenir">${passages(s.retenir)}</div>
          <details><summary>Sources</summary><ul>${s.sources.map(([nom, url]) => `<li><a href="${h(url)}" target="_blank" rel="noopener">${h(nom)}</a></li>`).join("")}</ul></details></section>
      </main></div></div>
    ${bouton(p.fait[s.id] ? "Refaire le quiz" : "Passer au quiz", `#/${s.id}/quiz`)}`);
  const scenes = app.querySelectorAll(".scene"), exercices = app.querySelectorAll(".exercice");
  s.recit.filter((b) => b.exemple).forEach(({ exemple: x }, i) => MOULES[x.moule](scenes[i], x));
  s.recit.filter((b) => b.pratique).forEach(({ pratique: q }, i) => PRATIQUES[q.ordre ? "ordre" : q.lignes ? "ligne" : "choix"](exercices[i], q));

  const blocs = [...app.querySelectorAll(".passage")];
  lecture = { s, blocs, i: 0, vu: pos?.vu || 0, fini: !!pos?.fini, valide: !!p.fait[s.id] };
  ecrire((x) => { x.dernier = s.id; });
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
  const reste = racine.scrollHeight - innerHeight;
  lecture.i = scrollY < 60 ? 0 : Math.max(0, lecture.blocs.findLastIndex((b) => b.getBoundingClientRect().top <= innerHeight * 0.32));
  if (reste > 0) {
    lecture.vu = Math.max(lecture.vu, Math.min(1, scrollY / reste));
    if (scrollY > reste - 80) lecture.fini = true;
    colorer(lecture.valide ? 1 : lecture.fini ? 0.5 : lecture.vu / 2);
  }
  clearTimeout(lecture.minuteur);
  lecture.minuteur = setTimeout(retenir, 250);
}
function retenir() {
  if (!lecture) return;
  const { s, i, blocs, vu, fini } = lecture;
  clearTimeout(lecture.minuteur);
  ecrire((p) => { p.lu[s.id] = { i, titre: blocs[i].closest("section").dataset.titre, vu: Math.round(vu * 100) / 100, fini }; });
}
window.addEventListener("scroll", suivre, { passive: true });
window.addEventListener("pagehide", retenir);

/* Quiz : une question manquée revient à la fin. Chaque bonne réponse précise l'objet un peu plus. */
function quiz(s) {
  ecrire((p) => { p.dernier = s.id; p.lu[s.id] = { i: 0, ...p.lu[s.id], fini: true }; });
  const file = s.quiz.map((q, n) => ({ q, n })), notes = [], total = s.quiz.length, depart = part(lire(), s);
  const acquis = () => depart + ((1 - depart) * (total - file.length)) / total;
  const poser = () => {
    const { q, n, reprise } = file[0];
    afficher(`Quiz, ${s.titre}`, `<div class="ecran quiz">
      <header class="tete">${RETOUR(`#/${s.id}`, `relire « ${s.titre} »`)}<p>${h(s.titre)}</p>${THEME}</header>
      <div class="colonnes"><div class="cadre">${objet(s.id, "etape", acquis())}</div>
        <main><p class="doux">${reprise ? "Nouvel essai" : `Question ${n + 1} sur ${total}`}</p><div class="exercice"></div><div class="suite-quiz"></div></main></div></div>`);
    PRATIQUES.choix(app.querySelector(".exercice"), { ...q, q: souder(q.q) }, (juste) => {
      file.shift();
      if (!reprise) notes[n] = juste;
      if (!juste) file.push({ q, n, reprise: true });
      colorer(acquis());
      const zone = app.querySelector(".suite-quiz");
      zone.innerHTML = `<button type="button" class="bouton">${etiquette(file.length ? "Question suivante" : "Voir le résultat")}</button>`;
      zone.firstChild.addEventListener("click", () => { file.length ? poser() : resultat(s, notes); window.scrollTo(0, 0); });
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
function resultat(s, notes) {
  const score = notes.filter(Boolean).length, total = s.quiz.length;
  ecrire((p) => { p.fait[s.id] = { score: Math.max(score, p.fait[s.id]?.score || 0), total }; delete p.lu[s.id]; });
  const p = lire(), x = COURS[s.k], n = faits(p, s.k), manquees = s.quiz.filter((_, i) => !notes[i]);
  const suite = SUJETS.slice(SUJETS.indexOf(s) + 1).find((t) => !p.fait[t.id]) || suivant(p);
  afficher(`${s.titre}, étape validée`, `<div class="ecran quiz resultat">
    <header class="tete">${RETOUR(adresse(s.k), x.titre)}<p>${h(x.titre)}</p>${THEME}</header>
    <div class="colonnes"><div class="cadre">${objet(s.id, "etape", 1)}</div>
      <main><p class="doux">${h(s.titre)}</p><h1 tabindex="-1">Étape validée</h1>
        <p>${score} ${score > 1 ? "bonnes réponses" : "bonne réponse"} sur ${total} au premier essai. ${n === x.sujets.length ? `La partie « ${h(x.titre)} » est terminée.` : `${compter(n, "étape")} sur ${x.sujets.length} dans « ${h(x.titre)} ».`}</p>
        ${manquees.length ? `<section class="revoir"><h2>À revoir</h2>${manquees.map((q) => `<div><strong>${ligne(q.q)}</strong>${texte(q.pourquoi)}</div>`).join("")}<a class="lien" href="#/${s.id}">Relire l'étape</a></section>` : ""}
        ${suite ? prochaine(p, suite, suite.k === s.k ? "" : `, dans « ${COURS[suite.k].titre} »`) : `<section class="etape"><div><h2>Cursus terminé</h2><p>Les ${SUJETS.length} étapes sont validées.</p></div>${bouton("Revenir à l'accueil", "#/")}</section>`}</main></div></div>`);
  app.querySelector("h1").focus({ preventScroll: true });
}

/* Adresses : #/, #/partie-1, #/binaire, #/binaire/quiz */
function router() {
  retenir();
  lecture = null;
  window.scrollTo(0, 0);
  const [, id, suite] = location.hash.split("/");
  const k = /^partie-\d+$/.test(id) ? Number(id.slice(7)) - 1 : -1, s = SUJETS.find((x) => x.id === id);
  if (COURS[k]) partieVue(k);
  else if (s) suite === "quiz" ? quiz(s) : sujet(s);
  else accueil();
  theme();
}
history.scrollRestoration = "manual";
window.addEventListener("hashchange", router);
router();

if ("serviceWorker" in navigator && location.protocol !== "file:") navigator.serviceWorker.register("sw.js");
document.addEventListener("touchstart", () => {}, { passive: true }); // Safari sur iPhone montre alors l'appui sur le bouton
