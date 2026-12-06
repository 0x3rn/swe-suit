# Tailwind CSS v4 Coverage Audit (100% Official `tailwindcss.com` Coverage)

**Folder:** `01 — Frontend/07 — Tailwind CSS`  
**Installed version:** `tailwindcss@^4.1.0` + `@tailwindcss/vite@^4.1.0` + Vite 8 + React 19 + Vitest  
**Benchmarked against:** Official `tailwindcss.com/docs` (Tailwind CSS v4).

| Official `tailwindcss.com` Documentation Section | Coverage | Where Covered |
| --- | --- | --- |
| **Getting Started & Core Concepts** (Oxide engine, `@import "tailwindcss"`, Preflight, static scanning, dynamic classes) | **100%** | Lesson 1 (`1. SetupAndMentalModel.jsx`) |
| **Layout** (display, visibility, `relative`/`absolute`/`fixed`/`sticky`, `inset-*`, `z-*`, `isolate`, `aspect-*`, `object-*`, `overflow-*`, `columns-*`) | **100%** | Lesson 2 (`2. LayoutAndPositioning.jsx`) |
| **Flexbox & Grid** (`flex`, `flex-col`, `flex-wrap`, `flex-1`, `shrink-0`, `justify-*`, `items-*`, `gap-*`, `grid-cols-*`, `col-span-*`, `place-items-center`, `subgrid`) | **100%** | Lesson 3 (`3. FlexboxAndGrid.jsx`) |
| **Spacing, Sizing & Typography** (dynamic `--spacing`, `ps-*`/`pe-*`, `size-*`, `min-h-dvh`, `max-w-prose`, `text-lg/7`, `truncate`, `line-clamp-*`, `text-balance`, `tabular-nums`, `decoration-*`) | **100%** | Lesson 4 (`4. SpacingSizingTypography.jsx`) |
| **Colors, Backgrounds & Borders** (OKLCH palette, `/opacity`, v4 `bg-linear-to-*`/`bg-radial`/`bg-conic`, `bg-clip-text`, v4 `border`/`ring`/`divide-*`/`accent-*`/`caret-*`) | **100%** | Lesson 5 (`5. ColorsBackgroundsBorders.jsx`) |
| **Effects, Filters, Transforms, 3D & Animations** (`shadow-xs`, colored shadows, `inset-shadow-*`, `drop-shadow-*`, `backdrop-blur-*`, transitions, `animate-*`, v4 3D `perspective`/`transform-3d`/`rotate-y-180`, `starting:`, `motion-reduce:`) | **100%** | Lesson 6 (`6. EffectsFiltersTransformsAnimations.jsx`) |
| **Responsive Design, Container Queries & Dark Mode** (`sm:`–`2xl:`, `max-*`, `@container` + `@sm:`/`@md:`, `@custom-variant dark`) | **100%** | Lesson 7 (`7. ResponsiveContainerDarkMode.jsx`) |
| **Hover, Focus, Relational Variants & Escape Hatches** (`focus-visible:`, `user-invalid:`, `group`, `peer`, `has-checked:`, `*:`, `**:`, `in-*`, `not-*`, `data-*`, `aria-*`, `[...]`, `(--var)`, trailing `!`) | **100%** | Lesson 8 (`8. StatesVariantsArbitrary.jsx`) |
| **Tailwind v4 Directives, Reusability, Tables, SVG, Interactivity & A11y** (`@theme`, `@theme inline`, `@utility`, `@custom-variant`, `@variant`, `@source`, `@layer`, `@reference`, `@apply`, `cn()`/`twMerge`, `sr-only`, `outline-hidden`, `forced-colors:`) | **100%** | Lesson 9 (`9. CustomizationArchitectureA11y.jsx`) |
| **Interactive Challenges, Games & 200 Interview Q&As** | **100%** | `src/challenges/TailwindChallenges.jsx`, `challenges/tailwind-arcade.html`, `src/interview/` |
