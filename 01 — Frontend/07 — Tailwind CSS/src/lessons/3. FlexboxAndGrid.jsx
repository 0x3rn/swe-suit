import { useState } from "react";

/**
 * LESSON 3: FLEXBOX AND CSS GRID
 *
 * Scope: the flex and grid layout algorithms as exposed by Tailwind utilities.
 * Both playgrounds below are interactive: the buttons change the classes applied
 * to the demo container.
 */
export default function LessonThree() {
  const [justify, setJustify] = useState("justify-between");
  const [align, setAlign] = useState("items-center");
  const [cols, setCols] = useState("grid-cols-3");

  return (
    <article className="space-y-8 p-6 sm:p-10">
      <header className="border-b border-slate-200 pb-6">
        <span className="inline-block rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
          Lesson 3 of 9 • Flexbox &amp; Grid
        </span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
          3. Flexbox and CSS Grid
        </h1>
        <p className="mt-2 text-slate-600">
          Scope: main-axis and cross-axis alignment in flex containers, flex item
          sizing, grid tracks and placement, and the criteria for choosing one layout
          algorithm over the other.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">1. Flexbox</h2>

        <h3 className="font-semibold text-slate-900">1.1 Main axis and cross axis</h3>
        <p className="text-slate-700">
          A flex container lays out its children along a main axis and aligns them along a
          cross axis. In a row (<code>flex-row</code>, the default), the main axis is
          horizontal and the cross axis is vertical. In a column (<code>flex-col</code>),
          the axes swap: the main axis is vertical and the cross axis is horizontal.
        </p>
        <ul className="list-disc space-y-1 pl-6 text-slate-700">
          <li><code>justify-*</code> distributes items along the main axis: <code>justify-start</code>, <code>justify-center</code>, <code>justify-end</code>, <code>justify-between</code>, <code>justify-evenly</code>.</li>
          <li><code>items-*</code> aligns items along the cross axis: <code>items-start</code>, <code>items-center</code>, <code>items-end</code>, <code>items-stretch</code>.</li>
          <li><code>flex-wrap</code> allows items to continue on additional lines; <code>flex-nowrap</code> keeps them on one line.</li>
        </ul>

        <h3 className="font-semibold text-slate-900">1.2 Flex item sizing</h3>
        <p className="text-slate-700">
          The <code>flex-*</code> utilities set the <code>flex</code> shorthand, which
          combines grow, shrink, and basis. The shorthand is not interchangeable with
          setting only one of those properties.
        </p>
        <ul className="list-disc space-y-1 pl-6 text-sm text-slate-700">
          <li><code>flex-1</code> sets <code>flex: 1 1 0%</code>: the item can grow and shrink from a zero basis.</li>
          <li><code>flex-auto</code> sets <code>flex: 1 1 auto</code>: the item can grow and shrink from its content size.</li>
          <li><code>flex-none</code> sets <code>flex: none</code>: the item neither grows nor shrinks.</li>
          <li><code>shrink-0</code> prevents an item from shrinking; it is commonly applied to icons and avatars.</li>
          <li><code>gap-*</code> adds spacing between items without margins on the items themselves.</li>
        </ul>

        <p className="text-sm text-slate-600">
          The playground applies <code>justify-*</code> and <code>items-*</code> to a
          fixed-height flex row.
        </p>
        <div className="flex flex-wrap gap-2">
          {["justify-start", "justify-center", "justify-end", "justify-between", "justify-evenly"].map((j) => (
            <button
              key={j}
              onClick={() => setJustify(j)}
              className={`rounded px-2.5 py-1 text-xs font-medium cursor-pointer ${
                justify === j ? "bg-emerald-600 text-white" : "bg-slate-200 text-slate-800"
              }`}
            >
              {j}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {["items-start", "items-center", "items-end", "items-stretch"].map((a) => (
            <button
              key={a}
              onClick={() => setAlign(a)}
              className={`rounded px-2.5 py-1 text-xs font-medium cursor-pointer ${
                align === a ? "bg-teal-600 text-white" : "bg-slate-200 text-slate-800"
              }`}
            >
              {a}
            </button>
          ))}
        </div>

        <div className={`flex h-36 gap-3 rounded-xl border-2 border-dashed border-emerald-400 bg-emerald-50/50 p-4 ${justify} ${align}`}>
          <div className="rounded-lg bg-emerald-600 px-4 py-2 font-bold text-white shadow">Box 1</div>
          <div className="rounded-lg bg-teal-600 px-4 py-4 font-bold text-white shadow">Box 2 (tall)</div>
          <div className="rounded-lg bg-cyan-600 px-4 py-2 font-bold text-white shadow">Box 3</div>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">2. CSS Grid</h2>

        <h3 className="font-semibold text-slate-900">2.1 Tracks and placement</h3>
        <p className="text-slate-700">
          A grid container defines explicit tracks with <code>grid-cols-*</code> and{" "}
          <code>grid-rows-*</code>. Items are placed into cells in source order unless a
          placement utility such as <code>col-span-2</code> or <code>row-span-2</code>{" "}
          changes their span.
        </p>
        <p className="text-sm text-slate-600">
          The playground changes the column count on the same five items.
        </p>
        <div className="flex flex-wrap gap-2">
          {["grid-cols-1", "grid-cols-2", "grid-cols-3", "grid-cols-4"].map((c) => (
            <button
              key={c}
              onClick={() => setCols(c)}
              className={`rounded px-2.5 py-1 text-xs font-medium cursor-pointer ${
                cols === c ? "bg-sky-600 text-white" : "bg-slate-200 text-slate-800"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className={`grid gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 ${cols}`}>
          <div className="col-span-2 rounded-lg bg-sky-600 p-4 font-semibold text-white">Item 1 (col-span-2)</div>
          <div className="rounded-lg bg-sky-500 p-4 font-semibold text-white">Item 2</div>
          <div className="rounded-lg bg-sky-500 p-4 font-semibold text-white">Item 3</div>
          <div className="rounded-lg bg-sky-500 p-4 font-semibold text-white">Item 4</div>
          <div className="rounded-lg bg-sky-500 p-4 font-semibold text-white">Item 5</div>
        </div>

        <h3 className="font-semibold text-slate-900">2.2 Alignment, auto-fit tracks, and subgrid</h3>
        <p className="text-slate-700">
          <code>place-items-center</code> sets both <code>align-items</code> and{" "}
          <code>justify-items</code> to <code>center</code>, which centers a single item in
          both axes. An arbitrary template such as{" "}
          <code>grid-cols-[repeat(auto-fit,minmax(220px,1fr))]</code> creates as many
          columns as fit while keeping each column at least 220px wide. Subgrid lets a
          child grid use the tracks of its parent.
        </p>
        <pre className="overflow-x-auto rounded-lg bg-slate-900 p-4 text-sm text-slate-100">
{`<!-- Center one item in both axes -->
<div class="grid h-screen place-items-center">Centered</div>

<!-- Responsive auto-fit grid with an arbitrary track template -->
<div class="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-6">...</div>

<!-- Subgrid: the child inherits the parent's row tracks -->
<div class="grid grid-rows-subgrid row-span-3">...</div>`}
        </pre>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">3. Choosing between flex and grid</h2>
        <p className="text-slate-700">
          The choice is about the layout algorithm, not about a strict one-dimensional
          versus two-dimensional rule. Both systems can produce one-dimensional layouts.
        </p>
        <ul className="list-disc space-y-1 pl-6 text-slate-700">
          <li>Flexbox distributes items along one axis and lets their content influence their size. It is appropriate for toolbars, button contents, and rows of related controls.</li>
          <li>Grid defines explicit tracks and places items into cells. It is appropriate when columns or rows must align across separate items, as in dashboards, forms, and card galleries.</li>
          <li>Grid can also lay out a single row or column, and flexbox can wrap into multiple lines. The decision follows from which sizing and alignment model the design requires.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">4. Failure modes and edge cases</h2>
        <ul className="list-disc space-y-1 pl-6 text-slate-700">
          <li>
            <strong>Flex items refuse to shrink below their content.</strong> The initial{" "}
            <code>min-width</code> of a flex item is <code>auto</code>, so long text or a
            wide child can prevent shrinking. Apply <code>min-w-0</code> or{" "}
            <code>overflow-hidden</code> to the item when truncation is intended.
          </li>
          <li>
            <strong>The axes swap in a column.</strong> <code>justify-*</code> controls the
            vertical axis and <code>items-*</code> controls the horizontal axis when the
            container uses <code>flex-col</code>.
          </li>
          <li>
            <strong><code>flex-1</code> is a shorthand.</strong> It sets basis to{" "}
            <code>0%</code>, not <code>auto</code>. Content that should contribute to the
            item&apos;s base size requires <code>flex-auto</code> or an explicit{" "}
            <code>basis-*</code> value.
          </li>
          <li>
            <strong>Grid tracks can overflow.</strong> A track sized <code>1fr</code> has a
            default minimum of <code>auto</code>, so a long unbreakable child can widen it.
            Use <code>minmax(0,1fr)</code> when the track must be allowed to shrink.
          </li>
          <li>
            <strong>Subgrid has requirements.</strong> The child must be a grid item that
            spans tracks, and the browser must support subgrid. It does not create tracks;
            it inherits them from the parent.
          </li>
          <li>
            <strong>Arbitrary track templates still follow CSS syntax.</strong> Spaces in an
            arbitrary value are written as underscores; commas remain literal separators.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">References</h2>
        <ul className="list-disc space-y-1 pl-6 text-sm text-slate-700">
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/flex" target="_blank" rel="noreferrer">
              Tailwind CSS — flex
            </a>
          </li>
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/flex-direction" target="_blank" rel="noreferrer">
              Tailwind CSS — flex-direction
            </a>
          </li>
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/justify-content" target="_blank" rel="noreferrer">
              Tailwind CSS — justify-content
            </a>
          </li>
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/align-items" target="_blank" rel="noreferrer">
              Tailwind CSS — align-items
            </a>
          </li>
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/grid-template-columns" target="_blank" rel="noreferrer">
              Tailwind CSS — grid-template-columns
            </a>
          </li>
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/grid-column" target="_blank" rel="noreferrer">
              Tailwind CSS — grid-column
            </a>
          </li>
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/gap" target="_blank" rel="noreferrer">
              Tailwind CSS — gap
            </a>
          </li>
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://css-tricks.com/snippets/css/complete-guide-grid/" target="_blank" rel="noreferrer">
              CSS-Tricks — A Complete Guide to Grid
            </a>
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">Review questions</h2>
        <ol className="list-decimal space-y-1 pl-6 text-slate-700">
          <li>Which axis does <code>justify-*</code> control in a flex row, and which does <code>items-*</code> control?</li>
          <li>How do the axes change when the container uses <code>flex-col</code>?</li>
          <li>What three properties does <code>flex-1</code> set, and how does it differ from <code>flex-auto</code>?</li>
          <li>Why can a flex item overflow its container despite <code>flex-shrink</code> being enabled?</li>
          <li>What does <code>place-items-center</code> set, and on which container does it apply?</li>
          <li>What does <code>grid-cols-[repeat(auto-fit,minmax(220px,1fr))]</code> produce?</li>
          <li>Why might a <code>1fr</code> grid track need <code>minmax(0,1fr)</code>?</li>
        </ol>
      </section>
    </article>
  );
}
