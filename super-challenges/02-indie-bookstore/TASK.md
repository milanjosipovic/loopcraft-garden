SUPER CHALLENGE 2 💪 — Indie Bookstore Filter & Cart Dashboard

Build an interactive bookstore storefront with live filtering, shopping cart totals powered by `.reduce()`, and a $40 Gift Bundle generator powered by `for` + `continue` + `break`!

## Your Goals
1. Import `booksArr` from `./data/books.js`.
2. Wire `#genre-select` and `#in-stock-only` so changing either filters `booksArr` using `.filter()` on objects and re-renders `#book-grid` using `.map().join("")`.
3. Wire each `.add-cart-btn` button so clicking adds that book to your `cart` array (incrementing `qty` if already in cart, or pushing `{ ...book, qty: 1 }`).
4. Write `renderCart()` using `.reduce()` with Objects:
   - Total item count in `#cart-count` (e.g. `3 books`)
   - Grand subtotal in `#cart-total` (e.g. `$44.50`)
   - Genre count summary in `#genre-breakdown` using `.reduce(..., {})` (e.g. `sci-fi: 2 • coding: 1`)
5. Wire `#bundle-btn` ("Auto-Fill $40 Gift Bundle"):
   - Loop through `booksArr` using a classic `for` loop
   - Use `continue` to skip any book where `!book.inStock`
   - Use `break` if adding the next book would exceed `$40`
   - Render the picked bundle titles and total inside `#bundle-result`

## JS Concepts to Practice (Topics 8–12) 👇
- `.filter()` with Objects
- `.map()` + `.join("")`
- `.reduce()` (summing prices & quantities with initial value `0`)
- `.reduce()` with Objects (counting genres with initial value `{}`)
- `for` loop with `continue` and `break`

## HTML Template for Book Cards (`#book-grid`)
```html
<article class="book-card">
  <div class="book-top">
    <span class="genre-pill">GENRE</span>
    <span class="stock-pill in">In Stock</span> <!-- or class="stock-pill out" -->
  </div>
  <h3>TITLE</h3>
  <p class="author">by AUTHOR</p>
  <div class="book-foot">
    <strong class="price">$PRICE</strong>
    <button class="add-cart-btn" data-id="ID" type="button" [disabled]>Add to Cart</button>
  </div>
</article>
```
