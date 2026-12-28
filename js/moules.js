// Les moules : des formes d'exemple réutilisables. L'histoire vient des contenus.
const MOULES = {
  // Les curseurs : changer une valeur, le résultat suit.
  curseurs(el, s) {
    const etat = { ...s.etat };
    el.innerHTML = `<div class="vue" aria-live="polite"></div><div class="reglages"></div>`;
    const vue = el.querySelector(".vue"), montrer = () => { vue.innerHTML = s.vue(etat); };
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

  // Les lampes : des lampes ou une mosaïque à modifier.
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
