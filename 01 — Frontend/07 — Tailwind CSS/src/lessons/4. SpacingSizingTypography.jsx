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
          Tailwind drives padding, margin, width, and height from one simple spacing
          multiplier so your interface feels consistent without guesswork. This lesson
          covers that scale, responsive sizing, readable type settings, and text
          truncation.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">1. The spacing scale</h2>

        <h3 className="font-semibold text-slate-900">1.1 One theme variable drives the scale</h3>
        <p className="text-slate-700">
          Every padding, margin, gap, width, and height utility multiplies the{" "}
          <code>--spacing</code> variable (default: <code>0.25rem</code>, or 4px at a
          normal 16px browser font size). For example, <code>p-4</code> calculates{" "}
          <code>4 × 0.25rem = 1rem</code> (16px).
        </p>
        <p className="text-slate-700">
          In v4, any whole number works automatically—<code>p-17</code> or{" "}
          <code>w-29</code> compiles out of the box without editing a config file. Add a
          leading minus sign (like <code>-mt-4</code>) for negative margins.
        </p>

        <h3 className="font-semibold text-slate-900">1.2 Padding, margin, and logical properties</h3>
        <ul className="list-disc space-y-1 pl-6 text-slate-700">
          <li><code>p-4</code> pads all four sides; <code>px-6</code> pads left and right; <code>py-2</code> pads top and bottom; <code>pt-4</code>, <code>pr-4</code>, <code>pb-4</code>, and <code>pl-4</code> target a single side.</li>
          <li><code>ps-4</code> and <code>pe-4</code> (logical start/end padding) follow the reading direction—matching left/right in English, and flipping automatically for Arabic or Hebrew (RTL).</li>
          <li><code>mx-auto</code> sets equal left and right auto margins, centering a box that has a max width.</li>
          <li><code>space-y-4</code> adds bottom margin between sibling items (except the last). Inside flex or grid containers, prefer <code>gap-*</code> instead.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">2. Sizing</h2>
        <ul className="list-disc space-y-1 pl-6 text-slate-700">
          <li><code>size-12</code> sets both width and height to 3rem at once—shorthand for <code>w-12 h-12</code> on icons and avatars.</li>
          <li><code>w-full</code> stretches to <code>100%</code>; <code>w-1/2</code> takes 50%; <code>w-fit</code> hugs the content up to available space; <code>w-max</code> never wraps.</li>
          <li><code>max-w-3xl</code> caps width at 48rem. For readable paragraphs, prefer <code>max-w-[65ch]</code> (about 65 characters wide) over the deprecated <code>max-w-prose</code>.</li>
          <li><code>min-h-dvh</code> uses dynamic viewport height, which adjusts smoothly as mobile browser toolbars slide in and out (unlike <code>h-screen</code>).</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">3. Typography</h2>

        <h3 className="font-semibold text-slate-900">3.1 Type scale and line-height shorthand</h3>
        <p className="text-slate-700">
          Each <code>text-*</code> size utility pairs a font size with a comfortable
          default line height. Add a slash to override the line height in the same class:
          <code>text-lg/7</code> sets large text with a <code>1.75rem</code> line height.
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
          <li><code>text-balance</code> evens out line lengths in short headings so one lone word is not stranded on line two.</li>
          <li><code>text-pretty</code> avoids leaving a tiny single word on the final line of a paragraph (in supporting browsers).</li>
          <li><code>underline decoration-sky-500 decoration-2 underline-offset-4</code> styles underline color, thickness, and spacing separately.</li>
          <li><code>tabular-nums</code> gives every digit the same width so prices and counters stay lined up vertically in tables.</li>
        </ul>

        <h3 className="font-semibold text-slate-900">3.3 Truncation and line clamping</h3>
        <div className="grid gap-4 sm:grid-cols-2 text-sm">
          <div className="rounded-lg border border-slate-200 p-4">
            <p className="font-bold text-slate-900">Single-line truncation</p>
            <p className="mt-2 truncate rounded bg-slate-100 p-2 text-slate-700">
              <code>truncate</code> keeps text on one line, clips overflow, and adds an ellipsis at the end.
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 p-4">
            <p className="font-bold text-slate-900">Multi-line clamping</p>
            <p className="mt-2 line-clamp-2 rounded bg-slate-100 p-2 text-slate-700">
              <code>line-clamp-2</code> stops text after two lines with an ellipsis when placed inside a width-limited box.
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">4. Failure modes and edge cases</h2>
        <ul className="list-disc space-y-1 pl-6 text-slate-700">
          <li>
            <strong>4px per step assumes the default 16px root font.</strong> Because
            spacing uses <code>rem</code>, zooming or changing the browser base font
            size scales every spacing value together.
          </li>
          <li>
            <strong><code>space-y-*</code> struggles in wrapped layouts.</strong> It adds
            plain margins between direct siblings. Use <code>gap-*</code> with flex or
            grid whenever items can wrap.
          </li>
          <li>
            <strong><code>truncate</code> needs a width limit.</strong> Without a max
            width (or <code>min-w-0</code> inside a flex item), the box simply grows to
            fit and never shows an ellipsis.
          </li>
          <li>
            <strong>Long unbreakable words can escape <code>line-clamp-*</code>.</strong>{" "}
            Add <code>break-words</code> or <code>overflow-wrap-anywhere</code> if text
            may contain long URLs or IDs.
          </li>
          <li>
            <strong><code>min-h-dvh</code> can jump while scrolling on mobile.</strong>{" "}
            If you want the viewport height to stay fixed during scrolling, use{" "}
            <code>svh</code> (smallest) or <code>lvh</code> (largest).
          </li>
          <li>
            <strong><code>ps-*</code> and <code>pe-*</code> flip in RTL pages.</strong>{" "}
            Use them for directional spacing, and stick to <code>pl-*</code> /{" "}
            <code>pr-*</code> only when the side must stay physically fixed.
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
