import { useState } from "react";

/**
 * LESSON 2: LAYOUT, DISPLAY, POSITIONING & OVERFLOW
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
          2. Layout, Display, Positioning, Z-Index &amp; Overflow
        </h1>
        <p className="mt-2 text-slate-600">
          Before picking colors or fonts, you control <strong>where elements live on the page</strong>:
          how they sit in the flow, how they stick or float, how they stack on top of each other, and
          what happens when content is bigger than its box.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">1. Display &amp; Visibility</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg border border-slate-200 p-4 text-sm">
            <p className="font-bold text-slate-900">Core Display Classes</p>
            <ul className="mt-2 space-y-1 text-slate-700">
              <li><code>block</code> — Takes full width, starts on a new line.</li>
              <li><code>inline</code> — Flows inside text; ignores width/height.</li>
              <li><code>inline-block</code> — Flows inline AND respects width/height.</li>
              <li><code>flex</code> / <code>inline-flex</code> — 1D flexible row or column.</li>
              <li><code>grid</code> / <code>inline-grid</code> — 2D rows &amp; columns.</li>
              <li><code>hidden</code> — Removes from layout (<code>display: none</code>).</li>
            </ul>
          </div>
          <div className="rounded-lg border border-slate-200 p-4 text-sm">
            <p className="font-bold text-slate-900">Hidden vs. Invisible vs. Opacity</p>
            <ul className="mt-2 space-y-1 text-slate-700">
              <li><code>hidden</code> — Gone from visual layout AND screen readers.</li>
              <li><code>invisible</code> — Hidden visually, but KEEPS its empty space!</li>
              <li><code>opacity-0</code> — Transparent, still takes space AND clickable unless <code>pointer-events-none</code>!</li>
              <li><code>sr-only</code> — Hidden visually, READ by screen readers (Accessibility!).</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">2. Positioning (<code>relative</code>, <code>absolute</code>, <code>fixed</code>, <code>sticky</code>) &amp; <code>inset-*</code></h2>
        <p className="text-slate-700">
          Think of <code>relative</code> as putting a fence around a yard, and <code>absolute</code> as pinning a
          sticky note inside the nearest <code>relative</code> fence! Use <code>inset-0</code> for
          <code>top: 0; right: 0; bottom: 0; left: 0</code>, or <code>top-2 right-2</code>.
        </p>
        <pre>{`<div class="relative rounded-xl bg-white p-6 ring-1 ring-slate-200">
  <span class="absolute -top-3 -right-3 rounded-full bg-rose-500 px-2.5 py-0.5 text-xs font-bold text-white">
    NEW
  </span>
  <h3 class="font-semibold text-slate-900">Relative Parent + Absolute Badge</h3>
</div>`}</pre>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
          <div className="relative mx-auto max-w-sm rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <span className="absolute -top-3 -right-3 rounded-full bg-rose-500 px-2.5 py-0.5 text-xs font-bold text-white shadow">
              NEW
            </span>
            <h3 className="font-semibold text-slate-900">Relative Parent + Absolute Badge</h3>
            <p className="mt-1 text-sm text-slate-600">
              The parent has <code>relative</code> and the badge uses <code>absolute -top-3 -right-3</code>!
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">3. Stacking (<code>z-*</code>, <code>isolate</code>), Aspect Ratio &amp; Object Fit</h2>
        <ul className="list-disc space-y-1 pl-6 text-sm text-slate-700">
          <li><strong><code>z-0</code>, <code>z-10</code>, <code>z-50</code>, <code>z-auto</code>:</strong> Controls which positioned element sits on top. Add <code>isolate</code> on a card/header to create a clean stacking context so internal z-indices never leak out!</li>
          <li><strong><code>aspect-video</code> (16:9), <code>aspect-square</code> (1:1), <code>aspect-[4/3]</code>:</strong> Locks an image or video box&apos;s proportions automatically.</li>
          <li><strong><code>object-cover</code> / <code>object-contain</code> / <code>object-center</code>:</strong> Prevents stretched photos inside fixed-size frames.</li>
          <li><strong><code>columns-2</code> / <code>columns-3</code>:</strong> Instant CSS multi-column newspaper/masonry flow.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">4. Interactive Demo: Controlling Overflow</h2>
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
            <p>Line 1: Notice how content taller than this fixed h-20 box behaves.</p>
            <p>Line 2: overflow-auto adds scrollbars only when needed.</p>
            <p>Line 3: overflow-hidden clips everything outside the border cleanly.</p>
          </div>
        </div>
      </section>
    </article>
  );
}
