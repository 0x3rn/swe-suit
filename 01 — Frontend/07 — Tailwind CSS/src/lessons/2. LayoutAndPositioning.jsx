import { useState } from "react";

/**
 * LESSON 2: LAYOUT, DISPLAY, POSITIONING, AND OVERFLOW
 *
 * Scope: display and visibility, the position property, inset offsets, stacking
 * contexts, aspect ratio, object fitting, multi-column flow, and overflow. The
 * overflow demo at the end is interactive.
 */
export default function LessonTwo() {
  const [overflowMode, setOverflowMode] = useState("overflow-auto");

  return (
    <article className="space-y-8 p-6 sm:p-10">
      <header className="border-b border-slate-200 pb-6">
        <span className="inline-block rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-800">
          Lesson 2 of 9 • Layout
        </span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
          2. Layout, display, positioning, z-index, and overflow
        </h1>
        <p className="mt-2 text-slate-600">
          These utilities control whether elements sit side by side or stack vertically,
          how badges and overlays pin to corners, and which layer paints on top. You will
          also test how a fixed-height box handles overflowing text.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">1. Display and visibility</h2>

        <h3 className="font-semibold text-slate-900">1.1 Display utilities</h3>
        <p className="text-slate-700">
          <code>display</code> decides how an element takes up space—whether it claims a
          full row, flows inside a sentence, or arranges its children in rows or columns.
        </p>
        <ul className="list-disc space-y-1 pl-6 text-slate-700">
          <li><code>block</code> starts on a new line and stretches to fill the available width (like a <code>&lt;div&gt;</code> or <code>&lt;p&gt;</code>).</li>
          <li><code>inline</code> flows inside a line of text and ignores <code>width</code> and <code>height</code> (like a <code>&lt;span&gt;</code>).</li>
          <li><code>inline-block</code> sits inside a text line while still accepting <code>width</code> and <code>height</code>.</li>
          <li><code>flex</code> and <code>inline-flex</code> turn the element into a flex container for aligning children.</li>
          <li><code>grid</code> and <code>inline-grid</code> turn the element into a CSS Grid container.</li>
          <li><code>hidden</code> sets <code>display: none</code>, removing the element from both the layout and screen readers.</li>
        </ul>

        <h3 className="font-semibold text-slate-900">1.2 Hidden, invisible, transparent, and screen-reader-only</h3>
        <p className="text-slate-700">
          All four of these hide an element from sight, but each one behaves differently
          for spacing, clicks, and screen readers:
        </p>
        <ul className="list-disc space-y-1 pl-6 text-slate-700">
          <li><code>hidden</code> removes the element completely—no blank space left behind, and hidden from screen readers.</li>
          <li><code>invisible</code> sets <code>visibility: hidden</code>. It keeps its blank space on screen, but disappears visually and from screen readers.</li>
          <li><code>opacity-0</code> makes the element see-through, but it stays in place, can still be clicked, and is still read by screen readers unless you add <code>inert</code>.</li>
          <li><code>sr-only</code> shrinks the element visually to 1px so sighted users do not see it, while screen readers still announce it. <code>not-sr-only</code> brings it back (great for skip links when focused).</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">2. Positioning and inset offsets</h2>

        <h3 className="font-semibold text-slate-900">2.1 Position values</h3>
        <p className="text-slate-700">
          Normally elements sit politely in document order. <code>position</code> lets
          you nudge an element, pin a badge to a card corner, or lock a navbar to the top
          of the screen.
        </p>
        <ul className="list-disc space-y-1 pl-6 text-slate-700">
          <li><code>static</code> is the default. Top/left/right/bottom offsets do nothing here.</li>
          <li><code>relative</code> stays in normal flow, can nudge visually, and acts as an anchor box for <code>absolute</code> children inside it.</li>
          <li><code>absolute</code> lifts the element out of normal flow and positions it against the nearest non-<code>static</code> parent (or the page itself if none exists).</li>
          <li><code>fixed</code> pins the element to the browser window—unless an ancestor has <code>transform</code>, <code>filter</code>, <code>perspective</code>, or containment, which traps it inside that ancestor.</li>
          <li><code>sticky</code> scrolls normally until it reaches an offset (like <code>top-0</code>), then sticks while its parent section is still in view.</li>
        </ul>

        <h3 className="font-semibold text-slate-900">2.2 Inset utilities</h3>
        <p className="text-slate-700">
          Use <code>top-*</code>, <code>right-*</code>, <code>bottom-*</code>,{" "}
          <code>left-*</code>, or <code>inset-*</code> to set offsets.{" "}
          <code>inset-0</code> pins all four edges to zero, and negative values like{" "}
          <code>-top-3</code> pull a badge slightly outside its parent border.
        </p>
        <pre className="overflow-x-auto rounded-lg bg-slate-900 p-4 text-sm text-slate-100">
{`<div class="relative rounded-xl bg-white p-6 ring-1 ring-slate-200">
  <span class="absolute -top-3 -right-3 rounded-full bg-rose-500 px-2.5 py-0.5 text-xs font-bold text-white">
    NEW
  </span>
  <h3 class="font-semibold text-slate-900">Relative parent with an absolute badge</h3>
</div>`}
        </pre>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
          <div className="relative mx-auto max-w-sm rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <span className="absolute -top-3 -right-3 rounded-full bg-rose-500 px-2.5 py-0.5 text-xs font-bold text-white shadow">
              NEW
            </span>
            <h3 className="font-semibold text-slate-900">Relative parent with an absolute badge</h3>
            <p className="mt-1 text-sm text-slate-600">
              The parent has <code>relative</code>; the badge uses{" "}
              <code>absolute -top-3 -right-3</code>.
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">3. Stacking, aspect ratio, object fitting, and columns</h2>

        <h3 className="font-semibold text-slate-900">3.1 Stacking contexts and z-index</h3>
        <p className="text-slate-700">
          When elements overlap, <code>z-index</code> decides which one paints in front.
          A stacking context is like a sealed folder of layers: properties such as{" "}
          <code>opacity</code> below 1, <code>transform</code>, <code>isolate</code>, or
          a positioned element with a <code>z-index</code> create one.
        </p>
        <p className="text-sm text-slate-600">
          An element&apos;s <code>z-index</code> only competes with siblings inside the
          same folder. Adding <code>isolate</code> to a card keeps its internal{" "}
          <code>z-50</code> badge from accidentally floating over a page-level modal.
        </p>

        <h3 className="font-semibold text-slate-900">3.2 Aspect ratio, object fit, and columns</h3>
        <ul className="list-disc space-y-1 pl-6 text-sm text-slate-700">
          <li><code>aspect-video</code> locks a 16:9 shape; <code>aspect-square</code> locks 1:1; <code>aspect-[4/3]</code> sets any custom ratio.</li>
          <li><code>object-cover</code> fills the frame and crops excess edges (great for avatars); <code>object-contain</code> shows the whole image; <code>object-center</code> keeps the middle visible.</li>
          <li><code>columns-2</code> and <code>columns-3</code> flow content like a newspaper. Add <code>break-inside-avoid</code> to keep a card from splitting across two columns.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">4. Interactive demo: overflow</h2>
        <p className="text-slate-700">
          This box is locked at <code>h-20</code>, shorter than the lines inside it.
          Click each button to see whether extra text scrolls, gets clipped, or spills
          outside the border.
        </p>
        <div className="flex flex-wrap gap-2">
          {["overflow-auto", "overflow-hidden", "overflow-visible"].map((mode) => (
            <button
              key={mode}
              onClick={() => setOverflowMode(mode)}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                overflowMode === mode ? "bg-indigo-600 text-white" : "bg-slate-200 text-slate-800"
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
          <div className={`h-20 max-w-md rounded-lg border-2 border-indigo-400 bg-white p-3 text-sm text-slate-700 ${overflowMode}`}>
            <p className="font-semibold text-indigo-700">Current class: {overflowMode}</p>
            <p>Line 1: the content is taller than the fixed h-20 box.</p>
            <p>Line 2: overflow-auto adds scrollbars only when needed.</p>
            <p>Line 3: overflow-hidden clips content outside the padding box.</p>
          </div>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">5. Failure modes and edge cases</h2>
        <ul className="list-disc space-y-1 pl-6 text-slate-700">
          <li>
            <strong>Forgetting <code>relative</code> on the parent.</strong> An{" "}
            <code>absolute</code> badge jumps to the page corner instead of the card
            corner when no parent is positioned.
          </li>
          <li>
            <strong><code>z-index</code> doing nothing on static elements.</strong> It
            only applies to positioned elements or flex/grid children.
          </li>
          <li>
            <strong>The HTML <code>hidden</code> attribute wins.</strong> Preflight sets{" "}
            <code>display: none !important</code> on <code>[hidden]</code>, so adding{" "}
            <code>flex</code> or <code>block</code> will not show it—remove the attribute
            instead.
          </li>
          <li>
            <strong>Sticky breaks inside <code>overflow: hidden</code>.</strong> A parent
            with <code>overflow: hidden</code>, <code>overflow: auto</code>, or{" "}
            <code>transform</code> captures scrolling, stopping <code>sticky</code> from
            sticking to the window.
          </li>
          <li>
            <strong>Setting overflow on just one axis.</strong> If you set{" "}
            <code>overflow-x-auto</code> while leaving vertical as <code>visible</code>,
            CSS turns the vertical axis into <code>auto</code> too.
          </li>
          <li>
            <strong>Invisible <code>opacity-0</code> buttons stay clickable.</strong> A
            transparent button still catches clicks and Tab focus. Use{" "}
            <code>hidden</code>, conditional rendering, or <code>inert</code> to disable
            interaction too. (Note that with <code>visibility: hidden</code>, a child
            setting <code>visibility: visible</code> can still appear.)
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">References</h2>
        <ul className="list-disc space-y-1 pl-6 text-sm text-slate-700">
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/display" target="_blank" rel="noreferrer">
              Tailwind CSS — display
            </a>
          </li>
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/visibility" target="_blank" rel="noreferrer">
              Tailwind CSS — visibility
            </a>
          </li>
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/position" target="_blank" rel="noreferrer">
              Tailwind CSS — position
            </a>
          </li>
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/top-right-bottom-left" target="_blank" rel="noreferrer">
              Tailwind CSS — top / right / bottom / left
            </a>
          </li>
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/z-index" target="_blank" rel="noreferrer">
              Tailwind CSS — z-index
            </a>
          </li>
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/overflow" target="_blank" rel="noreferrer">
              Tailwind CSS — overflow
            </a>
          </li>
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/aspect-ratio" target="_blank" rel="noreferrer">
              Tailwind CSS — aspect ratio
            </a>
          </li>
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/columns" target="_blank" rel="noreferrer">
              Tailwind CSS — columns
            </a>
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">Review questions</h2>
        <ol className="list-decimal space-y-1 pl-6 text-slate-700">
          <li>Which display value removes an element from both layout and the accessibility tree?</li>
          <li>How do <code>invisible</code> and <code>opacity-0</code> differ in layout, painting, and hit testing?</li>
          <li>What containing block does an absolutely positioned element use when no ancestor is positioned?</li>
          <li>Which ancestor properties can change the containing block of a fixed-position element?</li>
          <li>Why does <code>z-index</code> fail on an element with <code>position: static</code>?</li>
          <li>When does the <code>visible</code> value of <code>overflow</code> compute to <code>auto</code>?</li>
          <li>Why can a sticky element stop sticking inside an ancestor with <code>overflow: hidden</code>?</li>
        </ol>
      </section>
    </article>
  );
}
