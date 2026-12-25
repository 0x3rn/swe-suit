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
          Tailwind styles elements using small single-purpose classes directly in your
          HTML or JSX instead of separate CSS files. In this lesson you will see how v4
          sets up with Vite, how it finds the classes you actually use, and what it
          changes about browser default styles.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">1. Toolchain and installation</h2>
        <p className="text-slate-700">
          Normally, writing CSS means inventing class names like{" "}
          <code>.profile-card-header</code> and jumping between two files. Tailwind flips
          that: you compose existing utility classes like <code>flex</code>,{" "}
          <code>p-5</code>, and <code>rounded-xl</code> right on the element.
        </p>
        <p className="text-slate-700">
          During your build, Tailwind scans your source files and generates only the CSS
          rules for classes it actually finds, plus its base reset styles.
        </p>

        <h3 className="font-semibold text-slate-900">1.1 Installing with Vite</h3>
        <p className="text-slate-700">
          Tailwind v4 ships an official Vite plugin that runs automatically during dev
          and production builds. Under the hood, a fast native scanner called{" "}
          <code>@tailwindcss/oxide</code> finds class names across your project.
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
          That single <code>@import</code> replaces the three v3 lines (
          <code>@tailwind base</code>, <code>components</code>, and{" "}
          <code>utilities</code>). It brings in Preflight, the default design tokens, and
          utility generation all at once.
        </p>

        <h3 className="font-semibold text-slate-900">1.2 CSS-first configuration</h3>
        <p className="text-slate-700">
          In v4, you configure colors, fonts, and breakpoints directly inside your CSS
          file using <code>@theme</code> instead of a separate JavaScript file. If you
          still have a legacy <code>tailwind.config.js</code>, v4 ignores it unless you
          explicitly load it with <code>@config</code>.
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
          Adding those three variables automatically creates classes like{" "}
          <code>bg-brand-500</code>, <code>text-brand-500</code>,{" "}
          <code>font-display</code>, and the <code>3xl:</code> screen prefix. Tailwind
          also keeps them as standard CSS variables, so{" "}
          <code>var(--color-brand-500)</code> works inside custom CSS and inline styles.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">2. Utility generation and source detection</h2>

        <h3 className="font-semibold text-slate-900">2.1 Scanning is textual</h3>
        <p className="text-slate-700">
          Tailwind reads your source files as plain text—it does not run your JavaScript
          or understand React components. It pulls out words that look like class names,
          keeps the ones that match real utilities, and throws the rest away.
        </p>
        <p className="text-slate-700">
          You no longer need a <code>content</code> array to tell Tailwind where to look.
          It automatically skips <code>.gitignore</code> paths,{" "}
          <code>node_modules</code>, binary files, CSS files, and lock files. Use{" "}
          <code>@source</code> to include an ignored folder, <code>@source not</code> to
          skip one, and <code>@source inline()</code> to force a class that never appears
          literally in code.
        </p>

        <h3 className="font-semibold text-slate-900">2.2 Class names must appear in full</h3>
        <p className="text-slate-700">
          Because Tailwind scans plain text, it cannot guess class names assembled at
          runtime with string interpolation. Always write complete class strings, using a
          lookup object when styles depend on a prop or variable.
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
          If a class does not apply in the browser, check whether the full class name
          actually appears in a scanned file before debugging anything else.
        </p>

        <h3 className="font-semibold text-slate-900">2.3 Build output and performance</h3>
        <p className="text-slate-700">
          Your compiled CSS grows with the number of distinct classes you use, not the
          size of Tailwind itself. By default, only theme variables actually referenced
          by your styles are emitted; write <code>@theme static</code> if you want every
          variable output even when unused.
        </p>
        <p className="text-slate-700">
          In its v4.0 release post, Tailwind reported big speedups over v3.4 on a sample
          project (3.78x faster full builds, 8.8x faster rebuilds with new CSS, and 182x
          faster when no new CSS was added). Treat those as one-project benchmarks rather
          than a guarantee; real speed depends on your file count and build setup.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">3. What Preflight changes</h2>
        <p className="text-slate-700">
          Every browser ships with slightly different default margins, heading sizes, and
          list spacing. Preflight is Tailwind&apos;s base reset (built on
          modern-normalize) that levels those differences so your layout starts from a
          predictable blank slate.
        </p>
        <ul className="list-disc space-y-1 pl-6 text-slate-700">
          <li>Default margins and padding are stripped from elements like headings and paragraphs.</li>
          <li>Headings inherit normal body size and weight, and lists lose their bullets until you add classes back.</li>
          <li>Every element uses <code>box-sizing: border-box</code> (so padding stays inside declared widths) with a 0px solid border defaulting to <code>currentColor</code>.</li>
          <li>Images and videos become <code>display: block</code> and shrink to fit their container (<code>max-width: 100%</code>, <code>height: auto</code>).</li>
          <li>The HTML <code>hidden</code> attribute forces <code>display: none</code> (except <code>hidden=&quot;until-found&quot;</code>).</li>
          <li>Buttons use <code>cursor: default</code> to match native OS controls; add <code>cursor-pointer</code> when you want a hand cursor.</li>
        </ul>
        <p className="text-sm text-slate-600">
          Keep using real <code>h1</code>–<code>h6</code> elements even though Preflight
          makes them look plain. Screen readers and search engines rely on the heading
          tags, not their font size.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">4. A card built from utilities</h2>
        <p className="text-slate-700">
          This card uses only utility classes in JSX—no separate CSS file at all. Each
          class handles one job (<code>flex</code> for layout, <code>p-5</code> for
          padding, <code>shadow-md</code> for depth).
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
            <strong>Dynamic class strings go missing.</strong> A class built with
            template strings like <code>{`bg-\${color}-500`}</code> is never seen by the
            scanner. Use full class strings, <code>@source</code>, or{" "}
            <code>@source inline()</code>.
          </li>
          <li>
            <strong><code>tailwind.config.js</code> is ignored by default.</strong> v4
            only reads CSS <code>@theme</code> blocks unless you opt into the old file
            with <code>@config</code>.
          </li>
          <li>
            <strong>Class order in HTML does not decide winners.</strong> If you write{" "}
            <code>p-4 p-8</code>, whichever rule appears later in Tailwind&apos;s
            generated stylesheet wins—not the last word in your attribute. Use a merge
            helper like <code>tailwind-merge</code> for component overrides.
          </li>
          <li>
            <strong>Preflight is always on with the main import.</strong> If you need to
            skip the reset, import Tailwind&apos;s individual CSS layers instead of{" "}
            <code>@import &quot;tailwindcss&quot;</code>.
          </li>
          <li>
            <strong>Old browsers are not targeted.</strong> v4 expects Safari 16.4+,
            Chrome 111+, and Firefox 128+. Stay on v3.4 if you must support older
            browsers.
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
