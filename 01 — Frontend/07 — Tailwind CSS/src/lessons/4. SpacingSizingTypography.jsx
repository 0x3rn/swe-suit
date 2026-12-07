/**
 * LESSON 4: SPACING, SIZING, AND TYPOGRAPHY
 *
 * Scope: the v4 spacing scale, padding and margin utilities including logical
 * properties, width and height utilities, the type scale, line-height shorthand,
 * text wrapping, truncation, and line clamping.
 */
export default function LessonFour() {
  return (
    <article className="space-y-8 p-6 sm:p-10">
      <header className="border-b border-slate-200 pb-6">
        <span className="inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
          Lesson 4 of 9 • Spacing, Sizing &amp; Type
        </span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
          4. Spacing, sizing, and typography
        </h1>
        <p className="mt-2 text-slate-600">
          Scope: how the spacing scale is derived, which utilities set padding, margin,
          width, and height, and how the type scale, line height, and text overflow
          utilities behave.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">1. The spacing scale</h2>

        <h3 className="font-semibold text-slate-900">1.1 One theme variable drives the scale</h3>
        <p className="text-slate-700">
          Padding, margin, gap, width, and height utilities derive their values from the{" "}
          <code>--spacing</code> theme variable. Its default value is{" "}
          <code>0.25rem</code>. A utility such as <code>p-4</code> compiles to{" "}
          <code>padding: calc(var(--spacing) * 4)</code>, which is <code>1rem</code>, or
          16px when the root font size is 16px.
        </p>
        <p className="text-slate-700">
          In v4 the numeric scale is dynamic: any integer is accepted, so{" "}
          <code>p-17</code> and <code>w-29</code> are valid even though they were not part
          of the v3 scale. Negative margin utilities such as <code>-mt-4</code> negate the
          same value.
        </p>

        <h3 className="font-semibold text-slate-900">1.2 Padding, margin, and logical properties</h3>
        <ul className="list-disc space-y-1 pl-6 text-slate-700">
          <li><code>p-4</code> sets padding on all sides; <code>px-6</code> sets the inline sides; <code>py-2</code> sets the block sides; <code>pt-4</code>, <code>pr-4</code>, <code>pb-4</code>, and <code>pl-4</code> target one physical side.</li>
          <li><code>ps-4</code> and <code>pe-4</code> set logical inline start and end padding. These follow the element&apos;s writing mode and direction, so they flip in a right-to-left document.</li>
          <li><code>mx-auto</code> sets both inline margins to <code>auto</code>, which centers a block with a constrained width.</li>
          <li><code>space-y-4</code> adds vertical space between adjacent children. In v4 the selector applies a bottom margin to every child except the last, rather than a top margin to every child after the first. Gap utilities are preferable inside flex and grid containers.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">2. Sizing</h2>
        <ul className="list-disc space-y-1 pl-6 text-slate-700">
          <li><code>size-12</code> sets both width and height to 3rem. It is equivalent to <code>w-12 h-12</code> and is useful for avatars and icons.</li>
          <li><code>w-full</code> sets <code>width: 100%</code>; <code>w-1/2</code> sets 50%; <code>w-fit</code> uses fit-content; <code>w-max</code> uses max-content.</li>
          <li><code>max-w-3xl</code> uses the container scale (48rem). <code>max-w-prose</code> is retained as a deprecated compatibility value of <code>65ch</code>; an explicit <code>max-w-[65ch]</code> or a named token is preferable in new code.</li>
          <li><code>min-h-dvh</code> sets a minimum height of 100 dynamic viewport units. Unlike <code>h-screen</code>, the value accounts for viewport height changes caused by collapsible browser interface.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">3. Typography</h2>

        <h3 className="font-semibold text-slate-900">3.1 Type scale and line-height shorthand</h3>
        <p className="text-slate-700">
          Each <code>text-*</code> size utility sets <code>font-size</code> and a matching
          default <code>line-height</code>. A slash modifier overrides the line height in
          the same class: <code>text-lg/7</code> sets the large font size and a 1.75rem
          line height. Weight, tracking, and leading have separate utilities.
        </p>
        <pre className="overflow-x-auto rounded-lg bg-slate-900 p-4 text-sm text-slate-100">
{`<p class="text-4xl font-extrabold tracking-tight text-slate-900">Display title</p>
<p class="text-base leading-relaxed text-slate-700 max-w-[65ch]">Body copy</p>
<p class="font-mono text-sm tabular-nums text-indigo-700">$1,249.00</p>
<p class="text-lg/7 text-slate-800">Font size and line height set together</p>`}
        </pre>
        <div className="space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-5">
          <p className="text-4xl font-extrabold tracking-tight text-slate-900">text-4xl font-extrabold tracking-tight</p>
          <p className="text-2xl font-bold text-slate-800">text-2xl font-bold — section heading</p>
          <p className="text-base leading-relaxed text-slate-700">text-base leading-relaxed — running text.</p>
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">text-xs uppercase tracking-widest — label</p>
          <p className="font-mono text-sm tabular-nums text-indigo-700">font-mono tabular-nums — $1,249.00 (digits align in tables).</p>
        </div>

        <h3 className="font-semibold text-slate-900">3.2 Wrapping, decoration, and numeric alignment</h3>
        <ul className="list-disc space-y-1 pl-6 text-sm text-slate-700">
          <li><code>text-balance</code> sets <code>text-wrap: balance</code>, which balances lines in short blocks such as headings.</li>
          <li><code>text-pretty</code> sets <code>text-wrap: pretty</code>, which reduces short final lines in paragraphs where the browser supports it.</li>
          <li><code>underline decoration-sky-500 decoration-2 underline-offset-4</code> controls the decoration line, color, thickness, and offset independently.</li>
          <li><code>tabular-nums</code> sets <code>font-variant-numeric: tabular-nums</code>, so numeric columns share a common digit width.</li>
        </ul>

        <h3 className="font-semibold text-slate-900">3.3 Truncation and line clamping</h3>
        <div className="grid gap-4 sm:grid-cols-2 text-sm">
          <div className="rounded-lg border border-slate-200 p-4">
            <p className="font-bold text-slate-900">Single-line truncation</p>
            <p className="mt-2 truncate rounded bg-slate-100 p-2 text-slate-700">
              <code>truncate</code> prevents wrapping, hides overflow, and adds an ellipsis at the inline end.
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 p-4">
            <p className="font-bold text-slate-900">Multi-line clamping</p>
            <p className="mt-2 line-clamp-2 rounded bg-slate-100 p-2 text-slate-700">
              <code>line-clamp-2</code> limits the block to two lines and adds an ellipsis. It uses the legacy flexbox-based line clamp, so it requires a constrained block.
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">4. Failure modes and edge cases</h2>
        <ul className="list-disc space-y-1 pl-6 text-slate-700">
          <li>
            <strong>The 4px-per-step rule assumes a 16px root.</strong> Spacing values are
            rem-based. If the root font size changes, every step scales with it; the pixel
            values shown in examples assume the browser default.
          </li>
          <li>
            <strong><code>space-y-*</code> does not replace gap.</strong> It adds margins
            between children and does not apply in multi-column or wrapped layouts. A flex
            or grid container with <code>gap-*</code> is usually more predictable.
          </li>
          <li>
            <strong><code>truncate</code> needs a constrained width.</strong> In an unbounded
            container the text has no reason to overflow, so no ellipsis appears. The
            element must also establish a block or inline-block formatting context.
          </li>
          <li>
            <strong><code>line-clamp-*</code> is not a general-purpose overflow tool.</strong>{" "}
            It sets <code>display: -webkit-box</code> and a vertical box orientation. A
            single unbreakable word can still overflow the clamped box unless{" "}
            <code>break-words</code> or <code>overflow-wrap-anywhere</code> is added.
          </li>
          <li>
            <strong><code>min-h-dvh</code> changes with browser interface.</strong> Dynamic
            viewport units track the current visible viewport, so the element can resize
            while the user scrolls. Use <code>svh</code> or <code>lvh</code> when a stable
            viewport height is required.
          </li>
          <li>
            <strong>Logical properties follow direction.</strong> <code>ps-*</code> and{" "}
            <code>pe-*</code> map to the start and end of the writing mode. In a
            left-to-right document they match left and right; in a right-to-left document
            they are reversed.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">References</h2>
        <ul className="list-disc space-y-1 pl-6 text-sm text-slate-700">
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/padding" target="_blank" rel="noreferrer">
              Tailwind CSS — padding
            </a>
          </li>
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/margin" target="_blank" rel="noreferrer">
              Tailwind CSS — margin
            </a>
          </li>
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/width" target="_blank" rel="noreferrer">
              Tailwind CSS — width
            </a>
          </li>
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/min-height" target="_blank" rel="noreferrer">
              Tailwind CSS — min-height
            </a>
          </li>
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/font-size" target="_blank" rel="noreferrer">
              Tailwind CSS — font-size
            </a>
          </li>
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/text-wrap" target="_blank" rel="noreferrer">
              Tailwind CSS — text-wrap
            </a>
          </li>
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/text-overflow" target="_blank" rel="noreferrer">
              Tailwind CSS — text-overflow
            </a>
          </li>
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/line-clamp" target="_blank" rel="noreferrer">
              Tailwind CSS — line-clamp
            </a>
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">Review questions</h2>
        <ol className="list-decimal space-y-1 pl-6 text-slate-700">
          <li>What does <code>p-4</code> compile to, and why does its pixel value depend on the root font size?</li>
          <li>Which v4 change makes <code>p-17</code> valid without a theme extension?</li>
          <li>How do <code>ps-4</code> and <code>pl-4</code> differ in a right-to-left document?</li>
          <li>What is the difference between <code>size-12</code> and <code>w-12</code>?</li>
          <li>What does <code>text-lg/7</code> set?</li>
          <li>Which properties does <code>truncate</code> set, and why does it require a constrained width?</li>
          <li>Why is <code>min-h-dvh</code> preferred over <code>h-screen</code> on mobile, and when would <code>svh</code> be preferable?</li>
        </ol>
      </section>
    </article>
  );
}
