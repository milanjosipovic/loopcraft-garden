import { MODULES, getModuleById } from "./modules/registry.js";
import { mountCodeEditor } from "./editor.js";
import { highlightJS } from "./highlighter.js";
import { runChallengeInIframe } from "./runner.js";
import { renderArenaView } from "./arena.js";
import { renderGuideView } from "./guide.js";
import { ICONS } from "./icons.js";
import { createCloudSync } from "./firebase-sync.js";
import { createCloudModal } from "./cloud-modal.js";
import { soundEngine } from "./sound.js";
import {
  loadState,
  saveState,
  setCloudSaveHook,
  replaceLocalStateFromCloud,
  getChallengeRecord,
  markChallengeSolved,
  resetChallengeForGold,
  clearAllProgress,
} from "./storage.js";

const state = loadState();
let activeModule = MODULES[0];
// Default to "How We Train Together" guide so the training roadmap is always front-and-center
let viewMode = "guide"; // 'guide' | 'topic' | 'super' | 'arena'
let activeTopicIndex = 0;
let activeStage = "concept"; // 'concept' | 0 | 1 | 2 (challenge index)
let activeSuperIndex = 0;
let lastTestResults = null;

// DOM Elements
const brandMarkEl = document.getElementById("brand-mark");
const guideBtnIconEl = document.getElementById("guide-btn-icon");
const arenaBtnIconEl = document.getElementById("arena-btn-icon");
const themeToggleBtn = document.getElementById("theme-toggle-btn");
const moduleSelectEl = document.getElementById("module-select");
const curriculumNavEl = document.getElementById("curriculum-nav");
const workspaceBodyEl = document.getElementById("workspace-body");
const breadcrumbEl = document.getElementById("breadcrumb");
const stageTabsEl = document.getElementById("stage-tabs");
const masteryChipEl = document.getElementById("current-mastery-chip");
const statGoldEl = document.getElementById("stat-gold");
const statSolvedEl = document.getElementById("stat-solved");
const statStreakEl = document.getElementById("stat-streak");
const overallProgressEl = document.getElementById("overall-progress");
const openGuideBtn = document.getElementById("open-guide-btn");
const openArenaBtn = document.getElementById("open-arena-btn");
const sidebarEl = document.getElementById("sidebar");
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const cloudStatusBtn = document.getElementById("cloud-status-btn");
const cloudModalEl = document.getElementById("cloud-modal");
const toastEl = document.getElementById("toast");

// Initialize botanical SVG icons
brandMarkEl.innerHTML = ICONS.logoMark;
guideBtnIconEl.innerHTML = ICONS.bookLeaf;
arenaBtnIconEl.innerHTML = ICONS.sparkLeaf;

// Owner-only Firebase Cloud Sync
let cloudModal = null;
function updateCloudButtonUI(st) {
  cloudStatusBtn.className = "cloud-pill-btn";
  if (!st.configured) {
    cloudStatusBtn.textContent = "☁️ Setup Firebase";
    cloudStatusBtn.title = "Configure Owner-Only Firebase Cloud Storage";
  } else if (st.state === "guest") {
    cloudStatusBtn.textContent = "🌱 Guest (Local)";
    cloudStatusBtn.title = "Practicing locally — click for Owner Firebase Sign-In";
  } else if (st.state === "unauthorized") {
    cloudStatusBtn.textContent = "🔒 Local Only";
    cloudStatusBtn.classList.add("error");
  } else if (st.state === "syncing") {
    cloudStatusBtn.textContent = "☁️ Syncing...";
    cloudStatusBtn.classList.add("syncing");
  } else if (st.state === "synced") {
    cloudStatusBtn.textContent = "☁️ Owner Synced";
    cloudStatusBtn.classList.add("synced");
  } else if (st.state === "error") {
    cloudStatusBtn.textContent = "⚠️ Sync Error";
    cloudStatusBtn.classList.add("error");
  }
}

const cloudSync = createCloudSync({
  onStatusChange: (st) => {
    updateCloudButtonUI(st);
    cloudModal?.render();
    // Re-render concept notes card if auth status changed (owner <-> guest)
    if (viewMode === "topic" && activeStage === "concept") {
      renderConceptView(activeModule.topics[activeTopicIndex]);
    }
  },
  onCloudStateLoaded: (cloudData) => {
    replaceLocalStateFromCloud(state, cloudData);
    if (cloudData.theme === "dark" || cloudData.theme === "light") {
      applyTheme(cloudData.theme, true);
    }
    renderAll();
    showToast("☁️ Synced your private garden from Firebase!");
  },
});

cloudModal = createCloudModal({
  modalEl: cloudModalEl,
  cloudSync,
  getGardenState: () => state,
  onAfterDeleteCloud: () => {
    renderAll();
  },
  showToast,
});

cloudStatusBtn.addEventListener("click", () => cloudModal.open());

// Auto-sync to Firebase ONLY when authenticated as Garden Owner
setCloudSaveHook((gardenState, immediate) => {
  if (!cloudSync.isOwner()) return;
  if (immediate) {
    cloudSync.pushToCloud(gardenState);
  } else {
    cloudSync.schedulePush(gardenState, 1000);
  }
});

// Daylight / Forest Night Theme Persistence
const THEME_KEY = "loopcraft_garden_theme";
function applyTheme(theme, skipCloudSync = false) {
  document.documentElement.dataset.theme = theme;
  themeToggleBtn.innerHTML = theme === "dark" ? ICONS.sun : ICONS.moon;
  themeToggleBtn.title = theme === "dark" ? "Switch to Daylight Garden" : "Switch to Forest Night";
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {}
  if (!skipCloudSync && cloudSync.isOwner()) {
    cloudSync.schedulePush(state, 500);
  }
}
applyTheme(localStorage.getItem(THEME_KEY) || "light", true);

themeToggleBtn.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(next);
  soundEngine.playSoftTap();
});

// Lo-Fi Garden Sound & Greenhouse Ambience Popover
const soundMenuWrap = document.getElementById("sound-menu-wrap");
const soundMenuBtn = document.getElementById("sound-menu-btn");
const soundPopover = document.getElementById("sound-popover");
const sfxToggleEl = document.getElementById("sfx-toggle");
const ambienceToggleEl = document.getElementById("ambience-toggle");
const soundVolumeEl = document.getElementById("sound-volume");

function syncSoundMenuUI() {
  const p = soundEngine.getPrefs();
  const anyActive = p.sfxEnabled || p.ambienceEnabled;
  soundMenuBtn.innerHTML = anyActive ? ICONS.soundOn : ICONS.soundOff;
  soundMenuBtn.classList.toggle("ambience-on", p.ambienceEnabled);
  sfxToggleEl.checked = p.sfxEnabled;
  ambienceToggleEl.checked = p.ambienceEnabled;
  soundVolumeEl.value = String(p.volume);
}
syncSoundMenuUI();

soundMenuBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  const willOpen = soundPopover.hidden;
  soundPopover.hidden = !willOpen;
  soundMenuBtn.setAttribute("aria-expanded", String(willOpen));
  soundEngine.playSoftTap();
});

document.addEventListener("click", (e) => {
  if (!soundPopover.hidden && !soundMenuWrap.contains(e.target)) {
    soundPopover.hidden = true;
    soundMenuBtn.setAttribute("aria-expanded", "false");
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !soundPopover.hidden) {
    soundPopover.hidden = true;
    soundMenuBtn.setAttribute("aria-expanded", "false");
  }
});

sfxToggleEl.addEventListener("change", () => {
  soundEngine.setSfxEnabled(sfxToggleEl.checked);
  syncSoundMenuUI();
});

ambienceToggleEl.addEventListener("change", () => {
  soundEngine.setAmbienceEnabled(ambienceToggleEl.checked);
  syncSoundMenuUI();
  showToast(
    ambienceToggleEl.checked
      ? "🌧️ Greenhouse Lo-Fi Rain & Rhodes ambience on"
      : "Lo-Fi ambience paused"
  );
});

soundVolumeEl.addEventListener("input", () => {
  soundEngine.setVolume(soundVolumeEl.value);
});

let toastTimer = null;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("visible"), 2600);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function formatInlineCode(text) {
  return escapeHtml(text).replace(/`([^`]+)`/g, "<code>$1</code>");
}

function copyForTeacher(challenge, code, results = null) {
  const failing = results
    ? results
        .filter((r) => !r.passed)
        .map((r) => `- FAIL: ${r.name}${r.detail ? ` (${r.detail})` : ""}`)
        .join("\n")
    : "(Not run yet)";

  const payload = [
    `I'm practicing "${challenge.title}" (${challenge.id}) and would like a teacher hint (please guide me without giving the full answer):`,
    "",
    "My current code:",
    "```js",
    code.trim(),
    "```",
    "",
    "Failing checks:",
    failing || "None",
  ].join("\n");

  navigator.clipboard
    ?.writeText(payload)
    .then(() => showToast("Copied for your Teacher! Paste in chat for a Socratic hint."))
    .catch(() => showToast("Could not access clipboard — copy your code directly."));
}

function renderModuleSelector() {
  moduleSelectEl.innerHTML = MODULES.map(
    (m) => `<option value="${m.id}" ${m.id === activeModule.id ? "selected" : ""}>${escapeHtml(m.title)}</option>`
  ).join("");
}

function updateStatsUI() {
  const allChallenges = activeModule.topics.flatMap((t) => t.challenges);
  let evergreen = 0;
  let tended = 0;
  for (const ch of allChallenges) {
    const rec = state.challenges[ch.id];
    if (rec?.status === "gold") {
      evergreen++;
      tended++;
    } else if (rec?.status === "silver") {
      tended++;
    }
  }
  statGoldEl.textContent = String(evergreen);
  statSolvedEl.textContent = `${tended}/${allChallenges.length}`;
  statStreakEl.textContent = String(state.arenaStreak);
  const pct = allChallenges.length ? Math.round((tended / allChallenges.length) * 100) : 0;
  overallProgressEl.style.width = `${pct}%`;
}

function renderSidebarNav() {
  openGuideBtn.classList.toggle("active", viewMode === "guide");
  openArenaBtn.classList.toggle("active", viewMode === "arena");

  const topicsHtml = activeModule.topics
    .map((topic, idx) => {
      const isActive = viewMode === "topic" && activeTopicIndex === idx;
      const dots = topic.challenges
        .map((c) => {
          const st = state.challenges[c.id]?.status || "";
          const label = st === "gold" ? "Evergreen" : st === "silver" ? "Budding" : "Seedling";
          return `<span class="dot ${st}" title="${c.label}: ${label}"></span>`;
        })
        .join("");

      return `
        <button class="topic-item ${isActive ? "active" : ""}" data-topic-idx="${idx}" type="button">
          <span class="topic-num">${topic.number}</span>
          <span class="topic-title">${escapeHtml(topic.title)}</span>
          <span class="topic-dots">${dots}</span>
        </button>
      `;
    })
    .join("");

  const supersHtml = activeModule.superChallenges
    .map((sc, idx) => {
      const isActive = viewMode === "super" && activeSuperIndex === idx;
      const checkedMap = state.superChecklists[sc.id] || {};
      const doneCount = sc.checklist.filter((_, i) => checkedMap[i]).length;
      const isComplete = doneCount === sc.checklist.length;
      return `
        <button class="topic-item ${isActive ? "active" : ""}" data-super-idx="${idx}" type="button">
          <span class="topic-num">${ICONS.treeBoss}</span>
          <span class="topic-title">${escapeHtml(sc.title)}</span>
          <span class="dot ${isComplete ? "gold" : doneCount > 0 ? "silver" : ""}"></span>
        </button>
      `;
    })
    .join("");

  curriculumNavEl.innerHTML = `
    <div class="nav-section-label">15 Garden Topics (In-App Studio)</div>
    ${topicsHtml}
    <div class="nav-section-label">Standalone IDE Super Challenges</div>
    ${supersHtml}
  `;

  curriculumNavEl.querySelectorAll("[data-topic-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      soundEngine.playSoftTap();
      viewMode = "topic";
      activeTopicIndex = Number(btn.dataset.topicIdx);
      activeStage = "concept";
      sidebarEl.classList.remove("open");
      renderAll();
    });
  });

  curriculumNavEl.querySelectorAll("[data-super-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      soundEngine.playSoftTap();
      viewMode = "super";
      activeSuperIndex = Number(btn.dataset.superIdx);
      sidebarEl.classList.remove("open");
      renderAll();
    });
  });
}

function renderTopbar() {
  if (viewMode === "guide") {
    breadcrumbEl.textContent = "How We Train Together";
    stageTabsEl.innerHTML = `
      <span class="growth-pill seedling">${ICONS.seedling} Seedling</span>
      <span class="growth-pill budding">${ICONS.budding} Budding</span>
      <span class="growth-pill evergreen">${ICONS.evergreen} Evergreen</span>
    `;
    masteryChipEl.innerHTML = `${ICONS.bookLeaf} Training Guide`;
    masteryChipEl.className = "mastery-chip gold";
    return;
  }

  if (viewMode === "arena") {
    breadcrumbEl.textContent = `${activeModule.title} — Muscle Memory Arena`;
    stageTabsEl.innerHTML = "";
    masteryChipEl.innerHTML = `${ICONS.evergreen} Streak ${state.arenaStreak}`;
    masteryChipEl.className = "mastery-chip gold";
    return;
  }

  if (viewMode === "super") {
    const sc = activeModule.superChallenges[activeSuperIndex];
    breadcrumbEl.textContent = `${sc.number}: ${sc.title}`;
    stageTabsEl.innerHTML = `<span class="stage-tab active">${ICONS.treeBoss} Standalone Local IDE Project</span>`;
    const checked = state.superChecklists[sc.id] || {};
    const done = sc.checklist.filter((_, i) => checked[i]).length;
    masteryChipEl.innerHTML = `${done === sc.checklist.length ? ICONS.evergreen : ICONS.budding} ${done}/${sc.checklist.length} Checklist`;
    masteryChipEl.className = `mastery-chip ${done === sc.checklist.length ? "gold" : done > 0 ? "silver" : ""}`;
    return;
  }

  const topic = activeModule.topics[activeTopicIndex];
  breadcrumbEl.textContent = `Topic ${topic.number} — ${topic.title}`;

  const tabs = [
    { key: "concept", label: "Concept Bite", icon: ICONS.bookLeaf, status: null },
    ...topic.challenges.map((c, idx) => ({
      key: String(idx),
      label: c.label,
      icon: c.type === "dom" ? ICONS.evergreen : ICONS.seedling,
      status: state.challenges[c.id]?.status || null,
    })),
  ];

  stageTabsEl.innerHTML = tabs
    .map((t) => {
      const badge = t.status === "gold" ? "🌲" : t.status === "silver" ? "🌿" : "";
      const isActive = String(activeStage) === t.key;
      return `
        <button class="stage-tab ${isActive ? "active" : ""}" data-stage="${t.key}" type="button">
          ${t.icon}
          <span>${t.label}</span>
          ${badge ? `<span class="stage-badge">${badge}</span>` : ""}
        </button>
      `;
    })
    .join("");

  stageTabsEl.querySelectorAll("[data-stage]").forEach((btn) => {
    btn.addEventListener("click", () => {
      soundEngine.playSoftTap();
      activeStage = btn.dataset.stage === "concept" ? "concept" : Number(btn.dataset.stage);
      renderAll();
    });
  });

  if (activeStage === "concept") {
    masteryChipEl.innerHTML = `${ICONS.seedling} Concept Bite`;
    masteryChipEl.className = "mastery-chip";
  } else {
    const ch = topic.challenges[activeStage];
    const st = state.challenges[ch.id]?.status;
    if (st === "gold") {
      masteryChipEl.innerHTML = `${ICONS.evergreen} Evergreen (0 Hints)`;
      masteryChipEl.className = "mastery-chip gold";
    } else if (st === "silver") {
      masteryChipEl.innerHTML = `${ICONS.budding} Budding (With Hints)`;
      masteryChipEl.className = "mastery-chip silver";
    } else {
      masteryChipEl.innerHTML = `${ICONS.seedling} Seedling`;
      masteryChipEl.className = "mastery-chip";
    }
  }
}

function renderConceptView(topic) {
  const { concept } = topic;
  workspaceBodyEl.innerHTML = `
    <div class="concept-scroll">
      <div class="concept-container">
        <div class="concept-hero">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
            <span class="growth-pill seedling">${ICONS.seedling} Topic ${topic.number} of ${activeModule.topics.length}</span>
            <span class="meta-chip">Methods &amp; Loops</span>
          </div>
          <h2>${escapeHtml(topic.title)}</h2>
          <p class="concept-summary">${formatInlineCode(concept.summary)}</p>
        </div>

        <div class="concept-grid">
          <div class="concept-card">
            <h3>🌱 Mental Model</h3>
            <p>${formatInlineCode(concept.mentalModel)}</p>
          </div>

          <div class="concept-card pitfall-card">
            <h3>🐛 Classic Pitfall</h3>
            <p>${formatInlineCode(concept.pitfall)}</p>
          </div>

          <div class="concept-card full">
            <h3>🪴 Syntax Blueprint</h3>
            <pre class="code-block">${highlightJS(concept.syntax)}</pre>
          </div>

          <div class="concept-card full">
            <h3>🌿 When to Reach For It</h3>
            <ul>
              ${concept.whenToUse.map((item) => `<li>${formatInlineCode(item)}</li>`).join("")}
            </ul>
          </div>

          <div class="concept-card full" id="topic-notes-card"></div>
        </div>

        <div class="concept-cta-row">
          ${
            activeTopicIndex > 0
              ? `<button class="secondary-btn" id="prev-topic-btn" type="button">← Previous Topic</button>`
              : `<button class="secondary-btn" id="back-guide-btn" type="button">← How We Train Together</button>`
          }
          <button class="primary-btn" id="start-drill-btn" type="button">Start Drill 1 (Plant Your Roots) →</button>
        </div>
      </div>
    </div>
  `;

  // Render Owner-Only Personal Notes (CRUD synced to Firebase for Owner; locked for Guests)
  const notesCardEl = workspaceBodyEl.querySelector("#topic-notes-card");
  let editingNoteId = null;

  function renderNotesCard() {
    const cloudSt = cloudSync.getStatus();
    const canEditNotes = !cloudSt.configured || cloudSync.isOwner();
    const topicNotes = state.notes?.[topic.id] || [];

    if (!canEditNotes) {
      notesCardEl.innerHTML = `
        <div class="section-heading-row" style="margin-bottom:8px;">
          <h3>📝 Personal Garden Notes</h3>
          <span class="meta-chip">🔒 Owner Only</span>
        </div>
        <p style="font-size:13px; color:var(--text-muted);">
          Personal notes are private to the Garden Owner and stored in Firebase. Guests can practice every drill and DOM challenge freely without signing in!
        </p>
      `;
      return;
    }

    const editingNote = editingNoteId ? topicNotes.find((n) => n.id === editingNoteId) : null;
    const syncTag = cloudSync.isOwner() ? "☁️ Saved to Firebase" : "🌿 Local Browser (Setup Firebase to Sync)";

    notesCardEl.innerHTML = `
      <div class="section-heading-row" style="margin-bottom:10px;">
        <h3>📝 My Personal Garden Notes (${topicNotes.length})</h3>
        <span class="meta-chip">${syncTag}</span>
      </div>
      <div class="notes-list">
        ${
          topicNotes.length === 0
            ? `<p style="font-size:13px; color:var(--text-muted);">No personal notes for this topic yet. Jot down your own takeaway or tricky edge case below!</p>`
            : topicNotes
                .map(
                  (note) => `
                <article class="note-item">
                  <div class="note-item-head">
                    <strong>${escapeHtml(note.title)}</strong>
                    <div class="note-item-actions">
                      <button class="ghost-btn" data-edit-note="${note.id}" type="button" style="padding:3px 8px;font-size:11.5px;">Edit</button>
                      <button class="ghost-btn danger-outline" data-del-note="${note.id}" type="button" style="padding:3px 8px;font-size:11.5px;">Delete</button>
                    </div>
                  </div>
                  <p>${escapeHtml(note.body)}</p>
                </article>
              `
                )
                .join("")
        }
      </div>
      <form class="note-form" id="topic-note-form">
        <input
          type="text"
          id="note-title-input"
          placeholder="Note title (e.g. 'Why I always pass , 0 in reduce')"
          value="${editingNote ? escapeHtml(editingNote.title) : ""}"
          required
        />
        <textarea
          id="note-body-input"
          rows="2"
          placeholder="Write your own takeaway, mental cue, or gotcha to remember..."
          required
        >${editingNote ? escapeHtml(editingNote.body) : ""}</textarea>
        <div class="note-form-actions">
          ${
            editingNote
              ? `<button class="ghost-btn" id="cancel-edit-note" type="button">Cancel</button>`
              : ""
          }
          <button class="primary-btn" type="submit">${editingNote ? "Save Changes" : "+ Add Note"}</button>
        </div>
      </form>
    `;

    notesCardEl.querySelectorAll("[data-edit-note]").forEach((btn) => {
      btn.addEventListener("click", () => {
        editingNoteId = btn.dataset.editNote;
        renderNotesCard();
      });
    });

    notesCardEl.querySelectorAll("[data-del-note]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!confirm("Delete this personal note?")) return;
        state.notes[topic.id] = (state.notes[topic.id] || []).filter(
          (n) => n.id !== btn.dataset.delNote
        );
        if (editingNoteId === btn.dataset.delNote) editingNoteId = null;
        saveState(state, { immediateCloud: true });
        renderNotesCard();
        showToast("Note deleted.");
      });
    });

    const cancelBtn = notesCardEl.querySelector("#cancel-edit-note");
    if (cancelBtn) {
      cancelBtn.addEventListener("click", () => {
        editingNoteId = null;
        renderNotesCard();
      });
    }

    notesCardEl.querySelector("#topic-note-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const title = notesCardEl.querySelector("#note-title-input").value.trim();
      const body = notesCardEl.querySelector("#note-body-input").value.trim();
      if (!title || !body) return;
      if (!state.notes) state.notes = {};
      if (!state.notes[topic.id]) state.notes[topic.id] = [];

      if (editingNoteId) {
        const target = state.notes[topic.id].find((n) => n.id === editingNoteId);
        if (target) {
          target.title = title;
          target.body = body;
          target.updatedAt = new Date().toISOString();
        }
        editingNoteId = null;
        showToast("Note updated!");
      } else {
        state.notes[topic.id].push({
          id: `note-${Date.now()}`,
          title,
          body,
          updatedAt: new Date().toISOString(),
        });
        showToast("Note planted in your garden!");
      }

      saveState(state, { immediateCloud: true });
      soundEngine.playNoteSave();
      renderNotesCard();
    });
  }

  renderNotesCard();

  workspaceBodyEl.querySelector("#start-drill-btn").addEventListener("click", () => {
    activeStage = 0;
    renderAll();
  });

  const prevBtn = workspaceBodyEl.querySelector("#prev-topic-btn");
  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      activeTopicIndex -= 1;
      activeStage = "concept";
      renderAll();
    });
  }

  const guideBackBtn = workspaceBodyEl.querySelector("#back-guide-btn");
  if (guideBackBtn) {
    guideBackBtn.addEventListener("click", () => {
      viewMode = "guide";
      renderAll();
    });
  }
}

function renderChallengeView(topic, challengeIndex) {
  const challenge = topic.challenges[challengeIndex];
  const record = getChallengeRecord(state, challenge.id);
  const initialCode = record.draft ?? challenge.starterCode;
  const isDom = challenge.type === "dom";
  let activeFileTab = "js";
  let showSolution = false;
  lastTestResults = null;

  workspaceBodyEl.innerHTML = `
    <div class="studio-grid">
      <!-- Left Instructions, Reaction GIF, Checks & Progressive Hints -->
      <section class="instructions-pane">
        <div class="challenge-header">
          <span class="challenge-tag">${isDom ? `${ICONS.evergreen} Live DOM Mini-Challenge` : `${ICONS.seedling} Muscle-Memory Drill`}</span>
          <h2>${escapeHtml(challenge.title)}</h2>
          <p class="challenge-desc">${formatInlineCode(challenge.description)}</p>
        </div>

        <div class="req-box">
          <h3>Requirements</h3>
          <ul class="req-list">
            ${challenge.requirements.map((r) => `<li>${formatInlineCode(r)}</li>`).join("")}
          </ul>
        </div>

        <div id="celebration-slot"></div>

        <div class="tests-box">
          <div class="tests-header">
            <h3>Automated Checks</h3>
            <span class="test-summary" id="test-summary">Not run yet</span>
          </div>
          <div class="test-list" id="test-list">
            ${challenge.tests
              .map(
                (t) => `<div class="test-row"><span>○</span><div>${formatInlineCode(t.name)}</div></div>`
              )
              .join("")}
          </div>
        </div>

        <div class="hints-box" id="hints-box"></div>
      </section>

      <!-- Right Editor + Live Preview / Console -->
      <section class="editor-pane">
        <div class="editor-toolbar">
          <div class="file-tabs" id="file-tabs">
            <button class="file-tab active" data-file="js" type="button">index.js</button>
            ${
              isDom
                ? `<button class="file-tab" data-file="html" type="button">index.html <span class="readonly-pill">ref</span></button>
                   <button class="file-tab" data-file="css" type="button">index.css <span class="readonly-pill">ref</span></button>`
                : ""
            }
          </div>
          <div class="editor-actions">
            <span class="shortcut-hint">Ctrl+Enter</span>
            <button class="ghost-btn" id="reset-code-btn" type="button">Reset</button>
            <button class="ghost-btn" id="teacher-copy-btn" type="button">Copy for Teacher</button>
            <button class="primary-btn" id="run-btn" type="button">▶ Run &amp; Test</button>
          </div>
        </div>

        <div class="editor-split">
          <div class="code-surface-wrap" id="editor-mount"></div>

          <div class="output-dock ${isDom ? "" : "console-only"}">
            <div class="output-tabs">
              <div class="output-tab-group">
                ${
                  isDom
                    ? `<button class="output-tab active" data-out="preview" type="button">Live Preview</button>`
                    : ""
                }
                <button class="output-tab ${isDom ? "" : "active"}" data-out="console" type="button">Console <span id="console-badge"></span></button>
              </div>
              <span class="shortcut-hint">${isDom ? "Interactive DOM sandbox" : "Isolated JS runner"}</span>
            </div>
            <div class="output-content">
              ${
                isDom
                  ? `<iframe class="preview-iframe" id="preview-iframe" title="Live DOM Preview"></iframe>`
                  : ""
              }
              <div class="console-panel" id="console-panel" style="${isDom ? "display:none" : ""}">
                <div class="console-line system">Click "Run & Test" (or press Ctrl+Enter) to execute your code.</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  `;

  const editorMountEl = workspaceBodyEl.querySelector("#editor-mount");
  const previewIframe = workspaceBodyEl.querySelector("#preview-iframe");
  const consolePanelEl = workspaceBodyEl.querySelector("#console-panel");
  const consoleBadgeEl = workspaceBodyEl.querySelector("#console-badge");
  const testListEl = workspaceBodyEl.querySelector("#test-list");
  const testSummaryEl = workspaceBodyEl.querySelector("#test-summary");
  const celebrationSlotEl = workspaceBodyEl.querySelector("#celebration-slot");
  const hintsBoxEl = workspaceBodyEl.querySelector("#hints-box");

  let editorApi = null;
  let currentJsCode = initialCode;

  function renderFileArea() {
    if (activeFileTab === "js") {
      editorApi = mountCodeEditor(editorMountEl, {
        initialCode: currentJsCode,
        onChange: (val) => {
          currentJsCode = val;
          record.draft = val;
          saveState(state);
        },
        onRun: () => executeTests(),
      });
    } else if (activeFileTab === "html") {
      editorMountEl.innerHTML = `<pre class="readonly-viewer">${escapeHtml(challenge.html)}</pre>`;
    } else if (activeFileTab === "css") {
      editorMountEl.innerHTML = `<pre class="readonly-viewer">${escapeHtml(challenge.css)}</pre>`;
    }
  }

  function renderHints() {
    const revealed = record.hintsRevealed || 0;
    const labels = ["Hint 1 — Gentle Nudge", "Hint 2 — Pseudocode Plan", "Hint 3 — Fill-in-the-Blanks"];
    const shownCards = challenge.hints
      .slice(0, revealed)
      .map(
        (h, i) => `
        <div class="hint-card">
          <div class="hint-level">${labels[i] || `Hint ${i + 1}`}</div>
          <p class="hint-body">${formatInlineCode(h)}</p>
        </div>
      `
      )
      .join("");

    const canRevealMore = revealed < challenge.hints.length;
    const nextHintBtn = canRevealMore
      ? `<button class="secondary-btn" id="reveal-hint-btn" type="button">Reveal Hint ${revealed + 1} of ${challenge.hints.length}</button>`
      : "";

    const solutionBtn =
      !canRevealMore && !showSolution
        ? `<button class="ghost-btn" id="reveal-solution-btn" type="button">Peek Reference Solution</button>`
        : "";

    const solutionBlock = showSolution
      ? `<div class="hint-card" style="border-left-color: var(--forest);">
           <div class="hint-level" style="color: var(--evergreen-fg);">Reference Solution (Try re-typing from memory!)</div>
           <pre class="code-block" style="margin-top:6px;">${highlightJS(challenge.solution)}</pre>
         </div>`
      : "";

    const duckHeader =
      revealed > 0
        ? `<div style="display:flex; align-items:center; gap:10px; margin-bottom:10px;">
             <img src="/assets/gifs/duck-detective.gif" alt="Detective Duck" style="width:46px;height:46px;border-radius:10px;border:1px solid var(--border);object-fit:cover;background:#faf8f3;" />
             <span style="font-size:12px; color:var(--text-muted);">Detective Duck is on the case! Read the clue carefully and type the code yourself.</span>
           </div>`
        : "";

    hintsBoxEl.innerHTML = `
      <div class="hints-header">
        <h3>🦆 Progressive Hints (${revealed}/${challenge.hints.length})</h3>
        <span class="hint-warning">${
          revealed === 0 ? "0 hints = 🌲 Evergreen" : "Hints used → 🌿 Budding (retry later for Evergreen!)"
        }</span>
      </div>
      ${duckHeader}
      ${shownCards}
      ${solutionBlock}
      <div class="hint-actions">
        ${nextHintBtn}
        ${solutionBtn}
      </div>
    `;

    const revealBtn = hintsBoxEl.querySelector("#reveal-hint-btn");
    if (revealBtn) {
      revealBtn.addEventListener("click", () => {
        record.hintsRevealed = Math.min(challenge.hints.length, revealed + 1);
        saveState(state);
        soundEngine.playHint();
        renderHints();
      });
    }

    const solBtn = hintsBoxEl.querySelector("#reveal-solution-btn");
    if (solBtn) {
      solBtn.addEventListener("click", () => {
        showSolution = true;
        renderHints();
      });
    }
  }

  function advanceNext() {
    if (challengeIndex < topic.challenges.length - 1) {
      activeStage = challengeIndex + 1;
    } else if (activeTopicIndex < activeModule.topics.length - 1) {
      activeTopicIndex += 1;
      activeStage = "concept";
    } else {
      viewMode = "super";
      activeSuperIndex = 0;
    }
    renderAll();
  }

  async function executeTests() {
    if (activeFileTab === "js" && editorApi) {
      currentJsCode = editorApi.getValue();
    }
    const outcome = await runChallengeInIframe({
      challenge,
      userCode: currentJsCode,
      previewIframe,
    });
    lastTestResults = outcome.results;

    const passCount = outcome.results.filter((r) => r.passed).length;
    testSummaryEl.textContent = `${passCount}/${outcome.results.length} passed`;
    testSummaryEl.className = `test-summary ${outcome.allPassed ? "pass" : "fail"}`;

    testListEl.innerHTML = outcome.results
      .map(
        (r) => `
        <div class="test-row ${r.passed ? "pass" : "fail"}">
          <span>${r.passed ? "✅" : "❌"}</span>
          <div>
            <div>${formatInlineCode(r.name)}</div>
            ${r.detail ? `<span class="test-detail">${escapeHtml(r.detail)}</span>` : ""}
          </div>
        </div>
      `
      )
      .join("");

    consoleBadgeEl.textContent = outcome.logs.length > 0 ? `(${outcome.logs.length})` : "";
    consolePanelEl.innerHTML =
      outcome.logs.length === 0
        ? `<div class="console-line system">(No console output)</div>`
        : outcome.logs
            .map(
              (l) => `<div class="console-line ${l.level}">${escapeHtml(l.text)}</div>`
            )
            .join("");

    if (outcome.runtimeError && isDom) {
      switchOutputTab("console");
    }

    if (outcome.allPassed) {
      markChallengeSolved(state, challenge.id, record.hintsRevealed || 0);
      updateStatsUI();
      renderSidebarNav();
      renderTopbar();

      const isEvergreen = state.challenges[challenge.id].status === "gold";
      soundEngine.playSuccess(isEvergreen);
      showToast(
        isEvergreen
          ? "🌲 Evergreen Mastery! Solved with zero hints!"
          : "🌿 Budding Solve! Re-plant anytime with 0 hints for Evergreen."
      );

      celebrationSlotEl.innerHTML = `
        <div class="reaction-banner">
          <img class="reaction-gif" src="/assets/gifs/celebrate-plant.gif" alt="Celebrating Plant" />
          <div class="reaction-copy">
            <h4>${isEvergreen ? "🌲 Evergreen Mastery Unlocked!" : "🌿 Budding Growth Achieved!"}</h4>
            <p>${
              isEvergreen
                ? "Zero hints used — that syntax is taking deep roots in your muscle memory!"
                : "Nice job! To cement true muscle memory, re-plant this challenge and solve it with 0 hints."
            }</p>
            <div class="reaction-actions">
              <button class="primary-btn success-btn" id="next-stage-btn" type="button">Next Step →</button>
              ${
                !isEvergreen
                  ? `<button class="secondary-btn" id="retry-gold-btn" type="button">Re-plant for Evergreen 🌲</button>`
                  : ""
              }
            </div>
          </div>
        </div>
      `;

      celebrationSlotEl.querySelector("#next-stage-btn").addEventListener("click", advanceNext);
      const retryBtn = celebrationSlotEl.querySelector("#retry-gold-btn");
      if (retryBtn) {
        retryBtn.addEventListener("click", () => {
          resetChallengeForGold(state, challenge.id);
          renderAll();
          showToast("Fresh soil! Solve with 0 hints to earn Evergreen 🌲");
        });
      }
    } else {
      soundEngine.playFail();
      celebrationSlotEl.innerHTML = `
        <div class="reaction-banner debug-mood">
          <img class="reaction-gif" src="/assets/gifs/debug-frog.gif" alt="Debugging Frog" />
          <div class="reaction-copy">
            <h4>🐸 Bug Sighting — Keep Going!</h4>
            <p>${passCount}/${outcome.results.length} checks passed. Inspect the red check below, check Console logs, or reveal Hint 1 if stuck!</p>
          </div>
        </div>
      `;
    }
  }

  function switchOutputTab(tab) {
    workspaceBodyEl.querySelectorAll(".output-tab").forEach((b) => {
      b.classList.toggle("active", b.dataset.out === tab);
    });
    if (previewIframe) {
      previewIframe.style.display = tab === "preview" ? "block" : "none";
    }
    consolePanelEl.style.display = tab === "console" ? "block" : "none";
  }

  workspaceBodyEl.querySelectorAll(".file-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFileTab = btn.dataset.file;
      workspaceBodyEl.querySelectorAll(".file-tab").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderFileArea();
    });
  });

  workspaceBodyEl.querySelectorAll(".output-tab").forEach((btn) => {
    btn.addEventListener("click", () => switchOutputTab(btn.dataset.out));
  });

  workspaceBodyEl.querySelector("#run-btn").addEventListener("click", executeTests);
  workspaceBodyEl.querySelector("#reset-code-btn").addEventListener("click", () => {
    currentJsCode = challenge.starterCode;
    record.draft = null;
    saveState(state);
    activeFileTab = "js";
    workspaceBodyEl.querySelectorAll(".file-tab").forEach((b) => {
      b.classList.toggle("active", b.dataset.file === "js");
    });
    renderFileArea();
    showToast("Code reset to starter template.");
  });
  workspaceBodyEl.querySelector("#teacher-copy-btn").addEventListener("click", () => {
    copyForTeacher(challenge, currentJsCode, lastTestResults);
  });

  renderFileArea();
  renderHints();

  if (isDom) {
    runChallengeInIframe({ challenge, userCode: currentJsCode, previewIframe });
  }
}

function renderSuperChallengeView(sc) {
  if (!state.superChecklists[sc.id]) state.superChecklists[sc.id] = {};
  const checkedMap = state.superChecklists[sc.id];

  workspaceBodyEl.innerHTML = `
    <div class="super-scroll">
      <div class="super-container">
        <div class="super-header-card">
          <span class="growth-pill evergreen">${ICONS.treeBoss} ${escapeHtml(sc.number)} • Standalone IDE Project</span>
          <h2>${escapeHtml(sc.title)}</h2>
          <p class="concept-summary">${formatInlineCode(sc.summary)}</p>
          <div style="margin-top:10px; font-size:13px; color: var(--evergreen-fg);">
            <strong>Concepts Combined:</strong> ${escapeHtml(sc.covers)}
          </div>
          <div class="path-pill">📁 Folder: ${escapeHtml(sc.folderPath)}/  (Open TASK.md &amp; index.js in your IDE)</div>
        </div>

        <div class="super-split">
          <div style="display:flex; flex-direction:column; gap:16px;">
            <div class="concept-card">
              <h3>✅ Build Checklist</h3>
              <div>
                ${sc.checklist
                  .map(
                    (item, idx) => `
                  <label class="checklist-item">
                    <input type="checkbox" data-check-idx="${idx}" ${checkedMap[idx] ? "checked" : ""} />
                    <span>${formatInlineCode(item)}</span>
                  </label>
                `
                  )
                  .join("")}
              </div>
            </div>

            <div class="hints-box" id="super-hints-box"></div>
          </div>

          <div class="super-preview-card">
            <div class="super-preview-bar">
              <strong>Live Local Preview</strong>
              <div style="display:flex; gap:8px;">
                <button class="secondary-btn" id="reload-super-btn" type="button">↻ Reload Preview</button>
                <a class="primary-btn" href="${sc.previewUrl}" target="_blank" rel="noopener" style="text-decoration:none;">Open in Tab ↗</a>
              </div>
            </div>
            <iframe class="super-iframe" id="super-iframe" src="${sc.previewUrl}" title="${escapeHtml(sc.title)}"></iframe>
          </div>
        </div>
      </div>
    </div>
  `;

  workspaceBodyEl.querySelectorAll("[data-check-idx]").forEach((cb) => {
    cb.addEventListener("change", () => {
      checkedMap[cb.dataset.checkIdx] = cb.checked;
      saveState(state);
      renderSidebarNav();
      renderTopbar();
    });
  });

  workspaceBodyEl.querySelector("#reload-super-btn").addEventListener("click", () => {
    const iframe = workspaceBodyEl.querySelector("#super-iframe");
    iframe.src = `${sc.previewUrl}?t=${Date.now()}`;
    showToast("Reloaded live preview from your local files!");
  });

  function renderSuperHints() {
    const count = state.superHints[sc.id] || 0;
    const box = workspaceBodyEl.querySelector("#super-hints-box");
    const cards = sc.hints
      .slice(0, count)
      .map(
        (h, i) => `
        <div class="hint-card">
          <div class="hint-level">Coach Hint ${i + 1}</div>
          <p class="hint-body">${formatInlineCode(h)}</p>
        </div>
      `
      )
      .join("");

    box.innerHTML = `
      <div class="hints-header">
        <h3>🦆 Coach Hints (${count}/${sc.hints.length})</h3>
        <span class="hint-warning">Try coding first!</span>
      </div>
      ${cards}
      ${
        count < sc.hints.length
          ? `<button class="secondary-btn" id="reveal-super-hint" type="button">Reveal Hint ${count + 1}</button>`
          : `<span class="hint-warning">Still stuck? Paste your code in chat and I'll guide you step-by-step!</span>`
      }
    `;
    const btn = box.querySelector("#reveal-super-hint");
    if (btn) {
      btn.addEventListener("click", () => {
        state.superHints[sc.id] = count + 1;
        saveState(state);
        renderSuperHints();
      });
    }
  }
  renderSuperHints();
}

function renderAll() {
  renderModuleSelector();
  updateStatsUI();
  renderSidebarNav();
  renderTopbar();

  if (viewMode === "guide") {
    renderGuideView({
      rootEl: workspaceBodyEl,
      onStartTopic1: () => {
        viewMode = "topic";
        activeTopicIndex = 0;
        activeStage = "concept";
        renderAll();
      },
      onOpenArena: () => {
        viewMode = "arena";
        renderAll();
      },
      onOpenBoss1: () => {
        viewMode = "super";
        activeSuperIndex = 0;
        renderAll();
      },
    });
    return;
  }

  if (viewMode === "arena") {
    renderArenaView({
      rootEl: workspaceBodyEl,
      moduleData: activeModule,
      state,
      onProgressUpdated: () => {
        updateStatsUI();
        renderSidebarNav();
        renderTopbar();
      },
      showToast,
      copyForTeacher,
    });
    return;
  }

  if (viewMode === "super") {
    renderSuperChallengeView(activeModule.superChallenges[activeSuperIndex]);
    return;
  }

  const topic = activeModule.topics[activeTopicIndex];
  if (activeStage === "concept") {
    renderConceptView(topic);
  } else {
    renderChallengeView(topic, activeStage);
  }
}

// Global Controls
moduleSelectEl.addEventListener("change", (e) => {
  activeModule = getModuleById(e.target.value);
  viewMode = "topic";
  activeTopicIndex = 0;
  activeStage = "concept";
  renderAll();
});

openGuideBtn.addEventListener("click", () => {
  viewMode = "guide";
  sidebarEl.classList.remove("open");
  renderAll();
});

openArenaBtn.addEventListener("click", () => {
  viewMode = "arena";
  sidebarEl.classList.remove("open");
  renderAll();
});

mobileMenuBtn.addEventListener("click", () => {
  sidebarEl.classList.toggle("open");
});

document.getElementById("export-progress-btn").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "loopcraft-garden-backup.json";
  a.click();
  URL.revokeObjectURL(url);
  showToast("Garden Data backup downloaded!");
});

document.getElementById("reset-all-btn").addEventListener("click", async () => {
  const isOwner = cloudSync.isOwner();
  const msg = isOwner
    ? "Reset all Evergreen badges, notes, drafts, and streaks BOTH locally AND in Firebase? This cannot be undone."
    : "Reset your local practice progress in this browser? (Guest sessions never touch Firebase.)";
  if (confirm(msg)) {
    const fresh = clearAllProgress();
    Object.assign(state, fresh);
    if (isOwner) {
      await cloudSync.deleteCloudData();
    }
    renderAll();
    showToast(isOwner ? "Local & Firebase garden reset." : "Local practice progress reset.");
  }
});

updateCloudButtonUI(cloudSync.getStatus());
cloudSync.init();
renderAll();
