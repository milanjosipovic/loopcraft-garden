export const topics1To5 = [
  // =========================================================================
  // TOPIC 1: for...of loop
  // =========================================================================
  {
    id: "for-of",
    number: 1,
    title: "for...of loop",
    tagline: "Walk directly through every value in an array, string, or NodeList.",
    concept: {
      summary:
        "The `for...of` loop gives you each VALUE directly — no `i = 0`, no `i < arr.length`, no `arr[i]` clutter. Use it when you want clean iteration over arrays, strings, or DOM lists (especially if you might need `break` or `continue`).",
      mentalModel:
        "Think: 'For each ITEM OF this collection, do something with ITEM.' You get the actual element right in your hand on every lap.",
      whenToUse: [
        "Looping through values of an Array, String, Set, or `querySelectorAll` NodeList.",
        "When you want readable code and might need `break` or `continue` (which `.forEach()` doesn't support).",
        "NOT for plain Objects (`{ a: 1 }`) — plain objects are not iterable; use `for...in` or `Object.entries()` for objects.",
      ],
      syntax: `const fruits = ["apple", "mango", "kiwi"]

for (const fruit of fruits) {
  console.log(fruit)
}
// Output: "apple", "mango", "kiwi"`,
      pitfall:
        "Don't mix up `for...of` (values of Arrays/Strings) with `for...in` (keys of Objects). Running `for (const x of myObject)` throws a TypeError!",
    },
    challenges: [
      {
        id: "t1-drill-1",
        type: "drill",
        label: "Drill 1",
        title: "Sum Game Scores with for...of",
        description:
          "Write a function `sumScores(scores)` that uses a `for...of` loop to add up every number in the `scores` array and return the total.",
        requirements: [
          "Define `sumScores(scores)`.",
          "Use a `for...of` loop (not `.reduce()` yet!).",
          "Return `0` if the array is empty.",
        ],
        starterCode: `function sumScores(scores) {
  // Use a for...of loop to calculate and return the total score
  
}

console.log(sumScores([10, 25, 15])) // Expected: 50
`,
        hints: [
          "Create a `let total = 0` variable before the loop, then loop over each `score` in `scores` and add it to `total`.",
          "Pseudocode:\n1. let total = 0\n2. for each score of scores:\n     total += score\n3. return total",
          `function sumScores(scores) {\n  let total = 0\n  for (const ___ of ___) {\n    total += ___\n  }\n  return ___\n}`,
        ],
        solution: `function sumScores(scores) {
  let total = 0
  for (const score of scores) {
    total += score
  }
  return total
}`,
        tests: [
          {
            name: "Uses a `for...of` loop",
            run: ({ cleanCode }) =>
              /for\s*\(\s*(const|let|var)\s+\w+\s+of\s+/.test(cleanCode) ||
              "Make sure you use `for (const ... of ...)` syntax.",
          },
          {
            name: "Sums positive numbers: [10, 25, 15] → 50",
            run: ({ getVar }) => {
              const fn = getVar("sumScores");
              if (typeof fn !== "function") return "sumScores is not defined as a function.";
              const got = fn([10, 25, 15]);
              return got === 50 || `Expected 50, got ${JSON.stringify(got)}`;
            },
          },
          {
            name: "Handles negative & single values: [-5, 12, 3] → 10",
            run: ({ getVar }) => {
              const got = getVar("sumScores")([-5, 12, 3]);
              return got === 10 || `Expected 10, got ${JSON.stringify(got)}`;
            },
          },
          {
            name: "Returns 0 for an empty array []",
            run: ({ getVar }) => {
              const got = getVar("sumScores")([]);
              return got === 0 || `Expected 0, got ${JSON.stringify(got)}`;
            },
          },
        ],
      },
      {
        id: "t1-drill-2",
        type: "drill",
        label: "Drill 2",
        title: "Count Vowels in a String",
        description:
          "Strings are iterable too! Write `countVowels(text)` using a `for...of` loop to count how many vowels (`a, e, i, o, u`, case-insensitive) appear in `text`.",
        requirements: [
          "Iterate over the characters of `text` using `for...of`.",
          "Match both uppercase and lowercase vowels (`A`, `e`, `I`, `o`, `U`).",
          "Return the final numeric count.",
        ],
        starterCode: `function countVowels(text) {
  const vowels = "aeiou"
  // Loop through each character of text with for...of
  
}

console.log(countVowels("Scrimba Rocks")) // Expected: 3
`,
        hints: [
          "Inside `for (const char of text)`, convert `char.toLowerCase()` and check if `vowels.includes(...)` is true.",
          "Pseudocode:\n1. let count = 0\n2. for (const char of text):\n     if vowels.includes(char.toLowerCase()):\n       count++\n3. return count",
          `function countVowels(text) {\n  const vowels = "aeiou"\n  let count = 0\n  for (const char of ___) {\n    if (vowels.includes(char.___())) {\n      count++\n    }\n  }\n  return ___\n}`,
        ],
        solution: `function countVowels(text) {
  const vowels = "aeiou"
  let count = 0
  for (const char of text) {
    if (vowels.includes(char.toLowerCase())) {
      count++
    }
  }
  return count
}`,
        tests: [
          {
            name: "Uses a `for...of` loop",
            run: ({ cleanCode }) =>
              /for\s*\(\s*(const|let|var)\s+\w+\s+of\s+/.test(cleanCode) ||
              "Use a `for...of` loop to iterate through characters.",
          },
          {
            name: "Counts vowels in 'Scrimba Rocks' → 3",
            run: ({ getVar }) => {
              const fn = getVar("countVowels");
              if (typeof fn !== "function") return "countVowels is not defined.";
              const got = fn("Scrimba Rocks");
              return got === 3 || `Expected 3, got ${JSON.stringify(got)}`;
            },
          },
          {
            name: "Handles uppercase vowels in 'AEIOU' → 5",
            run: ({ getVar }) => {
              const got = getVar("countVowels")("AEIOU");
              return got === 5 || `Expected 5, got ${JSON.stringify(got)}`;
            },
          },
          {
            name: "Returns 0 for 'rhythm' → 0",
            run: ({ getVar }) => {
              const got = getVar("countVowels")("rhythm");
              return got === 0 || `Expected 0, got ${JSON.stringify(got)}`;
            },
          },
        ],
      },
      {
        id: "t1-dom",
        type: "dom",
        label: "DOM Challenge",
        title: "Playlist Queue Renderer",
        description:
          "Render every song from `tracks` into the `#playlist` list using a `for...of` loop, and update `#track-count` to show the total number of tracks (e.g. `4 tracks`).",
        requirements: [
          "Use a `for...of` loop over `tracks`.",
          "For each track, render `<li class=\"track-item\">` containing the track's `title`, `artist`, and `duration`.",
          "Insert all list items into `#playlist`.",
          "Set `#track-count` text to `${tracks.length} tracks`.",
        ],
        html: `<div class="player-card">
  <header class="player-head">
    <div>
      <p class="eyebrow">Up Next</p>
      <h2>Lo-Fi Coding Beats</h2>
    </div>
    <span class="badge" id="track-count">0 tracks</span>
  </header>
  <ul class="playlist" id="playlist"></ul>
</div>`,
        css: `body { background: #0f172a; color: #f8fafc; padding: 20px; }
.player-card { max-width: 440px; margin: 0 auto; background: #1e293b; border-radius: 16px; padding: 20px; border: 1px solid #334155; }
.player-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
.eyebrow { margin: 0; font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em; color: #38bdf8; font-weight: 700; }
h2 { margin: 2px 0 0; font-size: 20px; }
.badge { background: rgba(56,189,248,0.18); color: #7dd3fc; padding: 5px 10px; border-radius: 999px; font-size: 12px; font-weight: 700; }
.playlist { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 10px; }
.track-item { display: flex; justify-content: space-between; align-items: center; background: #0f172a; border: 1px solid #334155; padding: 12px 14px; border-radius: 10px; }
.track-title { font-weight: 700; display: block; font-size: 14px; }
.track-artist { font-size: 12px; color: #94a3b8; }
.track-dur { font-family: monospace; font-size: 12px; color: #38bdf8; }`,
        starterCode: `const tracks = [
  { title: "Midnight Syntax", artist: "Loop Collective", duration: "3:14" },
  { title: "Async Rain", artist: "Koda Beats", duration: "2:48" },
  { title: "Coffee & Console", artist: "Dev Chill", duration: "4:02" },
  { title: "Pixel Sunset", artist: "Nora Synth", duration: "3:35" }
]

const playlistEl = document.getElementById("playlist")
const countEl = document.getElementById("track-count")

// 1. Build HTML using a for...of loop over tracks
// Each item should be:
// <li class="track-item">
//   <div>
//     <span class="track-title">TITLE</span>
//     <span class="track-artist">ARTIST</span>
//   </div>
//   <span class="track-dur">DURATION</span>
// </li>
// 2. Render into playlistEl and update countEl textContent to "4 tracks"
`,
        hints: [
          "Start with `let html = ''`, loop with `for (const track of tracks)` and append each `<li class=\"track-item\">...</li>` template literal to `html`.",
          "After the loop finishes, assign `playlistEl.innerHTML = html` and `countEl.textContent = `${tracks.length} tracks``.",
          `let html = ""\nfor (const track of ___) {\n  html += \`<li class="track-item">\n    <div>\n      <span class="track-title">\${track.___}</span>\n      <span class="track-artist">\${track.___}</span>\n    </div>\n    <span class="track-dur">\${track.___}</span>\n  </li>\`\n}\nplaylistEl.innerHTML = ___\ncountEl.textContent = \`\${tracks.length} tracks\``,
        ],
        solution: `const tracks = [
  { title: "Midnight Syntax", artist: "Loop Collective", duration: "3:14" },
  { title: "Async Rain", artist: "Koda Beats", duration: "2:48" },
  { title: "Coffee & Console", artist: "Dev Chill", duration: "4:02" },
  { title: "Pixel Sunset", artist: "Nora Synth", duration: "3:35" }
]

const playlistEl = document.getElementById("playlist")
const countEl = document.getElementById("track-count")

let html = ""
for (const track of tracks) {
  html += \`<li class="track-item">
    <div>
      <span class="track-title">\${track.title}</span>
      <span class="track-artist">\${track.artist}</span>
    </div>
    <span class="track-dur">\${track.duration}</span>
  </li>\`
}

playlistEl.innerHTML = html
countEl.textContent = \`\${tracks.length} tracks\``,
        tests: [
          {
            name: "Uses a `for...of` loop",
            run: ({ cleanCode }) =>
              /for\s*\(\s*(const|let|var)\s+\w+\s+of\s+/.test(cleanCode) ||
              "Use a `for...of` loop to iterate through `tracks`.",
          },
          {
            name: "Renders 4 `.track-item` elements inside `#playlist`",
            run: ({ doc }) => {
              const items = doc.querySelectorAll("#playlist .track-item");
              return items.length === 4 || `Expected 4 .track-item elements, found ${items.length}.`;
            },
          },
          {
            name: "Displays track titles, artists, and durations",
            run: ({ doc }) => {
              const text = doc.getElementById("playlist").textContent;
              return (
                (text.includes("Midnight Syntax") &&
                  text.includes("Koda Beats") &&
                  text.includes("3:35")) ||
                "Missing expected title, artist, or duration text inside #playlist."
              );
            },
          },
          {
            name: "Updates `#track-count` to '4 tracks'",
            run: ({ doc }) => {
              const txt = doc.getElementById("track-count").textContent.trim();
              return txt === "4 tracks" || `Expected '4 tracks', got '${txt}'.`;
            },
          },
        ],
      },
    ],
  },

  // =========================================================================
  // TOPIC 2: for...in loop
  // =========================================================================
  {
    id: "for-in",
    number: 2,
    title: "for...in loop",
    tagline: "Iterate over every property key inside a JavaScript object.",
    concept: {
      summary:
        "The `for...in` loop walks through every enumerable **key** (property name) of an object. To read the value for that key, use bracket notation: `obj[key]` — NOT dot notation `obj.key`!",
      mentalModel:
        "Think: 'For each KEY IN this object, look up `obj[key]`.' Use `for...in` for Objects (`{}`), and `for...of` for Arrays (`[]`).",
      whenToUse: [
        "Inspecting all properties of a configuration, stats, or dictionary object.",
        "Building dynamic key-value UI tables or counting property types on an object.",
        "Avoid using `for...in` on arrays (keys come back as strings `'0'`, `'1'` and order/inherited keys can surprise you).",
      ],
      syntax: `const hero = { name: "Aria", level: 12, class: "Mage" }

for (const key in hero) {
  console.log(key, "=>", hero[key])
}
// name => Aria
// level => 12
// class => Mage`,
      pitfall:
        "Never write `hero.key` inside `for (const key in hero)`! Dot notation looks for a literal property named `'key'`. Always use bracket notation `hero[key]`.",
    },
    challenges: [
      {
        id: "t2-drill-1",
        type: "drill",
        label: "Drill 1",
        title: "Format Object Specs into Labels",
        description:
          "Write `getPropertyLabels(specs)` using a `for...in` loop to return an array of formatted strings like `\"cpu: M3\"` for every key in `specs`.",
        requirements: [
          "Use a `for...in` loop.",
          "Access each property's value with bracket notation `specs[key]`.",
          "Return an array of `\"${key}: ${specs[key]}\"` strings.",
        ],
        starterCode: `function getPropertyLabels(specs) {
  // Use for...in to build and return an array of "key: value" strings
  
}

console.log(getPropertyLabels({ cpu: "M3", ram: "16GB" }))
// Expected: ["cpu: M3", "ram: 16GB"]
`,
        hints: [
          "Create `const labels = []`, loop with `for (const key in specs)`, and push `` `${key}: ${specs[key]}` `` into `labels`.",
          "Pseudocode:\n1. const labels = []\n2. for (const key in specs):\n     labels.push(`${key}: ${specs[key]}`)\n3. return labels",
          `function getPropertyLabels(specs) {\n  const labels = []\n  for (const key in ___) {\n    labels.push(\`\${key}: \${specs[___]}\`)\n  }\n  return ___\n}`,
        ],
        solution: `function getPropertyLabels(specs) {
  const labels = []
  for (const key in specs) {
    labels.push(\`\${key}: \${specs[key]}\`)
  }
  return labels
}`,
        tests: [
          {
            name: "Uses a `for...in` loop",
            run: ({ cleanCode }) =>
              /for\s*\(\s*(const|let|var)\s+\w+\s+in\s+/.test(cleanCode) ||
              "Use `for (const key in specs)`.",
          },
          {
            name: "Formats laptop specs correctly",
            run: ({ getVar }) => {
              const fn = getVar("getPropertyLabels");
              if (typeof fn !== "function") return "getPropertyLabels is not defined.";
              const got = fn({ cpu: "M3", ram: "16GB" });
              return (
                JSON.stringify(got) === JSON.stringify(["cpu: M3", "ram: 16GB"]) ||
                `Expected ["cpu: M3", "ram: 16GB"], got ${JSON.stringify(got)}`
              );
            },
          },
          {
            name: "Returns [] for an empty object {}",
            run: ({ getVar }) => {
              const got = getVar("getPropertyLabels")({});
              return (
                Array.isArray(got) && got.length === 0
                  ? true
                  : `Expected [], got ${JSON.stringify(got)}`
              );
            },
          },
        ],
      },
      {
        id: "t2-drill-2",
        type: "drill",
        label: "Drill 2",
        title: "Count Numeric Properties",
        description:
          "Write `countNumericProps(obj)` using `for...in` to count how many properties in `obj` have a value of type `'number'`.",
        requirements: [
          "Use a `for...in` loop.",
          "Check `typeof obj[key] === 'number'`.",
          "Return the count.",
        ],
        starterCode: `function countNumericProps(obj) {
  // Count how many property values in obj are numbers
  
}

console.log(countNumericProps({ name: "Kai", hp: 100, mp: 45, alive: true }))
// Expected: 2
`,
        hints: [
          "Initialize `let count = 0` and inside `for (const key in obj)`, check `typeof obj[key] === 'number'`.",
          "Pseudocode:\n1. let count = 0\n2. for (const key in obj):\n     if typeof obj[key] === 'number':\n       count++\n3. return count",
          `function countNumericProps(obj) {\n  let count = 0\n  for (const key in ___) {\n    if (typeof obj[___] === "number") {\n      count++\n    }\n  }\n  return ___\n}`,
        ],
        solution: `function countNumericProps(obj) {
  let count = 0
  for (const key in obj) {
    if (typeof obj[key] === "number") {
      count++
    }
  }
  return count
}`,
        tests: [
          {
            name: "Uses a `for...in` loop",
            run: ({ cleanCode }) =>
              /for\s*\(\s*(const|let|var)\s+\w+\s+in\s+/.test(cleanCode) ||
              "Use a `for...in` loop.",
          },
          {
            name: "Counts 2 numeric props in mixed object",
            run: ({ getVar }) => {
              const got = getVar("countNumericProps")({ name: "Kai", hp: 100, mp: 45, alive: true });
              return got === 2 || `Expected 2, got ${JSON.stringify(got)}`;
            },
          },
          {
            name: "Handles 0 as a valid number",
            run: ({ getVar }) => {
              const got = getVar("countNumericProps")({ score: 0, label: "0" });
              return got === 1 || `Expected 1 (0 is a number, '0' is a string), got ${JSON.stringify(got)}`;
            },
          },
        ],
      },
      {
        id: "t2-dom",
        type: "dom",
        label: "DOM Challenge",
        title: "RPG Character Stats Card",
        description:
          "Use a `for...in` loop over `heroStats` to render a visual stat bar inside `#stats-list` for every skill, with each bar's width set to the stat's percentage value.",
        requirements: [
          "Loop over `heroStats` with `for...in`.",
          "Render `<div class=\"stat-row\">` for each stat containing the stat name, numeric value, and `.bar-fill` with `style=\"width: VALUE%\"`.",
          "Render all rows into `#stats-list`.",
        ],
        html: `<div class="hero-card">
  <div class="hero-top">
    <div class="avatar">⚔️</div>
    <div>
      <h2>Lyra the Debugger</h2>
      <p>Level 18 Code Knight</p>
    </div>
  </div>
  <div class="stats-list" id="stats-list"></div>
</div>`,
        css: `body { background: #0f172a; color: #f8fafc; padding: 20px; }
.hero-card { max-width: 420px; margin: 0 auto; background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 20px; }
.hero-top { display: flex; align-items: center; gap: 14px; margin-bottom: 18px; }
.avatar { width: 48px; height: 48px; border-radius: 12px; background: #312e81; display: grid; place-items: center; font-size: 24px; }
h2 { margin: 0; font-size: 18px; }
p { margin: 2px 0 0; font-size: 12px; color: #94a3b8; }
.stats-list { display: flex; flex-direction: column; gap: 12px; }
.stat-meta { display: flex; justify-content: space-between; font-size: 12.5px; margin-bottom: 5px; text-transform: capitalize; font-weight: 600; }
.bar-bg { height: 10px; background: #0f172a; border-radius: 999px; overflow: hidden; }
.bar-fill { height: 100%; background: linear-gradient(90deg, #14b8a6, #38bdf8); border-radius: 999px; }`,
        starterCode: `const heroStats = {
  strength: 82,
  agility: 68,
  focus: 95,
  stamina: 74
}

const statsListEl = document.getElementById("stats-list")

// Use for...in over heroStats to render each stat:
// <div class="stat-row">
//   <div class="stat-meta">
//     <span>STAT_NAME</span>
//     <span>VALUE%</span>
//   </div>
//   <div class="bar-bg">
//     <div class="bar-fill" style="width: VALUE%"></div>
//   </div>
// </div>
`,
        hints: [
          "Remember: `for (const stat in heroStats)` gives you the key (`'strength'`), and `heroStats[stat]` gives you `82`.",
          "Accumulate the HTML template in `let html = ''` inside the `for...in` loop, then assign `statsListEl.innerHTML = html`.",
          `let html = ""\nfor (const stat in ___) {\n  const value = heroStats[___]\n  html += \`<div class="stat-row">\n    <div class="stat-meta">\n      <span>\${stat}</span>\n      <span>\${value}%</span>\n    </div>\n    <div class="bar-bg">\n      <div class="bar-fill" style="width: \${value}%"></div>\n    </div>\n  </div>\`\n}\nstatsListEl.innerHTML = html`,
        ],
        solution: `const heroStats = {
  strength: 82,
  agility: 68,
  focus: 95,
  stamina: 74
}

const statsListEl = document.getElementById("stats-list")

let html = ""
for (const stat in heroStats) {
  const value = heroStats[stat]
  html += \`<div class="stat-row">
    <div class="stat-meta">
      <span>\${stat}</span>
      <span>\${value}%</span>
    </div>
    <div class="bar-bg">
      <div class="bar-fill" style="width: \${value}%"></div>
    </div>
  </div>\`
}
statsListEl.innerHTML = html`,
        tests: [
          {
            name: "Uses a `for...in` loop",
            run: ({ cleanCode }) =>
              /for\s*\(\s*(const|let|var)\s+\w+\s+in\s+/.test(cleanCode) ||
              "Use `for...in` to iterate over `heroStats`.",
          },
          {
            name: "Renders 4 `.stat-row` elements",
            run: ({ doc }) => {
              const rows = doc.querySelectorAll("#stats-list .stat-row");
              return rows.length === 4 || `Expected 4 .stat-row elements, found ${rows.length}.`;
            },
          },
          {
            name: "Sets dynamic `.bar-fill` widths matching stat values",
            run: ({ doc }) => {
              const bars = [...doc.querySelectorAll("#stats-list .bar-fill")].map(
                (b) => b.style.width
              );
              return (
                (bars.includes("82%") && bars.includes("95%")) ||
                `Expected bar widths like 82% and 95%, found ${JSON.stringify(bars)}.`
              );
            },
          },
        ],
      },
    ],
  },

  // =========================================================================
  // TOPIC 3: .forEach() method
  // =========================================================================
  {
    id: "forEach",
    number: 3,
    title: ".forEach() method",
    tagline: "Execute a callback function once for each item in an array or NodeList.",
    concept: {
      summary:
        "`.forEach((item, index) => { ... })` runs a function for every element in an array (or `querySelectorAll` NodeList). It is built for **side effects** like updating the DOM, logging, or attaching event listeners — it ALWAYS returns `undefined`.",
      mentalModel:
        "Think: 'Do this action FOR EACH item.' You get both the `item` and optionally its `index` (0, 1, 2...).",
      whenToUse: [
        "Attaching click listeners to every button returned by `document.querySelectorAll(...)`.",
        "Toggling CSS classes on a list of DOM elements.",
        "Logging or mutating external state when you don't need a new array back.",
      ],
      syntax: `const buttons = document.querySelectorAll(".tab-btn")

buttons.forEach((btn, index) => {
  console.log(\`Wiring button #\${index + 1}\`)
  btn.addEventListener("click", () => btn.classList.toggle("active"))
})`,
      pitfall:
        "`.forEach()` ALWAYS returns `undefined` and cannot be stopped early with `break`. If you need a new transformed array, use `.map()` instead!",
    },
    challenges: [
      {
        id: "t3-drill-1",
        type: "drill",
        label: "Drill 1",
        title: "Collect Uppercased Names with .forEach()",
        description:
          "Write `collectUpperNames(names)` that uses `.forEach()` to push each uppercased name into a `result` array and returns `result`.",
        requirements: [
          "Use `.forEach()` on `names`.",
          "Convert each string with `.toUpperCase()` and push into `result`.",
          "Return `result` without mutating `names`.",
        ],
        starterCode: `function collectUpperNames(names) {
  const result = []
  // Use names.forEach(...) to push uppercased names into result
  
  return result
}

console.log(collectUpperNames(["milan", "ada", "linus"]))
// Expected: ["MILAN", "ADA", "LINUS"]
`,
        hints: [
          "Pass an arrow function `(name) => { ... }` to `names.forEach(...)`.",
          "Inside the callback: `result.push(name.toUpperCase())`.",
          `function collectUpperNames(names) {\n  const result = []\n  names.forEach((name) => {\n    result.push(name.___())\n  })\n  return result\n}`,
        ],
        solution: `function collectUpperNames(names) {
  const result = []
  names.forEach((name) => {
    result.push(name.toUpperCase())
  })
  return result
}`,
        tests: [
          {
            name: "Uses `.forEach()`",
            run: ({ cleanCode }) =>
              cleanCode.includes(".forEach(") || "Use `.forEach()` to iterate.",
          },
          {
            name: "Returns uppercased names",
            run: ({ getVar }) => {
              const input = ["milan", "ada", "linus"];
              const got = getVar("collectUpperNames")(input);
              return (
                JSON.stringify(got) === JSON.stringify(["MILAN", "ADA", "LINUS"]) ||
                `Expected ["MILAN","ADA","LINUS"], got ${JSON.stringify(got)}`
              );
            },
          },
          {
            name: "Does not mutate original array",
            run: ({ getVar }) => {
              const input = ["milan", "ada"];
              getVar("collectUpperNames")(input);
              return input[0] === "milan" || "Do not mutate the original `names` array.";
            },
          },
        ],
      },
      {
        id: "t3-drill-2",
        type: "drill",
        label: "Drill 2",
        title: "Numbered List Using the Index Parameter",
        description:
          "Use the second parameter of `.forEach((item, index) => ...)` in `tagWithIndex(items)` to return `[\"1. Milk\", \"2. Eggs\", ...]` (1-based numbering!).",
        requirements: [
          "Use `.forEach((item, index) => ...)`.",
          "Start numbering at `1` (not `0`).",
          "Format each entry as `${index + 1}. ${item}`.",
        ],
        starterCode: `function tagWithIndex(items) {
  const numbered = []
  // Use .forEach((item, index) => ...)
  
  return numbered
}

console.log(tagWithIndex(["Milk", "Eggs", "Bread"]))
// Expected: ["1. Milk", "2. Eggs", "3. Bread"]
`,
        hints: [
          "`.forEach()` passes `(element, index)` to your callback automatically.",
          "Since arrays start at index `0`, use `index + 1` inside a template literal.",
          `function tagWithIndex(items) {\n  const numbered = []\n  items.forEach((item, index) => {\n    numbered.push(\`\${index + ___}. \${___}\`)\n  })\n  return numbered\n}`,
        ],
        solution: `function tagWithIndex(items) {
  const numbered = []
  items.forEach((item, index) => {
    numbered.push(\`\${index + 1}. \${item}\`)
  })
  return numbered
}`,
        tests: [
          {
            name: "Uses `.forEach()`",
            run: ({ cleanCode }) =>
              cleanCode.includes(".forEach(") || "Use `.forEach()`.",
          },
          {
            name: "Numbers items starting at 1",
            run: ({ getVar }) => {
              const got = getVar("tagWithIndex")(["Milk", "Eggs", "Bread"]);
              return (
                JSON.stringify(got) === JSON.stringify(["1. Milk", "2. Eggs", "3. Bread"]) ||
                `Expected ["1. Milk","2. Eggs","3. Bread"], got ${JSON.stringify(got)}`
              );
            },
          },
        ],
      },
      {
        id: "t3-dom",
        type: "dom",
        label: "DOM Challenge",
        title: "Notification Center & Mark-All-Read",
        description:
          "First render each notification from `alerts` into `#notif-list` using `.forEach()`. Then wire `#mark-all-btn` so clicking it uses `.forEach()` on all `.notif-card` DOM elements to add the `.read` class!",
        requirements: [
          "Use `.forEach()` to append `<div class=\"notif-card\">` items to `#notif-list`.",
          "Add a `click` listener to `#mark-all-btn`.",
          "Inside the click handler, select all `.notif-card` elements and use `.forEach()` to call `card.classList.add('read')`.",
        ],
        html: `<div class="inbox">
  <div class="inbox-header">
    <h2>Notifications</h2>
    <button id="mark-all-btn" type="button">Mark all read</button>
  </div>
  <div id="notif-list" class="notif-list"></div>
</div>`,
        css: `body { background: #0f172a; color: #f8fafc; padding: 20px; }
.inbox { max-width: 440px; margin: 0 auto; background: #1e293b; border-radius: 16px; padding: 20px; border: 1px solid #334155; }
.inbox-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
h2 { margin: 0; font-size: 18px; }
#mark-all-btn { background: #0ea5e9; color: #fff; border: none; padding: 8px 12px; border-radius: 8px; font-weight: 600; cursor: pointer; }
.notif-list { display: flex; flex-direction: column; gap: 10px; }
.notif-card { padding: 12px 14px; border-radius: 10px; background: #0f172a; border-left: 4px solid #38bdf8; font-size: 13.5px; transition: opacity 0.2s; }
.notif-card.read { opacity: 0.45; border-left-color: #475569; text-decoration: line-through; }`,
        starterCode: `const alerts = [
  "Your pull request was approved!",
  "New Scrimba challenge unlocked",
  "Daily coding streak: 5 days"
]

const notifListEl = document.getElementById("notif-list")
const markAllBtn = document.getElementById("mark-all-btn")

// 1. Use alerts.forEach(...) to render <div class="notif-card">...</div> into notifListEl

// 2. On markAllBtn click, select all ".notif-card" elements and use .forEach()
//    to add the "read" class to every card
`,
        hints: [
          "You can build HTML with `alerts.forEach(...)` and set `notifListEl.innerHTML`, OR create elements with `document.createElement('div')` and append them.",
          "Inside `markAllBtn.addEventListener('click', () => { ... })`, call `document.querySelectorAll('.notif-card').forEach((card) => card.classList.add('read'))`.",
          `let html = ""\nalerts.forEach((msg) => {\n  html += \`<div class="notif-card">\${___}</div>\`\n})\nnotifListEl.innerHTML = html\n\nmarkAllBtn.addEventListener("click", () => {\n  document.querySelectorAll(".notif-card").forEach((card) => {\n    card.classList.add("___")\n  })\n})`,
        ],
        solution: `const alerts = [
  "Your pull request was approved!",
  "New Scrimba challenge unlocked",
  "Daily coding streak: 5 days"
]

const notifListEl = document.getElementById("notif-list")
const markAllBtn = document.getElementById("mark-all-btn")

let html = ""
alerts.forEach((msg) => {
  html += \`<div class="notif-card">\${msg}</div>\`
})
notifListEl.innerHTML = html

markAllBtn.addEventListener("click", () => {
  document.querySelectorAll(".notif-card").forEach((card) => {
    card.classList.add("read")
  })
})`,
        tests: [
          {
            name: "Uses `.forEach()`",
            run: ({ cleanCode }) =>
              cleanCode.includes(".forEach(") || "Use `.forEach()` in your solution.",
          },
          {
            name: "Renders 3 `.notif-card` elements initially without `.read`",
            run: ({ doc }) => {
              const cards = doc.querySelectorAll("#notif-list .notif-card");
              if (cards.length !== 3) return `Expected 3 .notif-card elements, found ${cards.length}.`;
              const alreadyRead = [...cards].some((c) => c.classList.contains("read"));
              return !alreadyRead || "Cards should start unread (without .read class).";
            },
          },
          {
            name: "Clicking `#mark-all-btn` adds `.read` to all 3 cards",
            run: ({ doc }) => {
              doc.getElementById("mark-all-btn").click();
              const cards = [...doc.querySelectorAll("#notif-list .notif-card")];
              const allRead = cards.length === 3 && cards.every((c) => c.classList.contains("read"));
              return allRead || "After clicking #mark-all-btn, every .notif-card should have class 'read'.";
            },
          },
        ],
      },
    ],
  },

  // =========================================================================
  // TOPIC 4: .includes() method
  // =========================================================================
  {
    id: "includes",
    number: 4,
    title: ".includes() method",
    tagline: "Instantly check if an array or string contains a target value.",
    concept: {
      summary:
        "`.includes(value)` returns a boolean: `true` if the value exists in the array (or substring exists in the string), and `false` otherwise. Clean, expressive, and way nicer than `indexOf(...) !== -1`!",
      mentalModel:
        "Think: 'Does this list INCLUDE X?' Always gives a crisp `true` or `false`.",
      whenToUse: [
        "Checking permissions, roles, tags, or VIP guest lists (`roles.includes('admin')`).",
        "Checking whether a string contains a keyword or domain (`email.includes('@gmail.com')`).",
        "Combining with `.toLowerCase()` when you want case-insensitive matching.",
      ],
      syntax: `const allowedRoles = ["admin", "editor", "mentor"]
console.log(allowedRoles.includes("mentor")) // true
console.log(allowedRoles.includes("guest"))  // false

const msg = "JavaScript loops are fun"
console.log(msg.includes("loops")) // true`,
      pitfall:
        "`.includes()` is **case-sensitive**! `['Milan'].includes('milan')` returns `false`. Normalize case (e.g. `.toLowerCase()`) if user input might vary in capitalization.",
    },
    challenges: [
      {
        id: "t4-drill-1",
        type: "drill",
        label: "Drill 1",
        title: "Check VIP Access",
        description:
          "Write `hasVipAccess(guestList, name)` that uses `.includes()` to return `true` if `name` is in `guestList` and `false` otherwise.",
        requirements: [
          "Use `.includes()` on `guestList`.",
          "Return the boolean directly.",
        ],
        starterCode: `function hasVipAccess(guestList, name) {
  // Check if guestList includes name
  
}

console.log(hasVipAccess(["Ada", "Grace", "Alan"], "Grace")) // true
console.log(hasVipAccess(["Ada", "Grace", "Alan"], "Bob"))   // false
`,
        hints: [
          "`.includes()` already returns `true` or `false` — you don't even need an `if` statement!",
          "Return `guestList.includes(name)`.",
          `function hasVipAccess(guestList, name) {\n  return guestList.___(___)\n}`,
        ],
        solution: `function hasVipAccess(guestList, name) {
  return guestList.includes(name)
}`,
        tests: [
          {
            name: "Uses `.includes()`",
            run: ({ cleanCode }) =>
              cleanCode.includes(".includes(") || "Use `.includes()`.",
          },
          {
            name: "Returns true when guest is on the list",
            run: ({ getVar }) =>
              getVar("hasVipAccess")(["Ada", "Grace", "Alan"], "Grace") === true ||
              "Expected true for 'Grace'.",
          },
          {
            name: "Returns false when guest is missing",
            run: ({ getVar }) =>
              getVar("hasVipAccess")(["Ada", "Grace", "Alan"], "Bob") === false ||
              "Expected false for 'Bob'.",
          },
        ],
      },
      {
        id: "t4-drill-2",
        type: "drill",
        label: "Drill 2",
        title: "Detect Blocked Email Domain",
        description:
          "Write `isBlockedEmail(email, blockedDomains)` that checks if `email` (lowercased) includes ANY domain from `blockedDomains`.",
        requirements: [
          "Normalize `email` to lowercase first.",
          "Loop over `blockedDomains` and check `lowerEmail.includes(domain)`.",
          "Return `true` if matched, otherwise `false`.",
        ],
        starterCode: `function isBlockedEmail(email, blockedDomains) {
  // Return true if email contains any blocked domain (case-insensitive)
  
}

console.log(isBlockedEmail("user@SPAM.io", ["spam.io", "fake.net"])) // true
console.log(isBlockedEmail("milan@scrimba.com", ["spam.io", "fake.net"])) // false
`,
        hints: [
          "Store `const lower = email.toLowerCase()`. Then loop through `blockedDomains` with `for...of`.",
          "If `lower.includes(domain.toLowerCase())`, immediately `return true`. After the loop, `return false`.",
          `function isBlockedEmail(email, blockedDomains) {\n  const lower = email.toLowerCase()\n  for (const domain of ___) {\n    if (lower.includes(domain.toLowerCase())) {\n      return ___\n    }\n  }\n  return ___\n}`,
        ],
        solution: `function isBlockedEmail(email, blockedDomains) {
  const lower = email.toLowerCase()
  for (const domain of blockedDomains) {
    if (lower.includes(domain.toLowerCase())) {
      return true
    }
  }
  return false
}`,
        tests: [
          {
            name: "Uses `.includes()`",
            run: ({ cleanCode }) =>
              cleanCode.includes(".includes(") || "Use `.includes()`.",
          },
          {
            name: "Detects blocked domain case-insensitively",
            run: ({ getVar }) =>
              getVar("isBlockedEmail")("user@SPAM.io", ["spam.io", "fake.net"]) === true ||
              "Expected true for 'user@SPAM.io'.",
          },
          {
            name: "Allows clean email addresses",
            run: ({ getVar }) =>
              getVar("isBlockedEmail")("milan@scrimba.com", ["spam.io", "fake.net"]) === false ||
              "Expected false for 'milan@scrimba.com'.",
          },
        ],
      },
      {
        id: "t4-dom",
        type: "dom",
        label: "DOM Challenge",
        title: "VIP Door Bouncer App",
        description:
          "Wire the `#check-btn` button: read `#guest-input` (trimmed & lowercased), check if `vipGuests` `.includes()` it, and update `#status-banner` text & CSS class (`.granted` or `.denied`).",
        requirements: [
          "On `#check-btn` click, read `guestInput.value.trim().toLowerCase()`.",
          "Use `vipGuests.includes(name)` to verify.",
          "If allowed: set `#status-banner` text to include `Welcome` and className `status granted`.",
          "If not allowed: set `#status-banner` text to include `Sorry` and className `status denied`.",
        ],
        html: `<div class="door-card">
  <h2>🎟️ Scrimba VIP Lounge</h2>
  <p class="hint-names">VIPs: ada, milan, per, tom</p>
  <div class="input-row">
    <input id="guest-input" type="text" placeholder="Enter guest name..." />
    <button id="check-btn" type="button">Check In</button>
  </div>
  <div id="status-banner" class="status">Waiting for guest...</div>
</div>`,
        css: `body { background: #0f172a; color: #f8fafc; padding: 22px; }
.door-card { max-width: 420px; margin: 0 auto; background: #1e293b; padding: 22px; border-radius: 16px; border: 1px solid #334155; }
h2 { margin: 0 0 6px; font-size: 20px; }
.hint-names { margin: 0 0 14px; font-size: 12px; color: #94a3b8; }
.input-row { display: flex; gap: 8px; margin-bottom: 14px; }
input { flex: 1; padding: 10px 12px; border-radius: 8px; border: 1px solid #475569; background: #0f172a; color: #fff; }
button { padding: 10px 16px; border-radius: 8px; border: none; background: #6366f1; color: #fff; font-weight: 700; cursor: pointer; }
.status { padding: 12px 14px; border-radius: 10px; background: #0f172a; font-weight: 600; text-align: center; border: 1px solid #334155; }
.status.granted { background: rgba(34,197,94,0.16); border-color: #22c55e; color: #86efac; }
.status.denied { background: rgba(244,63,94,0.16); border-color: #f43f5e; color: #fda4af; }`,
        starterCode: `const vipGuests = ["ada", "milan", "per", "tom"]

const guestInput = document.getElementById("guest-input")
const checkBtn = document.getElementById("check-btn")
const statusBanner = document.getElementById("status-banner")

// Listen for click on checkBtn:
// 1. Read guestInput.value.trim().toLowerCase()
// 2. Check vipGuests.includes(name)
// 3. Update statusBanner.textContent and statusBanner.className ("status granted" or "status denied")
`,
        hints: [
          "Attach `checkBtn.addEventListener('click', () => { ... })` and normalize the input with `.trim().toLowerCase()`.",
          "Use an `if (vipGuests.includes(name))` branch to set `statusBanner.className = 'status granted'` and `else` for `'status denied'`.",
          `checkBtn.addEventListener("click", () => {\n  const name = guestInput.value.trim().toLowerCase()\n  if (vipGuests.includes(___)) {\n    statusBanner.textContent = \`Welcome, \${name}! Access granted.\`\n    statusBanner.className = "status ___"\n  } else {\n    statusBanner.textContent = "Sorry, you are not on the VIP list."\n    statusBanner.className = "status ___"\n  }\n})`,
        ],
        solution: `const vipGuests = ["ada", "milan", "per", "tom"]

const guestInput = document.getElementById("guest-input")
const checkBtn = document.getElementById("check-btn")
const statusBanner = document.getElementById("status-banner")

checkBtn.addEventListener("click", () => {
  const name = guestInput.value.trim().toLowerCase()
  if (vipGuests.includes(name)) {
    statusBanner.textContent = \`Welcome, \${name}! Access granted.\`
    statusBanner.className = "status granted"
  } else {
    statusBanner.textContent = "Sorry, you are not on the VIP list."
    statusBanner.className = "status denied"
  }
})`,
        tests: [
          {
            name: "Uses `.includes()`",
            run: ({ cleanCode }) =>
              cleanCode.includes(".includes(") || "Use `vipGuests.includes(...)`.",
          },
          {
            name: "Grants access for '  Milan  ' (trimmed & case-insensitive)",
            run: ({ doc }) => {
              const input = doc.getElementById("guest-input");
              const btn = doc.getElementById("check-btn");
              const banner = doc.getElementById("status-banner");
              input.value = "  Milan  ";
              btn.click();
              return (
                (banner.classList.contains("granted") && /welcome/i.test(banner.textContent)) ||
                `Expected class 'granted' and 'Welcome' text, got class='${banner.className}', text='${banner.textContent}'.`
              );
            },
          },
          {
            name: "Denies access for 'Stranger'",
            run: ({ doc }) => {
              const input = doc.getElementById("guest-input");
              const btn = doc.getElementById("check-btn");
              const banner = doc.getElementById("status-banner");
              input.value = "Stranger";
              btn.click();
              return (
                (banner.classList.contains("denied") && /sorry/i.test(banner.textContent)) ||
                `Expected class 'denied' and 'Sorry' text, got class='${banner.className}', text='${banner.textContent}'.`
              );
            },
          },
        ],
      },
    ],
  },

  // =========================================================================
  // TOPIC 5: .map() method
  // =========================================================================
  {
    id: "map",
    number: 5,
    title: ".map() method",
    tagline: "Transform every element in an array into a brand-new array of the same length.",
    concept: {
      summary:
        "`.map()` creates a **new array** by running your callback on every element and collecting every returned value. The original array is untouched, and the new array always has the exact same length.",
      mentalModel:
        "Think of an assembly line: data goes in one end (raw objects or numbers), your `.map()` callback transforms each item, and a brand-new array of transformed items (formatted strings, HTML cards, converted prices) comes out the other end.",
      whenToUse: [
        "Converting units or prices (`usdPrices.map(p => p * 0.92)`).",
        "Extracting one field from an array of objects (`users.map(u => u.email)`).",
        "Turning data objects into HTML card strings (just like `propertyForSaleArr.map(...)` in `practice_for`!).",
      ],
      syntax: `const prices = [10, 20, 50]
const withTax = prices.map((price) => price * 1.2)
// [12, 24, 60] (original 'prices' is still [10, 20, 50])`,
      pitfall:
        "Forgetting `return` inside curly braces `{ ... }`! `nums.map(n => { n * 2 })` produces `[undefined, undefined, ...]`. Either write `return n * 2` or omit the curly braces: `nums.map(n => n * 2)`.",
    },
    challenges: [
      {
        id: "t5-drill-1",
        type: "drill",
        label: "Drill 1",
        title: "Celsius to Fahrenheit Converter",
        description:
          "Write `celsiusToFahrenheit(temps)` using `.map()` to convert every Celsius temperature using `c * 9 / 5 + 32`.",
        requirements: [
          "Use `.map()` on `temps`.",
          "Return the new array without mutating `temps`.",
        ],
        starterCode: `function celsiusToFahrenheit(temps) {
  // Use .map() to convert each Celsius value: c * 9 / 5 + 32
  
}

console.log(celsiusToFahrenheit([0, 20, 100])) // Expected: [32, 68, 212]
`,
        hints: [
          "Call `return temps.map((c) => ...)` with the formula `c * 9 / 5 + 32`.",
          "If you use curly braces `{ ... }`, remember the `return` keyword!",
          `function celsiusToFahrenheit(temps) {\n  return temps.map((c) => ___)\n}`,
        ],
        solution: `function celsiusToFahrenheit(temps) {
  return temps.map((c) => (c * 9) / 5 + 32)
}`,
        tests: [
          {
            name: "Uses `.map()`",
            run: ({ cleanCode }) =>
              cleanCode.includes(".map(") || "Use `.map()`.",
          },
          {
            name: "Converts [0, 20, 100] → [32, 68, 212]",
            run: ({ getVar }) => {
              const got = getVar("celsiusToFahrenheit")([0, 20, 100]);
              return (
                JSON.stringify(got) === JSON.stringify([32, 68, 212]) ||
                `Expected [32, 68, 212], got ${JSON.stringify(got)}`
              );
            },
          },
          {
            name: "Does not mutate original array",
            run: ({ getVar }) => {
              const arr = [0, 10];
              getVar("celsiusToFahrenheit")(arr);
              return arr[0] === 0 || "Do not mutate the input array.";
            },
          },
        ],
      },
      {
        id: "t5-drill-2",
        type: "drill",
        label: "Drill 2",
        title: "Format Product Price Tags",
        description:
          "Write `formatPriceTags(products)` using `.map()` on an array of `{ name, price }` objects to return strings formatted like `\"Espresso - $3.50\"` (always 2 decimal places).",
        requirements: [
          "Use `.map()` on `products`.",
          "Use `.toFixed(2)` on `price`.",
          "Return strings in the format `${product.name} - $${product.price.toFixed(2)}`.",
        ],
        starterCode: `function formatPriceTags(products) {
  // Return an array like ["Espresso - $3.50", "Latte - $4.75"]
  
}

console.log(formatPriceTags([
  { name: "Espresso", price: 3.5 },
  { name: "Latte", price: 4.75 }
]))
`,
        hints: [
          "Destructure or access `product.name` and `product.price.toFixed(2)` inside `.map()`.",
          "Pseudocode:\nreturn products.map(({ name, price }) => `${name} - $${price.toFixed(2)}`)",
          `function formatPriceTags(products) {\n  return products.map((product) => {\n    return \`\${product.___} - $\${product.___.toFixed(2)}\`\n  })\n}`,
        ],
        solution: `function formatPriceTags(products) {
  return products.map((product) => \`\${product.name} - $\${product.price.toFixed(2)}\`)
}`,
        tests: [
          {
            name: "Uses `.map()`",
            run: ({ cleanCode }) =>
              cleanCode.includes(".map(") || "Use `.map()`.",
          },
          {
            name: "Formats objects into price tag strings with 2 decimals",
            run: ({ getVar }) => {
              const got = getVar("formatPriceTags")([
                { name: "Espresso", price: 3.5 },
                { name: "Latte", price: 4.75 },
              ]);
              return (
                JSON.stringify(got) === JSON.stringify(["Espresso - $3.50", "Latte - $4.75"]) ||
                `Expected ["Espresso - $3.50","Latte - $4.75"], got ${JSON.stringify(got)}`
              );
            },
          },
        ],
      },
      {
        id: "t5-dom",
        type: "dom",
        label: "DOM Challenge",
        title: "USD → EUR Product Price Grid",
        description:
          "Use `.map()` on `products` to convert each `priceUSD` into EUR (`priceUSD * 0.92`, formatted with `.toFixed(2)`) and render `.product-card` elements into `#product-grid`!",
        requirements: [
          "Use `.map()` on `products` to transform each product into an HTML card string.",
          "Display each product's `name` and its converted EUR price (`€XX.XX`).",
          "Join the mapped array cleanly with `.join('')` into `#product-grid`.",
        ],
        html: `<div class="shop">
  <header>
    <p class="eyebrow">EU Storefront</p>
    <h2>Tech Gear (Converted to EUR)</h2>
  </header>
  <section id="product-grid" class="grid"></section>
</div>`,
        css: `body { background: #0f172a; color: #f8fafc; padding: 20px; }
.shop { max-width: 520px; margin: 0 auto; }
.eyebrow { margin: 0; font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em; color: #14b8a6; font-weight: 700; }
h2 { margin: 4px 0 16px; font-size: 20px; }
.grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
.product-card { background: #1e293b; border: 1px solid #334155; border-radius: 12px; padding: 14px; }
.product-card h3 { margin: 0 0 6px; font-size: 15px; }
.price { margin: 0; font-size: 18px; font-weight: 800; color: #38bdf8; }`,
        starterCode: `const products = [
  { name: "Mechanical Keyboard", priceUSD: 120 },
  { name: "USB-C Hub", priceUSD: 45 },
  { name: "Ergonomic Mouse", priceUSD: 80 },
  { name: "Desk Mat", priceUSD: 25 }
]

const EUR_RATE = 0.92
const gridEl = document.getElementById("product-grid")

// Use products.map(...) to return:
// <article class="product-card">
//   <h3>NAME</h3>
//   <p class="price">€CONVERTED_PRICE</p>
// </article>
// Then set gridEl.innerHTML (don't forget .join(""))
`,
        hints: [
          "Inside `.map((item) => { ... })`, compute `const eur = (item.priceUSD * EUR_RATE).toFixed(2)`.",
          "Return the `<article class=\"product-card\">...</article>` template string, then chain `.join('')`.",
          `gridEl.innerHTML = products\n  .map((item) => {\n    const eur = (item.priceUSD * ___).toFixed(2)\n    return \`<article class="product-card">\n      <h3>\${item.___}</h3>\n      <p class="price">€\${___}</p>\n    </article>\`\n  })\n  .join("")`,
        ],
        solution: `const products = [
  { name: "Mechanical Keyboard", priceUSD: 120 },
  { name: "USB-C Hub", priceUSD: 45 },
  { name: "Ergonomic Mouse", priceUSD: 80 },
  { name: "Desk Mat", priceUSD: 25 }
]

const EUR_RATE = 0.92
const gridEl = document.getElementById("product-grid")

gridEl.innerHTML = products
  .map((item) => {
    const eur = (item.priceUSD * EUR_RATE).toFixed(2)
    return \`<article class="product-card">
      <h3>\${item.name}</h3>
      <p class="price">€\${eur}</p>
    </article>\`
  })
  .join("")`,
        tests: [
          {
            name: "Uses `.map()`",
            run: ({ cleanCode }) =>
              cleanCode.includes(".map(") || "Use `.map()` to build the product cards.",
          },
          {
            name: "Renders 4 `.product-card` elements",
            run: ({ doc }) => {
              const cards = doc.querySelectorAll("#product-grid .product-card");
              return cards.length === 4 || `Expected 4 .product-card elements, found ${cards.length}.`;
            },
          },
          {
            name: "Converts USD to EUR accurately (e.g. $120 → €110.40, $25 → €23.00)",
            run: ({ doc }) => {
              const text = doc.getElementById("product-grid").textContent;
              return (
                (text.includes("€110.40") && text.includes("€23.00")) ||
                "Expected converted EUR prices €110.40 and €23.00."
              );
            },
          },
          {
            name: "No stray commas between cards",
            run: ({ doc }) => {
              const html = doc.getElementById("product-grid").innerHTML;
              return !html.includes("</article>,") || "Found stray comma between cards! Chain `.join(\"\")`.";
            },
          },
        ],
      },
    ],
  },
];
