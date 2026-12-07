# HTML

This module teaches HTML as defined by the WHATWG HTML Living Standard: document
structure and metadata, text and sectioning semantics, tables, embedded content,
forms and constraint validation, native interactive elements, the template and
shadow DOM model, and the accessibility and security requirements that follow
from markup. It is the first module of the Frontend track and assumes no prior
HTML.

## Prerequisites

- A text editor and a current browser. The lessons and demonstrations run from
  the file system; no local server is required.
- Comfort with files, folders, and relative paths.
- For Lessons 7 and 8, basic DOM knowledge: selecting elements, adding event
  listeners, and creating nodes.

## Learning outcomes

After this module, a learner can:

1. Write a conforming document skeleton and explain the effect of each metadata
   declaration in `<head>`.
2. Choose text-level and sectioning elements by meaning rather than appearance,
   and justify the choice against the specification.
3. Build accessible lists, data tables, and responsive images and media without
   layout shift.
4. Build forms with native constraint validation, and explain why server-side
   validation is still required.
5. Use native disclosure, popover, and dialog elements with the correct focus
   and top-layer behavior.
6. Encapsulate a component with `<template>`, shadow DOM, and a custom element
   definition.
7. Audit markup for accessibility, loading performance, and injection risk.

## Lessons

Lessons are numbered and follow the structure defined in
[CONTENT_STANDARD.md](../../_PLATFORM/CONTENT_STANDARD.md): scope, numbered
sections, code with stated output, failure modes, references, and review
questions.

| # | Lesson | Main topics |
| --- | --- | --- |
| 1 | Document structure, metadata, and the `<head>` element | doctype and modes, `lang`, encoding, viewport, title, metadata elements, script loading, attributes and void elements |
| 2 | Text semantics, links, and character references | headings, paragraphs, inline semantics, edits, anchors and URL resolution, character references |
| 3 | Sectioning elements and landmark regions | `header`, `nav`, `main`, `search`, `article`, `section`, `aside`, `footer`, role mapping, labels, skip links |
| 4 | Lists and accessible data tables | unordered, ordered, and description lists, nesting rules, table structure, header scopes, spanning cells |
| 5 | Images, media, SVG, canvas, and iframes | alternative text, intrinsic size, `srcset`/`sizes`, `picture`, audio, video, text tracks, inline SVG, canvas, sandboxed iframes |
| 6 | Forms, controls, and constraint validation | submission model, successful controls, labels and fieldsets, input types, validity API, interaction-aware error styling |
| 7 | Disclosure, popover, and dialog elements | `details`/`summary`, exclusive groups, Popover API, modal and non-modal dialogs, `inert`, `hidden`, `contenteditable` |
| 8 | Templates, shadow DOM, and custom elements | inert template content, cloning, shadow roots, slots, declarative shadow DOM, custom element lifecycle, form-associated elements |
| 9 | Accessibility, ARIA, and focus management | accessibility tree, name computation, rules for ARIA use, live regions, `tabindex`, focus visibility |
| 10 | Performance and security in production markup | parsing and resource discovery, loading attributes, resource hints, Core Web Vitals, XSS prevention, Subresource Integrity, referrer policy, Content Security Policy |

## Practice and assessment

- `02 — Practice & Challenges/interactive-html-challenges.html` contains three
  offline exercises: a 20-question quiz with an explanation for every answer,
  a 10-level defect hunt covering semantics and accessibility, and an editable
  linter sandbox that checks a fixed set of markup rules.
- `03 — Interview Prep/1. HTMLInterviewBasic.js` and
  `2. HTMLInterviewAdvanced.js` contain 200 questions and answers in two banks
  of 100. Each entry has an id, category, question, and answer; both files run
  with Node.js.
- The practice set is the graded exercise for the module. A capstone brief with
  observable acceptance criteria is in [PROJECT.md](./PROJECT.md).

## Coverage

Coverage was checked against the WHATWG HTML Living Standard, multipage edition,
and the MDN HTML reference in December 2026. The mapping from specification area
to lesson is recorded in [AUDIT.md](./AUDIT.md). Coverage is scoped to the
elements and behaviors the ten lessons teach; the module does not claim complete
coverage of the HTML Standard, and it is not an element-by-element reference.

Known gaps, recorded deliberately:

- Text-level semantics omit `<ruby>` annotation, `<data>`, and `<u>`.
- Tables cover `caption`, `colgroup`, `scope`, and `colspan`, but not
  `rowspan`.
- Embedded content covers images, media, SVG, canvas, and iframes; `<object>`,
  `<embed>`, image maps (`<map>`/`<area>`), and `<selectedcontent>` are not
  taught.
- Microdata, RDFa, and Open Graph are described only, in the interview bank or
  in passing in Lesson 1.
- The quiz contains 20 questions, the lower bound of the 20–40 range in the
  content standard, and its items are not tagged to lesson objectives.
- The practice HTML retains some earlier phrasing that does not fully follow
  the content standard's voice; the lessons and hub were rebuilt, the practice
  file was not.
- Browser-support statements are a snapshot. Features such as `hidden="until-found"`,
  the Popover API, and declarative shadow DOM carry engine-version caveats that
  must be rechecked against current compatibility data.
- There is no `04 — Runnable Capstone` folder; [PROJECT.md](./PROJECT.md) is a
  specification, not a graded lab.

## Verification

Run the interview banks from the module directory:

```powershell
node "03 — Interview Prep/1. HTMLInterviewBasic.js"
node "03 — Interview Prep/2. HTMLInterviewAdvanced.js"
```

Each command prints the number of loaded questions; the expected output is 100
for each bank.

Structural checks used for this module: every lesson contains a scope paragraph,
numbered sections, a failure-modes section, references, and review questions.
Browser rendering and screen-reader behavior were not verified during the
documentation pass; the practice assets and lesson demonstrations must be
inspected in a browser before visual claims are made. The coverage matrix and
the verification record are in [AUDIT.md](./AUDIT.md).
