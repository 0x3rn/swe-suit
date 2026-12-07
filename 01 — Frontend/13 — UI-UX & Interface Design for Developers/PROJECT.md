# Capstone: audit and refactor one screen

## Context

The lessons describe interface decisions in isolation. This project asks the learner to apply them to one real screen and one real task, then record the evidence. The goal is not a visual redesign for its own sake. The goal is a defensible change: a finding, a criterion, a fix, and a measurement that shows the fix did not introduce a new failure.

The project can be completed with a browser, developer tools, and a text editor. No build system, server, or third-party UI framework is required.

## Deliverables

1. A working screen in a folder named `capstone/`, runnable by opening its HTML file directly. A small local server is permitted if the screen needs one, but it must be documented.
2. An audit report named `capstone/audit.md` with the finding table described below.
3. Before-and-after screenshots at 320 px, 768 px, and 1440 px viewport widths, plus the dark theme if the screen has one.
4. A completed copy of the ten-point checklist from lesson 10, with a short evidence note for each checked item.
5. A short `capstone/README.md` stating how to run the screen and which browsers were used.

## Functional requirements

The screen must contain:

- one primary task with a clear start and completion state;
- at least three non-default states: loading, empty, error, disabled, or success;
- at least one form control or one data table, so that labels, validation, or table semantics apply;
- one responsive layout change that is driven by content rather than by a device name;
- one interactive component with visible hover, focus, active, and disabled behavior;
- one motion or transition, with a reduced-motion alternative;
- a visible focus path through the primary task.

The screen may be a refactor of an existing page owned by the learner or a small synthetic page built for the project. It must not include real personal data, credentials, or production secrets.

## Constraints

- Semantic HTML first. Use native controls before ARIA.
- No design system is required, but color and spacing values must be defined as tokens in one place.
- The screen must run offline; external fonts or images, if used, must have a documented fallback.
- Do not remove content or functionality to make a check pass. A layout that hides content at 320 px fails the requirement.
- Do not claim WCAG conformance. Record which criteria were checked and which were not.

## Acceptance criteria

Each criterion is an observable check. Where a check can be run in the browser console, a snippet is provided. A criterion is met only when the evidence is recorded in `audit.md`.

### AC-1: The screen loads without errors

Open the screen from the file system or the documented local server. The console has no uncaught exceptions. All local assets load with HTTP 200 or from the file system.

Evidence: console screenshot or copied console output, browser name and version.

### AC-2: No page-level horizontal overflow at 320 CSS pixels

Set the responsive viewport to 320 px wide. Run:

```js
document.documentElement.scrollWidth <= document.documentElement.clientWidth
```

The expression must be `true`. A data table, map, or video may scroll inside its own container; the page itself must not scroll horizontally for non-excepted content.

### AC-3: Reflow and text resize

At 200% text size and at 400% browser zoom, the primary content remains readable and operable. No text is clipped, overlapped, or hidden. A table or other excepted content may use two-dimensional scrolling inside its own region.

Evidence: screenshots at 200% and 400%, with a note on any excepted region.

### AC-4: Keyboard operation and visible focus

Complete the primary task using only the keyboard. Every interactive control is reachable in a logical order. Focus is always visible. Any modal or drawer can be dismissed with Escape and returns focus to the trigger. There is no keyboard trap.

Console helper to log the focus order:

```js
const order = [];
document.addEventListener('focusin', (event) => {
  order.push(event.target.tagName + ' ' + (event.target.textContent || '').trim().slice(0, 40));
});
```

Evidence: the recorded focus order and a note on any deviation from the visual order.

### AC-5: Contrast

Every text and non-text interface cue meets the applicable WCAG 2.2 AA threshold: 4.5:1 for normal text, 3:1 for large text, and 3:1 for meaningful non-text cues. Disabled controls are excluded from the contrast requirement but must still be identifiable as disabled. Record the tool and the measured values; do not estimate by eye.

Evidence: a table of foreground, background, ratio, threshold, and pass or fail.

### AC-6: Forms and errors

Every input has a persistent visible label. Placeholder text is not the only label. Required or optional fields are explained once. Error messages identify the field, the problem, and the correction, and are associated with the field. The form can be completed with a keyboard and a screen reader's form navigation.

Console helper to find unlabeled controls:

```js
[...document.querySelectorAll('input, select, textarea')].filter((el) =>
  !el.labels?.length && !el.getAttribute('aria-label') && !el.getAttribute('aria-labelledby')
);
```

The result should be an empty array, except for controls that are intentionally hidden or are buttons.

### AC-7: Tables, if present

A data table has a caption, header cells, and correct scope. Numeric columns are right-aligned with tabular figures where the font supports them. The table has a responsive strategy that preserves the row-column relationship or explicitly documents the trade-off.

Evidence: markup excerpt and a screenshot at 320 px.

### AC-8: States and stress content

The screen documents and renders the default, loading, empty, error, disabled, and focus states. Test with zero items, at least 100 items or a paginated equivalent, a very long name, and a long translated string. No content is clipped or made unreachable.

Evidence: a state matrix with one screenshot or short recording per state.

### AC-9: Motion and reduced motion

Every transition has a stated purpose. The screen responds to `prefers-reduced-motion: reduce` by removing non-essential movement while preserving state feedback. No information is conveyed only by motion.

Evidence: a screenshot or recording with reduced motion enabled, and a note on which motion remains.

### AC-10: Tokens and theme

Color and spacing values are defined once as custom properties or an equivalent token layer. Component styles reference the tokens. If the screen has a dark theme, it is a separate set of values, not an inversion, and it passes AC-5 independently.

Evidence: the token file or block, and a search showing no raw color values in component rules outside the token definitions.

### AC-11: Audit report quality

The report contains at least eight findings. Each finding has:

- an identifier and the screen and state where it occurs;
- the criterion or lesson concept it violates;
- the observed evidence, not an inference;
- a severity of blocker, major, or minor;
- the change made, and the trade-off of that change;
- a re-check showing the result after the change.

At least one finding must be an accessibility finding and at least one must be a responsive or state finding.

### AC-12: Ethical review

The screen contains no deceptive pattern from lesson 10. If it collects consent, acceptance and rejection have comparable prominence. If it offers a paid subscription, cancellation is as reachable as signup. Record any pattern that was removed and why.

### AC-13: Before-and-after evidence

The report includes a before-and-after table for the measurements that changed: overflow at 320 px, focus visibility, contrast failures, state coverage, and any performance observation such as layout shift during loading. The same browser, viewport, and zoom are used for both measurements.

## Rubric

| Criterion | Weight | Lesson that teaches it |
| :--- | :--- | :--- |
| AC-1 Loads without errors | Pass/fail gate | Lesson 2 |
| AC-2 320 px overflow | 10 | Lesson 2, lesson 9 |
| AC-3 Reflow and resize | 10 | Lesson 2, lesson 3, lesson 9 |
| AC-4 Keyboard and focus | 15 | Lesson 5, lesson 7 |
| AC-5 Contrast | 10 | Lesson 4 |
| AC-6 Forms and errors | 10 | Lesson 3, lesson 6 |
| AC-7 Tables | 5 | Lesson 6 |
| AC-8 States and stress content | 10 | Lesson 5, lesson 6 |
| AC-9 Motion and reduced motion | 10 | Lesson 9 |
| AC-10 Tokens and theme | 5 | Lesson 4 |
| AC-11 Audit report quality | 10 | Lesson 10 |
| AC-12 Ethical review | 5 | Lesson 10 |
| AC-13 Before-and-after evidence | 5 | Lesson 10 |

Total: 100 points. A score below 70, or a failure of AC-1, AC-2, AC-4, or AC-5, requires another iteration before the project is complete.

## Suggested workflow

1. Choose the screen and write one sentence describing its primary task.
2. Record the baseline at the three viewport widths and in every current state.
3. Run the audit and write findings before changing any code. Do not fix as you audit; the baseline is evidence.
4. Prioritize blockers and major findings. Fix one category at a time: layout, then keyboard and focus, then contrast, then forms and tables, then states, then motion.
5. Re-run the same checks after each category. Keep the browser, viewport, and zoom constant.
6. Complete the ten-point checklist and write the limitations. State what was not tested.
7. Submit the screen, the audit report, the screenshots, and the README.

## Out of scope

- Full WCAG conformance certification.
- Screen-reader testing with every major assistive technology; record which one was used if any.
- Legal review of consent or consumer-protection compliance.
- Backend changes, authentication, payment processing, and production deployment.
- Brand identity, illustration, and motion graphics.
