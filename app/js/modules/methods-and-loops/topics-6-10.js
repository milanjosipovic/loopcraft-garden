export const topics6To10 = [
  // =========================================================================
  // TOPIC 6: .join() method
  // =========================================================================
  {
    id: "join",
    number: 6,
    title: ".join() method",
    tagline: "Glue an array of strings into one single string with any separator you pick.",
    concept: {
      summary:
        "`.join(separator)` turns an array into a single string, inserting `separator` between every pair of items. Passing `\"\"` (empty string) glues items tightly together — which is why `.map(...).join(\"\")` is the #1 pattern for rendering HTML in vanilla JS!",
      mentalModel:
        "Think: 'Array → String glue.' If you forget the argument (`arr.join()`), JavaScript defaults to a comma `\",\"`!",
      whenToUse: [
        "Right after `.map()` when rendering HTML cards into `element.innerHTML` (`.join(\"\")`).",
        "Formatting breadcrumbs (`['Home', 'Shop', 'Shoes'].join(' / ')`), CSV rows, or readable summaries (`tags.join(' • ')`).",
      ],
      syntax: `const crumbs = ["Home", "Courses", "JavaScript"]
console.log(crumbs.join(" / ")) // "Home / Courses / JavaScript"

const html = ["<li>A</li>", "<li>B</li>"].join("")
// "<li>A</li><li>B</li>" (no stray comma!)`,
      pitfall:
        "Assigning an array directly to `innerHTML` calls `.toString()` behind the scenes, which inserts ugly commas `,` between every HTML card! Always finish `.map()` with `.join(\"\")`.",
    },
    challenges: [
      {
        id: "t6-drill-1",
        type: "drill",
        label: "Drill 1",
        title: "Build a Navigation Breadcrumb",
        description:
          "Write `buildBreadcrumb(segments)` using `.join()` to combine an array of route names with `\" / \"`.",
        requirements: [
          "Use `.join(\" / \")` on `segments`.",
          "Return the resulting string.",
        ],
        starterCode: `function buildBreadcrumb(segments) {
  // Glue segments together with " / "
  
}

console.log(buildBreadcrumb(["Home", "Learn", "Loops"]))
// Expected: "Home / Learn / Loops"
`,
        hints: [
          "Pass the exact string `\" / \"` (with spaces around the slash) to `.join()`.",
          "Return `segments.join(\" / \")`.",
          `function buildBreadcrumb(segments) {\n  return segments.join("___")\n}`,
        ],
        solution: `function buildBreadcrumb(segments) {
  return segments.join(" / ")
}`,
        tests: [
          {
            name: "Uses `.join()`",
            run: ({ cleanCode }) =>
              cleanCode.includes(".join(") || "Use `.join()`.",
          },
          {
            name: "Joins ['Home', 'Learn', 'Loops'] → 'Home / Learn / Loops'",
            run: ({ getVar }) => {
              const got = getVar("buildBreadcrumb")(["Home", "Learn", "Loops"]);
              return got === "Home / Learn / Loops" || `Expected 'Home / Learn / Loops', got ${JSON.stringify(got)}`;
            },
          },
          {
            name: "Handles a single segment ['Dashboard'] → 'Dashboard'",
            run: ({ getVar }) => {
              const got = getVar("buildBreadcrumb")(["Dashboard"]);
              return got === "Dashboard" || `Expected 'Dashboard', got ${JSON.stringify(got)}`;
            },
          },
        ],
      },
      {
        id: "t6-drill-2",
        type: "drill",
        label: "Drill 2",
        title: "Build Clean HTML Tag Chips (No Commas!)",
        description:
          "Write `buildTagListHtml(tags)` by chaining `.map()` and `.join(\"\")` to return `<span class=\"tag\">#TAG</span>` elements concatenated with zero commas.",
        requirements: [
          "Chain `.map()` and `.join(\"\")`.",
          "Wrap each tag in `<span class=\"tag\">#${tag}</span>`.",
        ],
        starterCode: `function buildTagListHtml(tags) {
  // Combine .map() and .join("") to return clean HTML
  
}

console.log(buildTagListHtml(["js", "dom"]))
// Expected: '<span class="tag">#js</span><span class="tag">#dom</span>'
`,
        hints: [
          "First `.map()` each `tag` to `` `<span class=\"tag\">#${tag}</span>` ``.",
          "Then immediately chain `.join(\"\")` so there are no commas between spans.",
          `function buildTagListHtml(tags) {\n  return tags.map((tag) => \`<span class="tag">#\${___}</span>\`).join("___")\n}`,
        ],
        solution: `function buildTagListHtml(tags) {
  return tags.map((tag) => \`<span class="tag">#\${tag}</span>\`).join("")
}`,
        tests: [
          {
            name: "Uses both `.map()` and `.join()`",
            run: ({ cleanCode }) =>
              (cleanCode.includes(".map(") && cleanCode.includes(".join(")) ||
              "Chain `.map()` and `.join(\"\")`.",
          },
          {
            name: "Produces exact HTML with no commas",
            run: ({ getVar }) => {
              const got = getVar("buildTagListHtml")(["js", "dom"]);
              const expected = '<span class="tag">#js</span><span class="tag">#dom</span>';
              return got === expected || `Expected ${expected}, got ${JSON.stringify(got)}`;
            },
          },
        ],
      },
      {
        id: "t6-dom",
        type: "dom",
        label: "DOM Challenge",
        title: "Recipe Card Ingredients & Diet Line",
        description:
          "Render the `ingredients` array into `#ingredients-list` using `.map()` + `.join(\"\")` (no commas!) and render `dietTags` into `#diet-summary` separated by `\" • \"` using `.join()`.",
        requirements: [
          "Use `.map()` + `.join(\"\")` to render `<li>` elements inside `#ingredients-list`.",
          "Use `dietTags.join(\" • \")` to populate `#diet-summary`.",
        ],
        html: `<article class="recipe-card">
  <h2>🥑 Avocado Smash Toast</h2>
  <p id="diet-summary" class="diet-line"></p>
  <h3>Ingredients</h3>
  <ul id="ingredients-list" class="ing-list"></ul>
</article>`,
        css: `body { background: #0f172a; color: #f8fafc; padding: 20px; }
.recipe-card { max-width: 420px; margin: 0 auto; background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 22px; }
h2 { margin: 0 0 6px; font-size: 20px; }
.diet-line { margin: 0 0 16px; font-size: 12.5px; font-weight: 600; color: #34d399; }
h3 { margin: 0 0 10px; font-size: 13px; text-transform: uppercase; letter-spacing: 0.08em; color: #94a3b8; }
.ing-list { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 8px; }
.ing-list li { background: #0f172a; border: 1px solid #334155; padding: 10px 12px; border-radius: 8px; font-size: 13.5px; }`,
        starterCode: `const ingredients = [
  "2 slices sourdough bread",
  "1 ripe avocado",
  "Pinch of chili flakes",
  "Squeeze of fresh lemon"
]
const dietTags = ["Vegan", "10 Mins", "High Fiber"]

const listEl = document.getElementById("ingredients-list")
const dietEl = document.getElementById("diet-summary")

// 1. Set dietEl.textContent using dietTags.join(" • ")
// 2. Set listEl.innerHTML using ingredients.map(...) and .join("")
`,
        hints: [
          "Set `dietEl.textContent = dietTags.join(\" • \")`.",
          "Map each ingredient string to `<li>${item}</li>` and chain `.join(\"\")`.",
          `dietEl.textContent = dietTags.join(" • ")\nlistEl.innerHTML = ingredients.map((item) => \`<li>\${___}</li>\`).join("___")`,
        ],
        solution: `const ingredients = [
  "2 slices sourdough bread",
  "1 ripe avocado",
  "Pinch of chili flakes",
  "Squeeze of fresh lemon"
]
const dietTags = ["Vegan", "10 Mins", "High Fiber"]

const listEl = document.getElementById("ingredients-list")
const dietEl = document.getElementById("diet-summary")

dietEl.textContent = dietTags.join(" • ")
listEl.innerHTML = ingredients.map((item) => \`<li>\${item}</li>\`).join("")`,
        tests: [
          {
            name: "Uses `.join()`",
            run: ({ cleanCode }) =>
              cleanCode.includes(".join(") || "Use `.join()` for both the summary and HTML.",
          },
          {
            name: "Sets `#diet-summary` to 'Vegan • 10 Mins • High Fiber'",
            run: ({ doc }) => {
              const txt = doc.getElementById("diet-summary").textContent.trim();
              return txt === "Vegan • 10 Mins • High Fiber" || `Expected 'Vegan • 10 Mins • High Fiber', got '${txt}'.`;
            },
          },
          {
            name: "Renders 4 `<li>` elements with zero stray commas",
            run: ({ doc }) => {
              const list = doc.getElementById("ingredients-list");
              const items = list.querySelectorAll("li");
              if (items.length !== 4) return `Expected 4 <li> elements, found ${items.length}.`;
              if (list.innerHTML.includes("</li>,")) return "Found stray comma between <li> elements! Use `.join(\"\")`.";
              return true;
            },
          },
        ],
      },
    ],
  },

  // =========================================================================
  // TOPIC 7: .map() vs .forEach()
  // =========================================================================
  {
    id: "map-vs-foreach",
    number: 7,
    title: ".map() vs .forEach()",
    tagline: "Know instinctively when to transform data (.map) vs trigger side effects (.forEach).",
    concept: {
      summary:
        "This is one of the most important distinctions in JavaScript! `.map()` **returns a new array** and is chainable (`.map().join()`). `.forEach()` **returns `undefined`** and is for side effects (attaching event listeners, updating DOM nodes, logging).",
      mentalModel:
        "Ask one question: 'Do I want a NEW array back?' YES → `.map()`. NO (I just want to DO something with each item) → `.forEach()`.",
      whenToUse: [
        "`.map()` → Transforming data into new values or HTML strings; chaining with `.filter()`, `.join()`, or `.reduce()`.",
        "`.forEach()` → Wiring `addEventListener` on a NodeList, toggling classes, or calling a logger/callback for each element.",
      ],
      syntax: `// .map() RETURNS a new array (chainable!)
const html = items.map(item => \`<button class="pill">\${item}</button>\`).join("")
container.innerHTML = html

// .forEach() DOES a side effect (returns undefined)
container.querySelectorAll(".pill").forEach(btn => {
  btn.addEventListener("click", () => btn.classList.toggle("active"))
})`,
      pitfall:
        "Writing `const doubled = nums.forEach(n => n * 2)` sets `doubled` to `undefined`! And using `.map()` solely to call `console.log()` wastes memory creating an array of `undefined`s.",
    },
    challenges: [
      {
        id: "t7-drill-1",
        type: "drill",
        label: "Drill 1",
        title: "Fix the Broken .forEach() Return Bug",
        description:
          "Someone tried to double an array of numbers using `.forEach()`, so `doubleNumbers([2, 5, 9])` currently returns `undefined`! Fix it to use `.map()` cleanly.",
        requirements: [
          "Replace `.forEach()` with `.map()`.",
          "Return the new doubled array.",
        ],
        starterCode: `function doubleNumbers(nums) {
  // BUG: .forEach() always returns undefined! Fix this using .map()
  return nums.forEach((n) => n * 2)
}

console.log(doubleNumbers([2, 5, 9])) // Expected: [4, 10, 18]
`,
        hints: [
          "`.forEach()` ignores return values and always evaluates to `undefined`.",
          "Swap `.forEach` for `.map` so each returned `n * 2` builds a brand-new array.",
          `function doubleNumbers(nums) {\n  return nums.___((n) => n * 2)\n}`,
        ],
        solution: `function doubleNumbers(nums) {
  return nums.map((n) => n * 2)
}`,
        tests: [
          {
            name: "Uses `.map()` instead of `.forEach()`",
            run: ({ cleanCode }) =>
              (cleanCode.includes(".map(") && !cleanCode.includes(".forEach(")) ||
              "Replace `.forEach()` with `.map()`.",
          },
          {
            name: "Returns [4, 10, 18] for [2, 5, 9]",
            run: ({ getVar }) => {
              const got = getVar("doubleNumbers")([2, 5, 9]);
              return (
                JSON.stringify(got) === JSON.stringify([4, 10, 18]) ||
                `Expected [4, 10, 18], got ${JSON.stringify(got)}`
              );
            },
          },
        ],
      },
      {
        id: "t7-drill-2",
        type: "drill",
        label: "Drill 2",
        title: "Transform with .map(), Log Side Effects with .forEach()",
        description:
          "Write `applyDiscountAndNotify(prices, notifyFn)`: use `.map()` to create a 10%-off array (`price * 0.9`), then use `.forEach()` on that new array to call `notifyFn(discountedPrice)` for each one, and return the discounted array.",
        requirements: [
          "Use `.map()` to produce the new discounted array.",
          "Use `.forEach()` to call `notifyFn` for each discounted price.",
          "Return the discounted array.",
        ],
        starterCode: `function applyDiscountAndNotify(prices, notifyFn) {
  // 1. Create discounted array (10% off) with .map()
  // 2. Call notifyFn(p) for each discounted price with .forEach()
  // 3. Return the discounted array
  
}

const log = []
console.log(applyDiscountAndNotify([100, 50], (p) => log.push(p))) // [90, 45]
console.log("Notified:", log) // [90, 45]
`,
        hints: [
          "Step 1: `const discounted = prices.map((p) => p * 0.9)`.",
          "Step 2: `discounted.forEach((p) => notifyFn(p))`. Step 3: `return discounted`.",
          `function applyDiscountAndNotify(prices, notifyFn) {\n  const discounted = prices.map((p) => p * ___)\n  discounted.forEach((p) => ___)\n  return ___\n}`,
        ],
        solution: `function applyDiscountAndNotify(prices, notifyFn) {
  const discounted = prices.map((p) => p * 0.9)
  discounted.forEach((p) => notifyFn(p))
  return discounted
}`,
        tests: [
          {
            name: "Uses BOTH `.map()` and `.forEach()`",
            run: ({ cleanCode }) =>
              (cleanCode.includes(".map(") && cleanCode.includes(".forEach(")) ||
              "Use `.map()` for transformation and `.forEach()` for the side effect.",
          },
          {
            name: "Returns discounted prices AND notifies for each",
            run: ({ getVar }) => {
              const notified = [];
              const got = getVar("applyDiscountAndNotify")([100, 50, 20], (p) => notified.push(p));
              if (JSON.stringify(got) !== JSON.stringify([90, 45, 18])) {
                return `Expected return [90, 45, 18], got ${JSON.stringify(got)}`;
              }
              if (JSON.stringify(notified) !== JSON.stringify([90, 45, 18])) {
                return `Expected notifyFn calls [90, 45, 18], got ${JSON.stringify(notified)}`;
              }
              return true;
            },
          },
        ],
      },
      {
        id: "t7-dom",
        type: "dom",
        label: "DOM Challenge",
        title: "Interactive Task Board (Render vs Wire)",
        description:
          "Use `.map().join(\"\")` to render task buttons into `#task-list`, then use `.forEach()` on the rendered `.task-card` elements to attach click listeners that toggle `.done` and update `#done-counter`!",
        requirements: [
          "Render `<button class=\"task-card\" type=\"button\">TASK</button>` using `.map().join(\"\")`.",
          "Select `.task-card` elements and use `.forEach()` to attach a `click` listener.",
          "Clicking a card toggles its `.done` class and updates `#done-counter` to `${doneCount} / ${tasks.length} done`.",
        ],
        html: `<div class="board">
  <header class="board-head">
    <h2>Today's Sprint</h2>
    <span id="done-counter" class="counter">0 / 4 done</span>
  </header>
  <div id="task-list" class="task-list"></div>
</div>`,
        css: `body { background: #0f172a; color: #f8fafc; padding: 20px; }
.board { max-width: 420px; margin: 0 auto; background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 20px; }
.board-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
h2 { margin: 0; font-size: 18px; }
.counter { font-size: 12px; font-weight: 700; color: #fbbf24; background: rgba(251,191,36,0.14); padding: 4px 10px; border-radius: 999px; }
.task-list { display: flex; flex-direction: column; gap: 8px; }
.task-card { text-align: left; padding: 12px 14px; border-radius: 10px; border: 1px solid #334155; background: #0f172a; color: #f8fafc; font-size: 13.5px; cursor: pointer; }
.task-card.done { border-color: #22c55e; background: rgba(34,197,94,0.14); color: #86efac; text-decoration: line-through; }`,
        starterCode: `const tasks = [
  "Master for...of loops",
  "Practice .map() + .join()",
  "Wire DOM click handlers",
  "Solve Super Challenge 1"
]

const taskListEl = document.getElementById("task-list")
const counterEl = document.getElementById("done-counter")

// 1. Render buttons into taskListEl using tasks.map(...).join("")

// 2. Select all ".task-card" buttons and use .forEach() to add click listeners
//    that toggle the "done" class and update counterEl.textContent
`,
        hints: [
          "Part 1 (transformation): `taskListEl.innerHTML = tasks.map((t) => `<button class=\"task-card\" type=\"button\">${t}</button>`).join(\"\")`.",
          "Part 2 (side effect): `document.querySelectorAll('.task-card').forEach((card) => { card.addEventListener('click', () => { ... }) })`.",
          `taskListEl.innerHTML = tasks\n  .map((t) => \`<button class="task-card" type="button">\${t}</button>\`)\n  .join("")\n\ndocument.querySelectorAll(".task-card").forEach((card) => {\n  card.addEventListener("click", () => {\n    card.classList.toggle("___")\n    const doneCount = document.querySelectorAll(".task-card.done").length\n    counterEl.textContent = \`\${___} / \${tasks.length} done\`\n  })\n})`,
        ],
        solution: `const tasks = [
  "Master for...of loops",
  "Practice .map() + .join()",
  "Wire DOM click handlers",
  "Solve Super Challenge 1"
]

const taskListEl = document.getElementById("task-list")
const counterEl = document.getElementById("done-counter")

taskListEl.innerHTML = tasks
  .map((t) => \`<button class="task-card" type="button">\${t}</button>\`)
  .join("")

document.querySelectorAll(".task-card").forEach((card) => {
  card.addEventListener("click", () => {
    card.classList.toggle("done")
    const doneCount = document.querySelectorAll(".task-card.done").length
    counterEl.textContent = \`\${doneCount} / \${tasks.length} done\`
  })
})`,
        tests: [
          {
            name: "Uses both `.map()` and `.forEach()`",
            run: ({ cleanCode }) =>
              (cleanCode.includes(".map(") && cleanCode.includes(".forEach(")) ||
              "Use `.map()` to render and `.forEach()` to wire click events.",
          },
          {
            name: "Renders 4 `.task-card` buttons",
            run: ({ doc }) => {
              const cards = doc.querySelectorAll("#task-list .task-card");
              return cards.length === 4 || `Expected 4 .task-card elements, found ${cards.length}.`;
            },
          },
          {
            name: "Clicking 2 cards toggles `.done` and updates `#done-counter` to '2 / 4 done'",
            run: ({ doc }) => {
              const cards = doc.querySelectorAll("#task-list .task-card");
              cards[0].click();
              cards[2].click();
              const counter = doc.getElementById("done-counter").textContent.trim();
              if (!cards[0].classList.contains("done") || !cards[2].classList.contains("done")) {
                return "Clicked cards should have class 'done'.";
              }
              return counter === "2 / 4 done" || `Expected '2 / 4 done', got '${counter}'.`;
            },
          },
        ],
      },
    ],
  },

  // =========================================================================
  // TOPIC 8: .filter() method
  // =========================================================================
  {
    id: "filter",
    number: 8,
    title: ".filter() method",
    tagline: "Keep only the array items that pass your true/false test.",
    concept: {
      summary:
        "`.filter()` loops over an array and returns a **new array** containing only the elements where your callback returns `true` (truthy). Items where it returns `false` are left out. The original array is never mutated.",
      mentalModel:
        "Think of a coffee filter or bouncer: every item is checked against a condition (`item >= 60`). Pass → kept in the new array. Fail → skipped.",
      whenToUse: [
        "Keeping passing scores, positive numbers, or non-empty strings.",
        "Building live search bars, tag filters, and 'Show only active' toggles.",
      ],
      syntax: `const ages = [14, 21, 17, 30, 18]
const adults = ages.filter((age) => age >= 18)
// [21, 30, 18]`,
      pitfall:
        "`.filter()` does NOT transform values — it only decides KEEP (`true`) or DROP (`false`). If you return `n * 2` in `.filter()`, you still get the original `n` back! Chain `.filter().map()` when you want both.",
    },
    challenges: [
      {
        id: "t8-drill-1",
        type: "drill",
        label: "Drill 1",
        title: "Keep Passing Exam Scores",
        description:
          "Write `getPassingScores(scores)` using `.filter()` to return only scores greater than or equal to `60`.",
        requirements: [
          "Use `.filter()` on `scores`.",
          "Keep scores `>= 60`.",
        ],
        starterCode: `function getPassingScores(scores) {
  // Return only scores >= 60 using .filter()
  
}

console.log(getPassingScores([45, 60, 88, 59, 92])) // Expected: [60, 88, 92]
`,
        hints: [
          "Pass a condition callback `(score) => score >= 60` to `scores.filter(...)`.",
          "Return `scores.filter((score) => score >= 60)`.",
          `function getPassingScores(scores) {\n  return scores.filter((score) => ___)\n}`,
        ],
        solution: `function getPassingScores(scores) {
  return scores.filter((score) => score >= 60)
}`,
        tests: [
          {
            name: "Uses `.filter()`",
            run: ({ cleanCode }) =>
              cleanCode.includes(".filter(") || "Use `.filter()`.",
          },
          {
            name: "Filters [45, 60, 88, 59, 92] → [60, 88, 92]",
            run: ({ getVar }) => {
              const got = getVar("getPassingScores")([45, 60, 88, 59, 92]);
              return (
                JSON.stringify(got) === JSON.stringify([60, 88, 92]) ||
                `Expected [60, 88, 92], got ${JSON.stringify(got)}`
              );
            },
          },
          {
            name: "Returns [] if nobody passed",
            run: ({ getVar }) => {
              const got = getVar("getPassingScores")([10, 55, 59]);
              return JSON.stringify(got) === "[]" || `Expected [], got ${JSON.stringify(got)}`;
            },
          },
        ],
      },
      {
        id: "t8-drill-2",
        type: "drill",
        label: "Drill 2",
        title: "Filter Words by Minimum Length",
        description:
          "Write `getLongWords(words, minLength)` using `.filter()` to keep only words with `.length >= minLength`.",
        requirements: [
          "Use `.filter()` on `words`.",
          "Keep words where `word.length >= minLength`.",
        ],
        starterCode: `function getLongWords(words, minLength) {
  // Keep words with length >= minLength
  
}

console.log(getLongWords(["js", "map", "filter", "reduce", "dom"], 5))
// Expected: ["filter", "reduce"]
`,
        hints: [
          "Compare `word.length >= minLength` inside `.filter()`.",
          "Return `words.filter((word) => word.length >= minLength)`.",
          `function getLongWords(words, minLength) {\n  return words.filter((word) => word.___ >= ___)\n}`,
        ],
        solution: `function getLongWords(words, minLength) {
  return words.filter((word) => word.length >= minLength)
}`,
        tests: [
          {
            name: "Uses `.filter()`",
            run: ({ cleanCode }) =>
              cleanCode.includes(".filter(") || "Use `.filter()`.",
          },
          {
            name: "Keeps words of length >= 5",
            run: ({ getVar }) => {
              const got = getVar("getLongWords")(["js", "map", "filter", "reduce", "dom"], 5);
              return (
                JSON.stringify(got) === JSON.stringify(["filter", "reduce"]) ||
                `Expected ["filter","reduce"], got ${JSON.stringify(got)}`
              );
            },
          },
        ],
      },
      {
        id: "t8-dom",
        type: "dom",
        label: "DOM Challenge",
        title: "Keyword Tag Filter Bar",
        description:
          "Render `keywords` into `#tag-wall` as `<span class=\"chip\">`. Wire `#btn-all` to show all tags and `#btn-long` to use `.filter()` to show only tags with `length >= 6`, updating `#visible-count` every time!",
        requirements: [
          "Render all tags initially and set `#visible-count` to `6 shown`.",
          "Clicking `#btn-long` uses `.filter()` to render only words with `length >= 6` and updates `#visible-count`.",
          "Clicking `#btn-all` restores all 6 tags.",
        ],
        html: `<div class="panel">
  <div class="bar">
    <div class="btn-group">
      <button id="btn-all" type="button">All Tags</button>
      <button id="btn-long" type="button">Long (6+ chars)</button>
    </div>
    <span id="visible-count" class="count">0 shown</span>
  </div>
  <div id="tag-wall" class="tag-wall"></div>
</div>`,
        css: `body { background: #0f172a; color: #f8fafc; padding: 20px; }
.panel { max-width: 460px; margin: 0 auto; background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 20px; }
.bar { display: flex; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 16px; }
.btn-group { display: flex; gap: 8px; }
button { padding: 7px 12px; border-radius: 8px; border: 1px solid #475569; background: #0f172a; color: #f8fafc; font-weight: 600; cursor: pointer; }
button:hover { border-color: #38bdf8; }
.count { font-size: 12px; color: #38bdf8; font-weight: 700; }
.tag-wall { display: flex; flex-wrap: wrap; gap: 8px; }
.chip { padding: 7px 12px; border-radius: 999px; background: rgba(99,102,241,0.2); border: 1px solid #6366f1; color: #c7d2fe; font-size: 13px; font-weight: 600; }`,
        starterCode: `const keywords = ["dom", "flexbox", "css", "javascript", "map", "destructuring"]

const wallEl = document.getElementById("tag-wall")
const countEl = document.getElementById("visible-count")
const btnAll = document.getElementById("btn-all")
const btnLong = document.getElementById("btn-long")

function renderTags(list) {
  // Render <span class="chip">WORD</span> into wallEl and update countEl ("X shown")
  
}

// 1. Render all keywords initially
// 2. Wire btnAll and btnLong (using .filter() for length >= 6)
`,
        hints: [
          "Inside `renderTags(list)`: set `wallEl.innerHTML = list.map(w => `<span class=\"chip\">${w}</span>`).join(\"\")` and `countEl.textContent = `${list.length} shown``.",
          "Call `renderTags(keywords)` once at startup, then wire `btnLong` to call `renderTags(keywords.filter(w => w.length >= 6))`.",
          `function renderTags(list) {\n  wallEl.innerHTML = list.map((w) => \`<span class="chip">\${w}</span>\`).join("")\n  countEl.textContent = \`\${list.length} shown\`\n}\n\nrenderTags(keywords)\nbtnAll.addEventListener("click", () => renderTags(___))\nbtnLong.addEventListener("click", () => {\n  renderTags(keywords.filter((w) => w.___ >= 6))\n})`,
        ],
        solution: `const keywords = ["dom", "flexbox", "css", "javascript", "map", "destructuring"]

const wallEl = document.getElementById("tag-wall")
const countEl = document.getElementById("visible-count")
const btnAll = document.getElementById("btn-all")
const btnLong = document.getElementById("btn-long")

function renderTags(list) {
  wallEl.innerHTML = list.map((w) => \`<span class="chip">\${w}</span>\`).join("")
  countEl.textContent = \`\${list.length} shown\`
}

renderTags(keywords)
btnAll.addEventListener("click", () => renderTags(keywords))
btnLong.addEventListener("click", () => {
  renderTags(keywords.filter((w) => w.length >= 6))
})`,
        tests: [
          {
            name: "Uses `.filter()`",
            run: ({ cleanCode }) =>
              cleanCode.includes(".filter(") || "Use `.filter()` when filtering long tags.",
          },
          {
            name: "Renders all 6 `.chip` elements initially",
            run: ({ doc }) => {
              const chips = doc.querySelectorAll("#tag-wall .chip");
              return (
                (chips.length === 6 && doc.getElementById("visible-count").textContent.trim() === "6 shown") ||
                `Expected 6 chips and '6 shown', got ${chips.length} chips.`
              );
            },
          },
          {
            name: "Clicking `#btn-long` filters down to 3 long words (flexbox, javascript, destructuring)",
            run: ({ doc }) => {
              doc.getElementById("btn-long").click();
              const chips = [...doc.querySelectorAll("#tag-wall .chip")].map((c) => c.textContent.trim());
              const countTxt = doc.getElementById("visible-count").textContent.trim();
              return (
                (chips.length === 3 &&
                  chips.includes("flexbox") &&
                  chips.includes("javascript") &&
                  countTxt === "3 shown") ||
                `Expected 3 long chips and '3 shown', got ${JSON.stringify(chips)} (${countTxt}).`
              );
            },
          },
          {
            name: "Clicking `#btn-all` restores all 6 chips",
            run: ({ doc }) => {
              doc.getElementById("btn-all").click();
              return doc.querySelectorAll("#tag-wall .chip").length === 6 || "Clicking #btn-all should show all 6 chips.";
            },
          },
        ],
      },
    ],
  },

  // =========================================================================
  // TOPIC 9: .filter() method with Objects
  // =========================================================================
  {
    id: "filter-objects",
    number: 9,
    title: ".filter() with Objects",
    tagline: "Filter real-world arrays of objects by inspecting multiple properties.",
    concept: {
      summary:
        "In real web apps, your data is almost always an **array of objects** (products, movies, properties, users). With `.filter()`, you test object properties (`item.inStock && item.price <= 50`) and often chain `.map().join(\"\")` to render the matching cards!",
      mentalModel:
        "Think of an e-commerce sidebar filter: `products.filter(p => p.category === 'coffee' && p.inStock)` keeps the full matching objects so you can display all their details.",
      whenToUse: [
        "Filtering product catalogs, menus, search results, or active users.",
        "Combining multiple conditions with `&&` (AND) or `||` (OR).",
        "Chaining `.filter(...).map(...).join(\"\")` for live interactive UIs!",
      ],
      syntax: `const books = [
  { title: "Clean Code", pages: 464, available: true },
  { title: "JS Basics", pages: 180, available: false }
]

const ready = books.filter((book) => book.available && book.pages < 500)`,
      pitfall:
        "Don't compare an object to a string (`book === 'Clean Code'`). Always drill into the property (`book.title === 'Clean Code'`).",
    },
    challenges: [
      {
        id: "t9-drill-1",
        type: "drill",
        label: "Drill 1",
        title: "Filter In-Stock Laptops",
        description:
          "Write `getAvailableLaptops(products)` using `.filter()` to return only objects where `category === \"laptop\"` AND `inStock === true`.",
        requirements: [
          "Use `.filter()` on `products`.",
          "Check both `product.category === \"laptop\"` and `product.inStock`.",
        ],
        starterCode: `function getAvailableLaptops(products) {
  // Keep only objects with category === "laptop" AND inStock === true
  
}

const stock = [
  { name: "Air 15", category: "laptop", inStock: true },
  { name: "Pro 16", category: "laptop", inStock: false },
  { name: "Pixel Tab", category: "tablet", inStock: true }
]
console.log(getAvailableLaptops(stock))
`,
        hints: [
          "Combine both property checks with `&&` inside `.filter((item) => ...)`.",
          "Return `products.filter((p) => p.category === 'laptop' && p.inStock)`.",
          `function getAvailableLaptops(products) {\n  return products.filter((p) => p.___ === "laptop" && p.___)\n}`,
        ],
        solution: `function getAvailableLaptops(products) {
  return products.filter((p) => p.category === "laptop" && p.inStock)
}`,
        tests: [
          {
            name: "Uses `.filter()`",
            run: ({ cleanCode }) =>
              cleanCode.includes(".filter(") || "Use `.filter()`.",
          },
          {
            name: "Returns only in-stock laptops",
            run: ({ getVar }) => {
              const res = getVar("getAvailableLaptops")([
                { name: "Air 15", category: "laptop", inStock: true },
                { name: "Pro 16", category: "laptop", inStock: false },
                { name: "Pixel Tab", category: "tablet", inStock: true },
              ]);
              return (
                (res.length === 1 && res[0].name === "Air 15") ||
                `Expected only Air 15, got ${JSON.stringify(res)}`
              );
            },
          },
        ],
      },
      {
        id: "t9-drill-2",
        type: "drill",
        label: "Drill 2",
        title: "Chain .filter() + .map() on Movie Objects",
        description:
          "Write `findHighRatedTitles(movies, minRating)` that filters movies with `rating >= minRating`, then maps them to return an array of just their `title` strings!",
        requirements: [
          "Chain `.filter()` followed by `.map()`.",
          "Return an array of movie `title` strings.",
        ],
        starterCode: `function findHighRatedTitles(movies, minRating) {
  // Filter by rating >= minRating, then map to movie.title
  
}

console.log(findHighRatedTitles([
  { title: "Dune", rating: 8.4 },
  { title: "Cats", rating: 2.8 },
  { title: "Interstellar", rating: 8.7 }
], 8)) // Expected: ["Dune", "Interstellar"]
`,
        hints: [
          "First filter: `movies.filter((m) => m.rating >= minRating)`.",
          "Chain `.map((m) => m.title)` right onto the end of `.filter(...)`!",
          `function findHighRatedTitles(movies, minRating) {\n  return movies\n    .filter((m) => m.___ >= minRating)\n    .map((m) => m.___)\n}`,
        ],
        solution: `function findHighRatedTitles(movies, minRating) {
  return movies
    .filter((m) => m.rating >= minRating)
    .map((m) => m.title)
}`,
        tests: [
          {
            name: "Chains `.filter()` and `.map()`",
            run: ({ cleanCode }) =>
              (cleanCode.includes(".filter(") && cleanCode.includes(".map(")) ||
              "Use both `.filter()` and `.map()`.",
          },
          {
            name: "Returns ['Dune', 'Interstellar'] for minRating 8",
            run: ({ getVar }) => {
              const got = getVar("findHighRatedTitles")(
                [
                  { title: "Dune", rating: 8.4 },
                  { title: "Cats", rating: 2.8 },
                  { title: "Interstellar", rating: 8.7 },
                ],
                8
              );
              return (
                JSON.stringify(got) === JSON.stringify(["Dune", "Interstellar"]) ||
                `Expected ["Dune","Interstellar"], got ${JSON.stringify(got)}`
              );
            },
          },
        ],
      },
      {
        id: "t9-dom",
        type: "dom",
        label: "DOM Challenge",
        title: "Scrimba Café Menu Filter",
        description:
          "Render café menu cards into `#menu-grid` and wire the 3 filter buttons (`#filter-all`, `#filter-coffee`, `#filter-vegan`) using `.filter()` on `menuItems`!",
        requirements: [
          "Render all 4 items initially as `<article class=\"menu-card\">`.",
          "Clicking `#filter-coffee` filters `menuItems` where `item.category === 'coffee'`.",
          "Clicking `#filter-vegan` filters `menuItems` where `item.isVegan === true`.",
          "Clicking `#filter-all` shows all 4 items again.",
        ],
        html: `<div class="cafe">
  <header>
    <h2>☕ Scrimba Café</h2>
    <div class="filters">
      <button id="filter-all" type="button">All</button>
      <button id="filter-coffee" type="button">Coffee</button>
      <button id="filter-vegan" type="button">Vegan Only</button>
    </div>
  </header>
  <section id="menu-grid" class="menu-grid"></section>
</div>`,
        css: `body { background: #0f172a; color: #f8fafc; padding: 20px; }
.cafe { max-width: 500px; margin: 0 auto; }
header { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; margin-bottom: 16px; }
h2 { margin: 0; font-size: 20px; }
.filters { display: flex; gap: 8px; }
button { padding: 7px 12px; border-radius: 8px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; font-weight: 600; cursor: pointer; }
button:hover { border-color: #14b8a6; }
.menu-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
.menu-card { background: #1e293b; border: 1px solid #334155; border-radius: 12px; padding: 14px; }
.menu-card h3 { margin: 0 0 6px; font-size: 15px; }
.meta { display: flex; justify-content: space-between; font-size: 12.5px; color: #94a3b8; }
.vegan-pill { color: #34d399; font-weight: 700; }`,
        starterCode: `const menuItems = [
  { name: "Oat Latte", category: "coffee", price: 4.5, isVegan: true },
  { name: "Butter Croissant", category: "pastry", price: 3.75, isVegan: false },
  { name: "Cold Brew", category: "coffee", price: 4.0, isVegan: true },
  { name: "Blueberry Muffin", category: "pastry", price: 3.5, isVegan: true }
]

const gridEl = document.getElementById("menu-grid")

function renderMenu(items) {
  gridEl.innerHTML = items
    .map((item) => \`<article class="menu-card">
      <h3>\${item.name}</h3>
      <div class="meta">
        <span>$\${item.price.toFixed(2)}</span>
        <span class="vegan-pill">\${item.isVegan ? "🌱 Vegan" : "Classic"}</span>
      </div>
    </article>\`)
    .join("")
}

// 1. Render all menuItems initially
// 2. Wire #filter-all, #filter-coffee, and #filter-vegan using .filter()
`,
        hints: [
          "Call `renderMenu(menuItems)` at startup.",
          "Attach click handlers to `#filter-all`, `#filter-coffee`, and `#filter-vegan`, passing the filtered array into `renderMenu(...)`.",
          `renderMenu(menuItems)\ndocument.getElementById("filter-all").addEventListener("click", () => renderMenu(menuItems))\ndocument.getElementById("filter-coffee").addEventListener("click", () => {\n  renderMenu(menuItems.filter((item) => item.___ === "coffee"))\n})\ndocument.getElementById("filter-vegan").addEventListener("click", () => {\n  renderMenu(menuItems.filter((item) => item.___))\n})`,
        ],
        solution: `const menuItems = [
  { name: "Oat Latte", category: "coffee", price: 4.5, isVegan: true },
  { name: "Butter Croissant", category: "pastry", price: 3.75, isVegan: false },
  { name: "Cold Brew", category: "coffee", price: 4.0, isVegan: true },
  { name: "Blueberry Muffin", category: "pastry", price: 3.5, isVegan: true }
]

const gridEl = document.getElementById("menu-grid")

function renderMenu(items) {
  gridEl.innerHTML = items
    .map((item) => \`<article class="menu-card">
      <h3>\${item.name}</h3>
      <div class="meta">
        <span>$\${item.price.toFixed(2)}</span>
        <span class="vegan-pill">\${item.isVegan ? "🌱 Vegan" : "Classic"}</span>
      </div>
    </article>\`)
    .join("")
}

renderMenu(menuItems)
document.getElementById("filter-all").addEventListener("click", () => renderMenu(menuItems))
document.getElementById("filter-coffee").addEventListener("click", () => {
  renderMenu(menuItems.filter((item) => item.category === "coffee"))
})
document.getElementById("filter-vegan").addEventListener("click", () => {
  renderMenu(menuItems.filter((item) => item.isVegan))
})`,
        tests: [
          {
            name: "Uses `.filter()` on `menuItems`",
            run: ({ cleanCode }) =>
              cleanCode.includes(".filter(") || "Use `.filter()` for the filter buttons.",
          },
          {
            name: "Renders all 4 menu cards initially",
            run: ({ doc }) => {
              const count = doc.querySelectorAll("#menu-grid .menu-card").length;
              return count === 4 || `Expected 4 cards initially, found ${count}.`;
            },
          },
          {
            name: "Clicking `#filter-coffee` shows 2 coffee items",
            run: ({ doc }) => {
              doc.getElementById("filter-coffee").click();
              const cards = doc.querySelectorAll("#menu-grid .menu-card");
              const text = doc.getElementById("menu-grid").textContent;
              return (
                (cards.length === 2 && text.includes("Oat Latte") && text.includes("Cold Brew")) ||
                `Expected 2 coffee cards, found ${cards.length}.`
              );
            },
          },
          {
            name: "Clicking `#filter-vegan` shows 3 vegan items",
            run: ({ doc }) => {
              doc.getElementById("filter-vegan").click();
              const cards = doc.querySelectorAll("#menu-grid .menu-card");
              const text = doc.getElementById("menu-grid").textContent;
              return (
                (cards.length === 3 && !text.includes("Butter Croissant")) ||
                `Expected 3 vegan cards without Butter Croissant, found ${cards.length}.`
              );
            },
          },
        ],
      },
    ],
  },

  // =========================================================================
  // TOPIC 10: .reduce() method
  // =========================================================================
  {
    id: "reduce",
    number: 10,
    title: ".reduce() method",
    tagline: "Boil an entire array down into one single value (sum, max, average, etc.).",
    concept: {
      summary:
        "`.reduce((accumulator, current) => ..., initialValue)` walks through an array while carrying a running result (`accumulator`). Whatever you **return** from one step becomes the `accumulator` on the next step — just like `roomsM2.reduce((sum, room) => sum + room, 0)` in your `practice_for` example!",
      mentalModel:
        "Think of a snowball rolling downhill: `initialValue` is the starter snowball (`0`). At each element, you combine `accumulator` + `current` and return the bigger snowball.",
      whenToUse: [
        "Summing numbers (total price, total floor area `m²`, total distance).",
        "Finding a single winner (maximum, minimum, longest string).",
        "Always pass an explicit `initialValue` (like `0`) so empty arrays don't crash!",
      ],
      syntax: `const roomsM2 = [14, 18, 14, 10, 6]
const totalM2 = roomsM2.reduce((total, room) => total + room, 0)
// Step 1: 0 + 14 = 14
// Step 2: 14 + 18 = 32 ...
// Final: 62`,
      pitfall:
        "Forgetting to `return` the updated accumulator inside `{ ... }`, or forgetting the `, 0` initial value (which throws a TypeError on empty arrays `[]`).",
    },
    challenges: [
      {
        id: "t10-drill-1",
        type: "drill",
        label: "Drill 1",
        title: "Sum Monthly Expenses with .reduce()",
        description:
          "Write `sumExpenses(amounts)` using `.reduce()` with an initial value of `0` to return the total sum of numbers in `amounts`.",
        requirements: [
          "Use `.reduce()` with an explicit initial value `0`.",
          "Return `0` when given an empty array `[]`.",
        ],
        starterCode: `function sumExpenses(amounts) {
  // Use .reduce() starting from 0
  
}

console.log(sumExpenses([120, 45, 35])) // Expected: 200
console.log(sumExpenses([]))            // Expected: 0
`,
        hints: [
          "Signature: `amounts.reduce((total, current) => ..., 0)`.",
          "Return `total + current` on each iteration.",
          `function sumExpenses(amounts) {\n  return amounts.reduce((total, curr) => total + ___, ___)\n}`,
        ],
        solution: `function sumExpenses(amounts) {
  return amounts.reduce((total, curr) => total + curr, 0)
}`,
        tests: [
          {
            name: "Uses `.reduce()`",
            run: ({ cleanCode }) =>
              cleanCode.includes(".reduce(") || "Use `.reduce()`.",
          },
          {
            name: "Sums [120, 45, 35] → 200",
            run: ({ getVar }) => {
              const got = getVar("sumExpenses")([120, 45, 35]);
              return got === 200 || `Expected 200, got ${JSON.stringify(got)}`;
            },
          },
          {
            name: "Safely handles empty array [] → 0",
            run: ({ getVar }) => {
              const got = getVar("sumExpenses")([]);
              return got === 0 || `Expected 0 for [], got ${JSON.stringify(got)}`;
            },
          },
        ],
      },
      {
        id: "t10-drill-2",
        type: "drill",
        label: "Drill 2",
        title: "Find the Maximum Number with .reduce()",
        description:
          "Write `findMaxNumber(nums)` using `.reduce()` (without `Math.max`) to return the highest number in a non-empty array.",
        requirements: [
          "Use `.reduce()` (do not use `Math.max`).",
          "Works with both positive and negative numbers (e.g. `[-10, -3, -25]` → `-3`).",
        ],
        starterCode: `function findMaxNumber(nums) {
  // Use .reduce() to return the largest number
  
}

console.log(findMaxNumber([14, 92, 37, 81])) // Expected: 92
console.log(findMaxNumber([-10, -3, -25]))   // Expected: -3
`,
        hints: [
          "Start the accumulator at `nums[0]` (or omit initial value on non-empty arrays) so negative numbers work properly — don't start at `0`!",
          "On each step, return `curr > max ? curr : max`.",
          `function findMaxNumber(nums) {\n  return nums.reduce((max, curr) => (curr > max ? ___ : ___), nums[0])\n}`,
        ],
        solution: `function findMaxNumber(nums) {
  return nums.reduce((max, curr) => (curr > max ? curr : max), nums[0])
}`,
        tests: [
          {
            name: "Uses `.reduce()` without `Math.max`",
            run: ({ cleanCode }) =>
              (cleanCode.includes(".reduce(") && !cleanCode.includes("Math.max")) ||
              "Use `.reduce()` instead of `Math.max`.",
          },
          {
            name: "Finds 92 in [14, 92, 37, 81]",
            run: ({ getVar }) => {
              const got = getVar("findMaxNumber")([14, 92, 37, 81]);
              return got === 92 || `Expected 92, got ${JSON.stringify(got)}`;
            },
          },
          {
            name: "Handles all-negative array [-10, -3, -25] → -3",
            run: ({ getVar }) => {
              const got = getVar("findMaxNumber")([-10, -3, -25]);
              return got === -3 || `Expected -3, got ${JSON.stringify(got)}`;
            },
          },
        ],
      },
      {
        id: "t10-dom",
        type: "dom",
        label: "DOM Challenge",
        title: "Weekly Run Distance Summary",
        description:
          "Given `runKm = [3.2, 5.5, 4.0, 8.1]`, render each run badge into `#run-list` AND use `.reduce()` to calculate and display `#total-km` (e.g. `20.8 km`) and `#avg-km` (e.g. `5.2 km`).",
        requirements: [
          "Use `.reduce()` to compute the total distance.",
          "Render 4 `.run-pill` badges into `#run-list`.",
          "Display `#total-km` as `${total.toFixed(1)} km` and `#avg-km` as `${avg.toFixed(1)} km`.",
        ],
        html: `<div class="tracker">
  <h2>🏃 Weekly Run Log</h2>
  <div id="run-list" class="run-list"></div>
  <div class="summary-grid">
    <div class="metric">
      <span class="label">Total Distance</span>
      <strong id="total-km">0.0 km</strong>
    </div>
    <div class="metric">
      <span class="label">Average Run</span>
      <strong id="avg-km">0.0 km</strong>
    </div>
  </div>
</div>`,
        css: `body { background: #0f172a; color: #f8fafc; padding: 20px; }
.tracker { max-width: 440px; margin: 0 auto; background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 20px; }
h2 { margin: 0 0 14px; font-size: 20px; }
.run-list { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 18px; }
.run-pill { padding: 6px 12px; border-radius: 999px; background: #0f172a; border: 1px solid #38bdf8; color: #7dd3fc; font-weight: 700; font-size: 13px; }
.summary-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.metric { background: #0f172a; border: 1px solid #334155; border-radius: 12px; padding: 14px; }
.label { display: block; font-size: 11px; text-transform: uppercase; color: #94a3b8; margin-bottom: 4px; }
strong { font-size: 22px; color: #34d399; }`,
        starterCode: `const runKm = [3.2, 5.5, 4.0, 8.1]

const runListEl = document.getElementById("run-list")
const totalKmEl = document.getElementById("total-km")
const avgKmEl = document.getElementById("avg-km")

// 1. Render <span class="run-pill">X.X km</span> badges into runListEl
// 2. Compute total using runKm.reduce(...)
// 3. Compute average = total / runKm.length
// 4. Update totalKmEl and avgKmEl with .toFixed(1) + " km"
`,
        hints: [
          "Compute `const total = runKm.reduce((sum, km) => sum + km, 0)` and `const avg = total / runKm.length`.",
          "Format with `total.toFixed(1)` and `avg.toFixed(1)`.",
          `runListEl.innerHTML = runKm.map((km) => \`<span class="run-pill">\${km.toFixed(1)} km</span>\`).join("")\nconst total = runKm.reduce((sum, km) => sum + ___, 0)\nconst avg = total / runKm.length\ntotalKmEl.textContent = \`\${total.toFixed(1)} km\`\navgKmEl.textContent = \`\${avg.toFixed(1)} km\``,
        ],
        solution: `const runKm = [3.2, 5.5, 4.0, 8.1]

const runListEl = document.getElementById("run-list")
const totalKmEl = document.getElementById("total-km")
const avgKmEl = document.getElementById("avg-km")

runListEl.innerHTML = runKm
  .map((km) => \`<span class="run-pill">\${km.toFixed(1)} km</span>\`)
  .join("")

const total = runKm.reduce((sum, km) => sum + km, 0)
const avg = total / runKm.length

totalKmEl.textContent = \`\${total.toFixed(1)} km\`
avgKmEl.textContent = \`\${avg.toFixed(1)} km\``,
        tests: [
          {
            name: "Uses `.reduce()`",
            run: ({ cleanCode }) =>
              cleanCode.includes(".reduce(") || "Use `.reduce()` to sum distances.",
          },
          {
            name: "Renders 4 `.run-pill` badges",
            run: ({ doc }) => {
              const count = doc.querySelectorAll("#run-list .run-pill").length;
              return count === 4 || `Expected 4 .run-pill elements, found ${count}.`;
            },
          },
          {
            name: "Displays `#total-km` as '20.8 km' and `#avg-km` as '5.2 km'",
            run: ({ doc }) => {
              const t = doc.getElementById("total-km").textContent.trim();
              const a = doc.getElementById("avg-km").textContent.trim();
              return (
                (t === "20.8 km" && a === "5.2 km") ||
                `Expected '20.8 km' and '5.2 km', got '${t}' and '${a}'.`
              );
            },
          },
        ],
      },
    ],
  },
];
