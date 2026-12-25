import { useState } from "react";

/**
 * LESSON 6: EFFECTS, FILTERS, TRANSFORMS, AND ANIMATIONS
 *
 * Scope: box and drop shadows, translucent surfaces with backdrop blur,
 * transitions, built-in animations, reduced-motion variants, 3D transforms, and
 * the starting variant for @starting-style. The 3D card at the end is interactive.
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
          6. Shadows, filters, 3D transforms, and animations
        </h1>
        <p className="mt-2 text-slate-600">
          Depth, smooth transitions, and subtle motion make buttons and cards feel
          responsive when users interact with them. This lesson covers v4 shadows,
          frosted-glass blur, animations, reduced-motion accessibility, and 3D card
          flips.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">1. Shadows and filters</h2>

        <h3 className="font-semibold text-slate-900">1.1 Box shadows, colored shadows, and inset shadows</h3>
        <p className="text-slate-700">
          Shadows run from <code>shadow-2xs</code> (barely there) to{" "}
          <code>shadow-2xl</code> (floating high off the page). Note the v4 rename: old
          v3 <code>shadow-sm</code> is now <code>shadow-xs</code>, and old{" "}
          <code>shadow</code> is now <code>shadow-sm</code>.
        </p>
        <p className="text-slate-700">
          Use <code>inset-shadow-*</code> to sink an element inward (like a pressed
          input). Use <code>drop-shadow-*</code> for transparent PNGs or SVGs—unlike box
          shadow, it wraps around the actual shape instead of a rectangular box.
        </p>
        <div className="grid gap-4 sm:grid-cols-3 text-sm">
          <div className="rounded-xl bg-white p-5 shadow-xs ring-1 ring-slate-200">
            <p className="font-bold">shadow-xs</p>
            <p className="text-slate-500">Small elevation for inputs and buttons.</p>
          </div>
          <div className="rounded-xl bg-white p-5 shadow-xl shadow-indigo-500/20 ring-1 ring-indigo-100">
            <p className="font-bold text-indigo-700">Colored shadow</p>
            <p className="text-slate-500"><code>shadow-xl shadow-indigo-500/20</code></p>
          </div>
          <div className="relative overflow-hidden rounded-xl bg-linear-to-br from-sky-400 to-fuchsia-500 p-4">
            <div className="rounded-lg bg-white/30 p-4 text-white backdrop-blur-md ring-1 ring-white/40">
              <p className="font-bold">Translucent panel</p>
              <p className="text-xs"><code>bg-white/30 backdrop-blur-md</code></p>
            </div>
          </div>
        </div>
        <p className="text-xs text-slate-600">
          Also available: <code>inset-shadow-sm</code>, <code>drop-shadow-md</code>,{" "}
          <code>blur-xs</code>, <code>grayscale</code>, <code>brightness-110</code>, and{" "}
          <code>mix-blend-multiply</code>.
        </p>

        <h3 className="font-semibold text-slate-900">1.2 Backdrop blur</h3>
        <p className="text-slate-700">
          <code>backdrop-blur-*</code> blurs whatever sits behind an element, creating
          a frosted-glass look. Make sure the element itself has a semi-transparent
          background like <code>bg-white/30</code>—if it is solid white, you will not
          see the blur through it.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">2. Transitions and animations</h2>

        <h3 className="font-semibold text-slate-900">2.1 Transition utilities</h3>
        <p className="text-slate-700">
          Adding <code>transition</code> smoothly animates common changes like colors,
          opacity, shadows, and transforms instead of snapping instantly. Pair it with{" "}
          <code>duration-*</code>, <code>ease-*</code>, and <code>delay-*</code>, plus a
          trigger like <code>hover:</code> or <code>active:</code>.
        </p>

        <h3 className="font-semibold text-slate-900">2.2 Built-in animations</h3>
        <p className="text-slate-700">
          Tailwind includes four ready-made animations: <code>animate-spin</code>{" "}
          (loaders), <code>animate-ping</code> (live status dots),{" "}
          <code>animate-pulse</code> (loading skeletons), and <code>animate-bounce</code>.
          Define custom ones with <code>@keyframes</code> and an{" "}
          <code>--animate-*</code> theme variable.
        </p>
        <div className="flex flex-wrap items-center gap-4 rounded-xl border border-slate-200 bg-slate-50 p-6">
          <button className="rounded-lg bg-violet-600 px-5 py-2.5 font-semibold text-white shadow transition duration-200 ease-out hover:-translate-y-0.5 hover:scale-105 hover:bg-violet-700 active:scale-95 cursor-pointer">
            Hover and press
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
            animate-pulse (skeleton)
          </div>
        </div>

        <h3 className="font-semibold text-slate-900">2.3 Reduced motion</h3>
        <p className="text-sm text-slate-700">
          Some users enable &ldquo;reduce motion&rdquo; in their device settings because
          bouncing or sliding animations trigger dizziness or discomfort. Wrap big motion
          in <code>motion-safe:</code>, or turn it off with{" "}
          <code>motion-reduce:animate-none</code>.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">3. 3D transforms</h2>

        <h3 className="font-semibold text-slate-900">3.1 Perspective and transform style</h3>
        <p className="text-slate-700">
          Flipping a card in 3D takes two setup classes: put <code>perspective-*</code>{" "}
          on the parent (to create depth) and <code>transform-3d</code> on the flipping
          card (so its front and back faces keep their 3D angle).
        </p>
        <p className="text-slate-700">
          Rotate with <code>rotate-x-*</code>, <code>rotate-y-*</code>, or{" "}
          <code>rotate-z-*</code>, shift depth with <code>translate-z-*</code>, and add{" "}
          <code>backface-hidden</code> so you do not see the mirrored backside of a face.
        </p>
        <div className="flex flex-col items-center gap-4 rounded-xl border border-slate-200 bg-slate-50 p-6 perspective-distant">
          <div
            className={`relative h-32 w-64 transition-transform duration-500 transform-3d ${
              flipped ? "rotate-y-180" : ""
            }`}
          >
            <div className="absolute inset-0 flex flex-col items-center justify-center rounded-xl bg-linear-to-r from-indigo-600 to-sky-500 p-4 text-white shadow-lg backface-hidden">
              <p className="font-bold">Front face</p>
              <p className="text-xs text-white/80">Select Flip to rotate</p>
            </div>
            <div className="absolute inset-0 flex flex-col items-center justify-center rounded-xl bg-linear-to-r from-emerald-600 to-teal-500 p-4 text-white shadow-lg rotate-y-180 backface-hidden">
              <p className="font-bold">Back face</p>
              <p className="text-xs text-white/80">rotate-y-180 with backface-hidden</p>
            </div>
          </div>
          <button
            onClick={() => setFlipped((f) => !f)}
            className="rounded-md bg-slate-900 px-4 py-1.5 text-xs font-semibold text-white cursor-pointer"
          >
            Flip 3D card
          </button>
        </div>

        <h3 className="font-semibold text-slate-900">3.2 Entry transitions with <code>starting:</code></h3>
        <p className="text-slate-700">
          Normally a newly opened popover pops onto the screen instantly because it had
          no &ldquo;before&rdquo; state to animate from. The <code>starting:</code>{" "}
          variant wraps CSS <code>@starting-style</code>, giving the browser an initial
          state (like <code>opacity-0</code>) so popovers fade in with zero JavaScript.
        </p>
        <pre className="overflow-x-auto rounded-lg bg-slate-900 p-4 text-sm text-slate-100">
{`<div popover id="my-popover"
     class="transition-discrete starting:open:opacity-0 opacity-100">
  Fades in when the popover opens.
</div>`}
        </pre>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">4. Failure modes and edge cases</h2>
        <ul className="list-disc space-y-1 pl-6 text-slate-700">
          <li>
            <strong><code>transform-none</code> does not clear v4 rotates or scales.</strong>{" "}
            v4 uses standalone CSS <code>rotate</code>, <code>scale</code>, and{" "}
            <code>translate</code> properties—reset them with <code>rotate-none</code>,{" "}
            <code>scale-none</code>, and <code>translate-none</code>.
          </li>
          <li>
            <strong>Custom <code>transition-[transform]</code> misses standalone rotates.</strong>{" "}
            List the individual property names (<code>rotate</code>, <code>scale</code>,{" "}
            <code>translate</code>) instead of only <code>transform</code>.
          </li>
          <li>
            <strong>Flat-looking 3D flips.</strong> Missing <code>perspective-*</code>{" "}
            flattens depth; missing <code>transform-3d</code> flattens both faces onto
            the same plane.
          </li>
          <li>
            <strong><code>@starting-style</code> support varies.</strong> Popovers should
            still look right when they appear immediately in older browsers.
          </li>
          <li>
            <strong>Always respect reduced motion.</strong> Do not leave large spinning
            or sliding loops running when a user asks for reduced motion.
          </li>
          <li>
            <strong>Large blurred panels slow down scrolling.</strong> Keep{" "}
            <code>backdrop-blur-*</code> on compact headers or badges, and avoid
            animating the blur size.
          </li>
          <li>
            <strong>Rings and shadows share <code>box-shadow</code>.</strong> Rings take
            no layout space, so leave padding around them to avoid overlapping neighbors.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">References</h2>
        <ul className="list-disc space-y-1 pl-6 text-sm text-slate-700">
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/box-shadow" target="_blank" rel="noreferrer">
              Tailwind CSS — box-shadow
            </a>
          </li>
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/filter-drop-shadow" target="_blank" rel="noreferrer">
              Tailwind CSS — drop-shadow
            </a>
          </li>
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/backdrop-filter-blur" target="_blank" rel="noreferrer">
              Tailwind CSS — backdrop-blur
            </a>
          </li>
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/transition-property" target="_blank" rel="noreferrer">
              Tailwind CSS — transition-property
            </a>
          </li>
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/animation" target="_blank" rel="noreferrer">
              Tailwind CSS — animation
            </a>
          </li>
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/perspective" target="_blank" rel="noreferrer">
              Tailwind CSS — perspective
            </a>
          </li>
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/transform-style" target="_blank" rel="noreferrer">
              Tailwind CSS — transform-style
            </a>
          </li>
          <li>
            <a className="text-sky-700 underline underline-offset-2" href="https://tailwindcss.com/docs/hover-focus-and-other-states#starting-style" target="_blank" rel="noreferrer">
              Tailwind CSS — @starting-style variant
            </a>
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">Review questions</h2>
        <ol className="list-decimal space-y-1 pl-6 text-slate-700">
          <li>Which v3 shadow utility became <code>shadow-xs</code> in v4?</li>
          <li>How does <code>drop-shadow-*</code> differ from <code>shadow-*</code>?</li>
          <li>Which properties does the default <code>transition</code> utility include?</li>
          <li>How do <code>motion-safe:</code> and <code>motion-reduce:</code> differ?</li>
          <li>Which two utilities are required for a visible 3D card flip, and what does each set?</li>
          <li>What does the <code>starting:</code> variant wrap, and when does the wrapped style apply?</li>
          <li>Why does <code>transform-none</code> fail to reset a v4 <code>rotate-*</code> utility?</li>
        </ol>
      </section>
    </article>
  );
}
