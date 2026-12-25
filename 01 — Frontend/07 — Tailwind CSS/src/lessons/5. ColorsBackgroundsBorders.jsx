/**
 * LESSON 5: COLORS, BACKGROUNDS, BORDERS, AND RINGS
 *
 * Scope: the OKLCH color palette, opacity modifiers, linear, radial, and conic
 * gradients, gradient interpolation, border and ring defaults in v4, dividers,
 * radius, accent color, and caret color.
 */
export default function LessonFive() {
  return (
    <article className="space-y-8 p-6 sm:p-10">
      <header className="border-b border-slate-200 pb-6">
        <span className="inline-block rounded-full bg-fuchsia-100 px-3 py-1 text-xs font-semibold text-fuchsia-800">
          Lesson 5 of 9 • Colors &amp; Borders
        </span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
          5. Colors, backgrounds, borders, and rings
        </h1>
        <p className="mt-2 text-slate-600">
          Tailwind v4 upgrades its color palette to modern OKLCH colors, renames gradient
          helpers, and changes default border and ring colors. This lesson walks through
          each one with live swatches and gradient samples.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">1. Color model and palette</h2>

        <h3 className="font-semibold text-slate-900">1.1 OKLCH values</h3>
        <p className="text-slate-700">
          Every color in v4 uses <code>oklch()</code>, a color format built around
          lightness, chroma (saturation), and hue. Unlike older hex colors, it can reach
          richer shades on modern wide-gamut (P3) screens while gracefully mapping down
          on standard sRGB monitors.
        </p>
        <p className="text-slate-700">
          Each color is also saved as a CSS variable under <code>--color-*</code>, so{" "}
          <code>var(--color-sky-500)</code> works inside custom CSS and inline styles.
        </p>

        <h3 className="font-semibold text-slate-900">1.2 The 50–950 scale and opacity modifiers</h3>
        <p className="text-sm text-slate-700">
          Each palette runs from <code>50</code> (very light) to <code>950</code> (very
          dark). Add a slash number to adjust transparency on just that color:{" "}
          <code>bg-sky-500/20</code> or <code>text-white/80</code>.
        </p>
        <p className="text-sm text-slate-700">
          Because Tailwind uses <code>color-mix()</code> instead of the element&apos;s{" "}
          <code>opacity</code> property, child text inside a translucent box stays crisp
          and solid.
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
        <h2 className="text-xl font-bold text-slate-900">2. Gradients</h2>

        <h3 className="font-semibold text-slate-900">2.1 Linear, radial, and conic gradients</h3>
        <p className="text-slate-700">
          In v4, <code>bg-gradient-to-*</code> is renamed to{" "}
          <code>bg-linear-to-*</code>, and you can also pass degree angles like{" "}
          <code>bg-linear-45</code>. Use <code>bg-radial</code> and{" "}
          <code>bg-conic</code> for circular or pie-sweep gradients, with{" "}
          <code>from-*</code>, <code>via-*</code>, and <code>to-*</code> for color stops.
        </p>
        <p className="text-slate-700">
          Gradients blend colors in <code>oklab</code> by default to avoid muddy gray
          middles. Add a slash modifier like <code>bg-linear-to-r/srgb</code>,{" "}
          <code>/oklch</code>, or <code>/longer</code> if you want a different color
          blend.
        </p>
        <pre className="overflow-x-auto rounded-lg bg-slate-900 p-4 text-sm text-slate-100">
{`<div class="rounded-xl bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500 p-5 text-white">
  Linear gradient
</div>

<span class="bg-linear-to-r from-sky-500 to-fuchsia-600 bg-clip-text text-transparent">
  Gradient text
</span>`}
        </pre>
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500 p-5 text-white shadow">
            <p className="font-bold">Linear gradient</p>
            <code className="text-xs text-white/90">bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500</code>
          </div>
          <div className="rounded-xl bg-radial from-amber-300 via-orange-500 to-rose-600 p-5 text-white shadow">
            <p className="font-bold">Radial gradient</p>
            <code className="text-xs text-white/90">bg-radial from-amber-300 to-rose-600</code>
          </div>
          <div className="rounded-xl bg-conic from-sky-500 via-emerald-400 to-sky-500 p-5 text-slate-950 shadow">
            <p className="font-bold">Conic gradient</p>
            <code className="text-xs">bg-conic from-sky-500 via-emerald-400 to-sky-500</code>
          </div>
        </div>

        <h3 className="font-semibold text-slate-900">2.2 Gradient text</h3>
        <p className="text-slate-700">
          Combine <code>bg-clip-text</code> (cuts the gradient into the shape of each
          letter) with <code>text-transparent</code> (makes the normal letter fill
          invisible so the gradient shows through).
        </p>
        <div className="rounded-xl border border-slate-200 bg-white p-5 text-center">
          <span className="bg-linear-to-r from-sky-500 to-fuchsia-600 bg-clip-text text-3xl font-extrabold text-transparent">
            Gradient text with bg-clip-text
          </span>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">3. Borders, dividers, outlines, and rings</h2>

        <h3 className="font-semibold text-slate-900">3.1 Border defaults in v4</h3>
        <p className="text-slate-700">
          In v4, adding <code>border</code> alone draws a 1px line using{" "}
          <code>currentColor</code> (the element&apos;s text color), not light gray. Always
          pair it with a color class like <code>border border-slate-200</code> when you
          want a subtle border.
        </p>
        <p className="text-slate-700">
          <code>divide-y divide-slate-200</code> draws clean horizontal lines between
          list items automatically—adding a bottom border to every child except the last.
        </p>

        <h3 className="font-semibold text-slate-900">3.2 Rings and outlines</h3>
        <p className="text-slate-700">
          A ring works like a border drawn with <code>box-shadow</code>, so toggling it
          on focus never shifts your layout. In v4, plain <code>ring</code> is 1px wide
          and uses <code>currentColor</code> (down from 3px blue in v3); use{" "}
          <code>ring-3 ring-sky-500</code> to match the old thickness.
        </p>
        <ul className="list-disc space-y-1 pl-6 text-sm text-slate-700">
          <li><code>divide-y divide-slate-200</code> puts separators between list rows without extra markup.</li>
          <li><code>rounded-xs</code>, <code>rounded-sm</code>, <code>rounded-xl</code>, and <code>rounded-full</code> round corners (use <code>rounded-full</code> for pills and circles).</li>
          <li><code>outline-hidden</code> hides the outline visually while keeping it visible in Windows High Contrast (forced-colors) mode.</li>
          <li><code>accent-indigo-600</code> tints native checkboxes, radios, and sliders; <code>caret-pink-500</code> tints the blinking text cursor.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">4. Failure modes and edge cases</h2>
        <ul className="list-disc space-y-1 pl-6 text-slate-700">
          <li>
            <strong>Borders secretly match your text color.</strong> Without an explicit{" "}
            <code>border-*</code> color class, changing <code>text-red-600</code> turns
            the border red too.
          </li>
          <li>
            <strong>Midpoint colors look different in <code>oklab</code>.</strong> If a
            gradient needs to match an older sRGB design tool exactly, add{" "}
            <code>/srgb</code>.
          </li>
          <li>
            <strong>Fading to <code>transparent</code> can look washed out.</strong>{" "}
            Instead of <code>from-sky-500 to-transparent</code>, fade to the same color
            at zero alpha (<code>to-sky-500/0</code>) to keep the hue clean.
          </li>
          <li>
            <strong>Gradient text disappears if the background fails.</strong> Keep a
            readable fallback for print stylesheets and high-contrast mode.
          </li>
          <li>
            <strong>Rings can overlap nearby elements.</strong> Because rings are box
            shadows, they do not push neighboring cards away—leave padding around them.
          </li>
          <li>
            <strong>Color modifiers do not dim children.</strong>{" "}
            <code>bg-black/50</code> only tints the background; use <code>opacity-50</code>{" "}
            when you actually want text and icons inside to fade too.
          </li>
          <li>
            <strong>Older browsers lack OKLCH support.</strong> v4 targets Safari 16.4+,
            Chrome 111+, and Firefox 128+ without generating legacy hex fallbacks.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">References</h2>
        <ul className="list-disc space-y-1 pl-6 text-sm text-slate-700">
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/colors" target="_blank" rel="noreferrer">
              Tailwind CSS — Colors
            </a>
          </li>
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/background-color" target="_blank" rel="noreferrer">
              Tailwind CSS — background-color
            </a>
          </li>
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/background-image" target="_blank" rel="noreferrer">
              Tailwind CSS — background-image
            </a>
          </li>
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/border-color" target="_blank" rel="noreferrer">
              Tailwind CSS — border-color
            </a>
          </li>
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/border-width" target="_blank" rel="noreferrer">
              Tailwind CSS — border-width
            </a>
          </li>
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/box-shadow" target="_blank" rel="noreferrer">
              Tailwind CSS — box-shadow (rings)
            </a>
          </li>
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/accent-color" target="_blank" rel="noreferrer">
              Tailwind CSS — accent-color
            </a>
          </li>
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/upgrade-guide" target="_blank" rel="noreferrer">
              Tailwind CSS — Upgrade guide (border and ring changes)
            </a>
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">Review questions</h2>
        <ol className="list-decimal space-y-1 pl-6 text-slate-700">
          <li>Which color function does the default v4 palette use, and what does it express?</li>
          <li>What does the <code>/20</code> in <code>bg-sky-500/20</code> change, and why does it not affect child elements?</li>
          <li>What replaced <code>bg-gradient-to-r</code> in v4, and how are angles expressed?</li>
          <li>What is the default interpolation color space for gradients, and how is it changed?</li>
          <li>Why does a plain <code>border</code> utility need an explicit color in v4?</li>
          <li>What are the v4 default width and color of <code>ring</code>, and how is the v3 width restored?</li>
          <li>Why can a transparent gradient stop change the hue of the midpoint?</li>
        </ol>
      </section>
    </article>
  );
}
