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
          Scope: elevation and filter utilities, transitions and keyframe animations,
          the 3D transform utilities added in v4, and the <code>starting:</code> variant
          for entry transitions.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">1. Shadows and filters</h2>

        <h3 className="font-semibold text-slate-900">1.1 Box shadows, colored shadows, and inset shadows</h3>
        <p className="text-slate-700">
          The shadow scale runs from <code>shadow-2xs</code> to <code>shadow-2xl</code>. In
          v4 the scale was renamed: the v3 <code>shadow-sm</code> became{" "}
          <code>shadow-xs</code>, and the v3 <code>shadow</code> became{" "}
          <code>shadow-sm</code>. A shadow color utility sets the shadow color
          independently of the offset and blur.
        </p>
        <p className="text-slate-700">
          <code>inset-shadow-*</code> paints the shadow inside the box.{" "}
          <code>drop-shadow-*</code> is a filter rather than a box shadow, so it follows
          the alpha channel of an image or SVG instead of its rectangular box.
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
          <code>backdrop-blur-*</code> applies a filter to the area behind an element.
          Combined with a partially transparent background, it produces a frosted-glass
          surface. The effect requires a transparent or semi-transparent background;
          otherwise the backdrop is hidden.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">2. Transitions and animations</h2>

        <h3 className="font-semibold text-slate-900">2.1 Transition utilities</h3>
        <p className="text-slate-700">
          <code>transition</code> sets a default property list that includes color,
          background color, border color, outline color, opacity, box shadow, and the
          individual transform properties. <code>duration-*</code>, <code>ease-*</code>,
          and <code>delay-*</code> set the timing. State variants such as{" "}
          <code>hover:</code> and <code>active:</code> supply the end state.
        </p>

        <h3 className="font-semibold text-slate-900">2.2 Built-in animations</h3>
        <p className="text-slate-700">
          The default theme defines <code>animate-spin</code>, <code>animate-ping</code>,{" "}
          <code>animate-pulse</code>, and <code>animate-bounce</code>. Custom keyframes
          are registered with <code>--animate-*</code> theme variables and a{" "}
          <code>@keyframes</code> rule.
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
          <code>motion-safe:</code> applies a utility only when the user has not requested
          reduced motion. <code>motion-reduce:</code> applies it only when{" "}
          <code>prefers-reduced-motion: reduce</code> matches. Animations and transitions
          that move or scale content should be disabled or simplified under{" "}
          <code>motion-reduce:</code>.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">3. 3D transforms</h2>

        <h3 className="font-semibold text-slate-900">3.1 Perspective and transform style</h3>
        <p className="text-slate-700">
          Tailwind v4 exposes the 3D transform system directly.{" "}
          <code>perspective-*</code> sets the perspective on the parent;{" "}
          <code>transform-3d</code> sets <code>transform-style: preserve-3d</code> on the
          transformed element; <code>rotate-x-*</code>, <code>rotate-y-*</code>, and{" "}
          <code>rotate-z-*</code> rotate around the corresponding axes;{" "}
          <code>translate-z-*</code> moves along the z axis; and{" "}
          <code>backface-hidden</code> hides the reverse side of a face.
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
          The <code>starting:</code> variant wraps a utility in an{" "}
          <code>@starting-style</code> rule. That rule supplies the style the browser
          starts from when an element is first rendered or becomes displayed, which makes
          an entry transition possible without JavaScript. For a popover, the variant is
          stacked with <code>open:</code> so the starting style applies when the popover
          opens.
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
            <strong>Transform utilities use individual properties.</strong> In v4,{" "}
            <code>rotate-*</code>, <code>scale-*</code>, and <code>translate-*</code> set
            the CSS <code>rotate</code>, <code>scale</code>, and <code>translate</code>{" "}
            properties. <code>transform-none</code> no longer resets them; use{" "}
            <code>rotate-none</code>, <code>scale-none</code>, and{" "}
            <code>translate-none</code>.
          </li>
          <li>
            <strong>Explicit transform lists can omit the animated property.</strong> If a
            custom <code>transition-[...]</code> list names <code>transform</code>, an
            individual <code>rotate</code> or <code>scale</code> change is not animated.
            List the individual properties instead.
          </li>
          <li>
            <strong>3D transforms need both the perspective and the transform style.</strong>{" "}
            Without <code>perspective-*</code> on the parent, the rotation is projected
            flat. Without <code>transform-3d</code>, child faces are flattened into the
            parent plane.
          </li>
          <li>
            <strong><code>@starting-style</code> has narrower browser support.</strong>{" "}
            Treat entry transitions as an enhancement and provide a usable static state
            when the rule is unsupported.
          </li>
          <li>
            <strong>Reduced-motion preferences are a requirement, not a preference.</strong>{" "}
            Continuous or large-scale motion can trigger vestibular symptoms. Disable it
            with <code>motion-reduce:</code> rather than assuming the user will tolerate it.
          </li>
          <li>
            <strong>Backdrop filters are expensive on large areas.</strong> Limit backdrop
            blur to small surfaces and avoid animating the blur radius.
          </li>
          <li>
            <strong>Shadows and rings compose as box-shadow layers.</strong> A ring is not
            a border and does not reserve layout space; combine ring and shadow utilities
            deliberately.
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
