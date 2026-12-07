# Tailwind CSS — Projects

The module has one graded challenge set and one capstone brief. Acceptance
criteria are observable behaviors, not prose descriptions. The challenge set uses
the existing in-app arena and the standalone arcade; the capstone is a
specification until it is added as a runnable exercise.

## Project 1 — Utility and variant challenge set

Use the existing practice assets to demonstrate that the lesson material can be
applied, not only recalled.

Assets:

- `src/challenges/TailwindChallenges.jsx` (10-level style builder, 20-question
  quiz)
- `challenges/tailwind-arcade.html` (5-level matcher, 5-question quiz)
- `src/interview/1. TailwindInterviewBasic.js` and
  `2. TailwindInterviewAdvanced.js` (reference only)

Acceptance criteria:

1. All 10 style-builder levels report an exact match. The solution uses only the
   utility classes exposed by the level; no custom CSS is added.
2. The 20-question quiz is completed with 20 correct answers, and the
   explanation for each item is read after answering.
3. The standalone arcade is completed: 5 matcher levels and 5 quiz questions.
4. For five renamed v4 utilities, the learner states the v3 name and the v4
   replacement, for example `bg-gradient-to-*` → `bg-linear-to-*` and the v4
   shadow scale. The mapping is checked against the upgrade guide.
5. For one builder level, the learner explains why a dynamically constructed
   class name would not be detected by the scanner and rewrites it as a complete
   class string or lookup map.
6. No solution uses arbitrary values for a spacing, colour, or font-size value
   that an existing theme token already provides.

Lessons: 1 (setup and scanning), 2 (layout), 3 (flex and grid), 4 (spacing and
type), 5 (colour and borders), 6 (effects and motion), 7 (responsive and dark),
8 (states and arbitrary values), 9 (customization and accessibility).

## Project 2 — Capstone: responsive analytics dashboard

Build a single-page analytics dashboard with a persistent sidebar, a KPI row, a
chart card, a data table, and a settings panel. The project exercises the module
end to end with utilities and the v4 customization model.

Functional requirements:

1. Use Vite, React, and Tailwind CSS v4 with `@import "tailwindcss"` and the
   `@tailwindcss/vite` plugin.
2. Define the design tokens in `@theme`: brand colours, surface colours, a
   radius scale, and a font stack. Components use token-derived utilities rather
   than hard-coded values.
3. Build the shell with flexbox or grid: a sidebar that collapses below the `lg`
   breakpoint and a main column that scrolls independently.
4. The KPI card adapts to its container with `@container` variants, showing a
   compact layout in the sidebar and a wide layout in the main column at the
   same viewport width.
5. The data table has a sticky header, zebra striping with `odd:`/`even:`, and a
   horizontally scrollable wrapper that is keyboard reachable below `md`.
6. Implement light and dark themes with `@custom-variant dark` and a persisted
   toggle. The initial theme is applied before first paint.
7. Add one stateful interaction (a filter drawer or a row-detail panel) using
   `group`, `peer`, `has-*`, and `focus-visible:` utilities as appropriate.
8. Add one motion that uses `motion-reduce:` to remove non-essential animation.
9. Provide a custom `@utility` for a repeated layout pattern and one
   `@custom-variant` for a project-specific state.

Constraints:

- All styling is expressed with utilities, `@theme`, `@utility`, and
  `@custom-variant`. Hand-written component CSS is limited to what those
  directives cannot express, and the reason is documented in a comment.
- Mobile-first: base styles target the smallest viewport; breakpoints add
  capability.
- No component library and no arbitrary values where a token exists.
- TypeScript is optional; the existing project is JavaScript.

Acceptance criteria:

1. `npm run build` completes and the built CSS contains the utilities used by the
   page. `npm test` still passes.
2. At 320, 768, and 1440 CSS pixels there is no horizontal overflow of the page.
   The table's own scroll container is reachable with the keyboard.
3. The sidebar collapses below `lg` and is reachable through a labelled toggle.
   The toggle reports its state with `aria-expanded`.
4. The KPI card renders compactly inside the sidebar and widely in the main
   column while the viewport width is held constant. Resizing only the container
   changes the layout.
5. Dark mode switches every surface, text, border, and chart colour through
   tokens; no component hard-codes a light-only colour. Reloading the page keeps
   the chosen theme and produces no flash of the wrong theme.
6. Every interactive control shows a visible focus indicator when reached with
   the Tab key, and no control relies on `outline: none` without a replacement.
7. With `prefers-reduced-motion: reduce`, non-essential animation is removed
   while state feedback remains visible.
8. With `forced-colors: active`, focus indicators, borders, and selected states
   remain distinguishable.
9. The page contains at most one arbitrary value per component, and each one is
   justified by a value that the theme cannot express.
10. Removing the `@theme` block's brand tokens and replacing them with different
    values updates the whole page without editing component markup.

Lessons: 1 (toolchain and theme), 2 (layout and positioning), 3 (flex and grid),
4 (spacing and type), 5 (colour and borders), 6 (effects and motion), 7
(responsive, container, dark), 8 (states and variants), 9 (directives,
architecture, accessibility).

The acceptance criteria are checkable with the browser, the keyboard, the
built CSS, and the existing test suite. The capstone is not a graded lab; a
runnable version would add a starter route, a test harness for criteria 1–4, and
a token-swap check for criterion 10.
