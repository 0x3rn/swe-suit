# HTML Module — Content Audit

Scope: HTML as defined by the WHATWG HTML Living Standard, taught for document
authoring rather than as an element reference. This audit records what the
module teaches, which specification areas it covers, what it deliberately omits,
and what was checked. It is a coverage map, not a claim of complete coverage.

Reference documents:

- WHATWG HTML Living Standard, multipage edition:
  https://html.spec.whatwg.org/multipage/ (snapshot checked 7 December 2026).
- MDN HTML reference: https://developer.mozilla.org/en-US/docs/Web/HTML
  (checked 7 December 2026).
- ARIA in HTML: https://www.w3.org/TR/html-aria/
- WAI-ARIA 1.2: https://www.w3.org/TR/wai-aria-1.2/
- WCAG 2.2: https://www.w3.org/TR/WCAG22/

Status values:

- **Covered** — taught with examples, failure modes, and references.
- **Partial** — the main mechanism is taught, but a named subtopic is missing.
- **Described** — named and explained, but not exercised.
- **Out of scope** — deliberately excluded and covered elsewhere or by reference.

## Coverage matrix

| Area (official documentation) | Status | Lessons | Notes |
| --- | --- | --- | --- |
| Document metadata: doctype, `html`, `head`, `title`, `base`, `link`, `meta` | Covered | 1 | Modes, encoding, viewport, resource hints, Open Graph, `color-scheme`. |
| HTML syntax: elements, attributes, comments, void elements, boolean attributes | Covered | 1 | Includes duplicate `id` behavior and case-insensitive attribute names. |
| Sections: headings, `article`, `section`, `nav`, `aside`, `header`, `footer`, `address`, `hgroup` | Covered | 2, 3 | Landmark role mapping and labeling are included. |
| Grouping content: paragraphs, `hr`, `pre`, lists, `figure`, `main`, `search`, `div` | Covered | 2, 3, 4 | Covers the grouping elements used in documents; the `<menu>` element is not taught. |
| Text-level semantics and edits | Partial | 2 | Covers the common inline elements; `<ruby>`, `<data>`, and `<u>` are omitted. |
| Links, URL resolution, character references | Covered | 2 | Schemes, relative and fragment URLs, escaping. |
| Tabular data | Partial | 4 | `caption`, `colgroup`, `scope`, and `colspan`; `rowspan` is not demonstrated. |
| Images and responsive images | Covered | 5 | `alt`, intrinsic dimensions, `srcset`/`sizes`, `picture`, format negotiation. |
| Audio, video, and text tracks | Covered | 5 | `source`, `track`, captions, autoplay policy, fallback content. |
| SVG and canvas | Covered | 5 | Inline SVG accessibility tree, canvas fallback, selection criteria. |
| Iframes and third-party embeds | Partial | 5 | `iframe` attributes, `sandbox`, `loading`; `<object>`, `<embed>`, `<map>`, `<area>` are not covered. |
| Forms, controls, and constraint validation | Covered | 6 | Submission model, input types, labels, fieldsets, validity API, error styling. |
| Interactive elements: `details`, `summary`, `dialog`, Popover API | Covered | 7 | Exclusive groups, top layer, modal focus, `inert`, `hidden="until-found"`, `contenteditable`. |
| Templates, shadow DOM, custom elements | Covered | 8 | Declarative shadow DOM, slots, lifecycle callbacks; form-associated elements are described only. |
| ARIA in HTML and HTML-AAM mappings | Covered | 3, 9 | Accessibility tree, name computation, rules for ARIA use, live regions, focus. |
| Fetching, resource loading, and performance | Covered | 1, 5, 10 | Parser behavior, hints, lazy loading, LCP and CLS. |
| Security controls in markup | Covered | 10 | XSS escaping, Subresource Integrity, referrer policy, Content Security Policy, Trusted Types, sandboxed frames. |
| Microdata, RDFa, and Open Graph | Described | 1; interview bank | Open Graph is described in Lesson 1; Microdata and RDFa appear only in interview entries. |
| Customizable select (`<selectedcontent>`) | Out of scope | — | Not taught; current support and authoring guidance are evolving. |
| Fenced frames, portals, and other experimental elements | Out of scope | — | Not part of stable authoring guidance. |
| Obsolete and legacy elements | Out of scope | — | The standard marks them non-conforming; the module does not teach migration from them. |
| Canvas drawing API, WebGL, Web Audio, Web Storage, workers, streams | Out of scope | — | Covered in the Browser & Web APIs module. |
| Exhaustive per-element reference | Out of scope | — | Each lesson links to the relevant MDN and WHATWG pages. |

## Accuracy corrections made during the rebuild

The rebuilt lessons replace the earlier tutorial narration. The corrections below
are visible in the lesson text and are consistent with the references above:

- Void elements were described as "self-closing"; the lesson now states that
  void elements must not have an end tag and that the self-closing slash is
  ignored by the HTML parser.
- The doctype claim "must be line 1" was replaced with the parser rule: comments
  and whitespace before the doctype are permitted, and obsolete doctype strings
  select quirks or limited-quirks mode.
- Script loading was corrected to distinguish fetch, evaluation time, and order.
  The earlier "`defer` is the default best choice" and "`async` pauses briefly"
  claims are gone; inline classic scripts ignore `defer` and `async`, and module
  scripts are deferred by default.
- Metadata requirements were made precise: exactly one `title` with non-empty
  text, charset within the first 1024 bytes, at most one `base`, `preload`
  requires `as`, and `canonical` is a hint rather than access control.
- Viewport guidance now states that `user-scalable=no` and `maximum-scale=1`
  suppress zoom and fail WCAG 2.2 SC 1.4.4, while noting that browser behavior
  varies.
- Accessibility guidance was updated for the W3C `Using ARIA` document: the
  rules retained for reference are four, and the accessible-name requirement is
  attributed to WCAG 4.1.2 rather than to a fifth rule.
- Dialog, popover, and `inert` behavior was corrected to describe the top layer,
  focus containment, and removal from the tab order and accessibility tree.
- The previous percentage-complete framing was removed from the module
  overview. Coverage is now scoped in the table above.

One claim remains flagged rather than corrected: Lesson 9 uses the four-rule
wording consistently with the current W3C note, but the older interview and
challenge assets still refer to "the First Rule of ARIA". The assets are outside
this documentation change.

## Verification steps

1. Ran both interview banks with Node.js. Each printed 100 loaded entries:

   ```powershell
   node "03 — Interview Prep/1. HTMLInterviewBasic.js"
   node "03 — Interview Prep/2. HTMLInterviewAdvanced.js"
   ```

2. Counted the practice assets: 20 quiz items and 10 defect-hunt levels in
   `02 — Practice & Challenges/interactive-html-challenges.html`.
3. Checked that all ten lessons contain a scope statement, numbered sections, a
   failure-modes section, references, and review questions.
4. Reviewed the coverage matrix against the HTML Living Standard table of
   contents and MDN's HTML element reference.
5. Not run during this documentation pass: browser rendering, screen-reader
   testing, the W3C Nu HTML Checker, automated link checking, the platform
   content index, and the platform build. The lessons were not opened in a
   browser, so no visual or assistive-technology behavior is claimed here.

## Known gaps and remaining work

- Add coverage for `<ruby>`, `<data>`, `<u>`, `rowspan`, `<object>`, `<embed>`,
  and image maps if the module scope expands.
- Tag quiz items to lesson objectives; the current 20 items are below the
  midpoint of the required range and untagged.
- Bring the practice file and the basic interview bank in line with the content
  standard's voice; only the advanced bank received a small wording correction
  during the rebuild.
- Add a runnable capstone with automated checks. [PROJECT.md](./PROJECT.md) is
  currently a specification.
- Recheck browser-support statements against current compatibility data at each
  content review.
