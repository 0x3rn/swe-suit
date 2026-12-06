/**
 * LESSON 8: STATES, RELATIONAL VARIANTS (group, peer, has, *) & ESCAPE HATCHES
 */
export default function LessonEight() {
  return (
    <article className="space-y-8 p-6 sm:p-10">
      <header className="border-b border-slate-200 pb-6">
        <span className="inline-block rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-800">
          Lesson 8 of 9 • Variants &amp; Escape Hatches
        </span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
          8. Interactive States, Relational Variants (<code>group</code>, <code>peer</code>, <code>has-</code>) &amp; Arbitrary Values
        </h1>
        <p className="mt-2 text-slate-600">
          Almost every CSS pseudo-class, pseudo-element, attribute selector, and parent/sibling relationship
          can be stacked right inside your class list — no JavaScript state needed for pure UI reactions!
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">1. Essential State &amp; Structural Variants</h2>
        <div className="grid gap-3 sm:grid-cols-2 text-sm">
          <div className="rounded-lg border border-slate-200 p-4">
            <p className="font-bold text-slate-900">Interactive &amp; Form States</p>
            <ul className="mt-2 space-y-1 text-slate-700">
              <li><code>hover:</code>, <code>active:</code>, <code>visited:</code>, <code>disabled:</code></li>
              <li><code>focus-visible:</code> — Shows focus ring for keyboard Tab users without ugly mouse click outlines!</li>
              <li><code>focus-within:</code> — Styles a wrapper when ANY input inside is focused.</li>
              <li><code>checked:</code>, <code>invalid:</code>, <code>user-invalid:</code>, <code>required:</code></li>
              <li><code>open:</code> — Styles open <code>&lt;details&gt;</code> / <code>&lt;dialog&gt;</code> elements!</li>
            </ul>
          </div>
          <div className="rounded-lg border border-slate-200 p-4">
            <p className="font-bold text-slate-900">Structural &amp; Pseudo-Elements</p>
            <ul className="mt-2 space-y-1 text-slate-700">
              <li><code>first:</code>, <code>last:</code>, <code>odd:</code>, <code>even:</code>, <code>empty:</code>, <code>nth-3:</code></li>
              <li><code>before:</code> &amp; <code>after:</code> (auto-adds <code>content: &quot;&quot;</code>!)</li>
              <li><code>placeholder:</code>, <code>selection:</code>, <code>marker:</code>, <code>file:</code></li>
              <li><code>aria-expanded:rotate-180</code> &amp; <code>data-[state=open]:block</code></li>
            </ul>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900">2. Live Demos: <code>group</code>, <code>peer</code>, <code>has-[]</code> &amp; <code>*:</code></h2>

        {/* GROUP DEMO */}
        <div className="group cursor-pointer rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-rose-400 hover:bg-rose-50/50">
          <p className="font-bold text-slate-900 group-hover:text-rose-700">
            A. Parent → Child with <code>group</code> &amp; <code>group-hover:</code> (Hover this box!)
          </p>
          <p className="mt-1 text-sm text-slate-600 group-hover:translate-x-1 transition-transform">
            Hovering the outer card changes this child&apos;s color and nudges it right! (Use <code>group/card</code> for nested named groups.)
          </p>
        </div>

        {/* PEER + HAS DEMO */}
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-3">
          <p className="text-sm font-bold text-slate-900">
            B. Sibling (<code>peer</code>) + Parent (<code>has-[:checked]:</code>) — Zero JavaScript!
          </p>
          <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-slate-300 bg-white p-4 transition has-checked:border-emerald-500 has-checked:bg-emerald-50">
            <input type="checkbox" className="peer size-4 accent-emerald-600" />
            <span className="text-sm font-medium text-slate-700 peer-checked:font-bold peer-checked:text-emerald-800">
              Check me! The parent card turns green via <code>has-checked:</code> AND this text updates via <code>peer-checked:</code>!
            </span>
          </label>
        </div>

        {/* CHILD SELECTOR *: */}
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="mb-2 text-sm font-bold text-slate-900">
            C. Direct Child Variant (<code>*:</code>) — Style all direct children in one place:
          </p>
          <div className="flex flex-wrap gap-2 *:rounded-full *:bg-indigo-100 *:px-3 *:py-1 *:text-xs *:font-semibold *:text-indigo-800">
            <span>HTML</span>
            <span>CSS</span>
            <span>JavaScript</span>
            <span>Tailwind v4</span>
          </div>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">3. Escape Hatches: Arbitrary Values, CSS Variables &amp; Trailing <code>!</code></h2>
        <pre className="overflow-x-auto rounded-lg bg-slate-900 p-4 text-sm text-slate-100">
{`<!-- 1. Arbitrary Values in square brackets (use _ for spaces!): -->
<div class="w-[372px] grid-cols-[200px_1fr] bg-[#1da1f2]">Custom value</div>

<!-- 2. Tailwind v4 Shorthand for CSS Variables (parentheses instead of [var(...)]!): -->
<div class="bg-(--brand-bg) text-(--brand-fg)">CSS Variable</div>

<!-- 3. Arbitrary CSS Property: -->
<div class="[mask-type:luminance]">Raw CSS prop</div>

<!-- 4. Tailwind v4 Trailing Important Modifier (! goes at the END now!): -->
<p class="text-red-600! font-bold!">Overrides specificity cleanly!</p>`}
        </pre>
      </section>
    </article>
  );
}
