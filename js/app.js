const STORAGE_KEY = "code-cursus-progress-v1";

function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch (e) {
    return {};
  }
}

function saveProgress(progress) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

function getModuleProgress(id) {
  const p = loadProgress();
  return p[id] || { lessonRead: false, bestScore: null, total: MODULES.find(m => m.id === id).quiz.length };
}

function moduleDone(id) {
  const p = getModuleProgress(id);
  return p.lessonRead && p.bestScore === p.total;
}

function escapeHtml(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

const app = document.getElementById("app");
const appTitle = document.getElementById("app-title");
const backBtn = document.getElementById("back-btn");

function setHeader(title, showBack) {
  appTitle.textContent = title;
  backBtn.hidden = !showBack;
  document.getElementById("app-logo").style.display = showBack ? "none" : "";
}

function renderHome() {
  setHeader("Code Cursus", false);
  const progress = loadProgress();
  const doneCount = MODULES.filter(m => moduleDone(m.id)).length;
  const pct = Math.round((doneCount / MODULES.length) * 100);
  let html = `
    <div class="hero">
      <h2>Comprendre l'informatique, du bit aux agents IA</h2>
      <p>De la machine d'Anticythère aux LLM : ${MODULES.length} modules qui racontent 2 000 ans d'informatique — chaque notion expliquée, illustrée d'anecdotes et validée par un quiz.</p>
    </div>
    <div class="overall-progress">
      <strong>Progression globale : ${doneCount}/${MODULES.length} modules terminés (${pct}%)</strong>
      <div class="bar"><div class="fill" style="width:${pct}%"></div></div>
    </div>
    <div class="section-title">Modules</div>
    <div class="module-grid">`;
  for (const m of MODULES) {
    const done = moduleDone(m.id);
    const p = getModuleProgress(m.id);
    const label = done ? "[DONE]" : (p.bestScore !== null ? `[${p.bestScore}/${p.total}]` : "");
    const cls = done ? "done" : (p.bestScore !== null ? "partial" : "new");
    html += `
      <button class="module-card${done ? " done" : ""}" data-module="${m.id}">
        <span class="module-num">${m.id}</span>
        <span class="module-info">
          <h3>${escapeHtml(m.title)}</h3>
          <p>${escapeHtml(m.tagline)}</p>
        </span>
        <span class="module-progress ${cls}">${label}</span>
      </button>`;
  }
  html += "</div>";
  app.innerHTML = html;
  app.querySelectorAll(".module-card").forEach(btn => {
    btn.addEventListener("click", () => { location.hash = "#/module/" + btn.dataset.module; });
  });
}

function renderModule(id) {
  const m = MODULES.find(x => x.id === id);
  if (!m) { location.hash = "#/"; return; }
  setHeader("Module " + m.id, true);
  const p = getModuleProgress(id);
  if (!p.lessonRead) {
    p.lessonRead = true;
    const all = loadProgress();
    all[id] = p;
    saveProgress(all);
  }
  let html = `<div class="lesson"><h2>${escapeHtml(m.title)}</h2><p class="tagline">${escapeHtml(m.tagline)}</p>`;
  for (const item of m.lesson) {
    if (typeof item === "string") {
      html += `<p class="lp">${item}</p>`;
    } else if (item.h) {
      html += `<h3 class="lh">${escapeHtml(item.h)}</h3>`;
    } else if (item.note) {
      const n = typeof item.note === "string" ? { t: "", text: item.note } : item.note;
      html += `<div class="callout">${n.t ? `<strong class="callout-title">${escapeHtml(n.t)}</strong> ` : ""}${escapeHtml(n.text)}</div>`;
    } else if (item.story) {
      const s = typeof item.story === "string" ? { t: "", text: item.story } : item.story;
      html += `<div class="story">${s.t ? `<strong class="story-title">${escapeHtml(s.t)}</strong> ` : ""}${escapeHtml(s.text)}</div>`;
    } else if (item.ex) {
      const e = item.ex;
      const mode = e.mode || "code";
      let inner = "";
      if (e.goal || e.why || e.ctx) {
        inner += `<div class="ex-intro">` +
          (e.goal ? `<p class="ex-meta ex-goal"><strong>Objectif :</strong> ${escapeHtml(e.goal)}</p>` : "") +
          (e.why ? `<p class="ex-meta ex-why"><strong>Pourquoi :</strong> ${escapeHtml(e.why)}</p>` : "") +
          (e.ctx ? `<p class="ex-meta ex-ctx"><strong>Contexte :</strong> ${escapeHtml(e.ctx)}</p>` : "") +
          `</div>`;
      }
      if (mode === "table") {
        inner += `<table class="ex-table"><thead><tr>${e.rows[0].map(c => `<th>${escapeHtml(String(c))}</th>`).join("")}</tr></thead><tbody>` +
          e.rows.slice(1).map(r => `<tr>${r.map(c => `<td>${escapeHtml(String(c))}</td>`).join("")}</tr>`).join("") +
          `</tbody></table>`;
      } else if (mode === "steps") {
        inner += `<ol class="ex-steps">${e.items.map(s => `<li>${escapeHtml(s)}</li>`).join("")}</ol>`;
      } else if (mode === "schema") {
        inner += `<div class="ex-schema">${e.items.map((s, i) => (i ? `<div class="ex-arrow">↓</div>` : "") + `<div class="ex-box">${escapeHtml(s)}</div>`).join("")}</div>`;
      } else {
        inner += `<pre><code>${escapeHtml(e.code)}</code></pre>`;
      }
      inner += (e.cap ? `<p class="ex-cap">${escapeHtml(e.cap)}</p>` : "") +
        (e.logic ? `<p class="ex-cap ex-logic">${escapeHtml(e.logic)}</p>` : "");
      html += `<div class="example" data-mode="${mode}">${inner}</div>`;
    } else if (item.src) {
      html += `<ul class="src-list">` + item.src.map(s => `<li>${escapeHtml(s)}</li>`).join("") + `</ul>`;
    }
  }
  html += `<button class="btn" id="start-quiz">Commencer le quiz (${m.quiz.length} questions)</button>`;
  if (p.bestScore !== null) {
    html += `<button class="btn secondary" id="re-quiz">Refaire le quiz (meilleur score : ${p.bestScore}/${p.total})</button>`;
  }
  html += `</div>`;
  app.innerHTML = html;
  document.getElementById("start-quiz").addEventListener("click", () => { location.hash = "#/quiz/" + id; });
  const re = document.getElementById("re-quiz");
  if (re) re.addEventListener("click", () => { location.hash = "#/quiz/" + id; });
}

function renderQuiz(id) {
  const m = MODULES.find(x => x.id === id);
  if (!m) { location.hash = "#/"; return; }
  setHeader("Quiz — Module " + m.id, true);
  let index = 0;
  let score = 0;
  let answered = false;

  function drawQuestion() {
    answered = false;
    const q = m.quiz[index];
    app.innerHTML = `
      <div class="quiz-counter">Question ${index + 1} / ${m.quiz.length}</div>
      <div class="quiz-question">${q.q}</div>
      <div class="quiz-options">
        ${q.options.map((o, i) => `<button class="quiz-option" data-i="${i}">${escapeHtml(o)}</button>`).join("")}
      </div>
      <div class="quiz-feedback" id="feedback"></div>
      <button class="btn" id="next-btn" style="display:none">${index === m.quiz.length - 1 ? "Voir le résultat" : "Question suivante"}</button>`;
    app.querySelectorAll(".quiz-option").forEach(btn => {
      btn.addEventListener("click", () => {
        if (answered) return;
        answered = true;
        const i = Number(btn.dataset.i);
        const fb = document.getElementById("feedback");
        app.querySelectorAll(".quiz-option").forEach(b => {
          b.disabled = true;
          if (Number(b.dataset.i) === q.a) b.classList.add("correct");
        });
        if (i === q.a) {
          score++;
          fb.className = "quiz-feedback show ok";
          fb.innerHTML = "<strong>Bravo !</strong> " + q.why;
        } else {
          btn.classList.add("wrong");
          fb.className = "quiz-feedback show ko";
          fb.innerHTML = "<strong>Raté.</strong> " + q.why;
        }
        document.getElementById("next-btn").style.display = "block";
      });
    });
    document.getElementById("next-btn").addEventListener("click", () => {
      if (index === m.quiz.length - 1) drawResult();
      else { index++; drawQuestion(); }
    });
  }

  function drawResult() {
    const all = loadProgress();
    const prev = all[id] || {};
    const best = Math.max(prev.bestScore ?? -1, score);
    all[id] = { lessonRead: true, bestScore: best, total: m.quiz.length };
    saveProgress(all);
    const perfect = score === m.quiz.length;
    app.innerHTML = `
      <div class="quiz-result">
        <h2>${perfect ? "Score parfait ! 🎉" : "Quiz terminé"}</h2>
        <div class="score">${score}/${m.quiz.length}</div>
        <p>${perfect ? "Tu maîtrises ce module." : score >= m.quiz.length / 2 ? "Pas mal ! Relis le cours et retente pour viser le sans-faute." : "Ce module est à revoir : relis le cours puis retente le quiz."}</p>
        <button class="btn" id="back-module">Retour au module</button>
        <button class="btn secondary" id="back-home">Voir tous les modules</button>
      </div>`;
    document.getElementById("back-module").addEventListener("click", () => { location.hash = "#/module/" + id; });
    document.getElementById("back-home").addEventListener("click", () => { location.hash = "#/"; });
  }

  drawQuestion();
}

function route() {
  const hash = location.hash || "#/";
  const parts = hash.replace(/^#\//, "").split("/");
  if (parts[0] === "module" && parts[1]) renderModule(Number(parts[1]));
  else if (parts[0] === "quiz" && parts[1]) renderQuiz(Number(parts[1]));
  else renderHome();
  window.scrollTo(0, 0);
}

backBtn.addEventListener("click", () => {
  const hash = location.hash || "#/";
  if (hash.startsWith("#/quiz/")) {
    location.hash = "#/module/" + hash.split("/")[2];
  } else {
    location.hash = "#/";
  }
});

window.addEventListener("hashchange", route);
route();

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}

const themeMeta = document.querySelector('meta[name="theme-color"]');
const colorScheme = window.matchMedia("(prefers-color-scheme: light)");
function syncThemeColor() {
  themeMeta.setAttribute("content", colorScheme.matches ? "#f5f6fa" : "#121417");
}
colorScheme.addEventListener("change", syncThemeColor);
syncThemeColor();
