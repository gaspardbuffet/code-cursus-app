// Les moules : des mécanismes réutilisables. L'histoire vient des contenus.
const MOULES = {
  // Les interrupteurs : changer une valeur, le résultat suit.
  interrupteurs(el, s) {
    const etat = { ...(s.etat || {}) };
    el.innerHTML = `<div class="vue" aria-live="polite"></div><div class="reglages"></div>`;
    const vue = el.querySelector(".vue"), zone = el.querySelector(".reglages");
    const montrer = () => { vue.innerHTML = s.vue(etat); };
    for (const r of s.reglages) {
      const bloc = document.createElement("div");
      bloc.className = "reglage";
      if (r.type === "curseur") {
        const val = (v) => (r.format ? r.format(v) : v);
        bloc.innerHTML = `<label><span>${h(r.nom)}</span><output>${h(val(etat[r.cle]))}</output><input type="range" min="${r.min}" max="${r.max}" step="${r.pas || 1}" value="${etat[r.cle]}"></label>`;
        bloc.querySelector("input").addEventListener("input", (e) => {
          etat[r.cle] = Number(e.target.value);
          bloc.querySelector("output").textContent = val(etat[r.cle]);
          montrer();
        });
      } else if (r.type === "choix") {
        bloc.innerHTML = `<div class="choix" role="group" aria-label="${h(r.nom)}">${r.options.map((o, i) => `<button type="button" data-i="${i}">${h(o.nom ?? o)}</button>`).join("")}</div>`;
        const valeur = (o) => (o.valeur !== undefined ? o.valeur : o);
        const maj = () => bloc.querySelectorAll("button").forEach((b, i) => b.setAttribute("aria-pressed", valeur(r.options[i]) === etat[r.cle]));
        bloc.addEventListener("click", (e) => {
          const b = e.target.closest("button");
          if (!b) return;
          etat[r.cle] = valeur(r.options[b.dataset.i]);
          maj(); montrer();
        });
        maj();
      } else {
        bloc.innerHTML = `<button type="button" class="bascule" role="switch" aria-checked="${!!etat[r.cle]}"><span>${h(r.nom)}</span><i></i></button>`;
        bloc.querySelector("button").addEventListener("click", (e) => {
          etat[r.cle] = !etat[r.cle];
          e.currentTarget.setAttribute("aria-checked", etat[r.cle]);
          montrer();
        });
      }
      zone.append(bloc);
    }
    montrer();
  },

  // Variante des interrupteurs : des lampes ou une mosaïque à modifier.
  lampes(el, s) {
    const etat = s.etat.map((l) => [...l]);
    el.innerHTML = `<div class="lampes ${s.mosaique ? "mosaique" : ""}" style="--n:${etat[0].length}">${etat.map((l, y) => l.map((v, x) =>
      `<button type="button" data-y="${y}" data-x="${x}" aria-pressed="${!!v}" aria-label="${s.valeurs ? "Lampe de valeur " + s.valeurs[x] : `Carreau ${x + 1}, rangée ${y + 1}`}"><i></i>${s.valeurs ? `<small>${s.valeurs[x]}</small>` : ""}</button>`).join("")).join("")}</div><div class="vue" aria-live="polite"></div>`;
    const vue = el.querySelector(".vue");
    el.querySelector(".lampes").addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      const l = etat[b.dataset.y], x = b.dataset.x;
      l[x] = l[x] ? 0 : 1;
      b.setAttribute("aria-pressed", !!l[x]);
      vue.innerHTML = s.vue(etat);
    });
    vue.innerHTML = s.vue(etat);
  },

  // Le pas à pas : avancer étape par étape, avec ou sans code.
  pas(el, s) {
    let i = 0;
    const montrer = () => {
      const e = s.etapes[i], actives = [].concat(e.ligne ?? []);
      el.innerHTML = `${s.code ? `<pre class="code suivi"><code>${s.code.map((l, n) => `<span class="${actives.includes(n) ? "on" : ""}">${h(l) || " "}</span>`).join("")}</code></pre>` : ""}
        <div class="vue" aria-live="polite">${e.vue || ""}<p class="note">${ligne(e.dit)}</p></div>
        <div class="commandes"><button type="button" data-d="-1" ${i ? "" : "disabled"}>Précédent</button><span>${i + 1} / ${s.etapes.length}</span><button type="button" data-d="1" ${i < s.etapes.length - 1 ? "" : "disabled"}>Suivant</button></div>`;
      el.querySelectorAll("[data-d]").forEach((b) => b.addEventListener("click", () => {
        const d = Number(b.dataset.d);
        i += d; montrer();
        const suite = el.querySelector(`[data-d="${d}"]`);
        (suite.disabled ? el.querySelector(`[data-d="${-d}"]`) : suite).focus({ preventScroll: true });
      }));
    };
    montrer();
  },

  // L'avant / après : comparer deux versions.
  comparaison(el, s) {
    MOULES.interrupteurs(el, {
      etat: { v: 0 },
      reglages: [{ type: "choix", nom: "Version", cle: "v", options: s.versions.map((x, i) => ({ nom: x.nom, valeur: i })) }],
      vue: ({ v }) => s.versions[v].vue + (s.versions[v].dit ? `<p class="note">${ligne(s.versions[v].dit)}</p>` : ""),
    });
  },

  // L'enquête : filtrer une liste jusqu'à la réponse.
  enquete(el, s) {
    MOULES.interrupteurs(el, {
      etat: {},
      reglages: s.filtres.map((f, i) => ({ nom: f.nom, cle: i })),
      vue: (etat) => {
        const garde = (l) => s.filtres.every((f, i) => !etat[i] || f.garde(l));
        const reste = s.lignes.filter(garde);
        return tableau(s.tete, s.lignes, (l) => (garde(l) ? "" : "exclue")) + `<p class="note">${ligne(s.bilan(reste, etat))}</p>`;
      },
    });
  },

  // Variante de l'enquête : toucher les indices dans un document.
  indices(el, s) {
    const total = s.morceaux.filter((m) => m.indice).length, vus = new Set();
    el.innerHTML = `<div class="document">${s.morceaux.map((m, i) => `<button type="button" data-i="${i}">${h(m.texte)}</button>`).join("")}</div><div class="vue" aria-live="polite"></div>`;
    el.querySelector(".document").addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      const m = s.morceaux[b.dataset.i];
      if (m.indice) vus.add(b.dataset.i);
      b.classList.add(m.indice ? "trouve" : "neutre");
      el.querySelector(".vue").innerHTML = `<p class="note">${ligne(m.indice || "Rien d'anormal ici.")}</p><p class="note"><strong>${vus.size} / ${total}</strong> indices trouvés</p>`;
    });
  },

  // Le pari : choisir, puis découvrir.
  pari(el, s) {
    el.innerHTML = `<div class="vue">${s.vue || ""}<p class="note">${ligne(s.question)}</p></div><div class="choix pile">${s.options.map((o, i) => `<button type="button" data-i="${i}">${h(o)}</button>`).join("")}</div><div class="revele" aria-live="polite"></div>`;
    el.querySelector(".choix").addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      el.querySelectorAll(".choix button").forEach((x) => x.setAttribute("aria-pressed", x === b));
      el.querySelector(".revele").innerHTML = s.revele(Number(b.dataset.i));
    });
  },

  // Variante du pari : l'application devine un nombre.
  devine(el, s) {
    let bas, haut, essais;
    const debut = () => { bas = 1; haut = s.max; essais = 0; tour(); };
    const tour = () => {
      const m = Math.floor((bas + haut) / 2);
      const zone = `<div class="intervalle"><i style="left:${((bas - 1) / s.max) * 100}%;width:${((haut - bas + 1) / s.max) * 100}%"></i></div><p class="note">Encore ${haut - bas + 1} ${haut === bas ? "nombre possible" : "nombres possibles"}, entre ${bas} et ${haut}.</p>`;
      if (bas === haut) return fin(bas);
      el.innerHTML = `<div class="vue" aria-live="polite">${grand(m + " ?")}${zone}</div><div class="choix"><button type="button" data-r="-1">Plus petit</button><button type="button" data-r="0">C'est lui</button><button type="button" data-r="1">Plus grand</button></div>`;
      el.querySelector(".choix").addEventListener("click", (e) => {
        const r = e.target.dataset.r;
        if (r === undefined) return;
        essais++;
        if (r === "0") return fin(m);
        if (r === "1") bas = m + 1; else haut = m - 1;
        if (bas > haut) { el.innerHTML = `<div class="vue"><p class="note">Une des réponses ne colle pas avec les autres : il ne reste aucun nombre.</p></div>`; return rejouer(); }
        tour();
      });
    };
    const fin = (n) => { el.innerHTML = `<div class="vue" aria-live="polite">${grand(n)}<p class="note">Trouvé après ${essais} ${essais > 1 ? "réponses" : "réponse"}.</p></div>`; rejouer(); };
    const rejouer = () => { const b = document.createElement("div"); b.className = "choix"; b.innerHTML = `<button type="button">Rejouer</button>`; b.addEventListener("click", debut); el.append(b); };
    debut();
  },

  // La panne : agir et observer la conséquence.
  panne(el, s) {
    el.innerHTML = `<div class="vue" aria-live="polite">${s.vue}</div><div class="choix pile">${s.actions.map((a, i) => `<button type="button" data-i="${i}">${h(a.nom)}</button>`).join("")}</div>`;
    el.querySelector(".choix").addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      const a = s.actions[b.dataset.i];
      el.querySelectorAll(".choix button").forEach((x) => x.setAttribute("aria-pressed", x === b));
      el.querySelector(".vue").innerHTML = a.vue + `<p class="note">${ligne(a.dit)}</p>`;
    });
  },

  // Formes simples, sans interaction.
  code(el, s) { el.innerHTML = codeVue(s.code) + (s.resultat ? `<p class="etiquette">Résultat</p>${codeVue(s.resultat)}` : ""); },
  table(el, s) { el.innerHTML = tableau(s.tete, s.lignes); },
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
