import { ICONS } from "./icons.js";

/**
 * Renders the dedicated "How We Train Together" Digital Garden guide view.
 */
export function renderGuideView({ rootEl, onStartTopic1, onOpenArena, onOpenBoss1 }) {
  rootEl.innerHTML = `
    <div class="concept-scroll">
      <div class="concept-container guide-container">
        <section class="garden-hero-banner">
          <div class="garden-hero-text">
            <span class="growth-pill evergreen">${ICONS.evergreen} Your Digital Coding Garden</span>
            <h2>How We Train Together</h2>
            <p class="concept-summary">
              Welcome to your calm, distraction-free JavaScript garden. Instead of passively watching tutorials or leaning on Google & AI autocomplete, you'll grow real <strong>coding muscle memory</strong> — planting one concept at a time until it becomes Evergreen.
            </p>
            <div class="hero-cta-group">
              <button class="primary-btn" id="guide-start-btn" type="button">${ICONS.seedling} Start Topic 1: for...of</button>
              <button class="secondary-btn" id="guide-arena-btn" type="button">${ICONS.sparkLeaf} Visit Muscle Memory Arena</button>
            </div>
          </div>
          <div class="garden-hero-art">
            <img src="/assets/images/garden-banner.png" alt="Peaceful digital garden coding desk" />
          </div>
        </section>

        <!-- Growth Stage Legend (Matches Digital Garden Journal Metaphor) -->
        <section class="garden-card">
          <div class="section-heading-row">
            <h3>🌿 Your Garden Growth Stages</h3>
            <span class="meta-chip">Muscle-Memory Mastery System</span>
          </div>
          <div class="growth-grid">
            <div class="growth-box">
              <span class="growth-pill seedling">${ICONS.seedling} Seedling</span>
              <h4>Planting the Idea</h4>
              <p>A topic or challenge you haven't solved yet. Read the Concept Bite, understand the mental model, and try typing from memory first.</p>
            </div>
            <div class="growth-box">
              <span class="growth-pill budding">${ICONS.budding} Budding</span>
              <h4>Growing with Guidance</h4>
              <p>Solved with 1–3 progressive hints. You understood the pattern! Come back tomorrow, hit <strong>Re-plant for Evergreen</strong>, and solve with zero hints.</p>
            </div>
            <div class="growth-box">
              <span class="growth-pill evergreen">${ICONS.evergreen} Evergreen</span>
              <h4>True Muscle Memory</h4>
              <p>Passed 100% of automated tests with <strong>0 hints</strong>! That loop or array method is now permanently rooted in your fingertips.</p>
            </div>
          </div>
        </section>

        <!-- 6-Step Training Ritual -->
        <section class="garden-card">
          <div class="section-heading-row">
            <h3>🪴 Our 6-Step Training Ritual</h3>
            <span class="meta-chip">Scrimba-Style Hybrid Workflow</span>
          </div>
          <div class="ritual-grid">
            <article class="ritual-step">
              <span class="step-num">01</span>
              <h4>Read the Concept Bite</h4>
              <p>Spend 60 seconds absorbing the mental model, syntax blueprint, and the #1 pitfall so you know <em>why</em> the method exists before touching the keyboard.</p>
            </article>
            <article class="ritual-step">
              <span class="step-num">02</span>
              <h4>Do 2 Fast Muscle-Memory Drills</h4>
              <p>Write the syntax yourself without Googling. Press <code>Ctrl+Enter</code> to run instant automated checks and inspect <code>console.log</code> output.</p>
            </article>
            <article class="ritual-step">
              <span class="step-num">03</span>
              <h4>Build the Live DOM Mini-Challenge</h4>
              <p>Apply the exact same loop or method to pre-styled HTML &amp; CSS (like Scrimba!), rendering templates and wiring live clicks &amp; inputs in the preview pane.</p>
            </article>
            <article class="ritual-step">
              <span class="step-num">04</span>
              <h4>Use 3-Level Hints — Never Jump Straight to Answers</h4>
              <p>Stuck for more than 2 minutes? Reveal <strong>Hint 1</strong> (nudge), then <strong>Hint 2</strong> (pseudocode), then <strong>Hint 3</strong> (fill-in-the-blanks). You still type every line.</p>
            </article>
            <article class="ritual-step">
              <span class="step-num">05</span>
              <h4>Tend the Muscle Memory Arena Daily</h4>
              <p>Spend 5 minutes in the <strong>Muscle Memory Arena</strong> doing random zero-hint drills across topics to build your streak and turn Budding badges into Evergreen.</p>
            </article>
            <article class="ritual-step">
              <span class="step-num">06</span>
              <h4>Tackle Standalone IDE Super Challenges &amp; Ask Your Teacher</h4>
              <p>Open <code>super-challenges/</code> in your own editor (just like <code>practice_for</code>) to combine multiple topics, and click <strong>Copy for Teacher</strong> anytime you want Socratic coaching in chat!</p>
            </article>
          </div>
        </section>

        <!-- Funny Coding Companions Strip -->
        <section class="garden-card companions-card">
          <div class="section-heading-row">
            <h3>🐸 Meet Your Garden Coding Companions</h3>
            <span class="meta-chip">Keep Debugging Fun</span>
          </div>
          <p class="companions-intro">
            Learning to code without Google means seeing red error messages — and laughing through them! Your animated garden companions cheer you on when tests pass and keep you smiling when bugs bite.
          </p>
          <div class="gif-showcase">
            <figure class="gif-tile">
              <img src="/assets/gifs/coffee-sprout.gif" alt="Coffee Sprout ready to code" />
              <figcaption><strong>Morning Rep Mode</strong><span>Warm up with 2 quick drills</span></figcaption>
            </figure>
            <figure class="gif-tile">
              <img src="/assets/gifs/debug-frog.gif" alt="Debug Frog staring at undefined" />
              <figcaption><strong>When Tests Fail</strong><span>Deep breath — read the red line!</span></figcaption>
            </figure>
            <figure class="gif-tile">
              <img src="/assets/gifs/duck-detective.gif" alt="Detective Rubber Duck" />
              <figcaption><strong>Ask Your Teacher</strong><span>Use hints or "Copy for Teacher"</span></figcaption>
            </figure>
            <figure class="gif-tile">
              <img src="/assets/gifs/celebrate-plant.gif" alt="Celebrating Evergreen Plant" />
              <figcaption><strong>Evergreen Victory!</strong><span>0-hint muscle memory unlocked</span></figcaption>
            </figure>
          </div>

          <div class="concept-cta-row" style="margin-top: 14px;">
            <button class="secondary-btn" id="guide-boss1-btn" type="button">${ICONS.treeBoss} Peek Boss 1 (IDE Super Challenge)</button>
            <button class="primary-btn" id="guide-go-btn" type="button">Let's Plant Topic 1 →</button>
          </div>
        </section>
      </div>
    </div>
  `;

  rootEl.querySelector("#guide-start-btn").addEventListener("click", onStartTopic1);
  rootEl.querySelector("#guide-go-btn").addEventListener("click", onStartTopic1);
  rootEl.querySelector("#guide-arena-btn").addEventListener("click", onOpenArena);
  rootEl.querySelector("#guide-boss1-btn").addEventListener("click", onOpenBoss1);
}
