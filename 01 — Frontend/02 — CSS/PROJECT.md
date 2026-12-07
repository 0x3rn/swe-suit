# CSS — Projects

The module has one graded challenge set and one capstone brief. Acceptance
criteria are observable behaviors, not prose descriptions. The challenge set uses
the existing assets in `02 — Practice & Challenges`; the capstone is the
consolidation exercise described in the module hub, restated here with executable
checks.

## Project 1 — Cascade and layout challenge set

Use the existing practice assets to demonstrate that the lesson material can be
applied, not only recalled.

Assets:

- `02 — Practice & Challenges/interactive-css-challenges.html`
- `03 — Interview Prep/1. CSSInterviewBasic.js` (reference only)
- `03 — Interview Prep/2. CSSInterviewAdvanced.js` (reference only)

Acceptance criteria:

1. The 20-question quiz is completed with 20 correct answers, and the
   explanation for each item is read after answering.
2. The 10-level defect hunt is completed with 10 correct corrections. Each
   correction names the rule that caused the defect, not only the replacement
   declaration.
3. All five builder levels are completed. The builder reports each level as
   solved, and the computed styles satisfy the level's stated goal:
   - Level 1: `display: flex`, horizontal and vertical centring, gap of at least
     12px.
   - Level 2: three equal grid columns and a gap of at least 10px.
   - Level 3: column flex direction, end alignment, gap of at least 8px.
   - Level 4: `justify-content: space-between` with vertical centring.
   - Level 5: `container-type: inline-size`, `display: grid`, centred items,
     and a 12px gap.
4. For any two defect-hunt items, the learner can change the selector or layer
   order and predict which declaration wins before running the page.
5. No solution uses `!important` to resolve a cascade problem that a layer,
   specificity change, or source-order change can resolve.

Lessons: 1–10, with emphasis on 2 (cascade), 3 (box model), 5 (stacking), 6
(flexbox), 7 (grid), and 9 (animation).

## Project 2 — Capstone: product page and small design system

Build a single HTML document with one external style sheet that presents a
product page: a header with primary navigation, a grid of four feature cards, a
profile panel that adapts to its column, a data table, and a modal dialog. No CSS
framework and no build step.

Functional requirements:

1. Order the style sheet with cascade layers: reset, tokens, base, layouts,
   components, utilities.
2. Define one primitive and one semantic token set, and switch themes by
   redefining semantic tokens only.
3. Use flexbox for the header and grid for the card area; align the card footers
   with `subgrid`.
4. Make the profile panel switch layout with a container query, not a media
   query.
5. Open the modal from a real `button` and use a modal `dialog` so focus is
   contained.
6. Use logical properties for spacing and insets, and declare one motion that
   respects `prefers-reduced-motion`.
7. Use `:focus-visible` for focus styling; do not remove focus outlines.

Constraints:

- No rule selects by ID.
- No `!important` except in the reset layer, if needed.
- No preprocessor and no CSS framework.
- The page works from the file system.

Acceptance criteria:

1. At 320, 768, and 1440 CSS pixels there is no horizontal scrolling.
2. Every interactive control shows a visible focus indicator when reached with
   the Tab key, and focus order follows visual order.
3. The card footers align to a shared row in every row of the card grid, at every
   width, including when card titles wrap to different line counts.
4. The profile panel changes layout when its container crosses the chosen
   threshold, while the viewport width is held constant. Resizing only the
   container changes the layout; resizing the viewport without changing the
   container does not.
5. Theme switching changes no rule other than token declarations. The page has
   no flash of the wrong theme after the switch.
6. With `prefers-reduced-motion: reduce`, non-essential animation is removed
   while state feedback (hover, focus, open/closed) remains visible.
7. Body text meets a 4.5:1 contrast ratio against its background in both themes,
   measured on the rendered page rather than inferred from token values.
8. The modal traps focus while open, closes on Escape, and returns focus to the
   button that opened it.
9. The data table remains readable at 320px without horizontal scrolling of the
   page; an internal scroll container is acceptable if it is keyboard reachable.
10. The cascade can be explained from the layer order: for two conflicting
    declarations, the winning declaration is identified before the page is
    reloaded.

Lessons: 1 (selectors), 2 (cascade and layers), 3 (box model and logical
properties), 4 (typography and colour), 5 (positioning and stacking), 6
(flexbox), 7 (grid and subgrid), 8 (container queries and preferences), 9
(transitions and reduced motion), 10 (tokens and architecture).

The acceptance criteria are checkable with the browser's inspector, the keyboard,
a contrast measurement on the rendered page, and the container-resize
demonstration. The capstone is not a graded lab; a runnable version would need a
lab manifest with automated checks for items 1, 3, 4, 7, and 8.
