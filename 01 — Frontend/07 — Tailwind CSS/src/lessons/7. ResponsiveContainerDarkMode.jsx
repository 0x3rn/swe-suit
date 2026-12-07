import { useState } from "react";

/**
 * LESSON 7: RESPONSIVE DESIGN, CONTAINER QUERIES, AND DARK MODE
 *
 * Scope: the mobile-first viewport breakpoint system, breakpoint ranges,
 * container queries with @container and the container variants, and the two dark
 * mode strategies in Tailwind CSS v4. The resizable container and the dark mode
 * sandbox are interactive.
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
          7. Mobile-first breakpoints, container queries, and dark mode
        </h1>
        <p className="mt-2 text-slate-600">
          Scope: how viewport variants are generated, how container queries differ from
          viewport queries, and how the <code>dark:</code> variant is configured for
          system or manual themes.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">1. Viewport breakpoints</h2>

        <h3 className="font-semibold text-slate-900">1.1 Mobile-first semantics</h3>
        <p className="text-slate-700">
          Responsive variants are minimum-width conditions. An unprefixed utility applies
          at every viewport size. A prefixed utility applies at its breakpoint and above.
          The generated media query uses range syntax, for example{" "}
          <code>@media (width &gt;= 40rem)</code>.
        </p>
        <p className="text-sm text-slate-700">
          The prefix names a breakpoint, not a device class. <code>sm:</code> does not mean
          &ldquo;small screens&rdquo;; it means &ldquo;at the small breakpoint and
          above&rdquo;. Mobile styles therefore use unprefixed utilities.
        </p>
        <div className="overflow-x-auto rounded-lg border border-slate-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-100 text-slate-800">
              <tr>
                <th className="px-4 py-2">Prefix</th>
                <th className="px-4 py-2">Minimum width</th>
                <th className="px-4 py-2">Generated condition</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              <tr><td className="px-4 py-2 font-mono font-bold">sm:</td><td className="px-4 py-2">40rem (640px)</td><td className="px-4 py-2">width &gt;= 40rem</td></tr>
              <tr><td className="px-4 py-2 font-mono font-bold">md:</td><td className="px-4 py-2">48rem (768px)</td><td className="px-4 py-2">width &gt;= 48rem</td></tr>
              <tr><td className="px-4 py-2 font-mono font-bold">lg:</td><td className="px-4 py-2">64rem (1024px)</td><td className="px-4 py-2">width &gt;= 64rem</td></tr>
              <tr><td className="px-4 py-2 font-mono font-bold">xl:</td><td className="px-4 py-2">80rem (1280px)</td><td className="px-4 py-2">width &gt;= 80rem</td></tr>
              <tr><td className="px-4 py-2 font-mono font-bold">2xl:</td><td className="px-4 py-2">96rem (1536px)</td><td className="px-4 py-2">width &gt;= 96rem</td></tr>
            </tbody>
          </table>
        </div>

        <h3 className="font-semibold text-slate-900">1.2 Maximum-width variants and ranges</h3>
        <p className="text-slate-700">
          Each breakpoint also provides a <code>max-*</code> variant, which applies below
          that breakpoint. Stacking a minimum-width variant with a maximum-width variant
          limits a style to a range. Arbitrary values such as{" "}
          <code>min-[320px]:</code> and <code>max-[600px]:</code> are available for one-off
          conditions. Custom breakpoints are defined with <code>--breakpoint-*</code> theme
          variables.
        </p>
        <pre className="overflow-x-auto rounded-lg bg-slate-900 p-4 text-sm text-slate-100">
{`<!-- md and above only -->
<div class="hidden md:block">...</div>

<!-- Below md only -->
<div class="max-md:hidden">...</div>

<!-- md up to, but not including, xl -->
<div class="md:max-xl:flex">...</div>`}
        </pre>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">2. Container queries</h2>

        <h3 className="font-semibold text-slate-900">2.1 Marking a container</h3>
        <p className="text-slate-700">
          A viewport breakpoint describes the browser window, not the space a component
          actually occupies. Container queries style descendants according to the size of
          an ancestor. The <code>@container</code> class marks an element as an inline-size
          query container; child elements then use variants such as{" "}
          <code>@sm:</code> and <code>@md:</code>. Like viewport variants, container
          variants are minimum-width conditions.
        </p>
        <p className="text-sm text-slate-700">
          The default container scale starts at <code>@3xs</code> (16rem) and ends at{" "}
          <code>@7xl</code> (80rem). <code>@sm</code> is 24rem (384px), a different value
          from the viewport <code>sm</code> breakpoint (40rem). Named containers use{" "}
          <code>@container/main</code> and <code>@sm/main:</code>.
        </p>

        <h3 className="font-semibold text-slate-900">2.2 Maximum-width and range variants</h3>
        <p className="text-slate-700">
          Container variants also provide <code>@max-*</code> forms for conditions below a
          container size, and <code>@min-*</code> forms for explicit minimum values. Stack
          a container variant with a maximum-width variant to target a range. Use{" "}
          <code>@container-size</code> instead of <code>@container</code> when query units
          must depend on the block size, such as <code>cqb</code>.
        </p>
        <pre className="overflow-x-auto rounded-lg bg-slate-900 p-4 text-sm text-slate-100">
{`<div class="@container">
  <div class="flex flex-col @sm:flex-row @max-md:gap-2">...</div>
</div>

<!-- A range: at least 24rem and below 28rem -->
<div class="@container">
  <div class="flex flex-row @sm:@max-md:flex-col">...</div>
</div>`}
        </pre>

        <p className="text-sm text-slate-600">
          The slider changes the width of the <code>@container</code> element below. The
          card switches from a stacked layout to a row when the container reaches{" "}
          <code>24rem</code> (384px).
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
                <p className="font-bold text-slate-900 @sm:text-lg">Container-aware card</p>
                <p className="text-xs text-slate-600">
                  Stacked below 24rem; switches to <code>@sm:flex-row</code> at 24rem
                  (384px).
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">3. Dark mode</h2>

        <h3 className="font-semibold text-slate-900">3.1 System strategy</h3>
        <p className="text-slate-700">
          By default, the <code>dark:</code> variant compiles to{" "}
          <code>@media (prefers-color-scheme: dark)</code>. No configuration is required,
          but the user cannot override the operating system preference from the page.
        </p>

        <h3 className="font-semibold text-slate-900">3.2 Manual strategy</h3>
        <p className="text-slate-700">
          Overriding the <code>dark</code> variant with <code>@custom-variant</code> makes
          the variant respond to a selector instead of the media query. The class strategy
          below applies <code>dark:</code> utilities whenever a <code>.dark</code> class is
          present on the element or an ancestor. The <code>:where()</code> wrapper adds no
          specificity for the theme selector, so <code>dark:</code> utilities behave like
          ordinary utilities in the cascade.
        </p>
        <pre className="overflow-x-auto rounded-lg bg-slate-900 p-4 text-sm text-slate-100">
{`@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *));`}
        </pre>
        <p className="text-sm text-slate-700">
          A data attribute works the same way:{" "}
          <code>@custom-variant dark (&amp;:where([data-theme=dark], [data-theme=dark] *));</code>.
          With a manual strategy, the page is responsible for setting the class or
          attribute and for persisting the choice.
        </p>

        <div className={localDark ? "dark" : ""}>
          <div className="rounded-xl border border-slate-200 bg-white p-5 text-slate-900 transition-colors dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="font-bold">Dark mode sandbox</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Uses <code>bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100</code>.
                </p>
              </div>
              <button
                onClick={() => setLocalDark((d) => !d)}
                className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white dark:bg-sky-400 dark:text-slate-950 cursor-pointer"
              >
                {localDark ? "Switch to light" : "Switch to dark"}
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">4. Failure modes and edge cases</h2>
        <ul className="list-disc space-y-1 pl-6 text-slate-700">
          <li>
            <strong><code>sm:</code> is not a mobile prefix.</strong> It starts at 40rem.
            Styles intended for phones use unprefixed utilities and are overridden at
            larger breakpoints.
          </li>
          <li>
            <strong>Breakpoint units must be consistent.</strong> Mixing units such as{" "}
            <code>px</code> and <code>rem</code> in <code>--breakpoint-*</code> can sort the
            generated rules unexpectedly, so a later class may not override an earlier one.
          </li>
          <li>
            <strong>A container query needs a container ancestor.</strong>{" "}
            <code>@sm:</code> does nothing if no ancestor has <code>@container</code>{" "}
            (or <code>@container-size</code>). The nearest eligible ancestor is used.
          </li>
          <li>
            <strong>The viewport breakpoint and the container breakpoint are separate scales.</strong>{" "}
            <code>sm:</code> is 40rem, while <code>@sm:</code> is 24rem. They are not
            interchangeable.
          </li>
          <li>
            <strong><code>dark:</code> does not invert colors automatically.</strong> Every
            utility that should change needs a <code>dark:</code> counterpart. Add{" "}
            <code>scheme-dark</code> or the <code>color-scheme</code> property when native
            form controls and scrollbars must also switch.
          </li>
          <li>
            <strong>A manual theme can flash on load.</strong> If the class or attribute is
            set after first paint, the light theme is briefly visible. Apply the stored
            preference in an inline script in the document head, before the page renders.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">References</h2>
        <ul className="list-disc space-y-1 pl-6 text-sm text-slate-700">
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/responsive-design" target="_blank" rel="noreferrer">
              Tailwind CSS — Responsive design
            </a>
          </li>
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/responsive-design#container-queries" target="_blank" rel="noreferrer">
              Tailwind CSS — Container queries
            </a>
          </li>
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/dark-mode" target="_blank" rel="noreferrer">
              Tailwind CSS — Dark mode
            </a>
          </li>
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/theme" target="_blank" rel="noreferrer">
              Tailwind CSS — Theme variables (breakpoints and containers)
            </a>
          </li>
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/color-scheme" target="_blank" rel="noreferrer">
              Tailwind CSS — color-scheme
            </a>
          </li>
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries" target="_blank" rel="noreferrer">
              MDN — CSS container queries
            </a>
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">Review questions</h2>
        <ol className="list-decimal space-y-1 pl-6 text-slate-700">
          <li>What does <code>md:text-lg</code> mean, and why is it wrong to describe <code>sm:</code> as the mobile breakpoint?</li>
          <li>Which variant applies below the <code>md</code> breakpoint, and how is a range expressed?</li>
          <li>What does <code>@container</code> establish, and which element&apos;s size do child variants respond to?</li>
          <li>Why do <code>sm:</code> and <code>@sm:</code> represent different widths?</li>
          <li>How is a class-based dark mode strategy configured in v4?</li>
          <li>What is the default dark mode strategy when no <code>@custom-variant</code> is present?</li>
          <li>Why can a manually selected theme flash the light theme on page load?</li>
        </ol>
      </section>
    </article>
  );
}
