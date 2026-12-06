import { useState } from "react";

/**
 * LESSON 7: RESPONSIVE DESIGN, CONTAINER QUERIES & DARK MODE (TAILWIND v4)
 */
export default function LessonSeven() {
  const [boxWidth, setBoxWidth] = useState(520);
  const [localDark, setLocalDark] = useState(false);

  return (
    <article className="space-y-8 p-6 sm:p-10">
      <header className="border-b border-slate-200 pb-6">
        <span className="inline-block rounded-full bg-cyan-100 px-3 py-1 text-xs font-semibold text-cyan-800">
          Lesson 7 of 9 • Responsive &amp; Themes
        </span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
          7. Mobile-First Breakpoints, Container Queries &amp; Dark Mode
        </h1>
        <p className="mt-2 text-slate-600">
          Tailwind makes responsive apps effortless with <strong>mobile-first viewport breakpoints</strong>,
          built-in v4 <strong>Container Queries</strong> (components that adapt to their own parent box!),
          and one-word <strong><code>dark:</code></strong> styling.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">1. Mobile-First Viewport Breakpoints</h2>
        <p className="text-sm text-slate-700">
          <strong>Crucial Rule:</strong> Unprefixed utilities (like <code>text-sm</code>) apply to <strong>ALL</strong> screen sizes
          (starting at mobile 0px). Prefixed utilities like <code>md:text-lg</code> mean <em>&ldquo;at <code>md</code> (768px) AND ABOVE!&rdquo;</em>
          (Do NOT write <code>sm:</code> to target mobile phones — write unprefixed classes for mobile!)
        </p>
        <div className="overflow-x-auto rounded-lg border border-slate-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-100 text-slate-800">
              <tr>
                <th className="px-4 py-2">Prefix</th>
                <th className="px-4 py-2">Min Width</th>
                <th className="px-4 py-2">Typical Target</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              <tr><td className="px-4 py-2 font-mono font-bold">sm:</td><td className="px-4 py-2">40rem (640px)</td><td className="px-4 py-2">Large phones / landscape</td></tr>
              <tr><td className="px-4 py-2 font-mono font-bold">md:</td><td className="px-4 py-2">48rem (768px)</td><td className="px-4 py-2">Tablets</td></tr>
              <tr><td className="px-4 py-2 font-mono font-bold">lg:</td><td className="px-4 py-2">64rem (1024px)</td><td className="px-4 py-2">Laptops</td></tr>
              <tr><td className="px-4 py-2 font-mono font-bold">xl:</td><td className="px-4 py-2">80rem (1280px)</td><td className="px-4 py-2">Desktops</td></tr>
              <tr><td className="px-4 py-2 font-mono font-bold">2xl:</td><td className="px-4 py-2">96rem (1536px)</td><td className="px-4 py-2">Wide monitors</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-slate-600">
          Need a max-width or exact range? Use <code>max-md:hidden</code> or stack <code>md:max-xl:flex</code>!
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">2. Built-In Container Queries (<code>@container</code> — Interactive!)</h2>
        <p className="text-sm text-slate-700">
          Viewport breakpoints fail when the SAME card sits in a narrow sidebar on a wide desktop!
          In Tailwind v4, mark the parent with <strong><code>@container</code></strong> and style children with
          <strong> <code>@sm:</code> / <code>@md:</code> / <code>@lg:</code></strong> based on the <em>parent&apos;s</em> width!
          Drag the slider below to watch the card flip from vertical to horizontal automatically:
        </p>
        <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-5">
          <div className="flex items-center gap-3 text-sm">
            <label htmlFor="container-slider" className="font-semibold">Parent width: {boxWidth}px</label>
            <input
              id="container-slider"
              type="range"
              min="220"
              max="560"
              value={boxWidth}
              onChange={(e) => setBoxWidth(Number(e.target.value))}
              className="accent-cyan-600"
            />
          </div>

          <div style={{ width: `${boxWidth}px`, maxWidth: "100%" }} className="@container rounded-xl border-2 border-dashed border-cyan-500 bg-white p-4 transition-all">
            <div className="flex flex-col gap-3 @sm:flex-row @sm:items-center">
              <div className="flex size-14 shrink-0 items-center justify-center rounded-lg bg-cyan-500 font-bold text-white">
                @CQ
              </div>
              <div>
                <p className="font-bold text-slate-900 @sm:text-lg">Smart Container Card</p>
                <p className="text-xs text-slate-600">
                  Stacked vertically when narrow; switches to <code>@sm:flex-row</code> when parent hits <code>24rem (384px)</code>!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">3. Dark Mode (System Default vs. Manual Toggle in v4)</h2>
        <p className="text-sm text-slate-700">
          By default in Tailwind v4, <code>dark:</code> follows the user&apos;s OS preference (<code>prefers-color-scheme: dark</code>).
          To support a manual Dark Mode toggle button via a <code>.dark</code> class, add ONE line to <code>index.css</code>:
        </p>
        <pre className="overflow-x-auto rounded-lg bg-slate-900 p-4 text-sm text-slate-100">
{`@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *));`}
        </pre>

        <div className={localDark ? "dark" : ""}>
          <div className="rounded-xl border border-slate-200 bg-white p-5 text-slate-900 transition-colors dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="font-bold">Live Dark Mode Sandbox</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Uses <code>bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100</code>.
                </p>
              </div>
              <button
                onClick={() => setLocalDark((d) => !d)}
                className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white dark:bg-sky-400 dark:text-slate-950 cursor-pointer"
              >
                {localDark ? "Switch to Light" : "Switch to Dark"}
              </button>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
