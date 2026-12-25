import { mountCodeEditor } from "./editor.js";
import { runChallengeInIframe } from "./runner.js";
import { markChallengeSolved, saveState } from "./storage.js";
import { ICONS } from "./icons.js";
import { soundEngine } from "./sound.js";

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function formatInlineCode(text) {
  return escapeHtml(text).replace(/`([^`]+)`/g, "<code>$1</code>");
}

const ARENA_FAIL_QUIPS = [
  "Close! Debug Frog spotted a sneaky bug — read the red check below.",
  "Not quite yet! No Google needed — inspect your console output and try again.",
  "Almost there! Muscle memory grows every time you debug it yourself.",
];

/**
 * Muscle Memory Arena:
 * Shuffled, zero-hint drills from across the active module to cement syntax recall.
 */
export function renderArenaView({
  rootEl,
  moduleData,
  state,
  onProgressUpdated,
  showToast,
  copyForTeacher,
}) {
  const allDrills = moduleData.topics.flatMap((topic) =>
    topic.challenges
      .filter((c) => c.type === "drill")
      .map((c) => ({ ...c, topicNumber: topic.number, topicTitle: topic.title }))
  );

  let mode = "all"; // 'all' | 'review'
  let currentDrill = null;
  let editorApi = null;

  function pickNextDrill(excludeId = null) {
    let pool = allDrills;
    if (mode === "review") {
      const reviewPool = allDrills.filter(
        (d) => state.challenges[d.id]?.status !== "gold"
      );
      if (reviewPool.length > 0) pool = reviewPool;
    }
    const candidates = pool.filter((d) => d.id !== excludeId);
    const list = candidates.length > 0 ? candidates : pool;
    return list[Math.floor(Math.random() * list.length)];
  }

  function render() {
    if (!currentDrill) currentDrill = pickNextDrill();

    rootEl.innerHTML = `
      <div class="arena-banner">
        <div class="arena-title-row">
          <img class="arena-gif-thumb" src="/assets/gifs/coffee-sprout.gif" alt="Coffee Sprout" />
          <div>
            <strong style="font-family: var(--font-serif); font-size: 16px;">Muscle Memory Arena</strong>
            <div style="color: var(--text-muted); font-size: 12.5px;">
              Zero hints allowed — type from memory to cultivate Evergreen mastery &amp; grow your streak.
            </div>
          </div>
        </div>
        <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
          <select id="arena-mode" style="background: var(--bg-panel); color: var(--text-main); border: 1px solid var(--border); border-radius: 9px; padding: 6px 10px; font-size: 12px; font-weight:600;">
            <option value="all" ${mode === "all" ? "selected" : ""}>All 15 Garden Topics</option>
            <option value="review" ${mode === "review" ? "selected" : ""}>Needs Evergreen Only</option>
          </select>
          <span class="growth-pill evergreen">${ICONS.evergreen} Streak: ${state.arenaStreak} (Best: ${state.bestArenaStreak})</span>
          <button class="secondary-btn" id="arena-skip-btn" type="button">Next Random Drill ↻</button>
        </div>
      </div>

      <div class="studio-grid">
        <section class="instructions-pane">
          <div class="challenge-header">
            <span class="challenge-tag">${ICONS.seedling} Topic ${currentDrill.topicNumber}: ${escapeHtml(currentDrill.topicTitle)}</span>
            <h2>${escapeHtml(currentDrill.title)}</h2>
            <p class="challenge-desc">${formatInlineCode(currentDrill.description)}</p>
          </div>

          <div class="req-box">
            <h3>Requirements</h3>
            <ul class="req-list">
              ${currentDrill.requirements.map((r) => `<li>${formatInlineCode(r)}</li>`).join("")}
            </ul>
          </div>

          <div id="arena-reaction-slot"></div>

          <div class="tests-box">
            <div class="tests-header">
              <h3>Arena Check</h3>
              <span class="test-summary" id="arena-test-summary">Ready</span>
            </div>
            <div class="test-list" id="arena-test-list">
              <div class="test-row">Click <strong>Run Check</strong> or press <code>Ctrl+Enter</code>.</div>
            </div>
          </div>
        </section>

        <section class="editor-pane">
          <div class="editor-toolbar">
            <div class="file-tabs">
              <span class="file-tab active">arena-drill.js</span>
            </div>
            <div class="editor-actions">
              <span class="shortcut-hint">Ctrl+Enter to run</span>
              <button class="ghost-btn" id="arena-reset-btn" type="button">Reset</button>
              <button class="ghost-btn" id="arena-teacher-btn" type="button">Copy for Teacher</button>
              <button class="primary-btn" id="arena-run-btn" type="button">▶ Run Check</button>
            </div>
          </div>
          <div class="editor-split">
            <div class="code-surface-wrap" id="arena-editor-mount"></div>
            <div class="output-dock console-only">
              <div class="output-tabs">
                <div class="output-tab-group">
                  <span class="output-tab active">Console</span>
                </div>
              </div>
              <div class="output-content">
                <div class="console-panel" id="arena-console">
                  <div class="console-line system">Console output appears here when you run your code.</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    `;

    const editorMount = rootEl.querySelector("#arena-editor-mount");
    const runCheck = async () => {
      const code = editorApi.getValue();
      const outcome = await runChallengeInIframe({
        challenge: currentDrill,
        userCode: code,
        previewIframe: null,
      });

      const listEl = rootEl.querySelector("#arena-test-list");
      const summaryEl = rootEl.querySelector("#arena-test-summary");
      const consoleEl = rootEl.querySelector("#arena-console");
      const reactionSlot = rootEl.querySelector("#arena-reaction-slot");

      const passCount = outcome.results.filter((r) => r.passed).length;
      summaryEl.textContent = `${passCount}/${outcome.results.length} passed`;
      summaryEl.className = `test-summary ${outcome.allPassed ? "pass" : "fail"}`;

      listEl.innerHTML = outcome.results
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

      consoleEl.innerHTML =
        outcome.logs.length === 0
          ? `<div class="console-line system">(No console output)</div>`
          : outcome.logs
              .map(
                (l) => `<div class="console-line ${l.level}">${escapeHtml(l.text)}</div>`
              )
              .join("");

      if (outcome.allPassed) {
        markChallengeSolved(state, currentDrill.id, 0);
        state.arenaStreak += 1;
        if (state.arenaStreak > state.bestArenaStreak) {
          state.bestArenaStreak = state.arenaStreak;
        }
        saveState(state, { immediateCloud: true });
        onProgressUpdated();
        soundEngine.playSuccess(true);
        showToast("🌲 Pure Evergreen muscle memory! Streak increased!");
        reactionSlot.innerHTML = `
          <div class="reaction-banner">
            <img class="reaction-gif" src="/assets/gifs/celebrate-plant.gif" alt="Celebrating Plant" />
            <div class="reaction-copy">
              <h4>🌲 Evergreen Victory! Zero Hints!</h4>
              <p>Your Arena streak is now <strong>${state.arenaStreak}</strong>. That syntax is sticking!</p>
              <div class="reaction-actions">
                <button class="primary-btn success-btn" id="arena-next-after-win" type="button">Load Next Drill →</button>
              </div>
            </div>
          </div>
        `;
        reactionSlot.querySelector("#arena-next-after-win").addEventListener("click", () => {
          currentDrill = pickNextDrill(currentDrill.id);
          render();
        });
      } else {
        soundEngine.playFail();
        const quip = ARENA_FAIL_QUIPS[Math.floor(Math.random() * ARENA_FAIL_QUIPS.length)];
        reactionSlot.innerHTML = `
          <div class="reaction-banner debug-mood">
            <img class="reaction-gif" src="/assets/gifs/debug-frog.gif" alt="Debugging Frog" />
            <div class="reaction-copy">
              <h4>🐸 Debugging Moment!</h4>
              <p>${escapeHtml(quip)}</p>
            </div>
          </div>
        `;
      }
    };

    editorApi = mountCodeEditor(editorMount, {
      initialCode: currentDrill.starterCode,
      onRun: runCheck,
    });

    rootEl.querySelector("#arena-run-btn").addEventListener("click", runCheck);
    rootEl.querySelector("#arena-reset-btn").addEventListener("click", () => {
      editorApi.setValue(currentDrill.starterCode);
    });
    rootEl.querySelector("#arena-skip-btn").addEventListener("click", () => {
      currentDrill = pickNextDrill(currentDrill.id);
      render();
    });
    rootEl.querySelector("#arena-mode").addEventListener("change", (e) => {
      mode = e.target.value;
      currentDrill = pickNextDrill();
      render();
    });
    rootEl.querySelector("#arena-teacher-btn").addEventListener("click", () => {
      copyForTeacher(currentDrill, editorApi.getValue());
    });
  }

  render();
}
