// SUPER CHALLENGE 3 — Read TASK.md for full requirements!
// Step 1: Import ticketsArr from "./data/tickets.js"

const slaHealthEl = document.getElementById("sla-health");
const oldestTop3El = document.getElementById("oldest-top3");
const searchInput = document.getElementById("search-input");
const caseToggle = document.getElementById("case-toggle");
const redactToggle = document.getElementById("redact-toggle");
const ticketListEl = document.getElementById("ticket-list");

// Step 2: Populate slaHealthEl using .some(), .every(), and .find()
// Step 3: Populate oldestTop3El using [...ticketsArr].sort(...).slice(0, 3)
// Step 4: Write sanitizeText(text) using .replaceAll() for "INTERNAL"/"SECRET"
//         and .replace(/[\w.-]+@[\w.-]+\.\w+/g, "[EMAIL]")
// Step 5: Write renderTickets() with dynamic new RegExp(query, flags) highlighting (<mark>$&</mark>)

ticketListEl.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:#94a3b8;">
  Open <code>super-challenges/03-ticket-sanitizer/TASK.md</code> and edit <code>index.js</code> to build the Ticket Sanitizer!
</p>`;
