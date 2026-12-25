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
          One layout needs to work on a phone screen, inside a narrow sidebar card, and
          in both light and dark themes. This lesson shows how Tailwind&apos;s
          mobile-first breakpoints, container queries, and <code>dark:</code> variant
          handle all three.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">1. Viewport breakpoints</h2>

        <h3 className="font-semibold text-slate-900">1.1 Mobile-first semantics</h3>
        <p className="text-slate-700">
          Tailwind starts from mobile screens first. Unprefixed classes apply at every
          width; adding a prefix like <code>md:</code> applies a class at that width{" "}
          <em>and wider</em> (compiling to <code>@media (width &gt;= 48rem)</code>).
        </p>
        <p className="text-sm text-slate-700">
          A common trap is thinking <code>sm:</code> means &ldquo;phones only.&rdquo; It
          actually means &ldquo;640px and up.&rdquo; Write phone styles without a prefix,
          then layer larger-screen overrides with <code>sm:</code>, <code>md:</code>, and{" "}
          <code>lg:</code>.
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
          To style only <em>below</em> a breakpoint, use <code>max-md:</code>. Combine
          a min and max prefix (like <code>md:max-xl:flex</code>) to target a middle
          window. For custom sizes, use <code>min-[320px]:</code> or add a{" "}
          <code>--breakpoint-*</code> variable in <code>@theme</code>.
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
          A reusable card might sit inside a wide main column on one page and a narrow
          sidebar on another—even on the exact same desktop screen. Container queries let
          a card adapt to its <em>parent&apos;s</em> width instead of the browser window.
        </p>
        <p className="text-sm text-slate-700">
          Put <code>@container</code> on the parent, then use prefixes like{" "}
          <code>@sm:</code> (24rem / 384px—smaller than viewport <code>sm:</code> at
          40rem) on children. The scale runs from <code>@3xs</code> (16rem) to{" "}
          <code>@7xl</code> (80rem); name containers with <code>@container/main</code>{" "}
          and target them with <code>@sm/main:</code>.
        </p>

        <h3 className="font-semibold text-slate-900">2.2 Maximum-width and range variants</h3>
        <p className="text-slate-700">
          You can also target narrow containers with <code>@max-*</code>, or combine
          min and max for a range. Use <code>@container-size</code> instead of{" "}
          <code>@container</code> if you also need to query height (such as{" "}
          <code>cqb</code> units).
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
          Drag the slider to resize this <code>@container</code> box. Watch the card
          switch from stacked to horizontal right at <code>24rem</code> (384px).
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
          Out of the box, <code>dark:</code> follows the user&apos;s operating system
          setting via <code>@media (prefers-color-scheme: dark)</code>. It needs zero
          setup, though users cannot toggle the theme manually on your site.
        </p>

        <h3 className="font-semibold text-slate-900">3.2 Manual strategy</h3>
        <p className="text-slate-700">
          To let users click a light/dark toggle button, redefine <code>dark</code> in
          your CSS with <code>@custom-variant</code>. Now adding a <code>.dark</code>{" "}
          class on <code>&lt;html&gt;</code> (or any wrapper div, like the sandbox below)
          activates every <code>dark:</code> utility inside it.
        </p>
        <p className="text-sm text-slate-700">
          The <code>:where()</code> wrapper keeps CSS specificity flat so normal
          overrides still behave predictably.
        </p>
        <pre className="overflow-x-auto rounded-lg bg-slate-900 p-4 text-sm text-slate-100">
{`@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *));`}
        </pre>
        <p className="text-sm text-slate-700">
          Want a data attribute instead? Use{" "}
          <code>@custom-variant dark (&amp;:where([data-theme=dark], [data-theme=dark] *));</code>.
          Your app is responsible for toggling the attribute and saving the choice.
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
            <strong>Using <code>sm:</code> for mobile styles.</strong> Mobile styles have
            no prefix; <code>sm:</code> starts at 40rem (640px).
          </li>
          <li>
            <strong>Mixing <code>px</code> and <code>rem</code> in custom breakpoints.</strong>{" "}
            Stick to one unit in <code>--breakpoint-*</code> so generated media queries
            stay sorted in the right order.
          </li>
          <li>
            <strong>Forgetting <code>@container</code> on the parent.</strong>{" "}
            <code>@sm:</code> does nothing until an ancestor has <code>@container</code>{" "}
            (or <code>@container-size</code>).
          </li>
          <li>
            <strong>Confusing <code>sm:</code> with <code>@sm:</code>.</strong> Viewport{" "}
            <code>sm:</code> is 40rem; container <code>@sm:</code> is 24rem.
          </li>
          <li>
            <strong>Expecting <code>dark:</code> to auto-invert colors.</strong> Pair
            each light surface or text color with its <code>dark:</code> class. Add{" "}
            <code>scheme-dark</code> to also switch native scrollbars and form inputs.
          </li>
          <li>
            <strong>White flash on initial dark load.</strong> If JavaScript adds{" "}
            <code>.dark</code> after first paint, users see a brief light flash. Apply
            the saved theme via a tiny inline script inside <code>&lt;head&gt;</code>{" "}
            before the body renders.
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
