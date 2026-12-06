/**
 * LESSON 9: TAILWIND v4 CUSTOMIZATION, ARCHITECTURE, SVG & ACCESSIBILITY
 */
export default function LessonNine() {
  return (
    <article className="space-y-8 p-6 sm:p-10">
      <header className="border-b border-slate-200 pb-6">
        <span className="inline-block rounded-full bg-slate-200 px-3 py-1 text-xs font-semibold text-slate-800">
          Lesson 9 of 9 • Architecture &amp; v4 Directives
        </span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
          9. Tailwind v4 Directives (<code>@theme</code>, <code>@utility</code>, <code>@source</code>), Reusability, SVG &amp; A11y
        </h1>
        <p className="mt-2 text-slate-600">
          This final lesson covers every Tailwind CSS v4 directive, how to scale Tailwind cleanly on real
          production teams, plus Tables, Interactivity, SVG styling, and Accessibility utilities.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">1. Every Official Tailwind CSS v4 Directive</h2>
        <pre className="overflow-x-auto rounded-lg bg-slate-900 p-4 text-sm text-slate-100">
{`@import "tailwindcss";

/* 1. @theme: Define design tokens -> automatically generates utility classes AND CSS variables! */
@theme {
  --color-brand-500: oklch(0.62 0.21 259); /* Creates bg-brand-500, text-brand-500, border-brand-500! */
  --font-display: "Satoshi", sans-serif;   /* Creates font-display */
  --breakpoint-3xl: 120rem;                /* Creates 3xl: variant */
}

/* 2. @utility: Create custom utility classes that work with hover:, md:, dark:, etc.! */
@utility scrollbar-hidden {
  scrollbar-width: none;
  &::-webkit-scrollbar { display: none; }
}

/* 3. @custom-variant: Define your own custom state/theme modifier! */
@custom-variant dark (&:where(.dark, .dark *));

/* 4. @source: Tell Oxide to scan extra folders (like an external UI library) */
@source "../node_modules/@acme/ui";
@source not "./legacy";          /* Exclude folder from scanning */
@source inline("bg-red-500");    /* Safelist a dynamic class explicitly */

/* 5. @layer: Add custom base styles or component classes in the right cascade order */
@layer base {
  h1 { font-weight: 700; }
}

/* 6. @reference: Let CSS Modules / Vue <style scoped> use @apply & @variant without duplicating CSS */
@reference "../index.css";`}
        </pre>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">2. Reusing Styles: Components vs. <code>@apply</code></h2>
        <div className="grid gap-4 sm:grid-cols-2 text-sm">
          <div className="rounded-lg border border-emerald-200 bg-emerald-50/50 p-4">
            <p className="font-bold text-emerald-900">Recommended: Extract a Component</p>
            <p className="mt-1 text-emerald-950">
              In React/Vue/Next.js, put repeated utility classes inside ONE <code>&lt;Button variant=&quot;primary&quot; /&gt;</code> component.
              Use <code>clsx</code> + <code>tailwind-merge</code> (or CVA) so caller overrides like <code>className=&quot;px-8&quot;</code> cleanly replace <code>px-4</code>!
            </p>
          </div>
          <div className="rounded-lg border border-amber-200 bg-amber-50/50 p-4">
            <p className="font-bold text-amber-900">Use <code>@apply</code> Sparingly</p>
            <p className="mt-1 text-amber-950">
              <code>@apply</code> inlines utilities into a CSS class. Overusing it recreates bloated custom CSS!
              Save it for third-party HTML you can&apos;t edit (like Markdown or rich-text CMS output).
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">3. Interactivity, Tables, SVG &amp; Accessibility Utilities</h2>
        <ul className="list-disc space-y-1.5 pl-6 text-sm text-slate-700">
          <li><strong>Interactivity:</strong> <code>cursor-pointer</code> (note: in v4 buttons use <code>default</code> cursor unless you add <code>cursor-pointer</code>!), <code>select-none</code>, <code>pointer-events-none</code>, <code>resize-y</code>, <code>scroll-smooth</code>, <code>snap-x snap-mandatory</code> (CSS carousels!), <code>touch-pan-y</code>.</li>
          <li><strong>Tables:</strong> <code>table-auto</code> / <code>table-fixed</code>, <code>border-collapse</code>, <code>border-spacing-2</code>, <code>caption-bottom</code>.</li>
          <li><strong>SVG:</strong> <code>fill-current</code>, <code>fill-sky-500</code>, <code>stroke-slate-700</code>, <code>stroke-2</code>, <code>size-5</code>.</li>
          <li><strong>Accessibility:</strong> <code>sr-only</code> (screen-reader only), <code>not-sr-only</code> (show on focus for &ldquo;Skip to content&rdquo; links!), <code>focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600</code>, <code>outline-hidden</code> (safe for Windows High Contrast / <code>forced-colors:</code> mode!).</li>
        </ul>

        <div className="flex flex-wrap items-center gap-4 rounded-xl border border-slate-200 bg-slate-50 p-5">
          <div className="rounded-lg bg-brand-500 px-4 py-2 text-sm font-semibold text-white shadow">
            Live Custom <code>@theme</code> Token: <code>bg-brand-500</code>!
          </div>
          <div className="glass-panel rounded-lg px-4 py-2 text-sm font-semibold text-slate-900 shadow-xs">
            Live Custom <code>@utility</code>: <code>glass-panel</code>!
          </div>
          <svg className="size-8 fill-sky-500 stroke-sky-900 stroke-1" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
          </svg>
        </div>
      </section>
    </article>
  );
}
