# Tailwind CSS

This module teaches Tailwind CSS v4 as a utility-first framework that generates
CSS from class candidates found in source files. It covers installation with
Vite, the CSS-first configuration model, layout, spacing and typography, colour
and effects, responsive and container variants, state variants, custom
utilities, and accessibility. It is a runnable Vite + React application:
`tailwindcss@4.3.5`, `@tailwindcss/vite`, Vite 8, React 19, and Vitest.

## Prerequisites

- HTML and CSS fundamentals, including the box model, flexbox, grid, and
  cascade layers (Frontend modules 01 and 02).
- React function components and props (Frontend module 05).
- Node.js 20.19 or later (or 22.12 or later) and npm, as required by Vite 8.
- No prior Tailwind CSS experience is required.

## Learning outcomes

After this module, a learner can:

1. Install Tailwind CSS v4 with the Vite plugin and explain the CSS-first
   configuration model.
2. Explain how the scanner finds class candidates and why constructed class
   names are not detected.
3. Build layouts with display, positioning, stacking, aspect ratio, object fit,
   flexbox, grid, and subgrid utilities.
4. Apply the spacing, sizing, and typography scales, including logical
   properties and fluid sizing.
5. Build a consistent colour system with the OKLCH palette, opacity modifiers,
   gradients, borders, rings, and shadows.
6. Add motion, 3D transforms, filters, and entry animations without causing
   avoidable layout work.
7. Make components responsive to the viewport and to their container, and
   implement light and dark themes with custom variants.
8. Work with state, relational, arbitrary, and important variants, and structure
   a project with `@theme`, `@utility`, `@custom-variant`, `@source`, and
   `@reference`.
9. Apply accessibility utilities correctly, including `sr-only`,
   `focus-visible:`, `forced-colors:`, and `motion-reduce:`.

## Lessons

Lessons live in `src/lessons/` and are rendered as tabs in the application. Each
lesson has a scope statement, numbered sections, code, failure modes,
references, and review questions.

| # | Lesson | Main topics |
| --- | --- | --- |
| 1 | Setup, Oxide engine, and the utility-first model | Vite plugin, `@import "tailwindcss"`, `@theme`, static scanning, `@source`, Preflight, dynamic class names |
| 2 | Layout and positioning | display, visibility, `relative`/`absolute`/`fixed`/`sticky`, inset, `z-*`, `isolate`, aspect ratio, object fit, columns, overflow |
| 3 | Flexbox and grid | flex direction, wrap, `flex-1`, `shrink-0`, alignment, gaps, grid columns, spans, placement, subgrid |
| 4 | Spacing, sizing, and typography | the `--spacing` scale, logical `ps-*`/`pe-*`, `size-*`, `min-h-dvh`, `max-w-prose`, font sizes and line heights, `text-wrap`, truncation, line clamp, tabular numbers |
| 5 | Colours, backgrounds, and borders | OKLCH palette, opacity modifiers, `bg-linear-to-*`, radial and conic gradients, gradient text, borders, dividers, rings, accent and caret colours |
| 6 | Effects, filters, transforms, and animations | shadows, inset shadows, drop shadows, backdrop blur, transitions, built-in animations, 3D transforms, `starting:`, reduced motion |
| 7 | Responsive design, container queries, and dark mode | `sm:`–`2xl:`, `max-*`, `@container` and container variants, system dark mode, `@custom-variant dark`, `color-scheme` |
| 8 | States, variants, and arbitrary values | `hover:`, `focus-visible:`, `user-invalid:`, `open:`, `group`, `peer`, `has-checked:`, `*:`, `in-*`, `not-*`, `data-*`, `aria-*`, arbitrary values, CSS-variable shorthand, trailing `!` |
| 9 | Customization, architecture, and accessibility | `@theme`, `@utility`, `@custom-variant`, `@variant`, `@source`, `@layer`, `@reference`, `@apply`, `cn()`/`tailwind-merge`, SVG, tables, `sr-only`, `outline-hidden`, `forced-colors:` |

## Practice and assessment

- `src/challenges/TailwindChallenges.jsx` is the in-app challenge arena: a
  10-level style-builder game checked against target class sets and a
  20-question quiz with score and streak tracking.
- `challenges/tailwind-arcade.html` is a standalone offline arcade with a
  5-level style matcher and a 5-question quiz, using the Tailwind CSS browser
  build.
- `src/interview/1. TailwindInterviewBasic.js` and
  `2. TailwindInterviewAdvanced.js` contain 200 questions and answers in two
  banks of 100; `TailwindInterviewViewer.jsx` provides search.
- The capstone brief with observable acceptance criteria is in
  [PROJECT.md](./PROJECT.md).

## Coverage

Coverage was checked against the Tailwind CSS v4 documentation at
https://tailwindcss.com/docs in December 2026, against the installed engine
version 4.3.5. The mapping from documentation area to lesson is recorded in
[AUDIT.md](./AUDIT.md). Coverage is scoped to the utility and customization
surface the nine lessons teach; it is not a complete reference for every
utility group, plugin, or framework integration.

Known gaps, recorded deliberately:

- Utility groups not taught as standalone topics include overscroll, floats,
  box sizing and box decoration, masks, scroll snap, and several table and
  interactivity utilities. Related utilities appear in examples but are not
  systematically covered.
- `@theme inline` is named in earlier documentation but is not taught in the
  lessons; it is not part of the current coverage claim. `@theme` itself is
  covered.
- Official plugins (`@tailwindcss/typography`, `@tailwindcss/forms`), the CLI,
  framework guides other than Vite, the Prettier plugin, and Tailwind Plus are
  out of scope.
- The v3-to-v4 migration is described through renamed utilities and directives,
  not as an exhaustive migration procedure.
- The challenge copy retains some earlier phrasing that does not fully follow
  the content standard's voice; the lessons were rebuilt, the challenge
  component was not.
- The application title (`index.html` and `App.jsx`) uses the word "complete";
  that is not a coverage claim made by this README.
- There is no `04 — Runnable Capstone` folder; [PROJECT.md](./PROJECT.md) is a
  specification, not a graded lab.
- Visual rendering was not verified in a browser during the documentation pass.

## Verification

Run from `01 — Frontend/07 — Tailwind CSS`:

```bash
npm install
npm test        # Vitest + React Testing Library: 4 tests
npm run lint    # ESLint
npm run build   # Vite production build with the Tailwind plugin
npm run dev     # development server
```

The test suite passed on 7 December 2026: 4 tests in
`src/__tests__/TailwindHub.test.jsx` covered navigation across lessons, the
style-builder missing-class and exact-match behavior, quiz scoring, and the
200-entry interview viewer with search. ESLint, the production build, the
development server, and browser rendering were not run during the documentation
pass, so no visual or runtime behavior is claimed here.
