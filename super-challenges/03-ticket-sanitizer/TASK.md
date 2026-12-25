SUPER CHALLENGE 3 💪 — Support Ticket Search & PII Sanitizer

The final Boss Challenge for Module 1! Combine array Swiss-army methods, `.replaceAll()`, and dynamic `new RegExp()` with `g`/`i` flags to build a live Support Ticket Inspector.

## Your Goals
1. Import `ticketsArr` from `./data/tickets.js`.
2. Populate the SLA Health Bar (`#sla-health`) using:
   - `.some()` → Is there ANY ticket with `priority === "urgent"`?
   - `.every()` → Is EVERY ticket assigned (`assignee !== null`)?
   - `.find()` → What is the FIRST unassigned ticket's `id`?
3. Populate `#oldest-top3` without mutating `ticketsArr`:
   - Copy with `[...ticketsArr]`, sort by `ageHours` descending (`b.ageHours - a.ageHours`), take the top 3 with `.slice(0, 3)`, and render their IDs & ages!
4. Wire `#redact-toggle` checkbox:
   - When checked, sanitize each ticket's `body` BEFORE rendering:
     - Replace all `"INTERNAL"` and `"SECRET"` with `"[REDACTED]"` using `.replaceAll()`
     - Replace all email addresses using `.replace(/[\w.-]+@[\w.-]+\.\w+/g, "[EMAIL]")`
5. Wire `#search-input` (on `input`) and `#case-toggle` (on `change`):
   - Filter matching tickets and use `new RegExp(query, flags)` (`"g"` if `#case-toggle` checked, else `"gi"`) to highlight all matches inside each ticket's `subject` and `body` using `<mark>$&</mark>`!

## JS Concepts to Practice (Topics 13–15 + All Combined) 👇
- `.some()`, `.every()`, `.find()`
- `[...arr].sort()` + `.slice(0, 3)`
- `.filter()`, `.map()`, `.join("")`
- `.replace()` & `.replaceAll()`
- Regex `g` & `i` flags + `new RegExp(query, flags)`

## HTML Template for Ticket Cards (`#ticket-list`)
```html
<article class="ticket-card priority-PRIORITY">
  <div class="ticket-head">
    <span class="ticket-id">ID</span>
    <span class="priority-badge">PRIORITY</span>
    <span class="age">AGE_HOURS h ago</span>
  </div>
  <h3>SUBJECT_HTML</h3>
  <p class="ticket-body">BODY_HTML</p>
  <div class="ticket-foot">Assignee: ASSIGNEE_OR_UNASSIGNED</div>
</article>
```
