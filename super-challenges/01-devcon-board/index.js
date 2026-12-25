// SUPER CHALLENGE 1 — Read TASK.md for full requirements!
// Step 1: Import speakersArr, eventMetaObj, placeholderSpeakerObj from "./data/speakers.js"

const metaBarEl = document.getElementById("meta-bar");
const speakerGridEl = document.getElementById("speaker-grid");
const savedCountEl = document.getElementById("saved-count");

let savedIds = [];

// Step 2: Render eventMetaObj into metaBarEl using a for...in loop

// Step 3: Write buildTopicTagsHtml(topics) using a for...of loop

// Step 4: Write renderSpeakers(list = [placeholderSpeakerObj]) using .map() + .join("")
//         and wire all .bookmark-btn clicks using .forEach() and savedIds.includes(id)

// Temporary starter message (replace once you implement the steps above!)
speakerGridEl.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:#64748b;">
  Open <code>super-challenges/01-devcon-board/TASK.md</code> and edit <code>index.js</code> to render the DevCon Speaker Board!
</p>`;
