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

function totalXP() {
  const p = loadProgress();
  return MODULES.reduce((sum, m) => sum + ((p[m.id] && p[m.id].bestScore) || 0) * 10, 0);
}

function rankFor(score, total) {
  if (score === null || score === undefined || !total) return null;
  const r = score / total;
  if (r === 1) return { emoji: "🏆", label: "Sans faute" };
  if (r >= 0.75) return { emoji: "🥇", label: "Expert" };
  if (r >= 0.5) return { emoji: "🥈", label: "Apprenti" };
  return { emoji: "🌱", label: "Débutant" };
}

function modulePercent(p, total) {
  const lesson = p.lessonRead ? 0.5 : 0;
  const quiz = p.bestScore === null ? 0 : 0.5 * (p.bestScore / total);
  return Math.round((lesson + quiz) * 100);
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
      <strong>Progression globale : ${doneCount}/${MODULES.length} modules terminés (${pct}%) · ⚡ ${totalXP()} XP</strong>
      <div class="bar"><div class="fill" style="width:${pct}%"></div></div>
    </div>
    <div class="section-title">Modules</div>
    <div class="module-grid">`;
  for (const m of MODULES) {
    const done = moduleDone(m.id);
    const p = getModuleProgress(m.id);
    const rank = rankFor(p.bestScore, p.total);
    const label = done ? "[DONE]" : (p.bestScore !== null ? `[${p.bestScore}/${p.total}]${rank ? " " + rank.emoji : ""}` : "");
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
  const pct = modulePercent(p, m.quiz.length);
  const rank = rankFor(p.bestScore, m.quiz.length);
  let html = `<div class="lesson"><h2>${escapeHtml(m.title)}</h2><p class="tagline">${escapeHtml(m.tagline)}</p>`;
  html += `
    <div class="module-meter">
      <div class="module-meter-labels">
        <span>Cours : ${p.lessonRead ? "lu ✓" : "à lire"}</span>
        <span>Quiz : ${p.bestScore === null ? "non tenté" : `meilleur score ${p.bestScore}/${m.quiz.length}`}${rank ? ` ${rank.emoji} ${rank.label}` : ""}</span>
        <span>${pct} %</span>
      </div>
      <div class="bar"><div class="fill" style="width:${pct}%"></div></div>
    </div>`;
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
      html += `<ul class="src-list">` + item.src.map(s => {
        const match = s.match(/^(.*?)\s*—\s*(https?:\/\/\S+)$/);
        return match
          ? `<li><a href="${escapeHtml(match[2])}" target="_blank" rel="noopener noreferrer">${escapeHtml(match[1])}</a></li>`
          : `<li>${escapeHtml(s)}</li>`;
      }).join("") + `</ul>`;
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
  const XP_PER_GOOD = 10;
  let index = 0;
  let score = 0;
  let streak = 0;
  let answered = false;

  function drawQuestion() {
    answered = false;
    const q = m.quiz[index];
    const pct = Math.round((index / m.quiz.length) * 100);
    app.innerHTML = `
      <div class="quiz-hud">
        <div class="quiz-hud-row">
          <span class="quiz-counter">Question ${index + 1} / ${m.quiz.length}</span>
          <span class="quiz-xp">⚡ ${score * XP_PER_GOOD} XP</span>
          <span class="quiz-streak" id="streak" ${streak >= 2 ? "" : "hidden"}>🔥 ×<span id="streak-n">${streak}</span></span>
        </div>
        <div class="bar"><div class="fill" id="quiz-bar" style="width:${pct}%"></div></div>
      </div>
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
          streak++;
          fb.className = "quiz-feedback show ok";
          fb.innerHTML = `<strong>Bravo ! +${XP_PER_GOOD} XP</strong>${streak >= 2 ? ` 🔥 série ×${streak}` : ""}<br>` + q.why;
        } else {
          streak = 0;
          btn.classList.add("wrong");
          fb.className = "quiz-feedback show ko";
          fb.innerHTML = "<strong>Raté.</strong> " + q.why;
        }
        app.querySelector(".quiz-xp").textContent = `⚡ ${score * XP_PER_GOOD} XP`;
        document.getElementById("streak").hidden = streak < 2;
        document.getElementById("streak-n").textContent = streak;
        document.getElementById("quiz-bar").style.width = Math.round(((index + 1) / m.quiz.length) * 100) + "%";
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
    const rank = rankFor(score, m.quiz.length);
    const isRecord = score > (prev.bestScore ?? -1);
    const bestPct = Math.round((best / m.quiz.length) * 100);
    app.innerHTML = `
      <div class="quiz-result">
        <div class="result-rank">${rank.emoji}</div>
        <h2>${perfect ? "Score parfait ! 🎉" : rank.label}</h2>
        <div class="score">${score}/${m.quiz.length}</div>
        ${isRecord ? `<p class="result-record">🎉 Nouveau record !</p>` : ""}
        <p class="result-xp">⚡ ${totalXP()} XP au total (10 XP par bonne réponse, seul ton meilleur score compte)</p>
        <div class="bar result-bar"><div class="fill" style="width:${bestPct}%"></div></div>
        <p>Meilleur score : ${best}/${m.quiz.length}</p>
        <p>${perfect ? "Tu maîtrises ce module." : score >= m.quiz.length / 2 ? "Pas mal ! Relis le cours et retente pour viser le sans-faute." : "Ce module est à revoir : relis le cours puis retente le quiz."}</p>
        <button class="btn" id="replay-quiz">🔁 Refaire le quiz</button>
        <button class="btn secondary" id="back-module">Retour au module</button>
        <button class="btn secondary" id="back-home">Voir tous les modules</button>
      </div>`;
    document.getElementById("replay-quiz").addEventListener("click", () => { index = 0; score = 0; streak = 0; drawQuestion(); });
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
