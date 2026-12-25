/**
 * LESSON 8: STATES, RELATIONAL VARIANTS, AND ARBITRARY VALUES
 *
 * Scope: interactive, form, and structural variants; parent, sibling, and
 * descendant relationships; arbitrary values, arbitrary properties, CSS variable
 * shorthand, and the important modifier. The group, peer, and child-selector
 * demos are live.
 */
export default function LessonEight() {
  return (
    <article className="space-y-8 p-6 sm:p-10">
      <header className="border-b border-slate-200 pb-6">
        <span className="inline-block rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-800">
          Lesson 8 of 9 • Variants &amp; Escape Hatches
        </span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
          8. States, relational variants, and arbitrary values
        </h1>
        <p className="mt-2 text-slate-600">
          Variants let you style hover states, checked inputs, or a card&apos;s child
          when the parent is hovered—without writing extra CSS selectors or JavaScript.
          When your theme does not have a specific value, bracket syntax gives you a
          clean escape hatch.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">1. State and structural variants</h2>

        <h3 className="font-semibold text-slate-900">1.1 Interactive and form states</h3>
        <p className="text-slate-700">
          Prefix any utility with a variant like <code>hover:</code> or{" "}
          <code>disabled:</code> to apply it only when that condition matches.
        </p>
        <ul className="list-disc space-y-1 pl-6 text-slate-700">
          <li><code>hover:</code> runs on devices that actually have a pointer (v4 wraps it in <code>@media (hover: hover)</code> so phone taps do not get stuck hovered).</li>
          <li><code>active:</code> applies while a button is held down; <code>visited:</code> styles links you already clicked.</li>
          <li><code>focus:</code> applies on any focus; <code>focus-visible:</code> shows the outline mainly for keyboard Tab users.</li>
          <li><code>focus-within:</code> lights up a wrapper div when any input inside it is focused.</li>
          <li><code>disabled:</code>, <code>checked:</code>, <code>invalid:</code>, <code>user-invalid:</code>, and <code>required:</code> match form states. Prefer <code>user-invalid:</code> so empty fields do not turn red before the user types.</li>
          <li><code>open:</code> matches an open <code>&lt;details&gt;</code>, dialog, or popover.</li>
        </ul>

        <h3 className="font-semibold text-slate-900">1.2 Structural and pseudo-element variants</h3>
        <ul className="list-disc space-y-1 pl-6 text-sm text-slate-700">
          <li><code>first:</code>, <code>last:</code>, <code>odd:</code>, <code>even:</code>, <code>empty:</code>, and <code>nth-3:</code> style items by position (custom formulas like <code>nth-[3n+1]:</code> work too).</li>
          <li><code>before:</code> and <code>after:</code> insert decorative pseudo-elements—Tailwind sets <code>content: &quot;&quot;</code> for you automatically.</li>
          <li><code>placeholder:</code>, <code>selection:</code>, <code>marker:</code>, and <code>file:</code> style built-in browser parts of inputs, selected text, list bullets, and file pickers.</li>
          <li><code>aria-expanded:rotate-180</code> and <code>data-[state=open]:block</code> tie styles straight to accessibility or state attributes.</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900">2. Relational variants</h2>

        <h3 className="font-semibold text-slate-900">2.1 Parent state with <code>group</code></h3>
        <p className="text-slate-700">
          Need a child icon or heading to move when someone hovers the outer card? Put{" "}
          <code>group</code> on the card, then add <code>group-hover:</code> to the
          child. Name groups like <code>group/card</code> and{" "}
          <code>group-hover/card:</code> when nesting cards inside cards.
        </p>
        <div className="group cursor-pointer rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-rose-400 hover:bg-rose-50/50">
          <p className="font-bold text-slate-900 group-hover:text-rose-700">
            A. Parent to child with <code>group</code> and <code>group-hover:</code>
          </p>
          <p className="mt-1 text-sm text-slate-600 group-hover:translate-x-1 transition-transform">
            Hovering the outer card changes this child&apos;s color and moves it slightly.
          </p>
        </div>

        <h3 className="font-semibold text-slate-900">2.2 Sibling state with <code>peer</code> and <code>has-*</code></h3>
        <p className="text-slate-700">
          Put <code>peer</code> on a checkbox or input, and any <em>later</em> sibling
          can react with <code>peer-checked:</code>. Going the other direction,{" "}
          <code>has-checked:</code> lets a <em>parent</em> change its own border when a
          checkbox inside it is ticked—no JavaScript state needed.
        </p>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-3">
          <p className="text-sm font-bold text-slate-900">
            B. Sibling with <code>peer</code> and parent with <code>has-checked:</code>
          </p>
          <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-slate-300 bg-white p-4 transition has-checked:border-emerald-500 has-checked:bg-emerald-50">
            <input type="checkbox" className="peer size-4 accent-emerald-600" />
            <span className="text-sm font-medium text-slate-700 peer-checked:font-bold peer-checked:text-emerald-800">
              The parent border changes through <code>has-checked:</code>, and this label
              changes through <code>peer-checked:</code>.
            </span>
          </label>
        </div>

        <h3 className="font-semibold text-slate-900">2.3 Children, descendants, and negation</h3>
        <p className="text-slate-700">
          <code>*:</code> applies a style to every direct child so you do not have to
          repeat classes on each tag, while <code>**:</code> reaches deeper descendants.{" "}
          <code>not-*</code> flips a condition—like <code>not-hover:opacity-75</code> or{" "}
          <code>not-supports-[display:grid]:block</code>.
        </p>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="mb-2 text-sm font-bold text-slate-900">
            C. Direct-child variant (<code>*:</code>) applied once on the container
          </p>
          <div className="flex flex-wrap gap-2 *:rounded-full *:bg-indigo-100 *:px-3 *:py-1 *:text-xs *:font-semibold *:text-indigo-800">
            <span>HTML</span>
            <span>CSS</span>
            <span>JavaScript</span>
            <span>Tailwind v4</span>
          </div>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">3. Arbitrary values and escape hatches</h2>
        <p className="text-slate-700">
          Need a one-off pixel width or brand hex color? Put it in square brackets (use
          underscores for spaces). Parentheses automatically wrap a CSS variable in{" "}
          <code>var()</code>, and a trailing <code>!</code> marks a class as{" "}
          <code>!important</code>.
        </p>
        <pre className="overflow-x-auto rounded-lg bg-slate-900 p-4 text-sm text-slate-100">
{`<!-- 1. Arbitrary values: use _ for spaces inside the brackets -->
<div class="w-[372px] grid-cols-[200px_1fr] bg-[#1da1f2]">Custom value</div>

<!-- 2. CSS variable shorthand: parentheses instead of [var(...)] -->
<div class="bg-(--brand-bg) text-(--brand-fg)">CSS variable</div>

<!-- 3. Arbitrary CSS property -->
<div class="[mask-type:luminance]">Raw property</div>

<!-- 4. Important modifier: the ! is placed at the end -->
<p class="text-red-600! font-bold!">Important utilities</p>`}
        </pre>
        <p className="text-sm text-slate-600">
          In v3 the <code>!</code> went at the start (<code>!font-bold</code>). v4 moves
          it to the end, though the old syntax still works for migration.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">4. Failure modes and edge cases</h2>
        <ul className="list-disc space-y-1 pl-6 text-slate-700">
          <li>
            <strong><code>group</code> and <code>peer</code> only mark elements.</strong>{" "}
            <code>group-*</code> checks ancestors; <code>peer-*</code> checks earlier
            siblings.
          </li>
          <li>
            <strong><code>peer</code> cannot look backward.</strong> CSS sibling rules
            only go forward in HTML. Reorder the elements or switch to{" "}
            <code>has-*</code> on their parent.
          </li>
          <li>
            <strong>Heavy <code>:has()</code> selectors on huge lists.</strong> Use{" "}
            <code>has-*</code> on cards and forms, not broad wrappers with thousands of
            nodes.
          </li>
          <li>
            <strong><code>*:</code> hits direct children only.</strong>{" "}
            <code>**:</code> hits every nested tag too. Neither styles bare text nodes.
          </li>
          <li>
            <strong>Overusing bracket values breaks consistency.</strong> Hardcoded hex
            colors and pixel widths ignore future theme updates—reach for{" "}
            <code>@theme</code> when you reuse a value more than once.
          </li>
          <li>
            <strong>Trailing <code>!</code> is hard to override later.</strong> Save it
            for third-party CSS fights, not everyday styling.
          </li>
          <li>
            <strong>Stacked variants read left to right in v4.</strong> That reverses v3
            order—double-check migrated combinations like{" "}
            <code>first:*:pt-0</code>.
          </li>
          <li>
            <strong>Do not put real copy in <code>before:</code>/<code>after:</code>.</strong>{" "}
            Users cannot select it and screen readers may skip it; use a real HTML tag.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">References</h2>
        <ul className="list-disc space-y-1 pl-6 text-sm text-slate-700">
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/hover-focus-and-other-states" target="_blank" rel="noreferrer">
              Tailwind CSS — Hover, focus, and other states
            </a>
          </li>
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/hover-focus-and-other-states#styling-based-on-parent-state" target="_blank" rel="noreferrer">
              Tailwind CSS — Styling based on parent state
            </a>
          </li>
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/hover-focus-and-other-states#styling-based-on-sibling-state" target="_blank" rel="noreferrer">
              Tailwind CSS — Styling based on sibling state
            </a>
          </li>
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/hover-focus-and-other-states#child-selectors" target="_blank" rel="noreferrer">
              Tailwind CSS — Child selectors
            </a>
          </li>
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/adding-custom-styles#using-arbitrary-values" target="_blank" rel="noreferrer">
              Tailwind CSS — Using arbitrary values
            </a>
          </li>
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/upgrade-guide#the-important-modifier" target="_blank" rel="noreferrer">
              Tailwind CSS — The important modifier
            </a>
          </li>
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/upgrade-guide#variant-stacking-order" target="_blank" rel="noreferrer">
              Tailwind CSS — Variant stacking order
            </a>
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">Review questions</h2>
        <ol className="list-decimal space-y-1 pl-6 text-slate-700">
          <li>How do <code>focus:</code> and <code>focus-visible:</code> differ?</li>
          <li>Why does <code>hover:</code> not apply on most touch screens in v4?</li>
          <li>What must be true of the markup for <code>peer-checked:</code> to take effect?</li>
          <li>What does <code>has-checked:</code> match, and how does it differ from <code>peer-checked:</code>?</li>
          <li>What is the difference between <code>*:</code> and <code>**:</code>?</li>
          <li>Why should a one-off arbitrary value be used sparingly?</li>
          <li>In which direction do stacked variants apply in v4, and how did v3 differ?</li>
        </ol>
      </section>
    </article>
  );
}
