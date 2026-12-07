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
          Scope: the color model used by the default palette, opacity modifiers,
          gradient utilities and interpolation, and the v4 defaults for borders,
          dividers, outlines, and rings.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">1. Color model and palette</h2>

        <h3 className="font-semibold text-slate-900">1.1 OKLCH values</h3>
        <p className="text-slate-700">
          The default palette defines every color with the <code>oklch()</code> function.
          OKLCH specifies lightness, chroma, and hue, and can express colors outside the
          sRGB gamut. On a display that supports the wider P3 gamut, those colors render
          more saturated than the equivalent sRGB value; on an sRGB display they are
          mapped into the available gamut.
        </p>
        <p className="text-slate-700">
          Every color is also emitted as a CSS custom property in the{" "}
          <code>--color-*</code> namespace, so <code>var(--color-sky-500)</code> can be
          used in custom CSS and inline styles.
        </p>

        <h3 className="font-semibold text-slate-900">1.2 The 50–950 scale and opacity modifiers</h3>
        <p className="text-sm text-slate-700">
          Each color family provides eleven steps, from <code>50</code> (lightest) to{" "}
          <code>950</code> (darkest). A slash suffix sets the alpha channel of the color:{" "}
          <code>bg-sky-500/20</code>, <code>border-slate-900/10</code>, and{" "}
          <code>text-white/80</code>. The generated declaration uses{" "}
          <code>color-mix()</code>; it does not set the element&apos;s{" "}
          <code>opacity</code> property, so child elements are not made transparent.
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
          In v4, the former <code>bg-gradient-to-*</code> utilities are named{" "}
          <code>bg-linear-to-*</code>. Linear gradients also accept an angle, as in{" "}
          <code>bg-linear-45</code>. <code>bg-radial</code> and <code>bg-conic</code>{" "}
          provide the other gradient shapes. The <code>from-*</code>, <code>via-*</code>,
          and <code>to-*</code> utilities set the color stops.
        </p>
        <p className="text-slate-700">
          Gradients interpolate in the <code>oklab</code> color space by default. An
          interpolation modifier selects another space or method, for example{" "}
          <code>bg-linear-to-r/srgb</code>, <code>bg-linear-to-r/oklch</code>, or{" "}
          <code>bg-linear-to-r/longer</code>.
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
          <code>bg-clip-text</code> clips the background to the glyphs, and{" "}
          <code>text-transparent</code> removes the fill color so the background shows
          through. The technique depends on a background and on the text color being
          transparent.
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
          Preflight resets borders to zero width and a solid style. The <code>border</code>{" "}
          utility sets <code>border-width: 1px</code>, and the default border color in v4
          is <code>currentColor</code>, which inherits from the element&apos;s text color.
          A color utility must be supplied when the border should not match the text:{" "}
          <code>border border-slate-200</code>.
        </p>
        <p className="text-slate-700">
          <code>divide-y divide-slate-200</code> applies borders between direct children
          rather than around the container. In v4 the selector adds a bottom border to
          every child except the last.
        </p>

        <h3 className="font-semibold text-slate-900">3.2 Rings and outlines</h3>
        <p className="text-slate-700">
          A ring is a box shadow, not a border, so it does not affect layout. In v4 the{" "}
          <code>ring</code> utility uses a 1px width, down from 3px in v3, and the default
          ring color is <code>currentColor</code>. Use <code>ring-3</code> to reproduce the
          v3 width and an explicit ring color such as <code>ring-sky-500</code>.
        </p>
        <ul className="list-disc space-y-1 pl-6 text-sm text-slate-700">
          <li><code>divide-y divide-slate-200</code> adds separators between list children.</li>
          <li><code>rounded-xs</code>, <code>rounded-sm</code>, <code>rounded-xl</code>, and <code>rounded-full</code> select values from the radius scale.</li>
          <li><code>outline-hidden</code> sets a transparent outline that remains visible in forced-colors mode, which is why it replaced the old <code>outline-none</code> behavior.</li>
          <li><code>accent-indigo-600</code> colors native checkboxes, radio buttons, and range inputs; <code>caret-pink-500</code> colors the text insertion caret.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">4. Failure modes and edge cases</h2>
        <ul className="list-disc space-y-1 pl-6 text-slate-700">
          <li>
            <strong>Borders inherit the text color.</strong> Because the v4 default is{" "}
            <code>currentColor</code>, changing <code>text-*</code> also changes any border
            that has no explicit color. Specify the border color whenever the two should
            differ.
          </li>
          <li>
            <strong>Gradient interpolation changes the midpoint.</strong> Interpolating in{" "}
            <code>oklab</code> by default can produce different intermediate colors than
            the sRGB behavior expected from other tools. Add an interpolation modifier when
            a specific transition is required.
          </li>
          <li>
            <strong>Transparent gradient stops can desaturate.</strong> Interpolating
            toward <code>transparent</code> in a polar space can pass through a gray or
            lighter midpoint. Use a fully transparent version of the same color, such as{" "}
            <code>to-sky-500/0</code>, when the hue must be preserved.
          </li>
          <li>
            <strong>Gradient text can become invisible.</strong> If the background fails to
            render, <code>text-transparent</code> leaves no visible text. Provide a
            fallback color for print, forced-colors mode, or unsupported browsers.
          </li>
          <li>
            <strong>Opacity modifiers are not the opacity property.</strong> They adjust the
            color alpha with <code>color-mix()</code>; child elements keep their own
            opacity.
          </li>
          <li>
            <strong>Rings do not reserve space.</strong> A ring is painted outside the
            border box and can overlap adjacent content. Use padding or margin when the
            ring must not overlap.
          </li>
          <li>
            <strong>OKLCH requires a modern browser.</strong> Tailwind v4 targets Safari
            16.4+, Chrome 111+, and Firefox 128+. Older browsers do not receive a fallback
            palette from the framework.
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
