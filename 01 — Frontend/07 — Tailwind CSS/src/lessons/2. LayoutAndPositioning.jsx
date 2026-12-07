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
          Scope: how elements enter the normal flow, how they are taken out of it, how
          they stack, and how a fixed-size box handles content that does not fit.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">1. Display and visibility</h2>

        <h3 className="font-semibold text-slate-900">1.1 Display utilities</h3>
        <p className="text-slate-700">
          The <code>display</code> property determines whether an element generates a block
          box, an inline box, or a formatting context. Each display utility sets that
          property directly.
        </p>
        <ul className="list-disc space-y-1 pl-6 text-slate-700">
          <li><code>block</code> generates a block-level box that fills the available inline size and starts on a new line.</li>
          <li><code>inline</code> generates an inline box that participates in text flow; width and height do not apply to non-replaced inline boxes.</li>
          <li><code>inline-block</code> generates an inline-level box that also accepts width and height.</li>
          <li><code>flex</code> and <code>inline-flex</code> establish a flex formatting context on a block-level or inline-level box.</li>
          <li><code>grid</code> and <code>inline-grid</code> establish a grid formatting context on a block-level or inline-level box.</li>
          <li><code>hidden</code> sets <code>display: none</code>; the element generates no box and is removed from the accessibility tree.</li>
        </ul>

        <h3 className="font-semibold text-slate-900">1.2 Hidden, invisible, transparent, and screen-reader-only</h3>
        <p className="text-slate-700">
          These four utilities remove an element from view in different ways, and they
          differ in layout and accessibility behavior.
        </p>
        <ul className="list-disc space-y-1 pl-6 text-slate-700">
          <li><code>hidden</code> generates no box, takes no space, and exposes no content to assistive technology.</li>
          <li><code>invisible</code> sets <code>visibility: hidden</code>. The box keeps its size and position, but the element is not painted and is removed from the accessibility tree.</li>
          <li><code>opacity-0</code> paints the element fully transparent. It keeps its box, remains hit-testable, and remains in the accessibility tree unless made inert.</li>
          <li><code>sr-only</code> clips the element to a one-pixel area so it is visually hidden while remaining available to assistive technology. <code>not-sr-only</code> reverses the effect, which is useful for skip links that appear on focus.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">2. Positioning and inset offsets</h2>

        <h3 className="font-semibold text-slate-900">2.1 Position values</h3>
        <p className="text-slate-700">
          The <code>position</code> property selects the containing block against which
          offset properties are resolved.
        </p>
        <ul className="list-disc space-y-1 pl-6 text-slate-700">
          <li><code>static</code> is the initial value. Offsets do not apply, and the element stays in normal flow.</li>
          <li><code>relative</code> keeps the element in normal flow and offsets it visually from its normal position. It also establishes a containing block for absolutely positioned descendants.</li>
          <li><code>absolute</code> removes the element from normal flow and resolves offsets against the nearest ancestor whose position is not <code>static</code>, or against the initial containing block when no such ancestor exists.</li>
          <li><code>fixed</code> removes the element from normal flow and resolves offsets against the viewport, unless an ancestor establishes a containing block through <code>transform</code>, <code>filter</code>, <code>perspective</code>, or containment.</li>
          <li><code>sticky</code> keeps the element in normal flow and applies relative offsets while its containing block remains in view.</li>
        </ul>

        <h3 className="font-semibold text-slate-900">2.2 Inset utilities</h3>
        <p className="text-slate-700">
          The <code>inset-*</code>, <code>top-*</code>, <code>right-*</code>,{" "}
          <code>bottom-*</code>, and <code>left-*</code> utilities set the four offset
          properties. <code>inset-0</code> sets all four to zero; negative values such as{" "}
          <code>-top-3</code> move the element outside its containing block. The demo below
          places a badge with <code>absolute -top-3 -right-3</code> inside a{" "}
          <code>relative</code> parent.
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
          <code>z-index</code> orders positioned elements and flex or grid items within the
          same stacking context. A stacking context is created by positioned elements with
          a non-auto <code>z-index</code>, by <code>isolation: isolate</code> (the{" "}
          <code>isolate</code> utility), by <code>opacity</code> below 1, by{" "}
          <code>transform</code>, and by other properties. An element&apos;s{" "}
          <code>z-index</code> is not compared with elements outside its stacking context.
        </p>
        <p className="text-sm text-slate-600">
          Applying <code>isolate</code> to a card or header confines the stacking order of
          its descendants, so an internal <code>z-50</code> cannot compete with content
          outside the card.
        </p>

        <h3 className="font-semibold text-slate-900">3.2 Aspect ratio, object fit, and columns</h3>
        <ul className="list-disc space-y-1 pl-6 text-sm text-slate-700">
          <li><code>aspect-video</code> sets <code>aspect-ratio: 16 / 9</code>; <code>aspect-square</code> sets <code>1 / 1</code>; <code>aspect-[4/3]</code> sets an arbitrary ratio.</li>
          <li><code>object-cover</code> fills the box and crops overflow; <code>object-contain</code> fits the whole image inside the box; <code>object-center</code> sets the focal position.</li>
          <li><code>columns-2</code> and <code>columns-3</code> create a multi-column flow. Content is balanced across columns; <code>break-inside-avoid</code> keeps an item from splitting across columns.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">4. Interactive demo: overflow</h2>
        <p className="text-slate-700">
          The container below has a fixed height of <code>h-20</code> and content taller
          than that box. The selected <code>overflow-*</code> utility decides whether the
          excess is clipped, scrollable, or painted outside the box.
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
            <strong>Absolute positioning without a positioned ancestor.</strong> The element
            resolves against the initial containing block, which is usually the viewport-sized
            document box, not the intended card.
          </li>
          <li>
            <strong>z-index without a stacking context.</strong> <code>z-index</code> has no
            effect on <code>static</code> elements that are not flex or grid items. Creating
            many unrelated stacking contexts also makes the final order harder to predict.
          </li>
          <li>
            <strong>The HTML hidden attribute wins.</strong> Preflight applies{" "}
            <code>display: none !important</code> to <code>[hidden]</code>, so{" "}
            <code>block</code> or <code>flex</code> cannot override the attribute. Remove
            the attribute instead of adding a display utility.
          </li>
          <li>
            <strong>Sticky inside a clipping ancestor.</strong> An ancestor with{" "}
            <code>overflow: hidden</code>, <code>overflow: auto</code>, or a transform can
            become the sticky element&apos;s scroll container and prevent it from sticking to
            the viewport.
          </li>
          <li>
            <strong>Overflow on one axis.</strong> In CSS, if one axis is <code>visible</code>{" "}
            and the other is not, the <code>visible</code> value computes to{" "}
            <code>auto</code>. Setting only <code>overflow-x</code> or{" "}
            <code>overflow-y</code> can therefore affect both axes.
          </li>
          <li>
            <strong>Transparent content can still be interactive.</strong> An{" "}
            <code>opacity-0</code> element remains focusable and hit-testable, so a fully
            transparent control can still receive focus or a click. Use <code>hidden</code>,{" "}
            conditional rendering, or <code>inert</code> when the element must leave the
            interaction order. <code>visibility: hidden</code> removes the element from the
            accessibility tree and tab order, but a descendant that sets{" "}
            <code>visibility: visible</code> can still be revealed.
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
