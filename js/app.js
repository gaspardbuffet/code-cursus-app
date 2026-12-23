const CLE = "code-cursus-v2";
const app = document.getElementById("app");
const SUJETS = COURS.flatMap((p, k) => p.sujets.map((s, i) => ({ ...s, k, i })));
const ETATS = { lire: "À lire", encours: "En cours", lue: "Quiz à faire", validee: "Validée" };

/* Progression : fait = quiz réussis, lu = où la lecture s'est arrêtée. */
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
  document.querySelector('meta[name="theme-color"]').content = sombre ? "#13296b" : "#ffffff";
  document.querySelectorAll(".theme").forEach((b) => b.setAttribute("aria-label", sombre ? "Passer au thème clair" : "Passer au thème sombre"));
}
systeme.addEventListener("change", () => theme());
app.addEventListener("click", (e) => { if (e.target.closest(".theme")) theme(racine.className === "dark" ? "light" : "dark"); });

/* Morceaux partagés */
const THEME = `<button type="button" class="theme"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17Z" fill="currentColor"/></svg></button>`;
const barre = (gauche, milieu = "") => `<div class="barre">${gauche}${milieu}${THEME}</div>`;
const jauge = (n, total) => `<div class="jauge"><div aria-hidden="true"><i style="width:${(100 * n) / total}%"></i></div><span>${n} sur ${total}</span></div>`;
const rang = (href, classe, n, nom, etiquette, courant) => `<a href="${href}" class="${classe}" ${courant ? 'aria-current="true"' : ""}><i>${n}</i><span>${h(nom)}</span><small>${etiquette}</small></a>`;
const piece = (classe, contenu) => `<svg class="piece ${classe}" viewBox="0 0 360 230" aria-hidden="true">${contenu}</svg>`;
// Le repère double un lien de la liste : il est caché aux lecteurs d'écran et au clavier.
const repere = (x, y, n, classe, href) => {
  const place = `class="repere ${classe}" style="left:${x / 3.6}%;top:${y / 2.3}%" aria-hidden="true"`;
  return href ? `<a ${place} href="${href}" tabindex="-1"><i>${n}</i></a>` : `<span ${place}><i>${n}</i></span>`;
};
const adresse = (k) => `#/partie-${k + 1}`;

function poste(p, ici) {
  return `<div class="dessin">${piece("fond", `<path d="M6 206H354M22 206V222M338 206V222"/>`)}${POSTE.map((d, k) => {
    const c = `${etatPartie(p, k)} ${k === ici ? "ici" : ""}`;
    return piece(c, `<path class="d" d="${d.d}"/><path d="${d.o}"/><path class="l" d="${d.l}"/>`) + repere(d.x, d.y, k + 1, c, adresse(k));
  }).join("")}</div>`;
}
const etatPartie = (p, k) => (faits(p, k) === COURS[k].sujets.length ? "validee" : COURS[k].sujets.some((s) => etat(p, s) !== "lire") ? "encours" : "lire");
function plan(p, k, ici, liens) {
  return `<div class="dessin">${piece("fond", `<path d="${PLANS[k].f}"/>`)}${PLANS[k].p.map((d, i) => {
    const s = COURS[k].sujets[i], c = `${etat(p, s)} ${s.id === ici ? "ici" : ""}`;
    return piece(c, `<g transform="${d.t}"><path class="d" d="${d.d}"/><path d="${d.o}"/></g>`) + repere(d.x, d.y, i + 1, c, liens && `#/${s.id}`);
  }).join("")}</div>`;
}
const liste = (p, k, ici) => COURS[k].sujets.map((s, i) => rang(`#/${s.id}`, `${etat(p, s)} ${s.id === ici ? "ici" : ""}`, i + 1, s.titre, ETATS[etat(p, s)], s.id === ici)).join("");

/* Accueil : toutes les parties */
function accueil() {
  const p = lire(), s = suivant(p), e = s && etat(p, s), n = SUJETS.filter((x) => p.fait[x.id]).length;
  const detail = s && { lire: s.question, encours: `Arrêt à « ${p.lu[s.id]?.titre || "La question"} »`, lue: "Lecture terminée. Il reste le quiz." }[e];
  document.title = "Code Cursus";
  app.innerHTML = `<main class="ecran large">
    ${barre(`<b>Code Cursus</b>`)}
    <div class="deux">
      <div class="planche">${poste(p, s?.k)}
        ${s ? `<div class="reprise"><div><p class="doux">${h(COURS[s.k].titre)}</p><h1>${h(s.titre)}</h1><p>${h(detail)}</p></div>
          <a class="bouton" href="#/${s.id}${e === "lue" ? "/quiz" : ""}">${{ lire: "Commencer", encours: "Reprendre", lue: "Passer au quiz" }[e]}</a></div>`
          : `<div class="reprise"><div><h1>Cursus terminé</h1><p>Les ${SUJETS.length} sous-parties sont validées. Elles restent toutes ouvertes à la relecture.</p></div></div>`}
      </div>
      <div>${jauge(n, SUJETS.length)}
        <nav class="liste" aria-label="Les parties">${COURS.map((x, k) => rang(adresse(k), `${etatPartie(p, k)} ${k === s?.k ? "ici" : ""}`, k + 1, x.titre, `${faits(p, k)} sur ${x.sujets.length}`, k === s?.k)).join("")}</nav></div>
    </div>
  </main>`;
}

/* Partie : toutes ses sous-parties */
function partieVue(k) {
  const p = lire(), ici = suivant(p)?.id, x = COURS[k];
  document.title = `${x.titre} · Code Cursus`;
  app.innerHTML = `<main class="ecran large">
    ${barre(`<a class="lien" href="#/">Accueil</a>`)}
    <header class="titre"><h1>${h(x.titre)}</h1><p>${h(x.intro)}</p></header>
    <div class="deux"><div class="planche">${plan(p, k, ici, true)}</div>
      <div>${jauge(faits(p, k), x.sujets.length)}<nav class="liste" aria-label="Les sous-parties">${liste(p, k, ici)}</nav></div></div>
  </main>`;
}

/* Sous-partie : une page à faire défiler, avec mémoire de la position */
let lecture = null;
const passages = (s) => texte(s).replaceAll("<p>", '<p class="passage">');
function boucle(b) {
  const x = b.exemple;
  return `<section data-titre="${h(b.nom)}"><h2>${h(b.nom)}</h2>${passages(b.idee)}<div class="notion">${passages(b.notion)}</div>
    <div class="exemple passage"><h3>${h(x.titre)}</h3><div class="consigne">${texte(x.consigne)}</div><div class="scene"></div></div>
    ${passages(x.lien)}
    <div class="pratique passage"><p class="doux">La pratique</p><h3>${h(b.pratique.titre)}</h3><div class="exercice"></div></div></section>`;
}
function sujet(s) {
  const p = lire(), pos = p.lu[s.id], reprendre = etat(p, s) === "encours";
  document.title = `${s.titre} · Code Cursus`;
  app.innerHTML = `<div class="ecran">
    <div class="haut"><div class="large">${barre(`<a class="lien" href="${adresse(s.k)}">${h(COURS[s.k].titre)}</a>`, reprendre ? `<button type="button" class="lien debut">Revenir au début</button>` : "")}</div><div class="avance" aria-hidden="true"><i></i></div></div>
    <div class="large colonnes">
      <aside><div class="cote">${plan(p, s.k, s.id)}<nav class="liste" aria-label="Les sous-parties de ${h(COURS[s.k].titre)}">${liste(p, s.k, s.id)}</nav></div></aside>
      <main class="texte">
        <section data-titre="La question"><h1>${h(s.titre)}</h1>${passages(s.accroche)}<p class="question passage">${h(s.question)}</p></section>
        ${s.boucles.map(boucle).join("")}
        <section data-titre="À retenir"><h2>À retenir</h2><div class="retenir">${passages(s.retenir)}</div>
          <details><summary>Sources</summary><ul>${s.sources.map(([nom, url]) => `<li><a href="${h(url)}" target="_blank" rel="noopener">${h(nom)}</a></li>`).join("")}</ul></details></section>
        <a class="bouton" href="#/${s.id}/quiz">${p.fait[s.id] ? "Refaire le quiz" : "Passer au quiz"}</a>
      </main>
    </div></div>`;
  const scenes = app.querySelectorAll(".scene"), exercices = app.querySelectorAll(".exercice");
  s.boucles.forEach(({ exemple: x, pratique: q }, i) => {
    MOULES[x.moule](scenes[i], x);
    PRATIQUES[q.ordre ? "ordre" : q.lignes ? "ligne" : "choix"](exercices[i], q);
  });

  const blocs = [...app.querySelectorAll(".passage")];
  lecture = { s, blocs, trait: app.querySelector(".avance i"), i: 0 };
  ecrire((x) => { x.dernier = s.id; });
  const cible = reprendre && blocs[Math.min(pos.i, blocs.length - 1)];
  if (cible) {
    const aller = () => window.scrollTo(0, cible.getBoundingClientRect().top + scrollY - innerHeight * 0.3);
    aller();
    const y = scrollY;
    document.fonts?.ready.then(() => { if (lecture?.s === s && Math.abs(scrollY - y) < 4) aller(); });
    cible.classList.add("marque");
    setTimeout(() => cible.classList.remove("marque"), 3000);
    app.querySelector(".debut").addEventListener("click", (e) => { window.scrollTo({ top: 0, behavior: "smooth" }); e.currentTarget.remove(); });
  }
  suivre();
}
function suivre() {
  if (!lecture) return;
  const reste = racine.scrollHeight - innerHeight;
  lecture.trait.style.transform = `scaleX(${reste > 0 ? Math.min(1, scrollY / reste) : 0})`;
  lecture.i = scrollY < 60 ? 0 : Math.max(0, lecture.blocs.findLastIndex((b) => b.getBoundingClientRect().top <= innerHeight * 0.32));
  if (reste > 0 && scrollY > reste - 80) lecture.fini = true;
  clearTimeout(lecture.minuteur);
  lecture.minuteur = setTimeout(retenir, 250);
}
function retenir() {
  if (!lecture) return;
  const { s, i, blocs, fini } = lecture;
  clearTimeout(lecture.minuteur);
  ecrire((p) => { p.lu[s.id] = { i, titre: blocs[i].closest("section").dataset.titre, fini: fini || !!p.lu[s.id]?.fini }; });
}
window.addEventListener("scroll", suivre, { passive: true });
window.addEventListener("pagehide", retenir);

/* Quiz : une question manquée revient à la fin */
function quiz(s) {
  ecrire((p) => { p.dernier = s.id; p.lu[s.id] = { i: 0, ...p.lu[s.id], fini: true }; });
  document.title = `Quiz, ${s.titre} · Code Cursus`;
  const file = s.quiz.map((q, n) => ({ q, n })), notes = [];
  const poser = () => {
    const { q, n, reprise } = file[0];
    app.innerHTML = `<main class="ecran large">
      ${barre(`<a class="lien" href="#/${s.id}">Relire le texte</a>`, `<span>${reprise ? "Nouvel essai" : `Question ${n + 1} sur ${s.quiz.length}`}</span>`)}
      <div class="quiz"><div class="traits" aria-hidden="true">${s.quiz.map((_, i) => `<i class="${i === n ? "ici" : notes[i] === undefined ? "" : notes[i] ? "juste" : "faux"}"></i>`).join("")}</div>
      <div class="exercice"></div><div class="suite-quiz"></div></div></main>`;
    PRATIQUES.choix(app.querySelector(".exercice"), q, (juste) => {
      file.shift();
      if (!reprise) notes[n] = juste;
      if (!juste) file.push({ q, n, reprise: true });
      app.querySelector(".suite-quiz").innerHTML = `<button type="button" class="bouton">${file.length ? "Question suivante" : "Voir le résultat"}</button>`;
      app.querySelector(".suite-quiz button").addEventListener("click", () => { file.length ? poser() : resultat(s, notes); window.scrollTo(0, 0); });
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
  const p = lire(), x = COURS[s.k], suite = SUJETS[SUJETS.indexOf(s) + 1], manquees = s.quiz.filter((_, i) => !notes[i]);
  document.body.className = "halos";
  app.innerHTML = `<main class="ecran large resultat">
    ${barre(`<a class="lien" href="${adresse(s.k)}">${h(x.titre)}</a>`)}
    <div class="quiz">${plan(p, s.k, s.id)}<h1 tabindex="-1">Sous-partie validée</h1>
      <p>${h(s.titre)} : ${score} ${score > 1 ? "bonnes réponses" : "bonne réponse"} sur ${total} au premier essai.</p>${jauge(faits(p, s.k), x.sujets.length)}
      ${manquees.length ? `<section class="revoir"><h2>À revoir</h2>${manquees.map((q) => `<div><strong>${ligne(q.q)}</strong>${texte(q.pourquoi)}</div>`).join("")}<a class="lien" href="#/${s.id}">Relire la sous-partie</a></section>` : ""}
      <a class="bouton" href="${suite ? `#/${suite.id}` : "#/"}">${suite ? `Suivant : ${h(suite.titre)}` : "Revenir à l'accueil"}</a></div></main>`;
  app.querySelector("h1").focus({ preventScroll: true });
}

/* Adresses : #/, #/partie-1, #/binaire, #/binaire/quiz */
function router() {
  retenir();
  lecture = null;
  window.scrollTo(0, 0);
  const [, id, suite] = location.hash.split("/");
  const k = /^partie-\d+$/.test(id) ? Number(id.slice(7)) - 1 : -1, s = SUJETS.find((x) => x.id === id);
  document.body.className = s ? (suite === "quiz" ? "" : "lecture") : "halos";
  if (COURS[k]) partieVue(k);
  else if (s) suite === "quiz" ? quiz(s) : sujet(s);
  else { document.body.className = "halos"; accueil(); }
  theme();
}
history.scrollRestoration = "manual";
window.addEventListener("hashchange", router);
router();

if ("serviceWorker" in navigator && location.protocol !== "file:") navigator.serviceWorker.register("sw.js");
