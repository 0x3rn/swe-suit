/**
 * LESSON 1: SETUP, OXIDE ENGINE, AND THE UTILITY-FIRST MODEL (TAILWIND CSS v4)
 *
 * Scope: the v4 toolchain, CSS-first configuration, utility generation and
 * source detection, Preflight, and the failure modes that follow from static
 * class scanning. The rendered card at the end is produced with utilities only.
 */
export default function LessonOne() {
  return (
    <article className="space-y-8 p-6 sm:p-10">
      <header className="border-b border-slate-200 pb-6">
        <span className="inline-block rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-800">
          Lesson 1 of 9 • Tailwind CSS v4
        </span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
          1. Setup, Oxide engine, and the utility-first model
        </h1>
        <p className="mt-2 text-slate-600">
          Scope: the Tailwind CSS v4 toolchain, CSS-first configuration, how utility
          classes are generated, and how Preflight changes browser defaults. The lesson
          assumes a React project built with Vite and working knowledge of CSS.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">1. Toolchain and installation</h2>
        <p className="text-slate-700">
          Tailwind CSS is a utility-first CSS framework. A build step scans source files
          for class candidates and generates the CSS rules that those candidates require.
          The generated stylesheet contains the framework layers, the matched utilities,
          and the base styles described in section 3.
        </p>

        <h3 className="font-semibold text-slate-900">1.1 Installing with Vite</h3>
        <p className="text-slate-700">
          Tailwind v4 ships a first-party Vite plugin. The plugin runs the v4 engine during
          development and production builds. The engine&apos;s scanner is distributed as the
          native <code>@tailwindcss/oxide</code> package.
        </p>
        <pre className="overflow-x-auto rounded-lg bg-slate-900 p-4 text-sm text-slate-100">
{`# 1. Install Tailwind v4 and the Vite plugin
npm install -D tailwindcss @tailwindcss/vite

# 2. Register the plugin in vite.config.js
import tailwindcss from "@tailwindcss/vite";

export default {
  plugins: [tailwindcss()],
};

# 3. Import Tailwind from the project stylesheet
@import "tailwindcss";`}
        </pre>
        <p className="text-sm text-slate-600">
          The single <code>@import</code> replaces the v3 <code>@tailwind base</code>,{" "}
          <code>@tailwind components</code>, and <code>@tailwind utilities</code>{" "}
          directives. In v4, Preflight, the default theme, and utility generation are all
          included through that import.
        </p>

        <h3 className="font-semibold text-slate-900">1.2 CSS-first configuration</h3>
        <p className="text-slate-700">
          Configuration is written in CSS with the <code>@theme</code> directive instead
          of a JavaScript config file. A JavaScript config is still supported through the
          compatibility <code>@config</code> directive, but v4 does not detect{" "}
          <code>tailwind.config.js</code> automatically.
        </p>
        <pre className="overflow-x-auto rounded-lg bg-slate-900 p-4 text-sm text-slate-100">
{`@import "tailwindcss";

@theme {
  --color-brand-500: oklch(0.62 0.21 259);
  --font-display: "Inter", system-ui, sans-serif;
  --breakpoint-3xl: 120rem;
}

/* Optional: load a legacy v3 JavaScript configuration */
@config "../../tailwind.config.js";`}
        </pre>
        <p className="text-sm text-slate-600">
          Effect: <code>@theme</code> makes <code>bg-brand-500</code>,{" "}
          <code>text-brand-500</code>, and <code>border-brand-500</code> available, creates
          the <code>font-display</code> utility, and adds a <code>3xl:</code> variant.
          The same values are emitted as CSS custom properties, so{" "}
          <code>var(--color-brand-500)</code> resolves in custom CSS and inline styles.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">2. Utility generation and source detection</h2>

        <h3 className="font-semibold text-slate-900">2.1 Scanning is textual</h3>
        <p className="text-slate-700">
          Tailwind treats source files as plain text. It does not execute JavaScript or
          parse the host language. The scanner looks for tokens that could be class names,
          asks the engine to compile each candidate, and discards candidates that do not
          map to a known utility.
        </p>
        <p className="text-slate-700">
          Automatic content detection is enabled by default, so no <code>content</code>{" "}
          array is required. The scan ignores paths listed in <code>.gitignore</code>,{" "}
          <code>node_modules</code>, binary files, CSS files, and package-manager lock
          files. Use <code>@source</code> to register an excluded directory,{" "}
          <code>@source not</code> to exclude one, and <code>@source inline()</code> to
          generate classes that do not appear in any source file.
        </p>

        <h3 className="font-semibold text-slate-900">2.2 Class names must appear in full</h3>
        <p className="text-slate-700">
          Interpolated class names are not detected because the complete class string never
          appears in the source text. A lookup table keeps each complete class string
          visible to the scanner.
        </p>
        <pre className="overflow-x-auto rounded-lg bg-slate-900 p-4 text-sm text-slate-100">
{`// Not detected: the source contains "bg-" and "-500", not "bg-red-500".
<div className={\`bg-\${color}-500\`}>Not generated</div>

// Detected: every complete class string is present in the source.
const colorMap = {
  red: "bg-red-500 text-white",
  green: "bg-emerald-500 text-white",
};
<div className={colorMap[color]}>Generated</div>`}
        </pre>
        <p className="text-sm text-slate-600">
          Because the generated stylesheet contains only the utilities found during
          scanning, a missing class usually indicates a name that the scanner could not
          see, not a problem in the browser.
        </p>

        <h3 className="font-semibold text-slate-900">2.3 Build output and performance</h3>
        <p className="text-slate-700">
          The generated stylesheet scales with the number of distinct utilities used, not
          with the size of the framework. By default only theme variables referenced by the
          generated CSS are emitted; the <code>@theme static</code> option forces all of
          them to be emitted.
        </p>
        <p className="text-slate-700">
          The v4.0 announcement publishes benchmarks against v3.4 on one Tailwind project: a
          full build 3.78 times faster, an incremental rebuild with new CSS 8.8 times
          faster, and an incremental rebuild with no new CSS 182 times faster. These are
          vendor benchmarks measured on one codebase, not a guarantee for every project.
          Actual performance still depends on the number of source files, the number of
          distinct utilities, and the build integration.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">3. What Preflight changes</h2>
        <p className="text-slate-700">
          Preflight is a set of base styles built on modern-normalize. It is injected into
          the <code>base</code> cascade layer by <code>@import &quot;tailwindcss&quot;</code>. It
          exists to remove user-agent inconsistencies, not to replace semantic markup.
        </p>
        <ul className="list-disc space-y-1 pl-6 text-slate-700">
          <li>Default margins and padding are removed from all elements, including headings and paragraphs.</li>
          <li>Headings and lists are unstyled: headings inherit font size and weight, and lists lose markers.</li>
          <li>All elements use <code>box-sizing: border-box</code> with a zero-width, solid border and <code>currentColor</code> border color.</li>
          <li>Images and replaced elements are <code>display: block</code>; images and videos are limited to <code>max-width: 100%</code> with <code>height: auto</code>.</li>
          <li>Elements with the <code>hidden</code> attribute are forced to <code>display: none</code>, except <code>hidden=&quot;until-found&quot;</code>.</li>
          <li>Buttons use <code>cursor: default</code>, matching browser behavior; add <code>cursor-pointer</code> where a pointer is intended.</li>
        </ul>
        <p className="text-sm text-slate-600">
          A heading styled to look like body text remains an <code>h1</code>–<code>h6</code>{" "}
          element for the accessibility tree and document outline. Replacing headings with
          generic containers to obtain a visual style removes that structure.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">4. A card built from utilities</h2>
        <p className="text-slate-700">
          The card below uses utilities in the markup and no component stylesheet. Each
          utility maps to one or more CSS declarations; composition happens in the class
          attribute rather than in a separate selector.
        </p>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
          <div className="mx-auto flex max-w-md items-center gap-4 rounded-xl bg-white p-5 shadow-md ring-1 ring-slate-900/5">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-sky-500 text-lg font-bold text-white">
              TW
            </div>
            <div>
              <h3 className="text-base font-semibold text-slate-900">Tailwind CSS v4</h3>
              <p className="text-sm text-slate-500">
                Rendered with utility classes in the markup.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">5. Failure modes and edge cases</h2>
        <ul className="list-disc space-y-1 pl-6 text-slate-700">
          <li>
            <strong>Assuming every class is generated.</strong> A class that is assembled
            at runtime or stored in an unscanned file is absent from the output. Use
            complete class strings, <code>@source</code>, or <code>@source inline()</code>.
          </li>
          <li>
            <strong>Assuming a JavaScript config is read.</strong> v4 does not detect{" "}
            <code>tailwind.config.js</code>. Load it with <code>@config</code>, or move the
            tokens to <code>@theme</code>.
          </li>
          <li>
            <strong>Assuming class order resolves conflicts.</strong> Utilities are sorted
            by the framework, not by their order in the class attribute. Conflicting
            utilities resolve by generated CSS order. Component APIs should merge class
            names deterministically.
          </li>
          <li>
            <strong>Assuming Preflight is absent.</strong> The full import includes it. To
            omit it, import the individual Tailwind CSS files instead of{" "}
            <code>@import &quot;tailwindcss&quot;</code>.
          </li>
          <li>
            <strong>Assuming old browsers are supported.</strong> v4 targets Safari 16.4+,
            Chrome 111+, and Firefox 128+. Projects that must support older browsers
            should remain on v3.4.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">References</h2>
        <ul className="list-disc space-y-1 pl-6 text-sm text-slate-700">
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/installation/using-vite" target="_blank" rel="noreferrer">
              Tailwind CSS — Installation with Vite
            </a>
          </li>
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/theme" target="_blank" rel="noreferrer">
              Tailwind CSS — Theme variables
            </a>
          </li>
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/detecting-classes-in-source-files" target="_blank" rel="noreferrer">
              Tailwind CSS — Detecting classes in source files
            </a>
          </li>
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/preflight" target="_blank" rel="noreferrer">
              Tailwind CSS — Preflight
            </a>
          </li>
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/functions-and-directives" target="_blank" rel="noreferrer">
              Tailwind CSS — Functions and directives
            </a>
          </li>
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/upgrade-guide" target="_blank" rel="noreferrer">
              Tailwind CSS — Upgrade guide (v3 to v4)
            </a>
          </li>
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/blog/tailwindcss-v4" target="_blank" rel="noreferrer">
              Tailwind CSS — Tailwind CSS v4.0 announcement (benchmarks and features)
            </a>
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">Review questions</h2>
        <ol className="list-decimal space-y-1 pl-6 text-slate-700">
          <li>Which v3 directives does <code>@import &quot;tailwindcss&quot;</code> replace?</li>
          <li>Where does a v4 project define design tokens, and how is a legacy JavaScript configuration loaded?</li>
          <li>Why does a class such as <code>bg-red-500</code> need to exist as a complete string in a scanned file?</li>
          <li>Which paths and file types does automatic source detection ignore?</li>
          <li>Name three browser defaults that Preflight changes and state why semantic elements are still required.</li>
          <li>Why does the order of utilities in a class attribute not determine which conflicting utility wins?</li>
          <li>Which browsers does Tailwind CSS v4 support, and what is the recommended version for older targets?</li>
        </ol>
      </section>
    </article>
  );
}
