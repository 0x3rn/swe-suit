import { useState } from "react";

/**
 * LESSON 6: EFFECTS, FILTERS, TRANSFORMS, 3D & ANIMATIONS (TAILWIND v4)
 */
export default function LessonSix() {
  const [flipped, setFlipped] = useState(false);

  return (
    <article className="space-y-8 p-6 sm:p-10">
      <header className="border-b border-slate-200 pb-6">
        <span className="inline-block rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-800">
          Lesson 6 of 9 • Motion &amp; Effects
        </span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
          6. Shadows, Glassmorphism, 2D/3D Transforms &amp; Animations
        </h1>
        <p className="mt-2 text-slate-600">
          Subtle shadows, smooth transitions, and frosted glass make interfaces feel alive and physical.
          Tailwind v4 also adds native <strong>3D Transforms</strong>, <strong>inset shadows</strong>, and
          <strong> <code>starting:</code> entry animations</strong> right out of the box!
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">1. Shadows, Colored Shadows &amp; Glassmorphism</h2>
        <div className="grid gap-4 sm:grid-cols-3 text-sm">
          <div className="rounded-xl bg-white p-5 shadow-xs ring-1 ring-slate-200">
            <p className="font-bold">shadow-xs</p>
            <p className="text-slate-500">Subtle elevation for inputs &amp; buttons (renamed from v3 shadow-sm).</p>
          </div>
          <div className="rounded-xl bg-white p-5 shadow-xl shadow-indigo-500/20 ring-1 ring-indigo-100">
            <p className="font-bold text-indigo-700">Colored Glow</p>
            <p className="text-slate-500"><code>shadow-xl shadow-indigo-500/20</code></p>
          </div>
          <div className="relative overflow-hidden rounded-xl bg-linear-to-br from-sky-400 to-fuchsia-500 p-4">
            <div className="rounded-lg bg-white/30 p-4 text-white backdrop-blur-md ring-1 ring-white/40">
              <p className="font-bold">Glassmorphism</p>
              <p className="text-xs"><code>bg-white/30 backdrop-blur-md</code></p>
            </div>
          </div>
        </div>
        <p className="text-xs text-slate-600">
          Also available: <code>inset-shadow-sm</code> (pressed/recessed look), <code>drop-shadow-md</code> (follows transparent PNG/SVG shapes!), <code>blur-xs</code>, <code>grayscale</code>, <code>brightness-110</code>, <code>mix-blend-multiply</code>.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">2. Smooth Transitions &amp; Built-In Animations</h2>
        <div className="flex flex-wrap items-center gap-4 rounded-xl border border-slate-200 bg-slate-50 p-6">
          <button className="rounded-lg bg-violet-600 px-5 py-2.5 font-semibold text-white shadow transition duration-200 ease-out hover:-translate-y-0.5 hover:scale-105 hover:bg-violet-700 active:scale-95 cursor-pointer">
            Hover &amp; Press Me!
          </button>

          <div className="flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm ring-1 ring-slate-200">
            <span className="size-4 animate-spin rounded-full border-2 border-violet-600 border-t-transparent" />
            <code>animate-spin</code>
          </div>

          <div className="flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm ring-1 ring-slate-200">
            <span className="relative flex size-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex size-3 rounded-full bg-emerald-500" />
            </span>
            <code>animate-ping</code>
          </div>

          <div className="animate-pulse rounded-lg bg-slate-300 px-4 py-2 text-xs font-semibold text-slate-600">
            animate-pulse (Skeleton)
          </div>
        </div>
        <p className="text-sm text-slate-600">
          <strong>Accessibility Pro Tip:</strong> Prefix animations with <code>motion-safe:</code> (or turn them off with <code>motion-reduce:animate-none</code>) to respect users who experience motion sickness!
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">3. New Tailwind v4 Native 3D Transforms (Interactive!)</h2>
        <p className="text-sm text-slate-700">
          Tailwind v4 ships <code>perspective-*</code>, <code>transform-3d</code>, <code>rotate-x-*</code>,
          <code>rotate-y-*</code>, <code>translate-z-*</code>, and <code>backface-hidden</code> natively!
        </p>
        <div className="flex flex-col items-center gap-4 rounded-xl border border-slate-200 bg-slate-50 p-6 perspective-distant">
          <div
            className={`relative h-32 w-64 transition-transform duration-500 transform-3d ${
              flipped ? "rotate-y-180" : ""
            }`}
          >
            <div className="absolute inset-0 flex flex-col items-center justify-center rounded-xl bg-linear-to-r from-indigo-600 to-sky-500 p-4 text-white shadow-lg backface-hidden">
              <p className="font-bold">Front Side (3D!)</p>
              <p className="text-xs text-white/80">Click Flip below</p>
            </div>
            <div className="absolute inset-0 flex flex-col items-center justify-center rounded-xl bg-linear-to-r from-emerald-600 to-teal-500 p-4 text-white shadow-lg rotate-y-180 backface-hidden">
              <p className="font-bold">Back Side (rotate-y-180)</p>
              <p className="text-xs text-white/80">Pure Tailwind v4 CSS!</p>
            </div>
          </div>
          <button
            onClick={() => setFlipped((f) => !f)}
            className="rounded-md bg-slate-900 px-4 py-1.5 text-xs font-semibold text-white cursor-pointer"
          >
            Flip 3D Card
          </button>
        </div>

        <pre className="overflow-x-auto rounded-lg bg-slate-900 p-4 text-sm text-slate-100">
{`<!-- New v4 Entry Animations (@starting-style) — ZERO JavaScript keyframes needed! -->
<div popover class="transition-opacity duration-300 opacity-100 starting:opacity-0">
  Fades in smoothly the instant it opens!
</div>`}
        </pre>
      </section>
    </article>
  );
}
