import { useState } from "react";

/**
 * TAILWIND CSS v4 INTERACTIVE CHALLENGES & QUIZ GAME ARENA
 * Mode A: Style Builder Game (10 visual target-matching challenges!)
 * Mode B: Multiple-Choice Quiz Game (20 Tailwind v4 questions with streaks!)
 */

const BUILDER_CHALLENGES = [
  {
    id: 1,
    level: "Beginner",
    title: "Pill Primary Button",
    goal: "Style the button with sky-600 background, white bold text, horizontal padding 20px (px-5), vertical padding 8px (py-2), and full pill corners.",
    required: ["bg-sky-600", "text-white", "font-bold", "px-5", "py-2", "rounded-full"],
    palette: ["bg-sky-600", "bg-rose-500", "text-white", "text-black", "font-bold", "px-5", "py-2", "rounded-full", "rounded-sm", "shadow-md"],
    targetClasses: "bg-sky-600 text-white font-bold px-5 py-2 rounded-full",
    hint: "Use bg-sky-600, text-white, font-bold, px-5, py-2, rounded-full.",
    kind: "button",
    label: "Get Started"
  },
  {
    id: 2,
    level: "Beginner",
    title: "Dead-Center Flex Banner",
    goal: "Use Flexbox to center the badge BOTH horizontally and vertically inside a 96px-tall (h-24) indigo-50 rounded-xl box.",
    required: ["flex", "items-center", "justify-center", "h-24", "bg-indigo-50", "rounded-xl"],
    palette: ["flex", "block", "items-center", "items-start", "justify-center", "justify-between", "h-24", "bg-indigo-50", "rounded-xl"],
    targetClasses: "flex items-center justify-center h-24 bg-indigo-50 rounded-xl",
    hint: "Centering in Flexbox = flex + items-center + justify-center.",
    kind: "box",
    label: "Centered!"
  },
  {
    id: 3,
    level: "Beginner",
    title: "Space-Between Navbar Row",
    goal: "Lay out Logo and Links on opposite ends horizontally, vertically centered, inside a slate-900 bar with text-white, p-4, and rounded-lg.",
    required: ["flex", "items-center", "justify-between", "bg-slate-900", "text-white", "p-4", "rounded-lg"],
    palette: ["flex", "grid", "items-center", "justify-between", "justify-center", "bg-slate-900", "text-white", "p-4", "rounded-lg"],
    targetClasses: "flex items-center justify-between bg-slate-900 text-white p-4 rounded-lg",
    hint: "justify-between pushes the first and last flex children to opposite edges.",
    kind: "navbar"
  },
  {
    id: 4,
    level: "Beginner",
    title: "3-Column Grid with Gap",
    goal: "Arrange the 3 cards into 3 equal columns with a 12px gap (gap-3).",
    required: ["grid", "grid-cols-3", "gap-3"],
    palette: ["grid", "flex", "grid-cols-2", "grid-cols-3", "gap-3", "gap-8"],
    targetClasses: "grid grid-cols-3 gap-3",
    hint: "grid + grid-cols-3 + gap-3 creates a crisp 3-column layout.",
    kind: "grid3"
  },
  {
    id: 5,
    level: "Intermediate",
    title: "Tailwind v4 Linear Gradient Card",
    goal: "Create a vibrant v4 linear gradient from indigo-600 to fuchsia-500 with white bold text, p-6, rounded-2xl, and shadow-lg.",
    required: ["bg-linear-to-r", "from-indigo-600", "to-fuchsia-500", "text-white", "font-bold", "p-6", "rounded-2xl", "shadow-lg"],
    palette: ["bg-linear-to-r", "bg-slate-800", "from-indigo-600", "to-fuchsia-500", "text-white", "font-bold", "p-6", "rounded-2xl", "shadow-lg"],
    targetClasses: "bg-linear-to-r from-indigo-600 to-fuchsia-500 text-white font-bold p-6 rounded-2xl shadow-lg",
    hint: "In Tailwind v4, gradients use bg-linear-to-r instead of bg-gradient-to-r!",
    kind: "box",
    label: "Tailwind v4 Gradient"
  },
  {
    id: 6,
    level: "Intermediate",
    title: "Interactive Hover-Lift Button",
    goal: "Style an emerald-600 white-text button (px-4 py-2 rounded-lg font-semibold) that smoothly lifts upward (-translate-y-1) and darkens to emerald-700 on hover.",
    required: ["bg-emerald-600", "text-white", "px-4", "py-2", "rounded-lg", "font-semibold", "transition", "hover:-translate-y-1", "hover:bg-emerald-700"],
    palette: ["bg-emerald-600", "text-white", "px-4", "py-2", "rounded-lg", "font-semibold", "transition", "hover:-translate-y-1", "hover:bg-emerald-700", "hover:rotate-12"],
    targetClasses: "bg-emerald-600 text-white px-4 py-2 rounded-lg font-semibold transition hover:-translate-y-1 hover:bg-emerald-700",
    hint: "Combine transition with hover:-translate-y-1 and hover:bg-emerald-700.",
    kind: "button",
    label: "Hover to Lift"
  },
  {
    id: 7,
    level: "Intermediate",
    title: "Perfect Square Avatar (`size-*`)",
    goal: "Use the modern size-14 shorthand to make a circular amber-400 avatar with centered bold slate-950 initials and a 2px white ring.",
    required: ["size-14", "rounded-full", "bg-amber-400", "flex", "items-center", "justify-center", "font-bold", "text-slate-950", "ring-2"],
    palette: ["size-14", "w-14", "rounded-full", "rounded-md", "bg-amber-400", "flex", "items-center", "justify-center", "font-bold", "text-slate-950", "ring-2"],
    targetClasses: "size-14 rounded-full bg-amber-400 flex items-center justify-center font-bold text-slate-950 ring-2",
    hint: "size-14 sets both width and height to 3.5rem in one class!",
    kind: "box",
    label: "SI"
  },
  {
    id: 8,
    level: "Intermediate",
    title: "Single-Line Truncated Notification",
    goal: "Constrain the box to max-w-xs, pad with p-3, bg-slate-100 rounded-lg, and truncate overflowing text with an ellipsis.",
    required: ["max-w-xs", "p-3", "bg-slate-100", "rounded-lg", "truncate"],
    palette: ["max-w-xs", "w-full", "p-3", "bg-slate-100", "rounded-lg", "truncate", "uppercase"],
    targetClasses: "max-w-xs p-3 bg-slate-100 rounded-lg truncate",
    hint: "truncate combines overflow-hidden, text-ellipsis, and whitespace-nowrap!",
    kind: "box",
    label: "This super long notification message should cleanly end with an ellipsis..."
  },
  {
    id: 9,
    level: "Advanced",
    title: "Accessible Keyboard Focus Button",
    goal: "Create an indigo-600 white button (px-4 py-2 rounded-lg font-medium) with a clean keyboard-only focus ring (focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600).",
    required: ["bg-indigo-600", "text-white", "px-4", "py-2", "rounded-lg", "font-medium", "focus-visible:outline-2", "focus-visible:outline-offset-2", "focus-visible:outline-indigo-600"],
    palette: ["bg-indigo-600", "text-white", "px-4", "py-2", "rounded-lg", "font-medium", "focus-visible:outline-2", "focus-visible:outline-offset-2", "focus-visible:outline-indigo-600", "outline-none"],
    targetClasses: "bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600",
    hint: "Never hide focus outlines without replacing them! Use focus-visible:outline-2 + outline-offset-2.",
    kind: "button",
    label: "Tab to Focus Me"
  },
  {
    id: 10,
    level: "Advanced",
    title: "Direct-Child Pill List (`*:`) in v4",
    goal: "Style the flex row (flex gap-2) so EVERY direct child automatically gets rounded-full, bg-sky-100, px-3, py-1, text-xs, font-bold, and text-sky-800 using the `*:` child variant!",
    required: ["flex", "gap-2", "*:rounded-full", "*:bg-sky-100", "*:px-3", "*:py-1", "*:text-xs", "*:font-bold", "*:text-sky-800"],
    palette: ["flex", "gap-2", "*:rounded-full", "*:bg-sky-100", "*:px-3", "*:py-1", "*:text-xs", "*:font-bold", "*:text-sky-800", "bg-sky-100"],
    targetClasses: "flex gap-2 *:rounded-full *:bg-sky-100 *:px-3 *:py-1 *:text-xs *:font-bold *:text-sky-800",
    hint: "Prefix each pill utility with *: on the parent container!",
    kind: "pills"
  }
];

const QUIZ_QUESTIONS = [
  { id: 1, q: "In Tailwind CSS v4, how do you load Tailwind in your main CSS file?", options: ['@tailwind base; @tailwind components; @tailwind utilities;', '@import "tailwindcss";', 'import "tailwind.config.js";', '@use "tailwindcss/all";'], answer: 1, why: 'Tailwind v4 replaced all three @tailwind directives with a single `@import "tailwindcss";`.' },
  { id: 2, q: "Which Tailwind v4 directive replaces `theme.extend` from the old `tailwind.config.js`?", options: ["@extend", "@theme", "@config", "@tokens"], answer: 1, why: "`@theme { --color-brand: ...; }` defines design tokens directly in CSS and generates utilities + CSS variables automatically." },
  { id: 3, q: "What does `md:grid-cols-3` mean in Tailwind's mobile-first system?", options: ["Only on screens smaller than 768px", "Only on screens exactly 768px wide", "On screens 768px (48rem) and WIDER", "Only on mobile devices"], answer: 2, why: "Tailwind is mobile-first: unprefixed classes apply everywhere, and `md:` applies at 768px and above!" },
  { id: 4, q: "How many pixels is `p-6` with Tailwind's default spacing scale?", options: ["6px", "12px", "24px", "36px"], answer: 2, why: "Default `--spacing` is `0.25rem` (4px), so `6 × 4px = 24px` (`1.5rem`)." },
  { id: 5, q: "In Tailwind v4, which class replaced `bg-gradient-to-r`?", options: ["bg-grad-r", "bg-linear-to-r", "gradient-r", "bg-fade-to-r"], answer: 1, why: "Tailwind v4 renamed linear gradients to `bg-linear-to-*` alongside new `bg-radial` and `bg-conic` utilities." },
  { id: 6, q: "Why does `className={`bg-${color}-500`}` fail in Tailwind?", options: ["Template literals are banned in JSX", "Tailwind scans source files statically as plain text and never runs JS", "Tailwind does not support 500 shades", "Colors require inline styles"], answer: 1, why: "Tailwind's Oxide scanner looks for complete unbroken class strings in source text — always map full class names!" },
  { id: 7, q: "Which single class sets BOTH `width: 3rem` AND `height: 3rem`?", options: ["box-12", "sq-12", "size-12", "wh-12"], answer: 2, why: "`size-*` sets both width and height in one concise utility (great for icons and avatars)." },
  { id: 8, q: "How do you write an `!important` utility in Tailwind v4?", options: ["!bg-red-500", "bg-red-500!", "important:bg-red-500", "force-bg-red-500"], answer: 1, why: "In Tailwind v4, the `!` important modifier moved to the END (`bg-red-500!`)." },
  { id: 9, q: "How do you pass a CSS variable into a utility in Tailwind v4?", options: ["bg-[var(--brand)] only", "bg-(--brand)", "bg-$brand", "bg-var(brand)"], answer: 1, why: "Tailwind v4 introduced the clean shorthand `bg-(--brand)` using parentheses instead of `[var(--brand)]`." },
  { id: 10, q: "Which utility marks a parent element for native CSS Container Queries in Tailwind v4?", options: ["container", "@container", "cq-parent", "query-box"], answer: 1, why: "`@container` marks the query container so children can respond with `@sm:`, `@md:`, `@lg:`! (Plain `container` just sets a responsive max-width.)" },
  { id: 11, q: "What is the difference between `hidden`, `invisible`, and `sr-only`?", options: ["They are identical", "`hidden` removes from layout; `invisible` keeps empty space; `sr-only` hides visually but stays readable by screen readers", "`sr-only` removes from DOM", "`invisible` triggers display:none"], answer: 1, why: "`sr-only` is critical for accessible icon-only buttons and skip links." },
  { id: 12, q: "Which variant styles a child when its PARENT is hovered?", options: ["parent-hover:", "group + group-hover:", "peer + peer-hover:", "hover-child:"], answer: 1, why: "Put `group` on the parent and `group-hover:*` on the child (`peer` is for siblings!)." },
  { id: 13, q: "Which variant styles a parent card when a checkbox INSIDE it is checked?", options: ["group-checked:", "has-checked:", "peer-checked:", "child-checked:"], answer: 1, why: "`has-checked:` compiles to CSS `:has(:checked)`, letting a parent react to descendant state with zero JS!" },
  { id: 14, q: "In Tailwind v4, what is the default width of the plain `ring` utility?", options: ["3px", "2px", "1px", "4px"], answer: 2, why: "In Tailwind v4, `ring` changed from 3px to 1px (use `ring-3` for the classic 3px ring)." },
  { id: 15, q: "Which color space powers Tailwind CSS v4's default color palette?", options: ["HSL", "RGB", "OKLCH", "CMYK"], answer: 2, why: "Tailwind v4 migrated its palette to OKLCH for vivid P3 wide-gamut colors and perceptually uniform lightness." },
  { id: 16, q: "How do you enable manual `.dark` class toggling for Dark Mode in Tailwind v4?", options: ["darkMode: 'class' in tailwind.config.js", "@custom-variant dark (&:where(.dark, .dark *));", "@dark class;", "It is impossible in v4"], answer: 1, why: "One `@custom-variant dark` rule in your CSS switches `dark:` from OS media-query to class-based toggling." },
  { id: 17, q: "Why should you prefer `focus-visible:` over `focus:` for button focus rings?", options: ["`focus:` is deprecated", "`focus-visible:` shows the ring for keyboard Tab users without showing an intrusive box on mouse clicks", "`focus-visible:` disables keyboard navigation", "It loads faster"], answer: 1, why: "`focus-visible:` gives keyboard users crisp visibility while keeping mouse clicks clean." },
  { id: 18, q: "Which directive registers a custom utility in Tailwind v4 so it works with `hover:` and `md:`?", options: ["@layer utility", "@utility", "@mixin", "@component"], answer: 1, why: "`@utility my-util { ... }` registers first-class utilities that automatically support every Tailwind variant." },
  { id: 19, q: "What happens if two conflicting utilities like `p-4 p-8` are both in `className`?", options: ["The browser picks the last one in the HTML string", "Whichever appears LATER in the generated CSS stylesheet wins (use `tailwind-merge` to override safely!)", "Both paddings add up to p-12", "Tailwind throws a build error"], answer: 1, why: "CSS cascade order in the compiled stylesheet — NOT the order inside `className` — decides the winner! Use `tailwind-merge` in reusable components." },
  { id: 20, q: "Which utility centers a block container with `max-w-4xl` horizontally?", options: ["text-center", "items-center", "mx-auto", "justify-center"], answer: 2, why: "`mx-auto` sets `margin-inline: auto`, centering any block element that has a constrained width." }
];

function PreviewElement({ kind, classes, label }) {
  if (kind === "button") {
    return <button type="button" className={classes}>{label}</button>;
  }
  if (kind === "navbar") {
    return (
      <div className={classes}>
        <span className="font-bold">Brand</span>
        <span className="text-xs opacity-80">Docs • Pricing</span>
      </div>
    );
  }
  if (kind === "grid3") {
    return (
      <div className={classes}>
        <div className="rounded bg-sky-500 p-3 text-center text-xs font-bold text-white">1</div>
        <div className="rounded bg-sky-500 p-3 text-center text-xs font-bold text-white">2</div>
        <div className="rounded bg-sky-500 p-3 text-center text-xs font-bold text-white">3</div>
      </div>
    );
  }
  if (kind === "pills") {
    return (
      <div className={classes}>
        <span>React</span>
        <span>Tailwind</span>
        <span>Vite</span>
      </div>
    );
  }
  return <div className={classes}>{label}</div>;
}

export default function TailwindChallenges() {
  const [mode, setMode] = useState("builder");

  // Builder Game state
  const [challengeIdx, setChallengeIdx] = useState(0);
  const [userClasses, setUserClasses] = useState("");
  const [solvedIds, setSolvedIds] = useState([]);
  const [builderFeedback, setBuilderFeedback] = useState(null);
  const [showHint, setShowHint] = useState(false);

  // Quiz Game state
  const [quizIdx, setQuizIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [quizDone, setQuizDone] = useState(false);

  const current = BUILDER_CHALLENGES[challengeIdx];
  const activeTokens = userClasses.trim().split(/\s+/).filter(Boolean);

  const toggleChip = (cls) => {
    setBuilderFeedback(null);
    if (activeTokens.includes(cls)) {
      setUserClasses(activeTokens.filter((t) => t !== cls).join(" "));
    } else {
      setUserClasses([...activeTokens, cls].join(" "));
    }
  };

  const checkBuilder = () => {
    const missing = current.required.filter((req) => !activeTokens.includes(req));
    if (missing.length === 0) {
      setBuilderFeedback({ ok: true, msg: `Perfect match! You nailed Challenge #${current.id}!` });
      if (!solvedIds.includes(current.id)) {
        setSolvedIds((prev) => [...prev, current.id]);
      }
    } else {
      setBuilderFeedback({
        ok: false,
        msg: `Almost there! Still missing ${missing.length} required utility class${missing.length > 1 ? "es" : ""}. Try the hint if stuck!`
      });
    }
  };

  const selectChallenge = (idx) => {
    setChallengeIdx(idx);
    setUserClasses("");
    setBuilderFeedback(null);
    setShowHint(false);
  };

  const currentQuiz = QUIZ_QUESTIONS[quizIdx];
  const handleAnswer = (optIdx) => {
    if (selectedOpt !== null) return;
    setSelectedOpt(optIdx);
    if (optIdx === currentQuiz.answer) {
      setScore((s) => s + 1);
      setStreak((st) => st + 1);
    } else {
      setStreak(0);
    }
  };

  const nextQuizQuestion = () => {
    if (quizIdx + 1 >= QUIZ_QUESTIONS.length) {
      setQuizDone(true);
    } else {
      setQuizIdx((i) => i + 1);
      setSelectedOpt(null);
    }
  };

  const resetQuiz = () => {
    setQuizIdx(0);
    setSelectedOpt(null);
    setScore(0);
    setStreak(0);
    setQuizDone(false);
  };

  return (
    <div className="space-y-6 p-6 sm:p-10">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Tailwind CSS v4 Interactive Games &amp; Challenges
          </h1>
          <p className="mt-1 text-slate-600">
            Practice by styling live components to match targets OR play the 20-question rapid-fire quiz!
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setMode("builder")}
            className={`rounded-lg px-4 py-2 text-sm font-semibold cursor-pointer ${
              mode === "builder" ? "bg-sky-600 text-white" : "bg-slate-200 text-slate-800"
            }`}
          >
            Style Builder ({solvedIds.length}/{BUILDER_CHALLENGES.length})
          </button>
          <button
            onClick={() => setMode("quiz")}
            className={`rounded-lg px-4 py-2 text-sm font-semibold cursor-pointer ${
              mode === "quiz" ? "bg-indigo-600 text-white" : "bg-slate-200 text-slate-800"
            }`}
          >
            20-Question Quiz Game
          </button>
        </div>
      </header>

      {mode === "builder" ? (
        <div className="space-y-6">
          {/* Challenge selector pills */}
          <div className="flex flex-wrap gap-2">
            {BUILDER_CHALLENGES.map((ch, idx) => {
              const isSolved = solvedIds.includes(ch.id);
              const isSelected = idx === challengeIdx;
              return (
                <button
                  key={ch.id}
                  onClick={() => selectChallenge(idx)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold cursor-pointer ${
                    isSelected
                      ? "bg-slate-900 text-white"
                      : isSolved
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {isSolved ? "✓ " : ""}#{ch.id} {ch.title}
                </button>
              );
            })}
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-xl font-bold text-slate-900">
                Challenge #{current.id}: {current.title}
              </h2>
              <span className="rounded-full bg-amber-100 px-3 py-0.5 text-xs font-bold text-amber-900">
                {current.level}
              </span>
            </div>
            <p className="text-sm text-slate-700">{current.goal}</p>

            {/* Target vs Live Preview */}
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-5">
                <p className="mb-3 text-xs font-bold uppercase tracking-wider text-emerald-800">
                  Target Design (Match This!)
                </p>
                <PreviewElement kind={current.kind} classes={current.targetClasses} label={current.label} />
              </div>
              <div className="rounded-xl border border-sky-200 bg-sky-50/40 p-5">
                <p className="mb-3 text-xs font-bold uppercase tracking-wider text-sky-800">
                  Your Live Result
                </p>
                <PreviewElement kind={current.kind} classes={userClasses} label={current.label} />
              </div>
            </div>

            {/* Interactive Utility Chip Palette */}
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Click utility chips to toggle (or type below):
              </p>
              <div className="flex flex-wrap gap-2">
                {current.palette.map((cls) => {
                  const active = activeTokens.includes(cls);
                  return (
                    <button
                      key={cls}
                      type="button"
                      onClick={() => toggleChip(cls)}
                      className={`rounded-md px-2.5 py-1 font-mono text-xs font-semibold transition cursor-pointer ${
                        active
                          ? "bg-sky-600 text-white shadow-xs"
                          : "bg-slate-100 text-slate-800 hover:bg-slate-200"
                      }`}
                    >
                      {active ? "✓ " : "+ "}
                      {cls}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label htmlFor="tw-class-input" className="block text-xs font-semibold text-slate-600">
                Live <code>className</code>:
              </label>
              <input
                id="tw-class-input"
                value={userClasses}
                onChange={(e) => {
                  setUserClasses(e.target.value);
                  setBuilderFeedback(null);
                }}
                placeholder="Click chips above or type Tailwind classes here..."
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={checkBuilder}
                className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-bold text-white hover:bg-emerald-700 cursor-pointer"
              >
                Check Solution
              </button>
              <button
                onClick={() => setShowHint((h) => !h)}
                className="rounded-lg bg-slate-200 px-3 py-2 text-sm font-semibold text-slate-800 cursor-pointer"
              >
                {showHint ? "Hide Hint" : "Show Hint"}
              </button>
              <button
                onClick={() => {
                  setUserClasses(current.targetClasses);
                  setBuilderFeedback(null);
                }}
                className="rounded-lg bg-amber-100 px-3 py-2 text-sm font-semibold text-amber-900 cursor-pointer"
              >
                Fill Answer
              </button>
              <button
                onClick={() => {
                  setUserClasses("");
                  setBuilderFeedback(null);
                }}
                className="rounded-lg bg-slate-100 px-3 py-2 text-sm font-medium text-slate-600 cursor-pointer"
              >
                Clear
              </button>
            </div>

            {showHint && (
              <p className="rounded-lg bg-amber-50 p-3 text-sm text-amber-900">
                <strong>Hint:</strong> {current.hint}
              </p>
            )}
            {builderFeedback && (
              <div
                role="status"
                className={`rounded-lg p-3 text-sm font-semibold ${
                  builderFeedback.ok ? "bg-emerald-100 text-emerald-900" : "bg-rose-100 text-rose-900"
                }`}
              >
                {builderFeedback.msg}
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs space-y-5">
          {quizDone ? (
            <div className="space-y-4 py-6 text-center">
              <h2 className="text-2xl font-bold text-slate-900">
                Quiz Complete! Score: {score} / {QUIZ_QUESTIONS.length}
              </h2>
              <p className="text-slate-600">
                {score >= 17
                  ? "Outstanding! You know Tailwind CSS v4 inside and out!"
                  : score >= 12
                  ? "Solid work! Review the missed topics and play again for 100%."
                  : "Great warm-up! Revisit Lessons 1–9 and try another round."}
              </p>
              <button
                onClick={resetQuiz}
                className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white cursor-pointer"
              >
                Play Again
              </button>
            </div>
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                <span className="font-bold text-indigo-700">
                  Question {quizIdx + 1} of {QUIZ_QUESTIONS.length}
                </span>
                <span className="font-semibold text-slate-700">
                  Score: {score} | Streak: {streak}
                </span>
              </div>

              <h2 className="text-lg font-bold text-slate-900">{currentQuiz.q}</h2>

              <div className="grid gap-2.5">
                {currentQuiz.options.map((opt, idx) => {
                  const isPicked = selectedOpt === idx;
                  const isCorrect = idx === currentQuiz.answer;
                  let style = "border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-900";
                  if (selectedOpt !== null) {
                    if (isCorrect) style = "border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold";
                    else if (isPicked) style = "border-rose-500 bg-rose-50 text-rose-900";
                  }
                  return (
                    <button
                      key={opt}
                      onClick={() => handleAnswer(idx)}
                      disabled={selectedOpt !== null}
                      className={`rounded-lg border p-3 text-left text-sm transition cursor-pointer ${style}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {selectedOpt !== null && (
                <div className="space-y-3 rounded-lg bg-slate-100 p-4 text-sm text-slate-800">
                  <p>
                    <strong>{selectedOpt === currentQuiz.answer ? "Correct!" : "Not quite!"}</strong>{" "}
                    {currentQuiz.why}
                  </p>
                  <button
                    onClick={nextQuizQuestion}
                    className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-bold text-white cursor-pointer"
                  >
                    {quizIdx + 1 >= QUIZ_QUESTIONS.length ? "See Final Score" : "Next Question →"}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
