// GitLearn client-side logic: localStorage utilities, hero terminal demo,
// course practice and quiz handlers. 100% client-side.

// Data from src/data.js will be available via ES modules in modern bundlers,
// but for a simple static site, we inject the file before this script and read globals.
// Since we used ES module export, we will read from window if available or fallback.

// Utilities
const STORAGE_KEY = window.STORAGE_KEY || "gitLearn";
const defaultState = {
  lessonsCompleted: [], // array of lesson ids
  quizHistory: [], // array of {date, score, total}
};

function getState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...defaultState, ...JSON.parse(raw) } : { ...defaultState };
  } catch (_) {
    return { ...defaultState };
  }
}

function setState(next) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
}

function updateState(patch) {
  const state = getState();
  setState({ ...state, ...patch });
}

function markLessonComplete(id) {
  const state = getState();
  if (!state.lessonsCompleted.includes(id)) {
    state.lessonsCompleted.push(id);
    setState(state);
  }
}

function saveQuizResult(score, total) {
  const state = getState();
  state.quizHistory.push({ date: new Date().toISOString(), score, total });
  setState(state);
}

// DOM helpers
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

// Hero terminal typewriter demo
function runHeroDemo() {
  const el = $("#heroTerminal");
  if (!el) return;
  const lines = [
    { type: "cmd", text: "git init" },
    { type: "output", text: "Initialized empty Git repository" },
    { type: "cmd", text: "git status" },
    { type: "output", text: "On branch main\nNo commits yet" },
    { type: "cmd", text: "git add ." },
    { type: "cmd", text: 'git commit -m "Initial commit"' },
    { type: "output", text: "[main (root-commit)] Initial commit" },
  ];

  let i = 0;
  function appendLine(line) {
    const row = document.createElement("div");
    row.className = "terminal-line";
    if (line.type === "cmd") {
      const prompt = document.createElement("span");
      prompt.className = "prompt";
      prompt.textContent = "user@pc $ ";
      row.appendChild(prompt);
      const cmd = document.createElement("span");
      cmd.className = "cmd";
      row.appendChild(cmd);
      typeText(cmd, line.text, 15);
    } else {
      const out = document.createElement("div");
      out.className = "output";
      row.appendChild(out);
      typeText(out, line.text, 2);
    }
    el.appendChild(row);
    el.scrollTop = el.scrollHeight;
  }

  function typeText(node, text, speed = 15) {
    let j = 0;
    const timer = setInterval(() => {
      node.textContent = text.slice(0, j++);
      if (j > text.length) clearInterval(timer);
    }, speed);
  }

  function step() {
    if (i >= lines.length) return;
    appendLine(lines[i++]);
    setTimeout(step, 800);
  }
  step();
}

// Course page logic
function setupCoursePage() {
  const terminal = $("#courseTerminal");
  const input = $("#commandInput");
  const runBtn = $("#runBtn");
  const lessonCards = $$(".lesson-card");
  if (!terminal || !input || !runBtn) return;

  let currentLessonIndex = 0;
  const lessonsData = window.lessons || [];

  function renderLessons() {
    const state = getState();
    lessonCards.forEach((card) => {
      const id = card.dataset.id;
      const badge = card.querySelector(".badge");
      const isDone = state.lessonsCompleted.includes(id);
      if (badge) {
        badge.textContent = isDone ? "Completed" : "Pending";
        badge.classList.toggle("success", isDone);
      }
    });
  }

  function setCurrentLesson(index) {
    currentLessonIndex = index;
    const lesson = lessonsData[currentLessonIndex];
    const header = $("#currentLesson");
    if (header && lesson) {
      header.textContent = `Now practicing: ${lesson.title}`;
    }
    terminal.innerHTML = "";
    appendTerminal(`Hint: type \"${lesson.expectedCommand}\"`);
  }

  function appendTerminal(text, kind = "output") {
    const row = document.createElement("div");
    row.className = "terminal-line";
    if (kind === "cmd") {
      const prompt = document.createElement("span");
      prompt.className = "prompt";
      prompt.textContent = "learner@local $ ";
      row.appendChild(prompt);
      const cmd = document.createElement("span");
      cmd.className = "cmd";
      cmd.textContent = text;
      row.appendChild(cmd);
    } else {
      const out = document.createElement("div");
      out.className = "output";
      out.textContent = text;
      row.appendChild(out);
    }
    terminal.appendChild(row);
    terminal.scrollTop = terminal.scrollHeight;
  }

  runBtn.addEventListener("click", () => {
    const value = input.value.trim();
    if (!value) return;
    appendTerminal(value, "cmd");
    const lesson = lessonsData[currentLessonIndex];
    if (!lesson) return;
    if (value === lesson.expectedCommand) {
      appendTerminal(lesson.success, "output");
      markLessonComplete(lesson.id);
      renderLessons();
    } else {
      appendTerminal(
        "Command not recognized for this step. Try the hint above."
      );
    }
    input.value = "";
    input.focus();
  });

  // lesson selection
  lessonCards.forEach((card, idx) => {
    card.addEventListener("click", () => setCurrentLesson(idx));
  });

  renderLessons();
  setCurrentLesson(0);
}

// Quiz page logic
function setupQuizPage() {
  const form = $("#quizForm");
  const submitBtn = $("#submitQuiz");
  if (!form || !submitBtn) return;
  const quizData = window.quiz || [];

  submitBtn.addEventListener("click", () => {
    let score = 0;
    quizData.forEach((q) => {
      const selected = form.querySelector(`input[name=\"q${q.id}\"]:checked`);
      if (!selected) return;
      const chosen = Number(selected.value);
      if (chosen === q.answerIndex) score += 1;
    });
    saveQuizResult(score, quizData.length);
    alert(`Your score: ${score}/${quizData.length}`);
  });
}

// Progress page logic
function setupProgressPage() {
  const lessonsEl = $("#progressLessons");
  const quizzesEl = $("#progressQuizzes");
  const resetBtn = $("#resetProgress");
  if (!lessonsEl || !quizzesEl || !resetBtn) return;

  function render() {
    const state = getState();
    lessonsEl.textContent = `${state.lessonsCompleted.length} lessons completed`;
    quizzesEl.innerHTML = state.quizHistory
      .slice()
      .reverse()
      .map(
        (r) =>
          `<div class="card"><strong>${r.score}/${
            r.total
          }</strong> — ${new Date(r.date).toLocaleString()}</div>`
      ) // simple render
      .join("");
  }

  resetBtn.addEventListener("click", () => {
    if (confirm("Reset all progress?")) {
      setState({ ...defaultState });
      render();
    }
  });

  render();
}

// Initialize per page
document.addEventListener("DOMContentLoaded", () => {
  runHeroDemo();
  setupCoursePage();
  setupQuizPage();
  setupProgressPage();
});
