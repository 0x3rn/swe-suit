/**
 * LESSON 1: SETUP, OXIDE ENGINE & THE UTILITY-FIRST MENTAL MODEL (TAILWIND v4)
 */
export default function LessonOne() {
  return (
    <article className="space-y-8 p-6 sm:p-10">
      <header className="border-b border-slate-200 pb-6">
        <span className="inline-block rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-800">
          Lesson 1 of 9 • Tailwind CSS v4
        </span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
          1. Setup, Oxide Engine &amp; The Utility-First Mental Model
        </h1>
        <p className="mt-2 text-slate-600">
          Think of traditional CSS like painting every single Lego brick by hand in a separate room (<code>styles.css</code>),
          trying to invent names like <code>.card-wrapper-inner-box-2</code>. Tailwind CSS gives you a giant box of
          pre-painted Lego bricks (<strong>utility classes</strong>) that you snap right onto your HTML!
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">1. How Tailwind v4 Works (Zero-Config CSS-First!)</h2>
        <p className="text-slate-700">
          In Tailwind v3, you needed <code>tailwind.config.js</code>, <code>postcss.config.js</code>, and 3 <code>@tailwind</code> lines.
          <strong> Tailwind v4</strong> replaced all of that with the Rust-powered <strong>Oxide engine</strong> and a single CSS line:
        </p>
        <pre className="overflow-x-auto rounded-lg bg-slate-900 p-4 text-sm text-slate-100">
{`# 1. Install Tailwind v4 + official Vite plugin
npm install -D tailwindcss @tailwindcss/vite

# 2. Add tailwindcss() to vite.config.js plugins

# 3. Put ONE line in src/index.css:
@import "tailwindcss";`}
        </pre>
        <p className="text-sm text-slate-600">
          Tailwind automatically scans your HTML/JSX files (respecting <code>.gitignore</code>) and ships <strong>ONLY</strong> the exact CSS classes you actually used — keeping production CSS tiny (often under 10 KB)!
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">2. Preflight (Built-in Modern CSS Reset)</h2>
        <p className="text-slate-700">
          Tailwind automatically includes <strong>Preflight</strong> inside <code>@layer base</code>. It strips inconsistent
          browser defaults so your designs look identical across Chrome, Safari, and Firefox:
        </p>
        <ul className="list-disc space-y-1 pl-6 text-slate-700">
          <li>Default margins on <code>h1</code>–<code>h6</code>, <code>p</code>, <code>ul</code>, and <code>body</code> are removed.</li>
          <li>Headings are unstyled by default (so you choose visual size independently of semantic HTML <code>&lt;h1&gt;</code>–<code>&lt;h6&gt;</code>!).</li>
          <li><code>box-sizing: border-box</code> is enabled everywhere and images default to <code>display: block; max-width: 100%;</code>.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">3. The #1 Beginner Trap: Dynamic Class Names!</h2>
        <p className="text-slate-700">
          Tailwind scans your source files as <strong>plain text</strong> at build time — it does NOT execute JavaScript!
          Never construct class names by gluing strings together:
        </p>
        <pre className="overflow-x-auto rounded-lg bg-slate-900 p-4 text-sm text-slate-100">
{`// BROKEN! Tailwind never sees the complete string "bg-red-500"!
<div className={\`bg-\${color}-500\`}>Broken</div>

// FIXED! Always write complete, unbroken class strings in a lookup map:
const colorMap = {
  red: "bg-red-500 text-white",
  green: "bg-emerald-500 text-white",
};
<div className={colorMap[color]}>Works 100% of the time!</div>`}
        </pre>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">4. Live Comparison: Raw HTML vs. Utility-First Card</h2>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
          <div className="mx-auto flex max-w-md items-center gap-4 rounded-xl bg-white p-5 shadow-md ring-1 ring-slate-900/5">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-sky-500 text-lg font-bold text-white">
              TW
            </div>
            <div>
              <h3 className="text-base font-semibold text-slate-900">Tailwind CSS v4</h3>
              <p className="text-sm text-slate-500">
                Built purely with utility classes — zero custom CSS files written!
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-xl bg-sky-50 p-5 text-sm text-sky-950">
        <h3 className="font-bold">Key Takeaways</h3>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li><code>@import &quot;tailwindcss&quot;;</code> replaces all legacy v3 boilerplate.</li>
          <li>Preflight normalizes browser quirks; always keep semantic HTML tags.</li>
          <li>Always write complete class names so Tailwind&apos;s static scanner detects them.</li>
        </ul>
      </section>
    </article>
  );
}
