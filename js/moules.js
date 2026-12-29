// Les moules : des formes d'exemple réutilisables. L'histoire vient des contenus.
const MOULES = {
  // Les curseurs : changer une valeur, le résultat suit. Avec une planche, l'illustration change aussi de vue.
  curseurs(el, s) {
    const etat = { ...s.etat };
    el.innerHTML = (s.planche ? `<div class="cadre"><div class="planche">${illustration(`exemples/${s.planche.nom}`, s.planche.texte)}</div></div>` : "") + `<div class="vue" aria-live="polite"></div><div class="reglages"></div>`;
    const vue = el.querySelector(".vue"), montrer = () => {
      vue.innerHTML = s.vue(etat);
      if (s.planche) el.querySelector("img").style.objectPosition = `0 ${s.planche.vue(etat) / (s.planche.vues - 1) * 100}%`;
    };
    for (const r of s.reglages) {
      const bloc = document.createElement("div"), val = (v) => (r.format ? r.format(v) : v);
      bloc.className = "reglage";
      bloc.innerHTML = `<label><span>${h(r.nom)}</span><output>${h(val(etat[r.cle]))}</output><input type="range" aria-label="${h(r.nom)}" aria-valuetext="${h(val(etat[r.cle]))}" min="${r.min}" max="${r.max}" step="${r.pas || 1}" value="${etat[r.cle]}"></label>`;
      bloc.querySelector("input").addEventListener("input", (e) => {
        etat[r.cle] = Number(e.target.value);
        bloc.querySelector("output").textContent = val(etat[r.cle]);
        e.target.setAttribute("aria-valuetext", val(etat[r.cle]));
        montrer();
      });
      el.querySelector(".reglages").append(bloc);
    }
    montrer();
  },

  // La mosaïque : un tableau illustré de cinq carreaux sur cinq, à toucher un par un.
  // Le dessin a deux vues, tout éteint et tout allumé. La seconde est posée sur la première, découpée aux carreaux allumés.
  mosaique(el, s) {
    // La grille dans le dessin, en pour cent : son coin en haut à gauche, un pas vers la droite (qui monte aussi), un pas vers le bas.
    const etat = s.etat.map((l) => [...l]), X = 14, Y = 35.3, L = 16.5, M = 5.58, H = 11.22, cases = etat.flatMap((l, y) => l.map((_, x) => [x, y]));
    const coin = (x, y) => `${X + L * x}% ${Y - M * x + H * y}%`;
    el.innerHTML = `<div class="cadre"><div class="planche mosaique">${illustration("exemples/mosaique", s.texte)}${illustration("exemples/mosaique")}${cases.map(([x, y]) =>
      `<button type="button" data-x="${x}" data-y="${y}" aria-label="Carreau ${x + 1}, rangée ${y + 1}" style="left:${X + L * x}%;top:${Y - M * (x + 1) + H * y}%;width:${L}%;height:${H + M}%"></button>`).join("")}</div></div><p class="note" aria-live="polite"></p>`;
    const allumee = el.querySelectorAll("img")[1];
    const montrer = () => {
      const contours = cases.filter(([x, y]) => etat[y][x]).flatMap(([x, y]) => ["0 0", coin(x, y), coin(x + 1, y), coin(x + 1, y + 1), coin(x, y + 1), coin(x, y), "0 0"]);
      allumee.style.clipPath = `polygon(${contours.join(",") || "0 0"})`;
      el.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", !!etat[b.dataset.y][b.dataset.x]));
      el.querySelector(".note").innerHTML = ligne(s.dit(etat));
    };
    el.querySelector(".mosaique").addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      const l = etat[b.dataset.y], x = b.dataset.x;
      l[x] = l[x] ? 0 : 1;
      montrer();
    });
    montrer();
  },

  // La planche : une illustration dont on touche les objets. Toutes ses vues sont dans un seul fichier, de haut en bas.
  // zones : la place des objets, en pour cent de l'image. vue : le numéro de la vue pour un état.
  planche(el, s) {
    const etat = [...s.etat];
    el.innerHTML = `<div class="cadre"><div class="planche">${illustration(`exemples/${s.nom}`, s.texte)}${s.zones.map((z, i) => `<button type="button" data-i="${i}" aria-label="${h(z.nom)}" style="left:${z.x}%;top:${z.y}%;width:${z.l}%;height:${z.h}%"></button>`).join("")}</div></div><p class="note" aria-live="polite"></p>`;
    const montrer = () => {
      el.querySelector("img").style.objectPosition = `0 ${s.vue(etat) / (s.vues - 1) * 100}%`;
      el.querySelectorAll(".planche button").forEach((b, i) => b.setAttribute("aria-pressed", !!etat[i]));
      el.querySelector(".note").innerHTML = ligne(s.dit(etat));
    };
    el.querySelector(".planche").addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      etat[b.dataset.i] = etat[b.dataset.i] ? 0 : 1;
      montrer();
    });
    montrer();
  },

  // Les étapes : tout le déroulé d'un coup, une explication par étape.
  pas(el, s) { el.innerHTML = (s.vue ? `<div class="vue">${s.vue}</div>` : "") + etapes(s.etapes.map((e) => `<p>${ligne(e.dit)}</p>` + (e.vue || ""))); },

  // Formes simples, sans interaction.
  figure(el, s) { el.innerHTML = `<div class="vue">${s.vue}${s.dit ? `<p class="note">${ligne(s.dit)}</p>` : ""}</div>` + (s.etapes ? etapes(s.etapes.map((e) => `<p>${ligne(e)}</p>`)) : "") + (s.suite || ""); },
  // Plusieurs cas montrés ensemble, chacun avec son nom et son explication.
  cas(el, s) { el.innerHTML = `<div class="cas">${s.cas.map((c) => `<div><h4>${h(c.nom)}</h4>${c.vue}${c.dit ? `<p>${ligne(c.dit)}</p>` : ""}</div>`).join("")}</div>`; },
  // Une vraie page : son code, son rendu, et ce qui la fait réagir.
  page(el, s) { el.innerHTML = codeVue(s.code) + `<div class="page">${s.html}</div>${s.dit ? `<p class="note">${ligne(s.dit)}</p>` : ""}`; s.reagir?.(el.querySelector(".page")); },
  table(el, s) { el.innerHTML = tableau(s.tete, s.lignes) + (s.dit ? `<p class="note">${ligne(s.dit)}</p>` : ""); },
};

// Les pratiques : choisir une réponse, remettre dans l'ordre, trouver une ligne.
const PRATIQUES = {
  choix(el, p, fini = () => {}) {
    const options = melange(p.options.map((o, i) => ({ o, juste: i === p.a })));
    el.innerHTML = `<div class="consigne">${texte(p.q)}</div>${p.code ? codeVue(p.code) : ""}<div class="reponses">${options.map((x, i) => `<button type="button" data-i="${i}"><i aria-hidden="true">${"ABCD"[i]}</i><span>${ligne(x.o)}</span></button>`).join("")}</div><div class="retour" aria-live="polite"></div>`;
    el.querySelector(".reponses").addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b || b.disabled) return;
      const juste = options[b.dataset.i].juste;
      const marquer = (x, classe, icone, mention) => { x.classList.add(classe); x.querySelector("i").innerHTML = pixels(icone, 2); x.insertAdjacentHTML("beforeend", `<small>${mention}</small>`); };
      el.querySelectorAll(".reponses button").forEach((x, i) => { x.disabled = true; if (options[i].juste) marquer(x, "juste", "bon", "Bonne réponse"); });
      if (!juste) marquer(b, "faux", "faux", "Réponse choisie");
      retour(el, juste, p.pourquoi);
      fini(juste);
    });
  },
  ordre(el, p) {
    let reste = melange(p.ordre.map((x, i) => i));
    if (reste.every((x, i) => x === i)) reste.reverse();
    const pris = [];
    el.innerHTML = `<div class="consigne">${texte(p.q)}</div><ol class="suite"></ol><div class="reponses"></div><div class="retour" aria-live="polite"></div>`;
    const montrer = () => {
      el.querySelector(".suite").innerHTML = pris.map((i) => `<li>${ligne(p.ordre[i])}</li>`).join("");
      el.querySelector(".reponses").innerHTML = reste.map((i) => `<button type="button" data-i="${i}">${ligne(p.ordre[i])}</button>`).join("");
    };
    el.querySelector(".reponses").addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      const i = Number(b.dataset.i);
      if (i !== pris.length) { b.classList.add("faux"); el.querySelector(".retour").innerHTML = `<div class="bulle ko"><p>${ligne("Une autre étape doit venir avant.")}</p></div>`; return; }
      pris.push(i); reste = reste.filter((x) => x !== i);
      el.querySelector(".retour").innerHTML = "";
      montrer();
      if (!reste.length) retour(el, true, p.pourquoi);
    });
    montrer();
  },
  ligne(el, p) {
    el.innerHTML = `<div class="consigne">${texte(p.q)}</div><div class="lignes">${p.lignes.map((l, i) => `<button type="button" data-i="${i}"><small>${i + 1}</small><code>${h(l)}</code></button>`).join("")}</div><div class="retour" aria-live="polite"></div>`;
    el.querySelector(".lignes").addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      const juste = Number(b.dataset.i) === p.a;
      b.classList.add(juste ? "juste" : "faux");
      if (juste) { el.querySelectorAll(".lignes button").forEach((x) => (x.disabled = true)); retour(el, true, p.pourquoi); }
      else el.querySelector(".retour").innerHTML = `<div class="bulle ko"><p>Cette ligne fonctionne. L'erreur est ailleurs.</p></div>`;
    });
  },
};

function retour(el, juste, pourquoi) {
  el.querySelector(".retour").innerHTML = `<div class="bulle ${juste ? "ok" : "ko"}"><strong>${juste ? "Exact." : "Pas encore."}</strong>${texte(pourquoi)}</div>`;
}
