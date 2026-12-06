/**
 * LESSON 4: SPACING, SIZING & TYPOGRAPHY (TAILWIND v4 DYNAMIC SCALE)
 */
export default function LessonFour() {
  return (
    <article className="space-y-8 p-6 sm:p-10">
      <header className="border-b border-slate-200 pb-6">
        <span className="inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
          Lesson 4 of 9 • Spacing, Sizing &amp; Type
        </span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
          4. Spacing, Sizing &amp; Typography
        </h1>
        <p className="mt-2 text-slate-600">
          Great UI design is mostly <strong>consistent spacing and crisp typography</strong>.
          In Tailwind v4, EVERY spacing utility is powered by one CSS variable:
          <code> --spacing: 0.25rem</code> (<code>4px</code>). Multiply any number by 4 to get pixels!
          So <code>p-4 = 16px</code>, <code>gap-6 = 24px</code>, and in v4 ANY number works dynamically (even <code>p-17</code> or <code>w-29</code>)!
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">1. Spacing Shorthands &amp; Logical Properties</h2>
        <div className="grid gap-4 sm:grid-cols-2 text-sm">
          <div className="rounded-lg border border-slate-200 p-4">
            <h3 className="font-bold text-slate-900">Padding &amp; Margin</h3>
            <ul className="mt-2 space-y-1 text-slate-700">
              <li><code>p-4</code> (all sides), <code>px-6</code> (left+right), <code>py-2</code> (top+bottom)</li>
              <li><code>pt-4</code>, <code>pr-4</code>, <code>pb-4</code>, <code>pl-4</code></li>
              <li><code>ps-4</code> / <code>pe-4</code> — <strong>Logical start/end</strong> (auto-flips for RTL Arabic/Hebrew!)</li>
              <li><code>mx-auto</code> — Horizontally centers a block with a max-width!</li>
              <li><code>-mt-4</code> — Negative margin pulls an element upward.</li>
              <li><code>space-y-4</code> — Adds vertical gap between stacked children.</li>
            </ul>
          </div>
          <div className="rounded-lg border border-slate-200 p-4">
            <h3 className="font-bold text-slate-900">Modern Sizing (<code>w-*</code>, <code>h-*</code>, <code>size-*</code>)</h3>
            <ul className="mt-2 space-y-1 text-slate-700">
              <li><code>size-12</code> — Sets BOTH <code>w-12 h-12</code> in one class (great for avatars/icons!).</li>
              <li><code>w-full</code> (100%), <code>w-1/2</code> (50%), <code>w-fit</code>, <code>w-max</code></li>
              <li><code>max-w-3xl</code> / <code>max-w-prose</code> (~65ch ideal reading width!)</li>
              <li><code>min-h-dvh</code> — Dynamic viewport height (fixes mobile Safari address-bar bugs better than <code>h-screen</code>!).</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">2. Typography System (Live Scale)</h2>
        <pre>{`<p class="text-4xl font-extrabold tracking-tight text-slate-900">Display Title</p>
<p class="text-base leading-relaxed text-slate-700 max-w-prose">Comfortable body copy</p>
<p class="font-mono text-sm tabular-nums text-indigo-700">$1,249.00</p>`}</pre>
        <div className="space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-5">
          <p className="text-4xl font-extrabold tracking-tight text-slate-900">text-4xl font-extrabold tracking-tight</p>
          <p className="text-2xl font-bold text-slate-800">text-2xl font-bold — Section Heading</p>
          <p className="text-base leading-relaxed text-slate-700">text-base leading-relaxed — Comfortable body copy for articles.</p>
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">text-xs uppercase tracking-widest — Eyebrow Label</p>
          <p className="font-mono text-sm tabular-nums text-indigo-700">font-mono tabular-nums — $1,249.00 (numbers align cleanly in tables!)</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 text-sm">
          <div className="rounded-lg border border-slate-200 p-4">
            <p className="font-bold text-slate-900">Truncation &amp; Line Clamping</p>
            <p className="mt-2 truncate rounded bg-slate-100 p-2 text-slate-700">
              <code>truncate</code> cuts off super long single-line text neatly with an ellipsis when it runs out of room.
            </p>
            <p className="mt-2 line-clamp-2 rounded bg-slate-100 p-2 text-slate-700">
              <code>line-clamp-2</code> lets a paragraph wrap across exactly 2 lines and then adds an ellipsis automatically without writing complex webkit CSS rules by hand!
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 p-4">
            <p className="font-bold text-slate-900">Modern Wrapping &amp; Shorthands</p>
            <ul className="mt-2 space-y-1 text-slate-700">
              <li><code>text-lg/7</code> — Sets font-size AND line-height together!</li>
              <li><code>text-balance</code> — Prevents lonely single-word orphan lines in headings.</li>
              <li><code>text-pretty</code> — Improves paragraph line breaks.</li>
              <li><code>underline decoration-sky-500 decoration-2 underline-offset-4</code> — Stylish links!</li>
            </ul>
          </div>
        </div>
      </section>
    </article>
  );
}
