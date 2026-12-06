# 07 — Tailwind CSS (Complete Tailwind CSS v4 Learning Hub)

Your self-contained, **100% official `tailwindcss.com` Tailwind CSS v4 learning hub** powered by **Vite 8 + `@tailwindcss/vite` + React 19 + Vitest**, with plain-English explanations, live interactive previews, two challenge games, a standalone HTML arcade, and 200 searchable interview Q&As.

## Quick Start

```bash
cd "01 — Frontend/07 — Tailwind CSS"
npm run dev       # Launch the full interactive Tailwind CSS v4 Hub
npm test          # Run Vitest + React Testing Library tests
npm run lint      # Check code quality with ESLint
npm run build     # Verify production Tailwind CSS v4 + Vite bundle
```

> **Zero-Terminal Arcade:** You can also double-click `challenges/tailwind-arcade.html` directly in your browser to play the standalone Tailwind v4 Style Matcher & Quiz Game anytime!

---

## Curriculum Map

### 1. Core Lessons (`src/lessons/`) — 9 Complete Tailwind CSS v4 Chapters
1. `1. SetupAndMentalModel.jsx` — Oxide engine, `@import "tailwindcss";`, Preflight, static scanning & dynamic class trap
2. `2. LayoutAndPositioning.jsx` — Display, `hidden`/`invisible`/`sr-only`, `relative`/`absolute`/`fixed`/`sticky`, `inset-*`, `z-*`, `isolate`, `aspect-*`, `object-*`, interactive overflow demo
3. `3. FlexboxAndGrid.jsx` — Interactive Flexbox playground (`justify-*`, `items-*`, `shrink-0`, `flex-1`, `gap-*`) & interactive CSS Grid playground (`grid-cols-*`, `col-span-*`, `place-items-center`, `subgrid`)
4. `4. SpacingSizingTypography.jsx` — v4 dynamic `--spacing` scale, logical `ps-*`/`pe-*`, `size-*`, `min-h-dvh`, `max-w-prose`, `text-lg/7`, `truncate`, `line-clamp-*`, `text-balance`, `tabular-nums`
5. `5. ColorsBackgroundsBorders.jsx` — OKLCH palette, `/opacity` modifiers, v4 `bg-linear-to-*`/`bg-radial`/`bg-conic`, gradient text, v4 `border` & `ring` defaults, `divide-*`, `accent-*`/`caret-*`
6. `6. EffectsFiltersTransformsAnimations.jsx` — Shadows (`shadow-xs`, colored glow, `inset-shadow-*`, `drop-shadow-*`), glassmorphism (`backdrop-blur-*`), transitions, built-in animations, live v4 **3D card flip**, `starting:` entry animations
7. `7. ResponsiveContainerDarkMode.jsx` — Mobile-first breakpoints (`sm:`–`2xl:`, `max-*`), live resizable **`@container` query card**, system vs `@custom-variant dark` manual Dark Mode sandbox
8. `8. StatesVariantsArbitrary.jsx` — Interactive states (`focus-visible:`, `user-invalid:`, `open:`), live `group`/`peer`/`has-checked:`/`*:` demos, arbitrary `[...]` values, v4 `bg-(--css-var)` & trailing `!`
9. `9. CustomizationArchitectureA11y.jsx` — Every v4 directive (`@theme`, `@theme inline`, `@utility`, `@custom-variant`, `@variant`, `@source`, `@layer`, `@reference`), Components vs `@apply`, `cn()` (`clsx` + `tailwind-merge`), SVG, Tables, Interactivity & Accessibility (`sr-only`, `outline-hidden`, `forced-colors:`)

### 2. Interactive Games & Challenges
- `src/challenges/TailwindChallenges.jsx` — **10-Level Live Style Builder Game** (toggle utility chips or type classes to match target previews) + **20-Question Rapid-Fire Quiz Game** (with score & streak tracking).
- `challenges/tailwind-arcade.html` — Standalone double-clickable HTML game using the official Tailwind CSS v4 Browser CDN.

### 3. Interview Prep (`src/interview/`)
- `1. TailwindInterviewBasic.js` (Questions 1–100: Core Utilities, Layout, Flex/Grid, Typography, Colors & States)
- `2. TailwindInterviewAdvanced.js` (Questions 101–200: Oxide Engine, `@theme`, `@utility`, Container Queries, 3D Transforms, v3→v4 Migration, Architecture & A11y)
- `TailwindInterviewViewer.jsx` — Searchable browser UI for all 200 Q&As.
