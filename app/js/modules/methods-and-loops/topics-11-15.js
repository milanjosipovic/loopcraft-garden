export const topics11To15 = [
  // =========================================================================
  // TOPIC 11: .reduce() method with Objects
  // =========================================================================
  {
    id: "reduce-objects",
    number: 11,
    title: ".reduce() with Objects",
    tagline: "Aggregate arrays of objects into totals, counts, or grouped lookup maps.",
    concept: {
      summary:
        "When reducing an **array of objects**, passing the **initial value** is MANDATORY! Without `, 0` (for numeric sums) or `, {}` (for counting/grouping), JavaScript uses the first *object* as the accumulator, causing `'[object Object]15'` bugs!",
      mentalModel:
        "Always check the shape of your final answer FIRST: want a number? Start at `0`. Want a summary object `{ done: 2, todo: 1 }`? Start at `{}`.",
      whenToUse: [
        "Calculating shopping cart totals (`cart.reduce((sum, item) => sum + item.price * item.qty, 0)`).",
        "Counting occurrences by status or category into an object (`{ info: 3, error: 1 }`).",
      ],
      syntax: `const cart = [
  { name: "Mug", price: 12, qty: 2 },
  { name: "Stickers", price: 4, qty: 3 }
]

const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0)
// 36  (Notice the ", 0" at the end!)`,
      pitfall:
        "Omitting `, 0` when reducing an array of objects makes `sum` start as `{ name: 'Mug', ... }` instead of `0`! Adding a number to an object produces `'[object Object]12'`.",
    },
    challenges: [
      {
        id: "t11-drill-1",
        type: "drill",
        label: "Drill 1",
        title: "Calculate Shopping Cart Total",
        description:
          "Write `calculateCartTotal(cart)` using `.reduce()` on an array of `{ name, price, qty }` objects to return the total cost (`price * qty` summed across all items).",
        requirements: [
          "Use `.reduce()` with initial value `0`.",
          "Multiply `item.price * item.qty` for each item.",
        ],
        starterCode: `function calculateCartTotal(cart) {
  // Use .reduce() with initial value 0 to sum item.price * item.qty
  
}

console.log(calculateCartTotal([
  { name: "Notebook", price: 8, qty: 2 },
  { name: "Pen", price: 2.5, qty: 4 }
])) // Expected: 26
`,
        hints: [
          "Remember to pass `0` as the second argument to `.reduce(callback, 0)`!",
          "Each step returns `total + item.price * item.qty`.",
          `function calculateCartTotal(cart) {\n  return cart.reduce((total, item) => total + item.___ * item.___, ___)\n}`,
        ],
        solution: `function calculateCartTotal(cart) {
  return cart.reduce((total, item) => total + item.price * item.qty, 0)
}`,
        tests: [
          {
            name: "Uses `.reduce()`",
            run: ({ cleanCode }) =>
              cleanCode.includes(".reduce(") || "Use `.reduce()`.",
          },
          {
            name: "Computes 26 for Notebook(8x2) + Pen(2.5x4)",
            run: ({ getVar }) => {
              const got = getVar("calculateCartTotal")([
                { name: "Notebook", price: 8, qty: 2 },
                { name: "Pen", price: 2.5, qty: 4 },
              ]);
              return got === 26 || `Expected 26, got ${JSON.stringify(got)}`;
            },
          },
          {
            name: "Returns 0 for empty cart []",
            run: ({ getVar }) => {
              const got = getVar("calculateCartTotal")([]);
              return got === 0 || `Expected 0, got ${JSON.stringify(got)}`;
            },
          },
        ],
      },
      {
        id: "t11-drill-2",
        type: "drill",
        label: "Drill 2",
        title: "Count Tasks by Status into an Object",
        description:
          "Write `countByStatus(tasks)` using `.reduce()` starting from `{}` to return an object counting how many tasks have each `status` (e.g. `{ done: 2, todo: 1 }`).",
        requirements: [
          "Use `.reduce()` with `{}` as the initial value.",
          "Increment `counts[task.status] = (counts[task.status] || 0) + 1` and return `counts`.",
        ],
        starterCode: `function countByStatus(tasks) {
  // Use .reduce() starting from {} to count each task.status
  
}

console.log(countByStatus([
  { title: "A", status: "done" },
  { title: "B", status: "todo" },
  { title: "C", status: "done" }
])) // Expected: { done: 2, todo: 1 }
`,
        hints: [
          "Start with `{}` as your accumulator (`counts`). For each `task`, read `const s = task.status`.",
          "Update `counts[s] = (counts[s] || 0) + 1`, and DON'T FORGET to `return counts` at the end of the callback!",
          `function countByStatus(tasks) {\n  return tasks.reduce((counts, task) => {\n    const key = task.___\n    counts[key] = (counts[key] || 0) + 1\n    return ___\n  }, {})\n}`,
        ],
        solution: `function countByStatus(tasks) {
  return tasks.reduce((counts, task) => {
    const key = task.status
    counts[key] = (counts[key] || 0) + 1
    return counts
  }, {})
}`,
        tests: [
          {
            name: "Uses `.reduce()`",
            run: ({ cleanCode }) =>
              cleanCode.includes(".reduce(") || "Use `.reduce()`.",
          },
          {
            name: "Returns { done: 2, todo: 1 }",
            run: ({ getVar }) => {
              const got = getVar("countByStatus")([
                { title: "A", status: "done" },
                { title: "B", status: "todo" },
                { title: "C", status: "done" },
              ]);
              return (
                (got && got.done === 2 && got.todo === 1) ||
                `Expected { done: 2, todo: 1 }, got ${JSON.stringify(got)}`
              );
            },
          },
        ],
      },
      {
        id: "t11-dom",
        type: "dom",
        label: "DOM Challenge",
        title: "Checkout Receipt Summary",
        description:
          "Render every item from `cartItems` into `#receipt-rows`, then use `.reduce()` on the `cartItems` objects to display `#total-items` (total quantity) and `#grand-total` (formatted as `$XX.XX`).",
        requirements: [
          "Render each item row `<div class=\"row\">` into `#receipt-rows`.",
          "Use `.reduce()` with initial value `0` to compute total quantity (`#total-items`, e.g. `6 items`).",
          "Use `.reduce()` with initial value `0` to compute grand total (`#grand-total`, e.g. `$69.50`).",
        ],
        html: `<div class="receipt">
  <h2>🧾 Order Receipt</h2>
  <div id="receipt-rows" class="rows"></div>
  <footer class="receipt-foot">
    <div>
      <span class="muted">Total Units</span>
      <strong id="total-items">0 items</strong>
    </div>
    <div class="right">
      <span class="muted">Grand Total</span>
      <strong id="grand-total" class="grand">$0.00</strong>
    </div>
  </footer>
</div>`,
        css: `body { background: #0f172a; color: #f8fafc; padding: 20px; }
.receipt { max-width: 440px; margin: 0 auto; background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 20px; }
h2 { margin: 0 0 14px; font-size: 19px; }
.rows { display: flex; flex-direction: column; gap: 8px; margin-bottom: 16px; }
.row { display: flex; justify-content: space-between; background: #0f172a; padding: 10px 12px; border-radius: 8px; border: 1px solid #334155; font-size: 13.5px; }
.receipt-foot { display: flex; justify-content: space-between; border-top: 1px dashed #475569; padding-top: 14px; }
.muted { display: block; font-size: 11px; color: #94a3b8; text-transform: uppercase; }
.right { text-align: right; }
.grand { font-size: 22px; color: #34d399; }`,
        starterCode: `const cartItems = [
  { name: "Dev Hoodie", price: 42, qty: 1 },
  { name: "Sticker Pack", price: 3.5, qty: 3 },
  { name: "Coffee Mug", price: 8.5, qty: 2 }
]

const rowsEl = document.getElementById("receipt-rows")
const totalItemsEl = document.getElementById("total-items")
const grandTotalEl = document.getElementById("grand-total")

// 1. Render <div class="row"><span>NAME xQTY</span><span>$LINE_TOTAL</span></div> into rowsEl
// 2. Use .reduce() to compute totalQty -> set totalItemsEl to "X items"
// 3. Use .reduce() to compute grandTotal -> set grandTotalEl to "$XX.XX"
`,
        hints: [
          "Line total for each row is `(item.price * item.qty).toFixed(2)`.",
          "Two `.reduce()` calls: one sums `item.qty` from `0`, the other sums `item.price * item.qty` from `0`.",
          `rowsEl.innerHTML = cartItems\n  .map((item) => \`<div class="row"><span>\${item.name} x\${item.qty}</span><span>$\${(item.price * item.qty).toFixed(2)}</span></div>\`)\n  .join("")\n\nconst totalQty = cartItems.reduce((sum, item) => sum + item.___, 0)\nconst grandTotal = cartItems.reduce((sum, item) => sum + item.___ * item.___, 0)\n\ntotalItemsEl.textContent = \`\${totalQty} items\`\ngrandTotalEl.textContent = \`$\${grandTotal.toFixed(2)}\``,
        ],
        solution: `const cartItems = [
  { name: "Dev Hoodie", price: 42, qty: 1 },
  { name: "Sticker Pack", price: 3.5, qty: 3 },
  { name: "Coffee Mug", price: 8.5, qty: 2 }
]

const rowsEl = document.getElementById("receipt-rows")
const totalItemsEl = document.getElementById("total-items")
const grandTotalEl = document.getElementById("grand-total")

rowsEl.innerHTML = cartItems
  .map((item) => \`<div class="row"><span>\${item.name} x\${item.qty}</span><span>$\${(item.price * item.qty).toFixed(2)}</span></div>\`)
  .join("")

const totalQty = cartItems.reduce((sum, item) => sum + item.qty, 0)
const grandTotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0)

totalItemsEl.textContent = \`\${totalQty} items\`
grandTotalEl.textContent = \`$\${grandTotal.toFixed(2)}\``,
        tests: [
          {
            name: "Uses `.reduce()`",
            run: ({ cleanCode }) =>
              cleanCode.includes(".reduce(") || "Use `.reduce()` on `cartItems`.",
          },
          {
            name: "Renders 3 `.row` elements inside `#receipt-rows`",
            run: ({ doc }) => {
              const count = doc.querySelectorAll("#receipt-rows .row").length;
              return count === 3 || `Expected 3 .row elements, found ${count}.`;
            },
          },
          {
            name: "Displays `#total-items` as '6 items' and `#grand-total` as '$69.50'",
            run: ({ doc }) => {
              const qty = doc.getElementById("total-items").textContent.trim();
              const total = doc.getElementById("grand-total").textContent.trim();
              return (
                (qty === "6 items" && total === "$69.50") ||
                `Expected '6 items' and '$69.50', got '${qty}' and '${total}'.`
              );
            },
          },
        ],
      },
    ],
  },

  // =========================================================================
  // TOPIC 12: For loop Break and Continue
  // =========================================================================
  {
    id: "break-continue",
    number: 12,
    title: "for loop break & continue",
    tagline: "Skip a single lap with `continue` or exit the entire loop early with `break`.",
    concept: {
      summary:
        "Classic `for` and `for...of` loops give you surgical control over execution flow: `continue` immediately jumps to the **next iteration** (skipping the rest of the current lap), while `break` **stops the entire loop** on the spot.",
      mentalModel:
        "`continue` = 'Skip this one, keep going.' `break` = 'Emergency stop! Exit the loop right now.'",
      whenToUse: [
        "Scanning logs or streams until an error/sentinel hits (`break`).",
        "Skipping malformed, empty, or debug entries without deeply nesting `if/else` (`continue`).",
        "Whenever you need early exit — remember `.forEach()` CANNOT `break` or `continue`!",
      ],
      syntax: `for (let i = 0; i < logs.length; i++) {
  if (logs[i].level === "DEBUG") continue // skip noisy debug line
  if (logs[i].level === "CRITICAL") break // stop scanning immediately
  console.log(logs[i].message)
}`,
      pitfall:
        "Putting `break` or `continue` inside a `.forEach()` callback causes a `SyntaxError`! Always use a `for` or `for...of` loop when you need early exit.",
    },
    challenges: [
      {
        id: "t12-drill-1",
        type: "drill",
        label: "Drill 1",
        title: "Sum Numbers Until First Negative (break)",
        description:
          "Write `sumUntilNegative(nums)` using a `for` loop and `break`: add numbers to `total`, and stop immediately (`break`) the moment you hit any number `< 0`.",
        requirements: [
          "Use a `for` loop with `break`.",
          "Do NOT include the negative number or anything after it.",
        ],
        starterCode: `function sumUntilNegative(nums) {
  // Loop through nums, add to total, and break when a number is < 0
  
}

console.log(sumUntilNegative([10, 20, 5, -1, 100])) // Expected: 35
`,
        hints: [
          "Start `let total = 0`. Inside `for (let i = 0; i < nums.length; i++)`, check `if (nums[i] < 0) break` BEFORE adding to `total`.",
          "Pseudocode:\nlet total = 0\nfor (let i = 0; i < nums.length; i++) {\n  if (nums[i] < 0) break\n  total += nums[i]\n}\nreturn total",
          `function sumUntilNegative(nums) {\n  let total = 0\n  for (let i = 0; i < nums.length; i++) {\n    if (nums[i] < 0) ___\n    total += nums[i]\n  }\n  return total\n}`,
        ],
        solution: `function sumUntilNegative(nums) {
  let total = 0
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] < 0) break
    total += nums[i]
  }
  return total
}`,
        tests: [
          {
            name: "Uses `break` inside a `for` loop",
            run: ({ cleanCode }) =>
              (/\bfor\s*\(/.test(cleanCode) && /\bbreak\b/.test(cleanCode)) ||
              "Use a `for` loop with `break`.",
          },
          {
            name: "Stops at -1 in [10, 20, 5, -1, 100] → 35",
            run: ({ getVar }) => {
              const got = getVar("sumUntilNegative")([10, 20, 5, -1, 100]);
              return got === 35 || `Expected 35, got ${JSON.stringify(got)}`;
            },
          },
          {
            name: "Returns 0 if first number is negative [-4, 50]",
            run: ({ getVar }) => {
              const got = getVar("sumUntilNegative")([-4, 50]);
              return got === 0 || `Expected 0, got ${JSON.stringify(got)}`;
            },
          },
        ],
      },
      {
        id: "t12-drill-2",
        type: "drill",
        label: "Drill 2",
        title: "Skip Invalid Promo Codes (continue)",
        description:
          "Write `collectValidCodes(codes)` using a `for` loop with `continue`: skip any code that is empty (`\"\"`) or starts with `\"ERR\"`, and collect the rest into a new array.",
        requirements: [
          "Use a `for` loop with `continue`.",
          "Skip empty strings and any string starting with `\"ERR\"`.",
          "Return the array of valid codes.",
        ],
        starterCode: `function collectValidCodes(codes) {
  const valid = []
  // Use a for loop and 'continue' to skip "" or codes starting with "ERR"
  
  return valid
}

console.log(collectValidCodes(["SAVE10", "", "ERR404", "VIP25", "ERR00"]))
// Expected: ["SAVE10", "VIP25"]
`,
        hints: [
          "Check `if (!code || code.startsWith('ERR')) continue` inside the loop.",
          "Any code that wasn't skipped gets pushed: `valid.push(code)`.",
          `function collectValidCodes(codes) {\n  const valid = []\n  for (let i = 0; i < codes.length; i++) {\n    const code = codes[i]\n    if (code === "" || code.startsWith("ERR")) ___\n    valid.push(code)\n  }\n  return valid\n}`,
        ],
        solution: `function collectValidCodes(codes) {
  const valid = []
  for (let i = 0; i < codes.length; i++) {
    const code = codes[i]
    if (code === "" || code.startsWith("ERR")) continue
    valid.push(code)
  }
  return valid
}`,
        tests: [
          {
            name: "Uses `continue` inside a `for` loop",
            run: ({ cleanCode }) =>
              (/\bfor\s*\(/.test(cleanCode) && /\bcontinue\b/.test(cleanCode)) ||
              "Use a `for` loop with `continue`.",
          },
          {
            name: "Skips empty & ERR codes cleanly",
            run: ({ getVar }) => {
              const got = getVar("collectValidCodes")(["SAVE10", "", "ERR404", "VIP25", "ERR00"]);
              return (
                JSON.stringify(got) === JSON.stringify(["SAVE10", "VIP25"]) ||
                `Expected ["SAVE10","VIP25"], got ${JSON.stringify(got)}`
              );
            },
          },
        ],
      },
      {
        id: "t12-dom",
        type: "dom",
        label: "DOM Challenge",
        title: "Server Log Scanner (continue + break)",
        description:
          "Scan `serverLogs` with a `for` loop: `continue` past all `DEBUG` entries so they aren't rendered, render `INFO` and `WARN` entries to `#log-feed`, and `break` immediately upon hitting `CRITICAL` (displaying the critical message inside `#halt-banner` and ignoring any logs after it!).",
        requirements: [
          "Use BOTH `continue` (skip `DEBUG`) and `break` (halt on `CRITICAL`).",
          "Render `<li class=\"log-row\">` elements into `#log-feed` for every non-DEBUG log BEFORE the `CRITICAL` entry (3 entries).",
          "Set `#halt-banner` textContent to include `HALTED:` + the critical message, and add class `visible`.",
        ],
        html: `<div class="scanner">
  <h2>🖥️ Server Log Scanner</h2>
  <div id="halt-banner" class="halt-banner"></div>
  <ul id="log-feed" class="log-feed"></ul>
</div>`,
        css: `body { background: #0f172a; color: #f8fafc; padding: 20px; }
.scanner { max-width: 460px; margin: 0 auto; background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 20px; }
h2 { margin: 0 0 12px; font-size: 19px; }
.halt-banner { display: none; padding: 10px 12px; border-radius: 8px; background: rgba(244,63,94,0.18); border: 1px solid #f43f5e; color: #fda4af; font-weight: 700; font-size: 13px; margin-bottom: 12px; }
.halt-banner.visible { display: block; }
.log-feed { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 8px; }
.log-row { padding: 10px 12px; border-radius: 8px; background: #0f172a; border: 1px solid #334155; font-family: monospace; font-size: 12.5px; }`,
        starterCode: `const serverLogs = [
  { level: "INFO", message: "Server booted on port 3000" },
  { level: "DEBUG", message: "Cache warmed in 12ms" },
  { level: "WARN", message: "Memory usage at 81%" },
  { level: "DEBUG", message: "Heartbeat ping ok" },
  { level: "INFO", message: "Connected to database" },
  { level: "CRITICAL", message: "Disk full on /var/data" },
  { level: "INFO", message: "This line should never render" }
]

const feedEl = document.getElementById("log-feed")
const haltEl = document.getElementById("halt-banner")

// Loop through serverLogs:
// - If entry.level === "DEBUG": continue
// - If entry.level === "CRITICAL": show haltEl ("HALTED: " + entry.message, add "visible" class) and break
// - Otherwise append <li class="log-row">[LEVEL] MESSAGE</li>
`,
        hints: [
          "Keep `let html = ''` before the `for` loop, and set `feedEl.innerHTML = html` after the loop ends.",
          "Order matters! Check `DEBUG` (`continue`) and `CRITICAL` (`haltEl...; break`) BEFORE appending `html += ...`.",
          `let html = ""\nfor (let i = 0; i < serverLogs.length; i++) {\n  const entry = serverLogs[i]\n  if (entry.level === "DEBUG") ___\n  if (entry.level === "CRITICAL") {\n    haltEl.textContent = \`HALTED: \${entry.message}\`\n    haltEl.classList.add("visible")\n    ___\n  }\n  html += \`<li class="log-row">[\${entry.level}] \${entry.message}</li>\`\n}\nfeedEl.innerHTML = html`,
        ],
        solution: `const serverLogs = [
  { level: "INFO", message: "Server booted on port 3000" },
  { level: "DEBUG", message: "Cache warmed in 12ms" },
  { level: "WARN", message: "Memory usage at 81%" },
  { level: "DEBUG", message: "Heartbeat ping ok" },
  { level: "INFO", message: "Connected to database" },
  { level: "CRITICAL", message: "Disk full on /var/data" },
  { level: "INFO", message: "This line should never render" }
]

const feedEl = document.getElementById("log-feed")
const haltEl = document.getElementById("halt-banner")

let html = ""
for (let i = 0; i < serverLogs.length; i++) {
  const entry = serverLogs[i]
  if (entry.level === "DEBUG") continue
  if (entry.level === "CRITICAL") {
    haltEl.textContent = \`HALTED: \${entry.message}\`
    haltEl.classList.add("visible")
    break
  }
  html += \`<li class="log-row">[\${entry.level}] \${entry.message}</li>\`
}
feedEl.innerHTML = html`,
        tests: [
          {
            name: "Uses both `continue` and `break`",
            run: ({ cleanCode }) =>
              (/\bcontinue\b/.test(cleanCode) && /\bbreak\b/.test(cleanCode)) ||
              "Use both `continue` and `break` inside your loop.",
          },
          {
            name: "Renders exactly 3 rows (skips DEBUG, stops before post-CRITICAL INFO)",
            run: ({ doc }) => {
              const rows = doc.querySelectorAll("#log-feed .log-row");
              const text = doc.getElementById("log-feed").textContent;
              if (rows.length !== 3) return `Expected 3 .log-row elements, found ${rows.length}.`;
              if (text.includes("DEBUG")) return "DEBUG entries should be skipped with `continue`.";
              if (text.includes("never render")) return "Loop must `break` at CRITICAL!";
              return true;
            },
          },
          {
            name: "Displays `#halt-banner` with `.visible` and the CRITICAL message",
            run: ({ doc }) => {
              const banner = doc.getElementById("halt-banner");
              return (
                (banner.classList.contains("visible") &&
                  banner.textContent.includes("HALTED:") &&
                  banner.textContent.includes("Disk full")) ||
                "Set #halt-banner text to 'HALTED: Disk full on /var/data' and add class 'visible'."
              );
            },
          },
        ],
      },
    ],
  },

  // =========================================================================
  // TOPIC 13: Various Array Methods
  // =========================================================================
  {
    id: "various-array-methods",
    number: 13,
    title: "Various Array Methods",
    tagline: "Master .find(), .some(), .every(), .sort(), .slice(), and .flat() — your everyday toolkit.",
    concept: {
      summary:
        "Beyond `.map()`, `.filter()`, and `.reduce()`, six array methods show up constantly in real projects: `.find()` (first matching item), `.some()` (at least one passes?), `.every()` (all pass?), `.slice(start, end)` (non-mutating slice), `.sort((a, b) => a - b)` (numeric sort), and `.flat()` (flatten nested arrays).",
      mentalModel:
        "Quick cheat sheet: `.find` → 1st item (or `undefined`). `.some` → boolean (ANY). `.every` → boolean (ALL). `.slice` → safe copy/sub-range. `[...arr].sort((a, b) => b - a)` → safe descending numeric sort!",
      whenToUse: [
        "`.find(fn)` → Look up one item by ID or find the first failing check.",
        "`.some(fn)` / `.every(fn)` → Form validation, permissions, launch readiness.",
        "`[...arr].sort((a, b) => b - a).slice(0, 3)` → Leaderboards & Top-N lists without mutating original state!",
      ],
      syntax: `const scores = [40, 100, 5, 88]
// ALWAYS copy before .sort() and pass a comparator for numbers!
const top3 = [...scores].sort((a, b) => b - a).slice(0, 3) // [100, 88, 40]

const checks = [{ ok: true }, { ok: false }]
checks.every(c => c.ok) // false
checks.some(c => !c.ok) // true`,
      pitfall:
        "Calling `nums.sort()` WITHOUT a compare function sorts numbers alphabetically (`[100, 40, 5]` → `[100, 40, 5]` becomes `[100, 40, 5]` wait: `'100' < '40' < '5'`!) AND mutates the original array! Always write `[...nums].sort((a, b) => a - b)`.",
    },
    challenges: [
      {
        id: "t13-drill-1",
        type: "drill",
        label: "Drill 1",
        title: "Mission Readiness with .every(), .some(), and .find()",
        description:
          "Write `checkLaunchReadiness(systems)` where each system is `{ name, status }` (`'ok'`, `'warn'`, or `'offline'`). Return an object `{ allReady, hasWarning, firstOffline }` using `.every()`, `.some()`, and `.find()`.",
        requirements: [
          "`allReady`: `true` if EVERY system has `status === 'ok'` (use `.every()`).",
          "`hasWarning`: `true` if SOME system has `status === 'warn'` (use `.some()`).",
          "`firstOffline`: the first system object with `status === 'offline'` (use `.find()`).",
        ],
        starterCode: `function checkLaunchReadiness(systems) {
  // Return { allReady, hasWarning, firstOffline } using .every(), .some(), .find()
  
}

console.log(checkLaunchReadiness([
  { name: "Nav", status: "ok" },
  { name: "Fuel", status: "warn" },
  { name: "Comms", status: "offline" }
]))
`,
        hints: [
          "Compute each of the three values separately: `const allReady = systems.every(...)`, `const hasWarning = systems.some(...)`, `const firstOffline = systems.find(...)`.",
          "Return `{ allReady, hasWarning, firstOffline }`.",
          `function checkLaunchReadiness(systems) {\n  const allReady = systems.every((s) => s.status === "___")\n  const hasWarning = systems.some((s) => s.status === "___")\n  const firstOffline = systems.find((s) => s.status === "___")\n  return { allReady, hasWarning, firstOffline }\n}`,
        ],
        solution: `function checkLaunchReadiness(systems) {
  const allReady = systems.every((s) => s.status === "ok")
  const hasWarning = systems.some((s) => s.status === "warn")
  const firstOffline = systems.find((s) => s.status === "offline")
  return { allReady, hasWarning, firstOffline }
}`,
        tests: [
          {
            name: "Uses `.every()`, `.some()`, and `.find()`",
            run: ({ cleanCode }) =>
              (cleanCode.includes(".every(") &&
                cleanCode.includes(".some(") &&
                cleanCode.includes(".find(")) ||
              "Use `.every()`, `.some()`, and `.find()`.",
          },
          {
            name: "Detects warnings & first offline system accurately",
            run: ({ getVar }) => {
              const res = getVar("checkLaunchReadiness")([
                { name: "Nav", status: "ok" },
                { name: "Fuel", status: "warn" },
                { name: "Comms", status: "offline" },
                { name: "Radar", status: "offline" },
              ]);
              return (
                (res &&
                  res.allReady === false &&
                  res.hasWarning === true &&
                  res.firstOffline?.name === "Comms") ||
                `Unexpected result: ${JSON.stringify(res)}`
              );
            },
          },
          {
            name: "Reports allReady=true when all systems are 'ok'",
            run: ({ getVar }) => {
              const res = getVar("checkLaunchReadiness")([
                { name: "Nav", status: "ok" },
                { name: "Fuel", status: "ok" },
              ]);
              return (
                (res.allReady === true && res.hasWarning === false && res.firstOffline === undefined) ||
                `Expected allReady:true, hasWarning:false, firstOffline:undefined; got ${JSON.stringify(res)}`
              );
            },
          },
        ],
      },
      {
        id: "t13-drill-2",
        type: "drill",
        label: "Drill 2",
        title: "Non-Mutating Top 3 Leaderboard (.sort + .slice)",
        description:
          "Write `getTopThreeScores(scores)` that returns the 3 highest scores in descending order WITHOUT mutating the original `scores` array!",
        requirements: [
          "Copy `scores` first (e.g. `[...scores]` or `scores.slice()`).",
          "Sort numerically descending with `.sort((a, b) => b - a)`.",
          "Take the first 3 with `.slice(0, 3)`.",
        ],
        starterCode: `function getTopThreeScores(scores) {
  // Return top 3 highest numbers descending WITHOUT mutating scores
  
}

const raw = [42, 105, 8, 99, 64]
console.log(getTopThreeScores(raw)) // Expected: [105, 99, 64]
console.log("Original untouched:", raw)
`,
        hints: [
          "Use `[...scores]` to clone the array before calling `.sort(...)`.",
          "Remember numeric descending sort is `.sort((a, b) => b - a)` — then chain `.slice(0, 3)`.",
          `function getTopThreeScores(scores) {\n  return [...scores].sort((a, b) => ___ - ___).slice(0, ___)\n}`,
        ],
        solution: `function getTopThreeScores(scores) {
  return [...scores].sort((a, b) => b - a).slice(0, 3)
}`,
        tests: [
          {
            name: "Uses `.sort()` and `.slice()`",
            run: ({ cleanCode }) =>
              (cleanCode.includes(".sort(") && cleanCode.includes(".slice(")) ||
              "Use `.sort()` and `.slice()`.",
          },
          {
            name: "Returns [105, 99, 64] numerically (not alphabetical!)",
            run: ({ getVar }) => {
              const raw = [42, 105, 8, 99, 64];
              const got = getVar("getTopThreeScores")(raw);
              return (
                JSON.stringify(got) === JSON.stringify([105, 99, 64]) ||
                `Expected [105, 99, 64], got ${JSON.stringify(got)}`
              );
            },
          },
          {
            name: "Does NOT mutate original array",
            run: ({ getVar }) => {
              const raw = [42, 105, 8, 99, 64];
              getVar("getTopThreeScores")(raw);
              return (
                JSON.stringify(raw) === JSON.stringify([42, 105, 8, 99, 64]) ||
                "Original array was mutated! Copy it with `[...scores]` first."
              );
            },
          },
        ],
      },
      {
        id: "t13-dom",
        type: "dom",
        label: "DOM Challenge",
        title: "Mission Control Telemetry Panel",
        description:
          "Use `.every()` to set `#launch-status` (`GO FOR LAUNCH` vs `HOLD LAUNCH`), use `.find()` to display the first failing subsystem inside `#blocker-box`, and use `[...responseMs].sort((a, b) => a - b).slice(0, 3)` to render the 3 fastest ping times into `#fastest-list`!",
        requirements: [
          "Use `.every()` on `checks` (`c.passed`) to update `#launch-status`.",
          "Use `.find()` on `checks` (`!c.passed`) to show the failing check's `name` inside `#blocker-box`.",
          "Sort `responseMs` ascending (non-mutating) and `.slice(0, 3)` to render 3 `<li>` items (`XX ms`) in `#fastest-list`.",
        ],
        html: `<div class="mission">
  <header class="mission-head">
    <h2>🚀 Mission Control</h2>
    <span id="launch-status" class="pill">Checking...</span>
  </header>
  <div id="blocker-box" class="blocker"></div>
  <h3>Top 3 Fastest Pings</h3>
  <ol id="fastest-list" class="ping-list"></ol>
</div>`,
        css: `body { background: #0f172a; color: #f8fafc; padding: 20px; }
.mission { max-width: 440px; margin: 0 auto; background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 20px; }
.mission-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
h2 { margin: 0; font-size: 19px; }
.pill { padding: 5px 10px; border-radius: 999px; font-size: 11px; font-weight: 800; background: #334155; }
.pill.hold { background: rgba(244,63,94,0.2); color: #fda4af; border: 1px solid #f43f5e; }
.pill.go { background: rgba(34,197,94,0.2); color: #86efac; border: 1px solid #22c55e; }
.blocker { padding: 10px 12px; border-radius: 8px; background: #0f172a; border: 1px solid #334155; font-size: 13px; margin-bottom: 16px; color: #fde68a; }
h3 { margin: 0 0 8px; font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; color: #94a3b8; }
.ping-list { margin: 0; padding-left: 20px; display: flex; flex-direction: column; gap: 6px; font-family: monospace; color: #38bdf8; }`,
        starterCode: `const checks = [
  { name: "Telemetry", passed: true },
  { name: "Booster Valves", passed: false },
  { name: "Guidance", passed: true },
  { name: "Thermal Shield", passed: false }
]
const responseMs = [140, 28, 95, 19, 64, 41]

const statusEl = document.getElementById("launch-status")
const blockerEl = document.getElementById("blocker-box")
const fastestEl = document.getElementById("fastest-list")

// 1. Check checks.every(c => c.passed) -> update statusEl text & class ("pill go" or "pill hold")
// 2. Find first failing check with checks.find(c => !c.passed) -> display "Blocker: NAME" in blockerEl
// 3. Render top 3 lowest responseMs (e.g. <li>19 ms</li>) using [...responseMs].sort((a,b) => a - b).slice(0, 3)
`,
        hints: [
          "Check `const allOk = checks.every((c) => c.passed)` and `const blocker = checks.find((c) => !c.passed)`.",
          "Ascending numeric sort is `.sort((a, b) => a - b)`. Chain `.slice(0, 3).map((ms) => `<li>${ms} ms</li>`).join(\"\")`.",
          `const allOk = checks.every((c) => c.passed)\nstatusEl.textContent = allOk ? "GO FOR LAUNCH" : "HOLD LAUNCH"\nstatusEl.className = allOk ? "pill go" : "pill hold"\n\nconst blocker = checks.find((c) => !c.passed)\nblockerEl.textContent = blocker ? \`Blocker: \${blocker.name}\` : "No blockers"\n\nconst topFast = [...responseMs].sort((a, b) => a - b).slice(0, 3)\nfastestEl.innerHTML = topFast.map((ms) => \`<li>\${ms} ms</li>\`).join("")`,
        ],
        solution: `const checks = [
  { name: "Telemetry", passed: true },
  { name: "Booster Valves", passed: false },
  { name: "Guidance", passed: true },
  { name: "Thermal Shield", passed: false }
]
const responseMs = [140, 28, 95, 19, 64, 41]

const statusEl = document.getElementById("launch-status")
const blockerEl = document.getElementById("blocker-box")
const fastestEl = document.getElementById("fastest-list")

const allOk = checks.every((c) => c.passed)
statusEl.textContent = allOk ? "GO FOR LAUNCH" : "HOLD LAUNCH"
statusEl.className = allOk ? "pill go" : "pill hold"

const blocker = checks.find((c) => !c.passed)
blockerEl.textContent = blocker ? \`Blocker: \${blocker.name}\` : "No blockers"

const topFast = [...responseMs].sort((a, b) => a - b).slice(0, 3)
fastestEl.innerHTML = topFast.map((ms) => \`<li>\${ms} ms</li>\`).join("")`,
        tests: [
          {
            name: "Uses `.every()`, `.find()`, `.sort()`, and `.slice()`",
            run: ({ cleanCode }) =>
              (cleanCode.includes(".every(") &&
                cleanCode.includes(".find(") &&
                cleanCode.includes(".sort(") &&
                cleanCode.includes(".slice(")) ||
              "Use `.every()`, `.find()`, `.sort()`, and `.slice()`.",
          },
          {
            name: "Sets `#launch-status` to 'HOLD LAUNCH' and identifies 'Booster Valves'",
            run: ({ doc }) => {
              const st = doc.getElementById("launch-status").textContent.trim();
              const blk = doc.getElementById("blocker-box").textContent.trim();
              return (
                (st === "HOLD LAUNCH" && blk.includes("Booster Valves")) ||
                `Expected 'HOLD LAUNCH' and 'Booster Valves', got '${st}' and '${blk}'.`
              );
            },
          },
          {
            name: "Renders the 3 fastest pings: 19 ms, 28 ms, 41 ms",
            run: ({ doc }) => {
              const items = [...doc.querySelectorAll("#fastest-list li")].map((li) => li.textContent.trim());
              return (
                JSON.stringify(items) === JSON.stringify(["19 ms", "28 ms", "41 ms"]) ||
                `Expected ["19 ms","28 ms","41 ms"], got ${JSON.stringify(items)}`
              );
            },
          },
        ],
      },
    ],
  },

  // =========================================================================
  // TOPIC 14: string.replace and replaceAll
  // =========================================================================
  {
    id: "replace-replaceall",
    number: 14,
    title: "string.replace & replaceAll",
    tagline: "Swap the first match with .replace() or every match with .replaceAll().",
    concept: {
      summary:
        "Strings in JavaScript are **immutable** — calling `.replace()` or `.replaceAll()` returns a **brand-new string** without modifying the original. With a plain string search, `.replace()` swaps ONLY the **first** match, whereas `.replaceAll()` swaps **every** match.",
      mentalModel:
        "`.replace(\"a\", \"b\")` = fix just the first occurrence. `.replaceAll(\"a\", \"b\")` = Find & Replace All across the whole string.",
      whenToUse: [
        "Turning titles into URL slugs (`title.toLowerCase().replaceAll(' ', '-')`).",
        "Filling template placeholders (`tpl.replaceAll('{name}', user)`).",
        "Censoring banned words or cleaning up formatting characters.",
      ],
      syntax: `const text = "cat dog cat"
console.log(text.replace("cat", "fox"))    // "fox dog cat"
console.log(text.replaceAll("cat", "fox")) // "fox dog fox"
console.log(text)                          // "cat dog cat" (unchanged!)`,
      pitfall:
        "Calling `msg.replaceAll('bad', '***')` without assigning the result (`msg = msg.replaceAll(...)`) does nothing because strings cannot be mutated in place!",
    },
    challenges: [
      {
        id: "t14-drill-1",
        type: "drill",
        label: "Drill 1",
        title: "URL Slug Generator with .replaceAll()",
        description:
          "Write `slugifyTitle(title)` that trims outer whitespace, lowercases the string, and uses `.replaceAll(\" \", \"-\")` to turn `\"  Learn JS Loops  \"` into `\"learn-js-loops\"`.",
        requirements: [
          "Use `.trim()`, `.toLowerCase()`, and `.replaceAll(\" \", \"-\")`.",
          "Return the slug string.",
        ],
        starterCode: `function slugifyTitle(title) {
  // Trim, lowercase, and replace all spaces with hyphens
  
}

console.log(slugifyTitle("  Learn JS Loops  ")) // Expected: "learn-js-loops"
`,
        hints: [
          "You can chain string methods left-to-right: `title.trim().toLowerCase().replaceAll(...)`.",
          "Replace `\" \"` with `\"-\"`.",
          `function slugifyTitle(title) {\n  return title.trim().toLowerCase().replaceAll("___", "___")\n}`,
        ],
        solution: `function slugifyTitle(title) {
  return title.trim().toLowerCase().replaceAll(" ", "-")
}`,
        tests: [
          {
            name: "Uses `.replaceAll()`",
            run: ({ cleanCode }) =>
              cleanCode.includes(".replaceAll(") || "Use `.replaceAll()`.",
          },
          {
            name: "Converts '  Learn JS Loops  ' → 'learn-js-loops'",
            run: ({ getVar }) => {
              const got = getVar("slugifyTitle")("  Learn JS Loops  ");
              return got === "learn-js-loops" || `Expected 'learn-js-loops', got ${JSON.stringify(got)}`;
            },
          },
        ],
      },
      {
        id: "t14-drill-2",
        type: "drill",
        label: "Drill 2",
        title: "Compare .replace() vs .replaceAll()",
        description:
          "Write `censorWord(sentence, target)` that returns an object `{ firstOnly, allCensored }`: `firstOnly` replaces only the first occurrence of `target` with `\"****\"` using `.replace()`, and `allCensored` replaces every occurrence using `.replaceAll()`.",
        requirements: [
          "Use `.replace(target, \"****\")` for `firstOnly`.",
          "Use `.replaceAll(target, \"****\")` for `allCensored`.",
        ],
        starterCode: `function censorWord(sentence, target) {
  // Return { firstOnly, allCensored }
  
}

console.log(censorWord("spam here, spam there, spam everywhere", "spam"))
`,
        hints: [
          "Call `sentence.replace(target, '****')` for `firstOnly` and `sentence.replaceAll(target, '****')` for `allCensored`.",
          "Notice `sentence` itself stays untouched between both calls because strings are immutable!",
          `function censorWord(sentence, target) {\n  return {\n    firstOnly: sentence.replace(___, "****"),\n    allCensored: sentence.replaceAll(___, "****")\n  }\n}`,
        ],
        solution: `function censorWord(sentence, target) {
  return {
    firstOnly: sentence.replace(target, "****"),
    allCensored: sentence.replaceAll(target, "****")
  }
}`,
        tests: [
          {
            name: "Uses both `.replace()` and `.replaceAll()`",
            run: ({ cleanCode }) =>
              (cleanCode.includes(".replace(") && cleanCode.includes(".replaceAll(")) ||
              "Use both `.replace()` and `.replaceAll()`.",
          },
          {
            name: "Produces distinct firstOnly vs allCensored strings",
            run: ({ getVar }) => {
              const res = getVar("censorWord")("spam here, spam there", "spam");
              return (
                (res &&
                  res.firstOnly === "**** here, spam there" &&
                  res.allCensored === "**** here, **** there") ||
                `Unexpected result: ${JSON.stringify(res)}`
              );
            },
          },
        ],
      },
      {
        id: "t14-dom",
        type: "dom",
        label: "DOM Challenge",
        title: "Chat Moderator & Template Filler",
        description:
          "Wire `#post-btn`: take the text from `#msg-input`, replace all `{user}` placeholders with `\"Milan\"` using `.replaceAll()`, censor all occurrences of `\"spam\"` and `\"scam\"` with `\"****\"` using `.replaceAll()`, and render the cleaned text into `#preview-box`!",
        requirements: [
          "On `#post-btn` click, read `#msg-input` value.",
          "Replace all `{user}` with `\"Milan\"` using `.replaceAll()`.",
          "Replace all `\"spam\"` and `\"scam\"` with `\"****\"` using `.replaceAll()`.",
          "Render the final cleaned message in `#preview-box`.",
        ],
        html: `<div class="mod-app">
  <h2>🛡️ Chat Moderator</h2>
  <textarea id="msg-input" rows="3">Hey {user}, stop posting spam! That spam link is a scam, {user}.</textarea>
  <button id="post-btn" type="button">Clean & Preview</button>
  <div id="preview-box" class="preview">Click "Clean & Preview" to moderate...</div>
</div>`,
        css: `body { background: #0f172a; color: #f8fafc; padding: 20px; }
.mod-app { max-width: 460px; margin: 0 auto; background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 20px; display: flex; flex-direction: column; gap: 12px; }
h2 { margin: 0; font-size: 19px; }
textarea { width: 100%; background: #0f172a; color: #f8fafc; border: 1px solid #475569; border-radius: 10px; padding: 10px; font-size: 13.5px; }
button { align-self: flex-start; padding: 9px 16px; border-radius: 8px; border: none; background: #14b8a6; color: #042f2e; font-weight: 800; cursor: pointer; }
.preview { background: #0f172a; border: 1px solid #334155; border-radius: 10px; padding: 12px; font-size: 14px; color: #a7f3d0; }`,
        starterCode: `const inputEl = document.getElementById("msg-input")
const postBtn = document.getElementById("post-btn")
const previewEl = document.getElementById("preview-box")

// On postBtn click:
// 1. Replace all "{user}" with "Milan"
// 2. Replace all "spam" with "****"
// 3. Replace all "scam" with "****"
// 4. Display result in previewEl.textContent
`,
        hints: [
          "Chain `.replaceAll()` calls on `inputEl.value`, or reassign `let cleaned = inputEl.value` step by step.",
          "Example: `cleaned = cleaned.replaceAll('{user}', 'Milan').replaceAll('spam', '****').replaceAll('scam', '****')`.",
          `postBtn.addEventListener("click", () => {\n  const cleaned = inputEl.value\n    .replaceAll("{user}", "___")\n    .replaceAll("spam", "____")\n    .replaceAll("scam", "____")\n  previewEl.textContent = cleaned\n})`,
        ],
        solution: `const inputEl = document.getElementById("msg-input")
const postBtn = document.getElementById("post-btn")
const previewEl = document.getElementById("preview-box")

postBtn.addEventListener("click", () => {
  const cleaned = inputEl.value
    .replaceAll("{user}", "Milan")
    .replaceAll("spam", "****")
    .replaceAll("scam", "****")
  previewEl.textContent = cleaned
})`,
        tests: [
          {
            name: "Uses `.replaceAll()`",
            run: ({ cleanCode }) =>
              cleanCode.includes(".replaceAll(") || "Use `.replaceAll()`.",
          },
          {
            name: "Replaces all `{user}`, `spam`, and `scam` on button click",
            run: ({ doc }) => {
              doc.getElementById("post-btn").click();
              const out = doc.getElementById("preview-box").textContent.trim();
              const expected = "Hey Milan, stop posting ****! That **** link is a ****, Milan.";
              return out === expected || `Expected:\n"${expected}"\nGot:\n"${out}"`;
            },
          },
        ],
      },
    ],
  },

  // =========================================================================
  // TOPIC 15: Regex flags and constructor
  // =========================================================================
  {
    id: "regex-flags-constructor",
    number: 15,
    title: "Regex flags & new RegExp()",
    tagline: "Build dynamic case-insensitive & global search patterns with new RegExp(pattern, flags).",
    concept: {
      summary:
        "A regex literal like `/loop/gi` is great for fixed patterns, where **`g` = global** (find ALL matches, not just the first) and **`i` = case-insensitive**. When your search pattern lives in a **variable** (like user input from a search box!), you MUST use the constructor: `new RegExp(searchTerm, \"gi\")`!",
      mentalModel:
        "Fixed pattern → `/pattern/gi`. Dynamic pattern from a variable → `new RegExp(variable, \"gi\")`. Bonus trick: inside `.replace(regex, \"<mark>$&</mark>\")`, `$&` inserts the exact matched text with its original casing!",
      whenToUse: [
        "Live search highlighting (`new RegExp(query, 'gi')`).",
        "Extracting all hashtags, emails, or numbers from text using `/.../g` + `.match()`.",
        "Case-insensitive replacements across entire paragraphs.",
      ],
      syntax: `const userQuery = "loop"
const regex = new RegExp(userQuery, "gi")

const sentence = "A Loop inside a LOOP!"
console.log(sentence.replace(regex, "<mark>$&</mark>"))
// "A <mark>Loop</mark> inside a <mark>LOOP</mark>!"`,
      pitfall:
        "Trying to put a variable inside regex slashes (`/userQuery/gi`) searches for the literal letters `'userQuery'`! Always use `new RegExp(userQuery, 'gi')` for variables — and remember `text.match(regex)` returns `null` (not `[]`) when nothing matches, so default with `|| []`.",
    },
    challenges: [
      {
        id: "t15-drill-1",
        type: "drill",
        label: "Drill 1",
        title: "Dynamic Highlighter with new RegExp()",
        description:
          "Write `highlightTerm(text, term)` using `new RegExp(term, \"gi\")` and `.replace()` to wrap EVERY case-insensitive match of `term` in `<mark>$&</mark>` (preserving original letter casing!). If `term` is empty, return `text` unchanged.",
        requirements: [
          "Use `new RegExp(term, \"gi\")`.",
          "Use `.replace(regex, \"<mark>$&</mark>\")` so original casing is preserved.",
          "Return `text` unchanged if `!term`.",
        ],
        starterCode: `function highlightTerm(text, term) {
  if (!term) return text
  // Build a dynamic RegExp with flags "gi" and wrap matches in <mark>$&</mark>
  
}

console.log(highlightTerm("JS Loops make loops fun!", "loop"))
// Expected: "JS <mark>Loop</mark>s make <mark>loop</mark>s fun!"
`,
        hints: [
          "Create `const regex = new RegExp(term, 'gi')`.",
          "In `.replace(regex, '<mark>$&</mark>')`, `$&` means 'whatever exact substring matched'.",
          `function highlightTerm(text, term) {\n  if (!term) return text\n  const regex = new RegExp(___, "gi")\n  return text.replace(regex, "<mark>$&</mark>")\n}`,
        ],
        solution: `function highlightTerm(text, term) {
  if (!term) return text
  const regex = new RegExp(term, "gi")
  return text.replace(regex, "<mark>$&</mark>")
}`,
        tests: [
          {
            name: "Uses `new RegExp(...)` constructor",
            run: ({ cleanCode }) =>
              cleanCode.includes("new RegExp(") || "Use `new RegExp(term, 'gi')`.",
          },
          {
            name: "Highlights all case-insensitive matches preserving original casing",
            run: ({ getVar }) => {
              const got = getVar("highlightTerm")("JS Loops make loops fun!", "loop");
              const expected = "JS <mark>Loop</mark>s make <mark>loop</mark>s fun!";
              return got === expected || `Expected:\n${expected}\nGot:\n${got}`;
            },
          },
          {
            name: "Returns text unchanged when term is empty",
            run: ({ getVar }) => {
              const got = getVar("highlightTerm")("Hello", "");
              return got === "Hello" || `Expected 'Hello', got ${JSON.stringify(got)}`;
            },
          },
        ],
      },
      {
        id: "t15-drill-2",
        type: "drill",
        label: "Drill 2",
        title: "Extract All Hashtags Using Global Flag",
        description:
          "Write `extractHashtags(post)` using a regex with the `g` flag (`/#\\w+/g`) and `.match()` to return an array of all hashtags in `post` (or `[]` if there are none).",
        requirements: [
          "Use a regex with the `g` flag (e.g. `/#\\w+/g`).",
          "Return `[]` (NOT `null`) when no hashtags exist.",
        ],
        starterCode: `function extractHashtags(post) {
  // Use /#\\w+/g and .match() (default to [] when no matches)
  
}

console.log(extractHashtags("Learning #JavaScript and #DOM on #Scrimba!"))
// Expected: ["#JavaScript", "#DOM", "#Scrimba"]
console.log(extractHashtags("No tags here")) // Expected: []
`,
        hints: [
          "`post.match(/#\\w+/g)` returns an array of matches, OR `null` if nothing matches.",
          "Use `|| []` (or `?? []`) to safely return an empty array when `.match()` returns `null`.",
          `function extractHashtags(post) {\n  return post.match(/#\\w+/g) || []\n}`,
        ],
        solution: `function extractHashtags(post) {
  return post.match(/#\\w+/g) || []
}`,
        tests: [
          {
            name: "Uses global regex flag `g`",
            run: ({ cleanCode }) =>
              (/\/.+\/[a-z]*g[a-z]*/.test(cleanCode) || /new RegExp\([^,]+,\s*["'][a-z]*g/.test(cleanCode)) ||
              "Use a regex with the `g` (global) flag.",
          },
          {
            name: "Extracts ['#JavaScript', '#DOM', '#Scrimba']",
            run: ({ getVar }) => {
              const got = getVar("extractHashtags")("Learning #JavaScript and #DOM on #Scrimba!");
              return (
                JSON.stringify(got) === JSON.stringify(["#JavaScript", "#DOM", "#Scrimba"]) ||
                `Expected ["#JavaScript","#DOM","#Scrimba"], got ${JSON.stringify(got)}`
              );
            },
          },
          {
            name: "Returns [] (not null) when there are no hashtags",
            run: ({ getVar }) => {
              const got = getVar("extractHashtags")("Just plain text");
              return (
                (Array.isArray(got) && got.length === 0) ||
                `Expected [], got ${JSON.stringify(got)}`
              );
            },
          },
        ],
      },
      {
        id: "t15-dom",
        type: "dom",
        label: "DOM Challenge",
        title: "Live Search & Case-Sensitive Highlighter",
        description:
          "Wire `#search-input` (on `input`) and `#case-toggle` (on `change`): build `new RegExp(query, flags)` where `flags` is `\"g\"` if `#case-toggle` is checked, else `\"gi\"`. Highlight matches inside `#doc-text` with `<mark>$&</mark>` and show total match count in `#match-count`!",
        requirements: [
          "Use `new RegExp(query, flags)` dynamically based on `#search-input` and `#case-toggle`.",
          "When `query` is empty, render original `articleText` with `0 matches`.",
          "When `query` is non-empty, highlight every match with `<mark>$&</mark>` in `#doc-text` and update `#match-count` to `${count} matches`.",
        ],
        html: `<div class="finder">
  <h2>🔎 Live Regex Highlighter</h2>
  <div class="controls">
    <input id="search-input" type="text" placeholder="Type e.g. map or Map..." />
    <label class="toggle">
      <input id="case-toggle" type="checkbox" />
      Match Case
    </label>
  </div>
  <div id="match-count" class="match-count">0 matches</div>
  <p id="doc-text" class="doc-text"></p>
</div>`,
        css: `body { background: #0f172a; color: #f8fafc; padding: 20px; }
.finder { max-width: 480px; margin: 0 auto; background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 20px; }
h2 { margin: 0 0 12px; font-size: 19px; }
.controls { display: flex; gap: 10px; align-items: center; margin-bottom: 10px; }
#search-input { flex: 1; padding: 9px 12px; border-radius: 8px; border: 1px solid #475569; background: #0f172a; color: #fff; }
.toggle { font-size: 12.5px; color: #cbd5e1; display: flex; align-items: center; gap: 6px; white-space: nowrap; cursor: pointer; }
.match-count { font-size: 12px; font-weight: 700; color: #38bdf8; margin-bottom: 10px; }
.doc-text { margin: 0; padding: 14px; border-radius: 10px; background: #0f172a; border: 1px solid #334155; line-height: 1.7; font-size: 14px; }
mark { background: #f59e0b; color: #0f172a; padding: 1px 3px; border-radius: 3px; font-weight: 700; }`,
        starterCode: `const articleText =
  "Map your data cleanly! Using .map() and .filter() makes JavaScript arrays shine. Remember: MAP transforms, filter selects."

const searchInput = document.getElementById("search-input")
const caseToggle = document.getElementById("case-toggle")
const matchCountEl = document.getElementById("match-count")
const docTextEl = document.getElementById("doc-text")

function updateHighlight() {
  const query = searchInput.value.trim()
  if (!query) {
    docTextEl.textContent = articleText
    matchCountEl.textContent = "0 matches"
    return
  }

  // 1. Choose flags: caseToggle.checked ? "g" : "gi"
  // 2. Create regex = new RegExp(query, flags)
  // 3. Count matches using (articleText.match(regex) || []).length
  // 4. Update docTextEl.innerHTML with articleText.replace(regex, "<mark>$&</mark>")
  // 5. Update matchCountEl.textContent to "<count> matches"
}

updateHighlight()
searchInput.addEventListener("input", updateHighlight)
caseToggle.addEventListener("change", updateHighlight)
`,
        hints: [
          "Escape-free simple query: `const flags = caseToggle.checked ? 'g' : 'gi'` and `const regex = new RegExp(query, flags)`.",
          "Use `(articleText.match(regex) || []).length` for the count, and `articleText.replace(regex, '<mark>$&</mark>')` for the HTML.",
          `const flags = caseToggle.checked ? "g" : "gi"\nconst regex = new RegExp(___, ___)\nconst matches = articleText.match(regex) || []\ndocTextEl.innerHTML = articleText.replace(regex, "<mark>$&</mark>")\nmatchCountEl.textContent = \`\${matches.length} matches\``,
        ],
        solution: `const articleText =
  "Map your data cleanly! Using .map() and .filter() makes JavaScript arrays shine. Remember: MAP transforms, filter selects."

const searchInput = document.getElementById("search-input")
const caseToggle = document.getElementById("case-toggle")
const matchCountEl = document.getElementById("match-count")
const docTextEl = document.getElementById("doc-text")

function updateHighlight() {
  const query = searchInput.value.trim()
  if (!query) {
    docTextEl.textContent = articleText
    matchCountEl.textContent = "0 matches"
    return
  }

  const flags = caseToggle.checked ? "g" : "gi"
  const regex = new RegExp(query, flags)
  const matches = articleText.match(regex) || []
  docTextEl.innerHTML = articleText.replace(regex, "<mark>$&</mark>")
  matchCountEl.textContent = \`\${matches.length} matches\`
}

updateHighlight()
searchInput.addEventListener("input", updateHighlight)
caseToggle.addEventListener("change", updateHighlight)`,
        tests: [
          {
            name: "Uses `new RegExp(...)` constructor",
            run: ({ cleanCode }) =>
              cleanCode.includes("new RegExp(") || "Use `new RegExp(query, flags)`.",
          },
          {
            name: "Case-insensitive search for 'map' highlights 3 matches",
            run: ({ doc }) => {
              const input = doc.getElementById("search-input");
              const toggle = doc.getElementById("case-toggle");
              toggle.checked = false;
              input.value = "map";
              input.dispatchEvent(new doc.defaultView.Event("input"));
              const marks = doc.querySelectorAll("#doc-text mark");
              const count = doc.getElementById("match-count").textContent.trim();
              return (
                (marks.length === 3 && count === "3 matches") ||
                `Expected 3 <mark> elements and '3 matches', got ${marks.length} marks and '${count}'.`
              );
            },
          },
          {
            name: "Enabling 'Match Case' for 'map' narrows highlights to 1 match",
            run: ({ doc }) => {
              const toggle = doc.getElementById("case-toggle");
              toggle.checked = true;
              toggle.dispatchEvent(new doc.defaultView.Event("change"));
              const marks = doc.querySelectorAll("#doc-text mark");
              const count = doc.getElementById("match-count").textContent.trim();
              return (
                (marks.length === 1 && count === "1 matches") ||
                `Expected 1 <mark> element and '1 matches' in case-sensitive mode, got ${marks.length} marks and '${count}'.`
              );
            },
          },
        ],
      },
    ],
  },
];
