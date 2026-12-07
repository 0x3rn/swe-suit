# HTML — Projects

The module has one graded practice set and one capstone brief. Acceptance
criteria are observable behaviors, not prose descriptions. The practice set uses
the existing assets in `02 — Practice & Challenges`; the capstone is a
specification until a runnable lab is added.

## Project 1 — Markup and accessibility review

Use the existing practice assets to demonstrate that the lesson material can be
applied, not only recalled.

Assets:

- `02 — Practice & Challenges/interactive-html-challenges.html`
- `03 — Interview Prep/1. HTMLInterviewBasic.js` (reference only)
- `03 — Interview Prep/2. HTMLInterviewAdvanced.js` (reference only)

Acceptance criteria:

1. The 20-question quiz is completed with 20 correct answers, and the
   explanation for each item is read after answering.
2. The 10-level defect hunt is completed with 10 correct corrections. Each
   correction uses a native element or attribute; no correction relies on CSS or
   script to recreate native behavior.
3. A page of at least 50 lines of markup is pasted into the linter sandbox and
   every reported issue is resolved. Re-pasting the corrected source produces no
   reported issues.
4. The corrected page has no duplicate `id` values, no skipped heading levels,
   and no interactive element built from a generic container.
5. The page source contains no inline event-handler attributes and no secret or
   token in comments.
6. For three interview questions drawn from Lessons 4, 6, and 9, the answer is
   restated with the governing rule and a counterexample.

Lessons: 1–10, with emphasis on 4 (tables), 6 (forms), 9 (ARIA and focus), and
10 (security).

## Project 2 — Capstone: conference programme page

Build a single HTML document for a one-day conference. The page presents the
schedule, speaker information, and registration. No CSS framework, no build
step, and no server-side code are required; a small deferred script may control
the dialog and the custom element.

Functional requirements:

1. A document skeleton with `lang`, a non-empty title, a description, and one
   `main` element.
2. Site header with a labelled `nav`, and a footer with contact information in
   `address`.
3. A search form using `<search>` and a labelled input.
4. A schedule table with a `<caption>`, `<thead>`, `<tbody>`, and header cells
   scoped to columns and rows.
5. Speaker cards with responsive images, explicit `width` and `height`, and
   appropriate `alt` text.
6. A registration form with labelled controls, `fieldset`/`legend`, native
   constraint validation, and a visible error summary after an invalid submit.
7. A session-details disclosure using `<details name="...">` and a modal
   `<dialog>` for the registration confirmation.
8. One custom element defined with `<template>` and shadow DOM to render a
   session badge; the badge content must also be present as fallback text.
9. The hero image uses `fetchpriority="high"`; below-the-fold images use
   `loading="lazy"`.
10. External links that open a new tab use `rel="noopener noreferrer"`.

Constraints:

- No inline event-handler attributes. Event listeners are attached from one
  deferred script file.
- No user content is inserted with `innerHTML`; text is rendered with
  `textContent`.
- The page works from the file system.

Acceptance criteria:

1. The page has exactly one `main`, one `h1`, and heading levels that increase
   by at most one. The linter sandbox reports no heading, label, or `alt` issues.
2. The accessibility tree exposes a banner, navigation, main, and contentinfo
   landmark, and each `nav` has an accessible name.
3. Tabbing through the page reaches every interactive control in visual order
   with a visible focus indicator; no control is reachable twice.
4. The schedule table announces each header with its column or row when a cell
   is focused in a screen reader's table mode.
5. Submitting the empty registration form shows native validation messages and
   moves focus to the first invalid control. Submitting valid data shows the
   confirmation dialog.
6. The dialog traps focus while open, closes on Escape, and returns focus to the
   button that opened it. The disclosure group allows only one panel open at a
   time.
7. At 320, 768, and 1440 CSS pixels there is no horizontal scrolling, and at
   200% zoom no content is clipped or overlapped.
8. The page source contains no inline event handlers, no duplicate `id` values,
   and no `target="_blank"` link without `rel="noopener noreferrer"`.
9. With JavaScript disabled, the schedule, speaker information, and registration
   instructions remain readable; the custom element shows its fallback text.

Lessons: 1 (structure and metadata), 2 (text semantics), 3 (landmarks), 4
(lists and tables), 5 (images), 6 (forms), 7 (dialog and disclosure), 8
(templates and custom elements), 9 (ARIA and focus), 10 (performance and
security).

The acceptance criteria in items 1–9 are checkable with the practice linter, the
browser's accessibility inspector, the keyboard, and the page source. The
capstone is not a graded lab; adding a lab manifest under `_PLATFORM/labs` with
automated checks would make items 1, 4, 6, and 8 executable.
