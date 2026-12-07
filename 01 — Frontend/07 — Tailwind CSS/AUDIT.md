# Tailwind CSS Module — Content Audit

Scope: Tailwind CSS v4 as used in a Vite + React application, from installation
and source detection through layout, typography, colour, effects, responsive and
state variants, customization, and accessibility. This audit records what the
module teaches, which documentation areas it covers, what it deliberately omits,
and what was checked. It is a coverage map, not a claim of complete coverage.

Reference documents:

- Tailwind CSS documentation: https://tailwindcss.com/docs (checked 7 December
  2026).
- Installed engine: `tailwindcss@4.3.5`; plugin `@tailwindcss/vite`; Vite 8.4.0;
  React 19.3.1. The `package.json` range is `^4.1.0`; the installed version is
  the version the lessons were checked against.
- Tailwind CSS upgrade guide: https://tailwindcss.com/docs/upgrade-guide
- Theme variables: https://tailwindcss.com/docs/theme
- Detecting classes in source files:
  https://tailwindcss.com/docs/detecting-classes-in-source-files

Status values:

- **Covered** — taught with examples, failure modes, and references.
- **Partial** — the main mechanism is taught, but a named subtopic is missing.
- **Described** — named and explained, but not exercised.
- **Out of scope** — deliberately excluded and covered elsewhere or by reference.

## Coverage matrix

| Area (official documentation) | Status | Lessons | Notes |
| --- | --- | --- | --- |
| Installation and toolchain (Vite) | Covered | 1 | `tailwindcss` and `@tailwindcss/vite`, plugin registration, `@import "tailwindcss"`. |
| Utility-first model and static scanning | Covered | 1 | Textual scanning, complete class names, ignored paths, `@source`, `@source not`, `@source inline()`. |
| Preflight | Covered | 1 | Box sizing, margin resets, heading and list defaults, image defaults, border colour. |
| Theme configuration | Partial | 1, 9 | `@theme` variables, namespaces, and overrides; `@theme inline` is not taught. |
| Layout | Covered | 2 | Display, visibility, position and inset, `z-*`, `isolate`, aspect ratio, object fit, columns, overflow. |
| Flexbox | Covered | 3 | Direction, wrap, grow/shrink/basis, alignment, gaps, ordering caveats. |
| Grid and subgrid | Partial | 3 | Columns, spans, placement, `place-*`, subgrid, and `grid-rows-*` placement; auto-flow and auto-rows are not systematically covered. |
| Spacing | Covered | 4 | The dynamic `--spacing` scale, padding, margin, logical `ps-*`/`pe-*`, space-between utilities. |
| Sizing | Covered | 4 | Width, height, min/max, `size-*`, viewport units including `dvh`. |
| Typography | Covered | 4 | Font size and line height pairs, font weight, tracking, `text-wrap: balance`, truncation, line clamp, tabular numbers. |
| Colours | Covered | 5 | OKLCH palette, semantic roles, opacity modifiers, `currentColor`, accent and caret colours. |
| Backgrounds and gradients | Covered | 5 | Background colour and image, `bg-linear-to-*`, radial and conic gradients, gradient text, interpolation. |
| Borders, dividers, outlines, and rings | Covered | 5 | Border width and colour, divide utilities, ring utilities, v4 defaults. |
| Effects and filters | Partial | 6 | Shadows, inset shadows, drop shadows, backdrop blur; opacity and blend-mode utilities appear only in examples. |
| Transforms and 3D | Covered | 6 | Translate, scale, rotate, perspective, `transform-3d`, backface visibility, card-flip demonstration. |
| Transitions and animations | Covered | 6 | Transition properties and durations, built-in `animate-*`, custom keyframes, `starting:`, reduced motion. |
| Responsive design | Covered | 7 | Mobile-first `sm:`–`2xl:`, `max-*` variants, width-based adaptation. |
| Container queries | Covered | 7 | `@container`, container variants, container units; the inline-size containment established by the `@container` class is explained. |
| Dark mode | Covered | 7 | System preference and `@custom-variant dark`, `color-scheme` interaction. |
| State variants | Covered | 8 | Hover, focus, focus-visible, user-invalid, open, disabled, and related states. |
| Relational variants | Covered | 8 | `group`, `peer`, `has-*`, child and descendant selectors, `in-*`, `not-*`, `data-*`, `aria-*`. |
| Arbitrary values and properties | Covered | 8 | `[...]`, `bg-(--var)`, arbitrary properties, trailing `!` important modifier, variant stacking. |
| Tables, SVG, and interactivity | Partial | 9 | Table borders and SVG sizing are covered; scroll behaviour, scroll snap, and several interactivity utilities are not. |
| Accessibility | Covered | 9 | `sr-only`, `focus-visible`, `forced-colors:`, `motion-reduce:`, outline removal guidance. |
| Custom utilities and variants | Covered | 9 | `@utility`, `@custom-variant`, `@variant`, `@source`, `@reference`, `@apply`, `@layer`. |
| Reuse and composition | Covered | 9 | Component extraction, `@apply` tradeoffs, `cn()` with `clsx` and `tailwind-merge`. |
| v3-to-v4 migration | Described | 1, 5, 8 | Renamed utilities and directives are explained through examples, not as an exhaustive migration procedure. |
| Browser CDN build | Described | Arcade | Used only by the standalone arcade HTML file. |
| Official plugins (typography, forms) | Out of scope | — | Not installed or taught. |
| CLI and other build integrations | Out of scope | — | Only the Vite plugin is taught. |
| Framework guides other than Vite | Out of scope | — | Next.js usage is covered in Frontend module 06. |
| Prettier plugin and editor tooling | Out of scope | — | Not part of the module. |
| Tailwind Plus and UI component libraries | Out of scope | — | Not part of the module. |
| Every utility group | Out of scope | — | The module teaches the model and representative groups; the documentation is the reference. |

## Accuracy corrections made during the rebuild

The rebuilt lessons replace the earlier analogy-driven narration. The corrections
below are visible in the lesson text and are consistent with the references
above:

- The "painted Lego brick" analogy and the claim that setup requires no
  configuration were removed. The lesson now explains the toolchain, the
  CSS-first configuration model, and what v4 still supports through `@config`.
- The claim that generated CSS is "often under 10 KB" was removed; output size
  depends on the classes used and the build.
- The claim that a lookup map always works was removed. The lesson states that
  the scanner reads source text and that complete class strings are required.
- Preflight is described by its actual rules (border-box, zero margins, unstyled
  headings and lists, block images) rather than as a guarantee that pages look
  identical across browsers.
- v4 utility renames are used consistently: `bg-linear-to-*` rather than
  `bg-gradient-to-*`, the v4 shadow scale, `outline-hidden`, parenthesised CSS
  variables, and the trailing `!` important modifier.
- Container queries are taught through the `@container` class and container
  variants; the generated `container-type` is explained instead of asking the
  learner to set it manually.
- 3D transforms now state the required `perspective` and `transform-style`
  context instead of presenting `rotate-y-*` as sufficient on its own.
- The earlier full-coverage framing was removed from the module overview and
  this audit. Coverage is now scoped in the table above.

## Verification steps

1. Ran `npm test` in the module. All 4 tests passed on 7 December 2026. The
   suite verifies:
   - navigation across lessons, the challenge arena, and the interview viewer;
   - the style-builder's missing-class report and exact-match success;
   - quiz scoring, streak update, and advance to the next question;
   - 200 uniquely numbered interview entries and search filtering.
2. Counted the assets: 9 lessons, a 10-level builder and 20-question quiz in the
   application, a 5-level matcher and 5-question quiz in the standalone arcade,
   and 200 interview entries.
3. Checked that every lesson contains a scope statement, sections, a failure-
   modes section, references, and review questions.
4. Not run during this documentation pass: `npm run lint`, `npm run build`,
   `npm run dev`, browser rendering, computed-style checks for the builder, and
   the standalone arcade in a browser. No visual or runtime behavior is claimed
   here.

## Known gaps and remaining work

- Add `@theme inline` and the remaining utility groups if the module scope
  expands; align the README and this audit with the lesson inventory.
- Tag quiz items to lesson objectives and align the challenge copy with the
  content standard's voice.
- Add a runnable capstone with automated checks. [PROJECT.md](./PROJECT.md) is
  currently a specification.
- Verify the style-builder target class sets against the installed Tailwind
  version when the engine is upgraded; a renamed utility can make a level
  unsolvable.
- Replace the "complete" wording in the application title with a scoped
  description if the module is presented publicly.
