export const superChallenges = [
  {
    id: "super-1",
    number: "Boss 1",
    title: "DevCon Speaker & Schedule Board",
    covers: "Topics 1–7 (for...of, for...in, .forEach, .includes, .map, .join, import/export)",
    folderPath: "super-challenges/01-devcon-board",
    previewUrl: "/super-challenges/01-devcon-board/",
    summary:
      "Just like your `practice_for` Houses for Sale project! Open `super-challenges/01-devcon-board` in your IDE, read `TASK.md`, and build a dynamic conference speaker board with tag badges, stats summary, bookmarking, and VIP track checking.",
    checklist: [
      "Import `speakersArr` and `eventMetaObj` from `./data/speakers.js` using ES Modules",
      "Use `for...in` on `eventMetaObj` to render the top conference stats bar",
      "Use `.map()` + `.join(\"\")` (and object destructuring!) to render all speaker cards into `#speaker-grid`",
      "Use `for...of` inside each card (or helper) to render each speaker's topic tags",
      "Use `.forEach()` to attach click handlers on `.bookmark-btn` buttons and `.includes()` to toggle saved speaker IDs",
    ],
    hints: [
      "Start small: get `import { speakersArr, eventMetaObj } from './data/speakers.js'` working first and `console.log` them in DevTools.",
      "Build two clean functions: `renderEventMeta(metaObj)` using `for...in`, and `renderSpeakers(list)` using `.map(...).join('')` + a `wireBookmarks()` helper using `.forEach()`.",
      "To track bookmarks: keep `let savedIds = []`. On button click, check `savedIds.includes(id)` — if included, remove it; if not, push it, then toggle `.saved` and update `#saved-count`!",
    ],
  },
  {
    id: "super-2",
    number: "Boss 2",
    title: "Indie Bookstore Filter & Cart Dashboard",
    covers: "Topics 8–12 (.filter, .filter w/ Objects, .reduce, .reduce w/ Objects, break & continue)",
    folderPath: "super-challenges/02-indie-bookstore",
    previewUrl: "/super-challenges/02-indie-bookstore/",
    summary:
      "Open `super-challenges/02-indie-bookstore` in your IDE and read `TASK.md`. Build an interactive indie bookstore with genre & in-stock filters, a live shopping cart calculated via `.reduce()`, and a 'Staff Picks Budget Finder' powered by `for` + `continue` + `break`!",
    checklist: [
      "Import `booksArr` from `./data/books.js`",
      "Filter `booksArr` dynamically by genre and 'In Stock Only' checkbox using `.filter()` on objects",
      "Render filtered book cards with `.map().join(\"\")` and wire 'Add to Cart' buttons",
      "Calculate cart item count, subtotal, and genre breakdown using `.reduce()` with Objects (passing initial values `0` and `{}`)",
      "Implement 'Fill $40 Gift Bundle' using a `for` loop with `continue` (skip out-of-stock) and `break` (stop once budget would exceed $40)",
    ],
    hints: [
      "Store filter state (`selectedGenre = 'all'`, `onlyInStock = false`) and write one `getFilteredBooks()` function using `.filter()` that checks both conditions.",
      "For cart totals: `cart.reduce((sum, item) => sum + item.price * item.qty, 0)` — never forget the `, 0` initial value!",
      "For the $40 bundle: loop through `booksArr` with `for (let i = 0; i < booksArr.length; i++)`: `if (!book.inStock) continue`, `if (spent + book.price > 40) break`, otherwise add it!",
    ],
  },
  {
    id: "super-3",
    number: "Boss 3",
    title: "Support Ticket Search & PII Sanitizer",
    covers: "Topics 13–15 + All Combined (.find, .some, .every, .sort, .slice, .replaceAll, new RegExp)",
    folderPath: "super-challenges/03-ticket-sanitizer",
    previewUrl: "/super-challenges/03-ticket-sanitizer/",
    summary:
      "The ultimate Module 1 Boss Challenge! Open `super-challenges/03-ticket-sanitizer` in your IDE and read `TASK.md`. Combine array Swiss-army methods, `.replaceAll()`, and dynamic `new RegExp(query, flags)` to build a live support queue inspector that highlights matches and redacts sensitive emails/tokens.",
    checklist: [
      "Import `ticketsArr` from `./data/tickets.js`",
      "Use `.some()`, `.every()`, and `.find()` to populate the SLA Health Banner (any urgent tickets? all assigned? first unassigned ticket?)",
      "Sort tickets by priority/age without mutating `ticketsArr` using `[...tickets].sort(...)` and show Top 3 oldest via `.slice(0, 3)`",
      "Redact sensitive words (`INTERNAL`, `SECRET`) with `.replaceAll()` and redact email addresses with a global regex `/[\\w.-]+@[\\w.-]+\\.\\w+/g`",
      "Wire live search input + Match Case checkbox using `new RegExp(query, flags)` to wrap matches in `<mark>$&</mark>`",
    ],
    hints: [
      "Keep a clean pipeline: `rawTickets` → copy & sort → filter by search → redact sensitive info (when Redact Mode is ON) → highlight query matches → render HTML with `.map().join('')`.",
      "Be careful not to highlight HTML tags themselves — run `.replace(regex, '<mark>$&</mark>')` on the ticket's `subject` and `body` strings BEFORE inserting them into your card HTML template!",
      "Escape special regex chars if needed, or create `new RegExp(query, caseSensitive ? 'g' : 'gi')` inside a `try/catch` so typing `[` doesn't break the live search.",
    ],
  },
];
