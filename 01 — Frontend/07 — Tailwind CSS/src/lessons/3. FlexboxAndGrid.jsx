import { useState } from "react";

/**
 * LESSON 3: FLEXBOX & CSS GRID MASTERY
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
          3. Flexbox (1D) &amp; CSS Grid (2D) Mastery
        </h1>
        <p className="mt-2 text-slate-600">
          Simple rule of thumb: Use <strong>Flexbox</strong> when lining items up in ONE direction
          (a navbar row, button icon + label, centered modal). Use <strong>CSS Grid</strong> when
          building a 2D layout with rows AND columns (dashboards, photo galleries, bento cards).
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">1. Interactive Flexbox Playground</h2>
        <p className="text-sm text-slate-600">
          Remember: <code>justify-*</code> controls the <strong>main axis</strong> (horizontal in a row),
          and <code>items-*</code> controls the <strong>cross axis</strong> (vertical in a row)!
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
          <div className="rounded-lg bg-teal-600 px-4 py-4 font-bold text-white shadow">Box 2 (Tall)</div>
          <div className="rounded-lg bg-cyan-600 px-4 py-2 font-bold text-white shadow">Box 3</div>
        </div>
        <ul className="list-disc space-y-1 pl-6 text-sm text-slate-700">
          <li><code>flex-col</code> switches to vertical stacking; <code>flex-wrap</code> lets items wrap to the next line.</li>
          <li><code>flex-1</code> lets an item grow/shrink to fill remaining space; <code>shrink-0</code> stops icons/avatars from getting squished!</li>
          <li><code>gap-4</code> / <code>gap-x-6 gap-y-3</code> adds clean spacing between children without messy margins.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">2. Interactive CSS Grid Playground</h2>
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

        <pre className="overflow-x-auto rounded-lg bg-slate-900 p-4 text-sm text-slate-100">
{`<!-- Instant dead-center trick (works in 1 line!): -->
<div class="grid h-screen place-items-center">Centered!</div>

<!-- Responsive auto-fit grid with arbitrary template: -->
<div class="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-6">...</div>

<!-- Subgrid (aligns nested card footers across sibling grid cells!): -->
<div class="grid grid-rows-subgrid row-span-3">...</div>`}
        </pre>
      </section>
    </article>
  );
}
