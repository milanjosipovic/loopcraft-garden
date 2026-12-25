// SUPER CHALLENGE 2 — Read TASK.md for full requirements!
// Step 1: Import booksArr from "./data/books.js"

const genreSelect = document.getElementById("genre-select");
const inStockCheckbox = document.getElementById("in-stock-only");
const bookGridEl = document.getElementById("book-grid");
const bundleBtn = document.getElementById("bundle-btn");
const bundleResultEl = document.getElementById("bundle-result");
const cartItemsEl = document.getElementById("cart-items");
const cartCountEl = document.getElementById("cart-count");
const cartTotalEl = document.getElementById("cart-total");
const genreBreakdownEl = document.getElementById("genre-breakdown");

let cart = [];

// Step 2: Filter booksArr using .filter() based on genreSelect.value and inStockCheckbox.checked
// Step 3: Render filtered books using .map().join("") and wire .add-cart-btn clicks
// Step 4: Render cart totals & genre breakdown using .reduce() (initial values 0 and {})
// Step 5: Wire bundleBtn using a for loop with `continue` (skip out-of-stock) and `break` (max $40)

bookGridEl.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:#64748b;">
  Open <code>super-challenges/02-indie-bookstore/TASK.md</code> and edit <code>index.js</code> to build the bookstore!
</p>`;
