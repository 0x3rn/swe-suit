/**
 * LESSON 9: DIRECTIVES, REUSE, AND ACCESSIBILITY
 *
 * Scope: the Tailwind CSS v4 directives, strategies for reusing utility
 * combinations, and the utilities used for interactive controls, tables, SVG, and
 * accessibility. The custom theme token and custom utility are rendered live.
 */
export default function LessonNine() {
  return (
    <article className="space-y-8 p-6 sm:p-10">
      <header className="border-b border-slate-200 pb-6">
        <span className="inline-block rounded-full bg-slate-200 px-3 py-1 text-xs font-semibold text-slate-800">
          Lesson 9 of 9 • Architecture &amp; v4 Directives
        </span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
          9. Tailwind v4 directives, reuse strategies, and accessibility
        </h1>
        <p className="mt-2 text-slate-600">
          Scope: the CSS directives that configure and extend Tailwind, when to extract a
          component instead of using <code>@apply</code>, and the utilities that support
          interactive controls, tables, SVG, and accessible interfaces.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">1. Tailwind v4 directives</h2>

        <h3 className="font-semibold text-slate-900">1.1 Theme and utility directives</h3>
        <p className="text-slate-700">
          Directives are Tailwind-specific at-rules processed by the build. The primary
          v4 directives are <code>@import</code>, <code>@theme</code>,{" "}
          <code>@source</code>, <code>@utility</code>, <code>@custom-variant</code>,{" "}
          <code>@variant</code>, <code>@apply</code>, and <code>@reference</code>.{" "}
          <code>@config</code> and <code>@plugin</code> exist for v3 compatibility.
        </p>
        <pre className="overflow-x-auto rounded-lg bg-slate-900 p-4 text-sm text-slate-100">
{`@import "tailwindcss";

/* 1. @theme: design tokens that generate utilities and CSS variables */
@theme {
  --color-brand-500: oklch(0.62 0.21 259); /* bg-brand-500, text-brand-500, ... */
  --font-display: "Satoshi", sans-serif;   /* font-display */
  --breakpoint-3xl: 120rem;                /* 3xl: variant */
}

/* 2. @utility: custom utilities that work with hover:, md:, dark:, ... */
@utility scrollbar-hidden {
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }
}

/* 3. @custom-variant: a custom state or theme selector */
@custom-variant dark (&:where(.dark, .dark *));

/* 4. @source: register, exclude, or safelist sources */
@source "../node_modules/@acme/ui";
@source not "./legacy";
@source inline("bg-red-500");

/* 5. @layer: add base styles in the correct cascade layer */
@layer base {
  h1 {
    font-weight: 700;
  }
}

/* 6. @reference: make theme values available to a separately bundled stylesheet */
@reference "../index.css";`}
        </pre>
        <p className="text-sm text-slate-600">
          <code>@theme</code> must be top-level. A token must use a known namespace, such
          as <code>--color-*</code>, <code>--font-*</code>, <code>--breakpoint-*</code>, or{" "}
          <code>--spacing-*</code>, for a utility to be generated from it.{" "}
          <code>@source</code> paths are resolved relative to the stylesheet that contains
          the directive.
        </p>

        <h3 className="font-semibold text-slate-900">1.2 Variants and utilities in custom CSS</h3>
        <p className="text-slate-700">
          <code>@variant</code> applies a Tailwind variant inside a custom rule, and{" "}
          <code>@apply</code> inlines existing utilities into a rule. Both are useful when
          styling markup that cannot be edited directly, such as third-party output or
          rendered Markdown.
        </p>
        <pre className="overflow-x-auto rounded-lg bg-slate-900 p-4 text-sm text-slate-100">
{`.card-title {
  @apply text-xl font-semibold text-slate-900;
}

.callout {
  @apply border-l-4 border-amber-400 bg-amber-50 p-4;
  @variant dark {
    @apply border-amber-600 bg-amber-950/30;
  }
}`}
        </pre>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">2. Reuse strategies</h2>

        <h3 className="font-semibold text-slate-900">2.1 Extract a component</h3>
        <p className="text-slate-700">
          When the same set of utilities appears repeatedly in a component-based UI, the
          clearest reuse unit is usually a component. In React, the repeated classes belong
          inside a component such as <code>Button</code>, and the component accepts the
          small number of variations it actually supports.
        </p>
        <p className="text-sm text-slate-700">
          Caller overrides such as <code>className=&quot;px-8&quot;</code> do not reliably
          replace conflicting utilities in a plain string concatenation. A class-merging
          function built on <code>clsx</code> and <code>tailwind-merge</code> resolves
          conflicts by utility group, so the last value in the merged result wins.
        </p>

        <h3 className="font-semibold text-slate-900">2.2 Use <code>@apply</code> sparingly</h3>
        <p className="text-slate-700">
          <code>@apply</code> inlines utilities into a CSS class. It is appropriate for
          third-party HTML that cannot be given utility classes. Applied broadly, it
          recreates a custom stylesheet with fewer of Tailwind&apos;s advantages: the
          styles are no longer visible in the markup, and the applied declarations are
          emitted as part of the rule rather than generated only when a matching class
          appears.
        </p>
        <p className="text-sm text-slate-600">
          In CSS modules, Vue, Svelte, or Astro <code>&lt;style&gt;</code> blocks, a
          separately bundled stylesheet does not receive the theme, utilities, and variants
          from the main entry file. Add <code>@reference &quot;../index.css&quot;;</code>{" "}
          before using <code>@apply</code> or <code>@variant</code> in that context.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">3. Interactivity, tables, SVG, and accessibility</h2>

        <h3 className="font-semibold text-slate-900">3.1 Interactive controls, tables, and SVG</h3>
        <ul className="list-disc space-y-1.5 pl-6 text-sm text-slate-700">
          <li><strong>Interactivity:</strong> <code>cursor-pointer</code>, <code>select-none</code>, <code>pointer-events-none</code>, <code>resize-y</code>, <code>scroll-smooth</code>, <code>snap-x snap-mandatory</code>, and <code>touch-pan-y</code>. In v4, buttons use <code>cursor: default</code> unless a cursor utility is added.</li>
          <li><strong>Tables:</strong> <code>table-auto</code> and <code>table-fixed</code> select the layout algorithm; <code>border-collapse</code> and <code>border-spacing-2</code> control border model and spacing; <code>caption-bottom</code> moves the caption below the table.</li>
          <li><strong>SVG:</strong> <code>fill-current</code> and <code>fill-sky-500</code> set fill; <code>stroke-slate-700</code> and <code>stroke-2</code> set stroke; <code>size-5</code> sets both dimensions.</li>
        </ul>

        <h3 className="font-semibold text-slate-900">3.2 Accessibility utilities</h3>
        <ul className="list-disc space-y-1.5 pl-6 text-sm text-slate-700">
          <li><code>sr-only</code> hides content visually while leaving it available to assistive technology; <code>not-sr-only</code> reverses it and is commonly combined with <code>focus:</code> so a skip link becomes visible when focused.</li>
          <li><code>focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600</code> provides a visible keyboard focus indicator without requiring a mouse-click outline.</li>
          <li><code>outline-hidden</code> sets a transparent outline that remains visible in forced-colors mode, preserving a focus indicator for users of high-contrast themes.</li>
          <li>The <code>forced-colors:</code> variant targets <code>@media (forced-colors: active)</code> when a component needs explicit handling in that mode.</li>
        </ul>

        <div className="flex flex-wrap items-center gap-4 rounded-xl border border-slate-200 bg-slate-50 p-5">
          <div className="rounded-lg bg-brand-500 px-4 py-2 text-sm font-semibold text-white shadow">
            Custom <code>@theme</code> token: <code>bg-brand-500</code>
          </div>
          <div className="glass-panel rounded-lg px-4 py-2 text-sm font-semibold text-slate-900 shadow-xs">
            Custom <code>@utility</code>: <code>glass-panel</code>
          </div>
          <svg className="size-8 fill-sky-500 stroke-sky-900 stroke-1" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
          </svg>
        </div>
        <p className="text-sm text-slate-600">
          The color token and the utility are defined in <code>src/index.css</code>, so the
          demo verifies both the CSS-first theme and the custom utility registration.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">4. Failure modes and edge cases</h2>
        <ul className="list-disc space-y-1 pl-6 text-slate-700">
          <li>
            <strong>Theme variables must be top-level.</strong> <code>@theme</code> cannot
            be nested inside another selector or media query. Tokens declared inside{" "}
            <code>:root</code> are ordinary CSS variables and do not generate utilities.
          </li>
          <li>
            <strong>Not every custom property creates a utility.</strong> The property name
            must use a supported namespace. A token in an unknown namespace remains a CSS
            variable only.
          </li>
          <li>
            <strong>Custom utilities are sorted by the number of properties they declare.</strong>{" "}
            A custom utility that sets several properties can therefore be overridden by a
            single-property utility. Order custom utilities with the cascade in mind rather
            than assuming source order.
          </li>
          <li>
            <strong>A separately bundled stylesheet needs <code>@reference</code>.</strong>{" "}
            Without it, <code>@apply</code> and <code>@variant</code> fail or use only the
            default theme. The reference imports definitions without duplicating CSS.
          </li>
          <li>
            <strong>JavaScript compatibility has limits.</strong> <code>@config</code> is
            not detected automatically, and the <code>corePlugins</code>,{" "}
            <code>safelist</code>, and <code>separator</code> options are unsupported in
            v4. Use <code>@source inline()</code> instead of a safelist.
          </li>
          <li>
            <strong>Class merging is not string concatenation.</strong> Two conflicting
            utilities in one class attribute both remain in the markup; only a merge
            function or the generated CSS order decides the result. Use a merge function at
            component boundaries.
          </li>
          <li>
            <strong><code>outline-none</code> and <code>outline-hidden</code> are different.</strong>{" "}
            <code>outline-none</code> sets <code>outline-style: none</code>;{" "}
            <code>outline-hidden</code> sets a transparent outline that survives
            forced-colors mode. Removing focus indication entirely is an accessibility
            failure.
          </li>
          <li>
            <strong>A visually hidden control still needs a label.</strong> <code>sr-only</code>{" "}
            hides text visually, not semantically. Form controls still require an accessible
            name from a <code>&lt;label&gt;</code> or an ARIA attribute.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">References</h2>
        <ul className="list-disc space-y-1 pl-6 text-sm text-slate-700">
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/functions-and-directives" target="_blank" rel="noreferrer">
              Tailwind CSS — Functions and directives
            </a>
          </li>
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/theme" target="_blank" rel="noreferrer">
              Tailwind CSS — Theme variables
            </a>
          </li>
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/adding-custom-styles" target="_blank" rel="noreferrer">
              Tailwind CSS — Adding custom styles
            </a>
          </li>
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/styling-with-utility-classes" target="_blank" rel="noreferrer">
              Tailwind CSS — Styling with utility classes
            </a>
          </li>
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/detecting-classes-in-source-files" target="_blank" rel="noreferrer">
              Tailwind CSS — Detecting classes in source files
            </a>
          </li>
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/hover-focus-and-other-states#forced-colors" target="_blank" rel="noreferrer">
              Tailwind CSS — forced-colors variant
            </a>
          </li>
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/upgrade-guide#renamed-outline-utility" target="_blank" rel="noreferrer">
              Tailwind CSS — Renamed outline utility
            </a>
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">Review questions</h2>
        <ol className="list-decimal space-y-1 pl-6 text-slate-700">
          <li>Which directive defines theme tokens, and which namespaces cause utilities to be generated?</li>
          <li>What does <code>@utility</code> add that a plain <code>@layer utilities</code> rule does not?</li>
          <li>What is <code>@source inline()</code> used for?</li>
          <li>When is <code>@reference</code> required?</li>
          <li>Why is a component usually preferable to <code>@apply</code> for repeated markup?</li>
          <li>What problem does <code>tailwind-merge</code> solve that <code>clsx</code> alone does not?</li>
          <li>Why is <code>outline-hidden</code> preferable to <code>outline-none</code> for focus styles, and when must a focus indicator not be removed?</li>
        </ol>
      </section>
    </article>
  );
}
