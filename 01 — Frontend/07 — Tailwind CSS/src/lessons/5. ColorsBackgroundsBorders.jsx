/**
 * LESSON 5: COLORS (OKLCH), BACKGROUNDS, GRADIENTS & BORDERS (TAILWIND v4)
 */
export default function LessonFive() {
  return (
    <article className="space-y-8 p-6 sm:p-10">
      <header className="border-b border-slate-200 pb-6">
        <span className="inline-block rounded-full bg-fuchsia-100 px-3 py-1 text-xs font-semibold text-fuchsia-800">
          Lesson 5 of 9 • Colors &amp; Borders
        </span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
          5. OKLCH Colors, Modern v4 Gradients, Borders &amp; Rings
        </h1>
        <p className="mt-2 text-slate-600">
          Tailwind v4 upgraded its entire default color palette to <strong>OKLCH</strong> — a modern
          wide-gamut color space that produces richer colors on modern screens and uniform visual contrast across hues.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">1. Color Scale (50–950) &amp; Opacity Modifier (<code>/50</code>)</h2>
        <p className="text-sm text-slate-700">
          Every color runs from <code>50</code> (lightest tint) to <code>950</code> (deepest shade).
          Append <code>/opacity</code> to ANY color utility (<code>bg-sky-500/20</code>, <code>border-slate-900/10</code>, <code>text-white/80</code>) — no separate opacity classes needed!
        </p>
        <div className="grid grid-cols-5 gap-2 sm:grid-cols-11 text-center text-[11px] font-mono">
          {[
            ["50", "bg-sky-50 text-slate-900"],
            ["100", "bg-sky-100 text-slate-900"],
            ["200", "bg-sky-200 text-slate-900"],
            ["300", "bg-sky-300 text-slate-900"],
            ["400", "bg-sky-400 text-slate-900"],
            ["500", "bg-sky-500 text-white"],
            ["600", "bg-sky-600 text-white"],
            ["700", "bg-sky-700 text-white"],
            ["800", "bg-sky-800 text-white"],
            ["900", "bg-sky-900 text-white"],
            ["950", "bg-sky-950 text-white"]
          ].map(([shade, cls]) => (
            <div key={shade} className={`rounded-lg py-3 font-bold ${cls}`}>{shade}</div>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">2. New Tailwind v4 Gradient API (Linear, Radial &amp; Conic!)</h2>
        <p className="text-sm text-slate-700">
          <strong>Important v4 Upgrade:</strong> <code>bg-gradient-to-r</code> was renamed to <strong><code>bg-linear-to-r</code></strong>,
          and Tailwind v4 adds native angles (<code>bg-linear-45</code>), <code>bg-radial</code>, <code>bg-conic</code>, and
          <code> /oklch</code> smooth interpolation!
        </p>
        <pre>{`<div class="rounded-xl bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500 p-5 text-white">
  Linear Gradient Card
</div>
<span class="bg-linear-to-r from-sky-500 to-fuchsia-600 bg-clip-text text-transparent">
  Gradient Text
</span>`}</pre>
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500 p-5 text-white shadow">
            <p className="font-bold">Linear Gradient</p>
            <code className="text-xs text-white/90">bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500</code>
          </div>
          <div className="rounded-xl bg-radial from-amber-300 via-orange-500 to-rose-600 p-5 text-white shadow">
            <p className="font-bold">Radial Gradient (v4!)</p>
            <code className="text-xs text-white/90">bg-radial from-amber-300 to-rose-600</code>
          </div>
          <div className="rounded-xl bg-conic from-sky-500 via-emerald-400 to-sky-500 p-5 text-slate-950 shadow">
            <p className="font-bold">Conic Gradient (v4!)</p>
            <code className="text-xs">bg-conic from-sky-500 via-emerald-400 to-sky-500</code>
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 text-center">
          <span className="bg-linear-to-r from-sky-500 to-fuchsia-600 bg-clip-text text-3xl font-extrabold text-transparent">
            Gradient Text (bg-clip-text text-transparent)
          </span>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">3. Borders, Dividers, Outlines &amp; Rings (v4 Defaults!)</h2>
        <ul className="list-disc space-y-1 pl-6 text-sm text-slate-700">
          <li><strong><code>border</code> default color change in v4:</strong> Plain <code>border</code> now uses <code>currentColor</code> (not gray-200), so always specify color: <code>border border-slate-200</code>!</li>
          <li><strong><code>ring</code> default width change in v4:</strong> Plain <code>ring</code> is now <strong>1px</strong> (use <code>ring-3</code> for the old 3px focus ring!).</li>
          <li><strong><code>divide-y divide-slate-200</code>:</strong> Adds crisp borders ONLY <em>between</em> list children!</li>
          <li><strong><code>rounded-xs</code> / <code>rounded-sm</code> / <code>rounded-xl</code> / <code>rounded-full</code>:</strong> Border radius scale.</li>
          <li><strong><code>accent-indigo-600</code> &amp; <code>caret-pink-500</code>:</strong> Colors native checkboxes, radio buttons, range sliders, and typing cursors!</li>
        </ul>
      </section>
    </article>
  );
}
