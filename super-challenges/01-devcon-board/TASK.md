SUPER CHALLENGE 1 💪 — DevCon Speaker & Schedule Board

Build an interactive conference speaker board using the data in `./data/speakers.js`.

## Your Goals
1. Render the conference summary stats bar inside `#meta-bar` from `eventMetaObj` using a `for...in` loop.
2. Render a speaker card into `#speaker-grid` for every speaker in `speakersArr`. Each card displays:
   - Speaker avatar emoji, name, role, talk title, and room/time
   - Topic tag pills rendered using a `for...of` loop
   - A "Save Talk" button (`class="bookmark-btn" data-id="SPEAKER_ID"`)
3. If no speaker array is passed to `renderSpeakers`, fall back to `[placeholderSpeakerObj]` (default parameter, just like `practice_for`!).
4. Attach click listeners to every `.bookmark-btn` using `.forEach()`. Keep a `savedIds` array and use `.includes()` to toggle whether a talk is bookmarked, toggling the `.saved` class and updating `#saved-count` (`Saved Talks: X`).

## JS Concepts to Practice (Topics 1–7) 👇
- `import` / `export`
- `for...in` loop
- `for...of` loop
- `.map()` + `.join("")`
- `.forEach()`
- `.includes()`
- Object destructuring & Default parameters

## HTML Templates (CSS is already done for you!)

### 1. Meta Bar Item (`#meta-bar`)
```html
<div class="meta-pill">
  <span class="meta-key">KEY</span>
  <strong class="meta-val">VALUE</strong>
</div>
```

### 2. Speaker Card (`#speaker-grid`)
```html
<article class="speaker-card">
  <div class="card-top">
    <div class="avatar">AVATAR</div>
    <div>
      <h2>NAME</h2>
      <p class="role">ROLE</p>
    </div>
  </div>
  <h3 class="talk-title">TALK_TITLE</h3>
  <p class="slot">ROOM • TIME</p>
  <div class="tags">TOPIC_PILLS_HTML</div>
  <button class="bookmark-btn" data-id="ID" type="button">☆ Save Talk</button>
</article>
```

### 3. Topic Pill (inside `.tags`)
```html
<span class="tag">#TOPIC</span>
```
