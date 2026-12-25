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
          Flexbox and Grid handle almost every modern web layout—from aligning an icon
          inside a button to building a multi-column dashboard. Try the interactive
          controls below to see how alignment and column tracks respond live.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">1. Flexbox</h2>

        <h3 className="font-semibold text-slate-900">1.1 Main axis and cross axis</h3>
        <p className="text-slate-700">
          Every flex container has two directions: the main axis (the direction items
          flow) and the cross axis (perpendicular to it). In a row (<code>flex-row</code>,
          the default), the main axis runs left to right; in a column (
          <code>flex-col</code>), the axes swap so the main axis runs top to bottom.
        </p>
        <ul className="list-disc space-y-1 pl-6 text-slate-700">
          <li><code>justify-*</code> spreads items along the main axis: <code>justify-start</code>, <code>justify-center</code>, <code>justify-end</code>, <code>justify-between</code>, <code>justify-evenly</code>.</li>
          <li><code>items-*</code> aligns items along the cross axis: <code>items-start</code>, <code>items-center</code>, <code>items-end</code>, <code>items-stretch</code>.</li>
          <li><code>flex-wrap</code> lets items wrap onto extra lines when space runs out; <code>flex-nowrap</code> keeps everything on one line.</li>
        </ul>

        <h3 className="font-semibold text-slate-900">1.2 Flex item sizing</h3>
        <p className="text-slate-700">
          <code>flex-*</code> sets three rules at once: grow, shrink, and starting size
          (basis). Picking the right shorthand avoids weird uneven columns:
        </p>
        <ul className="list-disc space-y-1 pl-6 text-sm text-slate-700">
          <li><code>flex-1</code> (<code>flex: 1 1 0%</code>): divides leftover space equally, ignoring each item&apos;s starting text width.</li>
          <li><code>flex-auto</code> (<code>flex: 1 1 auto</code>): starts from each item&apos;s content width, then grows or shrinks as needed.</li>
          <li><code>flex-none</code> (<code>flex: none</code>): locks the item at its own size—neither growing nor shrinking.</li>
          <li><code>shrink-0</code> stops an item from getting squished (essential for icons and avatars next to long text).</li>
          <li><code>gap-*</code> adds clean space between items without awkward margins on the edges.</li>
        </ul>

        <p className="text-sm text-slate-600">
          Click the buttons to test <code>justify-*</code> (horizontal) and{" "}
          <code>items-*</code> (vertical) on this row.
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
          Grid lets you draw invisible row and column tracks first with{" "}
          <code>grid-cols-*</code> and <code>grid-rows-*</code>. Items automatically fill
          cells in order, and <code>col-span-2</code> or <code>row-span-2</code> lets an
          item stretch across multiple cells.
        </p>
        <p className="text-sm text-slate-600">
          Switch the column count below to see how the same five items reflow.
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
          <code>place-items-center</code> centers an element both horizontally and
          vertically inside a grid cell. An arbitrary template like{" "}
          <code>grid-cols-[repeat(auto-fit,minmax(220px,1fr))]</code> automatically fits
          as many 220px+ columns as the screen allows—no media queries needed.
        </p>
        <p className="text-slate-700">
          Subgrid lets a nested grid snap directly onto its parent&apos;s row or column
          tracks so headings, descriptions, and buttons line up across neighboring cards.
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
          Pick the tool that matches who should control sizing—the items themselves or
          the overall frame:
        </p>
        <ul className="list-disc space-y-1 pl-6 text-slate-700">
          <li><strong>Flexbox:</strong> best when items should push and share space along one line—navbars, toolbars, button rows, and icon + label pairs.</li>
          <li><strong>Grid:</strong> best when separate cards or fields must line up along shared rows and columns—dashboards, forms, and photo galleries.</li>
          <li><strong>Overlap is fine:</strong> Grid handles single rows well, and Flexbox can wrap. Choose whichever requires fewer overrides.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">4. Failure modes and edge cases</h2>
        <ul className="list-disc space-y-1 pl-6 text-slate-700">
          <li>
            <strong>Long text pushes a flex box wider than its parent.</strong> Flex
            items start with <code>min-width: auto</code>. Add <code>min-w-0</code> or{" "}
            <code>overflow-hidden</code> so truncation works.
          </li>
          <li>
            <strong>Mixing up axes inside <code>flex-col</code>.</strong> In a column,{" "}
            <code>justify-*</code> moves items vertically and <code>items-*</code> moves
            them horizontally.
          </li>
          <li>
            <strong>Expecting <code>flex-1</code> to respect content size.</strong> It
            uses a <code>0%</code> starting basis. Switch to <code>flex-auto</code> if
            wider items should start wider.
          </li>
          <li>
            <strong><code>1fr</code> grid columns refusing to shrink.</strong> Because{" "}
            <code>1fr</code> defaults to a minimum of <code>auto</code>, one unbreakable
            URL can blow out the column. Use <code>minmax(0,1fr)</code> to let it shrink.
          </li>
          <li>
            <strong>Subgrid does not invent new tracks.</strong> The child must already
            span the parent tracks it wants to share.
          </li>
          <li>
            <strong>Spaces inside bracketed grid syntax.</strong> Use underscores for
            spaces inside <code>[...]</code>, while keeping commas as commas.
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
