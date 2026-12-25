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
          Once a project grows, you need a clean way to register brand tokens, share
          repeated button styles, and keep keyboard focus visible. This lesson covers
          Tailwind v4&apos;s CSS directives, when to build a component instead of using{" "}
          <code>@apply</code>, and key accessibility utilities.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">1. Tailwind v4 directives</h2>

        <h3 className="font-semibold text-slate-900">1.1 Theme and utility directives</h3>
        <p className="text-slate-700">
          Directives are special <code>@...</code> instructions that Tailwind expands at
          build time. The main v4 directives are <code>@import</code>,{" "}
          <code>@theme</code>, <code>@source</code>, <code>@utility</code>,{" "}
          <code>@custom-variant</code>, <code>@variant</code>, <code>@apply</code>, and{" "}
          <code>@reference</code>. (<code>@config</code> and <code>@plugin</code> stay
          around only for older v3 setups.)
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
          Put <code>@theme</code> at the top level of your CSS file (not inside{" "}
          <code>:root</code>). Use a recognized prefix like <code>--color-*</code>,{" "}
          <code>--font-*</code>, <code>--breakpoint-*</code>, or{" "}
          <code>--spacing-*</code> so Tailwind creates utility classes for it.
        </p>

        <h3 className="font-semibold text-slate-900">1.2 Variants and utilities in custom CSS</h3>
        <p className="text-slate-700">
          When you cannot edit HTML directly—for example, rendered Markdown or a widget
          from a third-party library—<code>@apply</code> lets you reuse Tailwind classes
          inside a normal CSS rule, and <code>@variant</code> adds conditions like{" "}
          <code>dark:</code>.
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
          If you paste the same ten button classes across five pages, turn that button
          into a reusable React component (like <code>&lt;Button /&gt;</code>) instead of
          creating a new CSS class. That keeps markup and styling in one place.
        </p>
        <p className="text-sm text-slate-700">
          When callers pass override classes like <code>className=&quot;px-8&quot;</code>,
          plain string joining leaves both <code>px-4</code> and <code>px-8</code> active.
          Combine <code>clsx</code> with <code>tailwind-merge</code> so the override
          cleanly replaces the conflicting class.
        </p>

        <h3 className="font-semibold text-slate-900">2.2 Use <code>@apply</code> sparingly</h3>
        <p className="text-slate-700">
          Save <code>@apply</code> for HTML you do not control (like Markdown output or
          embedded widgets). Overusing it hides styles back inside separate CSS files and
          loses the main advantage of reading a component&apos;s styling right in JSX.
        </p>
        <p className="text-sm text-slate-600">
          Using CSS modules or component <code>&lt;style&gt;</code> blocks in Vue,
          Svelte, or Astro? Add <code>@reference &quot;../index.css&quot;;</code> at the
          top so <code>@apply</code> and <code>@variant</code> can see your theme tokens
          without duplicating your CSS bundle.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">3. Interactivity, tables, SVG, and accessibility</h2>

        <h3 className="font-semibold text-slate-900">3.1 Interactive controls, tables, and SVG</h3>
        <ul className="list-disc space-y-1.5 pl-6 text-sm text-slate-700">
          <li><strong>Interactivity:</strong> <code>cursor-pointer</code>, <code>select-none</code>, <code>pointer-events-none</code>, <code>resize-y</code>, <code>scroll-smooth</code>, <code>snap-x snap-mandatory</code>, and <code>touch-pan-y</code>. Remember that v4 buttons default to <code>cursor: default</code> unless you add <code>cursor-pointer</code>.</li>
          <li><strong>Tables:</strong> <code>table-auto</code> vs. <code>table-fixed</code> for column sizing; <code>border-collapse</code> and <code>border-spacing-2</code> for borders; <code>caption-bottom</code> for caption placement.</li>
          <li><strong>SVG:</strong> <code>fill-current</code> and <code>fill-sky-500</code> for fill; <code>stroke-slate-700</code> and <code>stroke-2</code> for lines; <code>size-5</code> for equal width and height.</li>
        </ul>

        <h3 className="font-semibold text-slate-900">3.2 Accessibility utilities</h3>
        <ul className="list-disc space-y-1.5 pl-6 text-sm text-slate-700">
          <li><code>sr-only</code> keeps text readable for screen readers while hiding it visually. Pair it with <code>focus:not-sr-only</code> on &ldquo;Skip to content&rdquo; links so keyboard users see them.</li>
          <li><code>focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600</code> draws a crisp keyboard focus ring without flashing on mouse clicks.</li>
          <li><code>outline-hidden</code> removes the visual outline while preserving it in Windows High Contrast (forced-colors) mode.</li>
          <li><code>forced-colors:</code> lets you fine-tune borders or icons when a user turns on system high-contrast colors.</li>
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
          Both <code>bg-brand-500</code> and <code>glass-panel</code> come from{" "}
          <code>src/index.css</code>, proving that custom tokens and utilities compile
          right alongside built-in classes.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">4. Failure modes and edge cases</h2>
        <ul className="list-disc space-y-1 pl-6 text-slate-700">
          <li>
            <strong>Nesting <code>@theme</code> inside <code>:root</code>.</strong> It
            must live at the top level, or Tailwind will not generate utilities for it.
          </li>
          <li>
            <strong>Inventing unsupported variable prefixes.</strong> Only recognized
            namespaces (like <code>--color-*</code> or <code>--spacing-*</code>) generate
            utility classes; custom names remain plain CSS variables.
          </li>
          <li>
            <strong>Multi-property custom utilities losing overrides.</strong> Tailwind
            sorts utilities by how many properties they set, so a single-property utility
            can override a multi-property custom one.
          </li>
          <li>
            <strong>Missing <code>@reference</code> in scoped stylesheets.</strong> CSS
            modules and component <code>&lt;style&gt;</code> blocks cannot see your main
            theme without <code>@reference</code>.
          </li>
          <li>
            <strong>Dropped v3 config options.</strong> <code>corePlugins</code>,{" "}
            <code>safelist</code>, and <code>separator</code> are gone in v4. Replace{" "}
            <code>safelist</code> with <code>@source inline()</code>.
          </li>
          <li>
            <strong>Concatenating conflicting class names.</strong> Plain string joining
            keeps both classes in the DOM; use <code>tailwind-merge</code> at component
            boundaries.
          </li>
          <li>
            <strong>Hiding focus rings completely.</strong> Never drop focus indicators
            without a clear replacement—prefer <code>outline-hidden</code> over{" "}
            <code>outline-none</code> when styling custom focus states.
          </li>
          <li>
            <strong><code>sr-only</code> does not replace labels.</strong> Inputs still
            need a real <code>&lt;label&gt;</code> or ARIA name for screen readers.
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
