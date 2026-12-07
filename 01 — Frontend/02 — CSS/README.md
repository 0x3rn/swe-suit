# CSS

This module teaches CSS as a pair of resolution models: the cascade, which
decides which declaration wins, and layout, which decides how boxes are sized
and placed. It builds from selectors and cascade mechanics to flexbox, grid,
responsive components, animation, and maintainable style-sheet architecture.
It is the second module of the Frontend track.

## Prerequisites

- Ability to write and open an HTML document, including the difference between
  elements, attributes, and text.
- Familiarity with browser developer tools at the level of inspecting an
  element and reading computed styles.
- No build tooling is required. Every lesson and demonstration runs from the
  file system.

## Learning outcomes

After this module, a learner can:

1. Compute which declaration wins for an element and property, including
   origin, importance, layers, scope proximity, and specificity.
2. Predict an element's rendered size from its content, padding, border,
   margin, and `box-sizing`.
3. Choose between physical and logical properties, and between absolute,
   font-relative, viewport, and container-relative units.
4. Build readable typography and accessible colour systems, including contrast
   requirements and colour-space selection.
5. Select the correct `display` and `position` values and reason about stacking
   contexts.
6. Implement one-dimensional layouts with flexbox and two-dimensional layouts,
   including shared alignment, with grid and subgrid.
7. Make components adapt to their container with container queries and to user
   preferences with media queries.
8. Animate without triggering avoidable layout work, and respect reduced-motion
   settings.
9. Structure a style sheet with cascade layers, design tokens, and a naming or
   scoping strategy.

## Lessons

Lessons are numbered and follow the structure defined in
[CONTENT_STANDARD.md](../../_PLATFORM/CONTENT_STANDARD.md): scope, numbered
sections, live demonstrations, failure modes, references, and review questions.

| # | Lesson | Main topics |
| --- | --- | --- |
| 1 | Syntax, selectors, and pseudo-classes | rule syntax, simple selectors, combinators, functional pseudo-classes, interaction and form states, pseudo-elements |
| 2 | Cascade, specificity, inheritance, layers, and scope | origin and importance, cascade layers, specificity comparison, inheritance keywords, `@scope` |
| 3 | Box model, units, and logical properties | box areas, margin collapse, overflow, length units, math functions, logical axes |
| 4 | Typography, colour, and backgrounds | fonts and text layout, colour syntaxes, gradients, shadows, backdrop effects, contrast |
| 5 | Display, positioning, stacking, and anchor positioning | formatting contexts, the five position values, containing blocks, stacking contexts, anchor positioning |
| 6 | Flexbox | main and cross axes, alignment, item sizing, wrapping, ordering |
| 7 | Grid and subgrid | tracks, placement, auto-placement, alignment, shared tracks |
| 8 | Responsive design and container queries | viewport, media queries, mobile-first breakpoints, fluid sizing, container queries, user preferences |
| 9 | Transforms, transitions, animations, and view transitions | transforms, transitions, keyframes, scroll-driven timelines, view transitions, rendering cost |
| 10 | Custom properties, nesting, architecture, and performance | custom properties, typed `@property`, native nesting, layered architecture, containment, `content-visibility` |

## Practice and assessment

- `02 — Practice & Challenges/interactive-css-challenges.html` contains a
  20-question quiz with explanations, a 10-level layout and cascade defect hunt,
  and five style-building tasks checked against live computed styles in the
  browser.
- `03 — Interview Prep/1. CSSInterviewBasic.js` and
  `2. CSSInterviewAdvanced.js` contain 200 questions and answers in two banks of
  100. Each entry has an id, category, question, and answer; both files run with
  Node.js.
- The practice set is the graded exercise for the module. A capstone brief with
  observable acceptance criteria is in [PROJECT.md](./PROJECT.md).

## Coverage

Coverage was checked against the MDN CSS reference and the W3C CSS Working Group
specifications in December 2026. The mapping from documentation area to lesson
is recorded in [AUDIT.md](./AUDIT.md). Coverage is scoped to foundational through
intermediate CSS as used in application interfaces; the module does not claim
coverage of every CSS module.

Known gaps, recorded deliberately:

- The module does not cover paged media, multi-column layout, scroll snap,
  scrollbar styling, CSS Houdini, or preprocessor languages.
- Anchor positioning, `@scope`, scroll-driven animations, and view transitions
  are taught with support caveats; the demonstrations do not prove behavior in
  engines without support.
- Table layout and styling, form-control theming (`accent-color`,
  `field-sizing`), and `@supports` feature queries are not standalone topics.
- The quiz contains 20 questions, the lower bound of the 20–40 range in the
  content standard, and its items are not tagged to lesson objectives.
- The practice HTML retains some earlier phrasing that does not fully follow
  the content standard's voice; the lessons and hub were rebuilt, the practice
  file was not.
- There is no `04 — Runnable Capstone` folder; [PROJECT.md](./PROJECT.md) is a
  specification, not a graded lab.
- Visual results were not verified in a browser during the documentation pass.

## Verification

Run the interview banks from the module directory:

```powershell
node "03 — Interview Prep/1. CSSInterviewBasic.js"
node "03 — Interview Prep/2. CSSInterviewAdvanced.js"
```

Each command prints the number of loaded questions; the expected output is 100
for each bank.

Structural checks used for this module: every lesson contains a scope paragraph,
numbered sections, a failure-modes section, references, and review questions.
The challenge file contains 20 quiz items, 10 defect-hunt levels, and 5
computed-style builder levels. Browser rendering, computed-style checks, and
accessibility behavior were not verified during the documentation pass; the live
demonstrations and the builder must be inspected in a browser before visual
claims are made. The coverage matrix and the verification record are in
[AUDIT.md](./AUDIT.md).
