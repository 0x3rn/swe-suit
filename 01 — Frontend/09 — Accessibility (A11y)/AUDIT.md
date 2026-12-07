# Accessibility (A11y) — Module Audit

**Audit date:** 7 December 2026
**Scope:** the ten lesson pages, `index.html`, `README.md`, `AUDIT.md`, and `PROJECT.md` in `01 — Frontend/09 — Accessibility (A11y)`.
**Out of scope for this audit:** the existing practice set, the two interview banks, the platform application, and any legal determination for a specific product or jurisdiction.

This audit records the coverage of the module, the sources used to verify its major claims, the common misconceptions corrected in the rewrite, and the checks that were and were not performed. It is not a WCAG conformance report. The module does not claim complete WCAG 2.2 coverage and does not claim that any page in it has been tested with every assistive technology.

## 1. Method

1. Read the platform content standard and the rebuilt CSS exemplar before writing.
2. Rewrite each lesson to the standard skeleton: title, scope, numbered sections, failure modes, references, review questions.
3. Check each major claim against WCAG 2.2, WAI-ARIA 1.2, ARIA in HTML, the APG, the HTML Standard, MDN, and the relevant framework or government documentation.
4. Run structural and content checks over all ten lessons and the index.
5. Validate all HTML with the W3C Nu validator, then re-check the final files with html-validate after the W3C endpoint rate-limited the later confirmation run.
6. Fetch every external reference and confirm a 2xx HTTP response.
7. Exercise the interactive demonstrations in headless Chrome and inspect the exposed accessibility tree through the Chrome DevTools Protocol.
8. Run axe-core 4.10.2 against all eleven HTML pages with the WCAG 2.0/2.1/2.2 A and AA rule tags.
9. Record what could not be verified rather than treating source inspection as execution.

### 1.1 Intentional presentation and link changes

- Added one additive rule to the shared style sheet: `pre code { color: inherit; background: none; }`. The lesson code blocks would otherwise render dark blue on a near-black background. No existing rule was removed; the new rule affects only `code` inside `pre`.
- Corrected two inline demo colours in lesson 6 for contrast: the error text is now `#991b1b` on the light demo surface (7.90:1) and the success text is `#166534` (6.78:1). The previous light red and light green were 1.80:1 and 1.33:1.
- Set the lesson 8 tab-panel text colour to the light foreground used by its dark background. The panel background was unchanged.
- Percent-encoded spaces in internal `href` values (`%20`) so the W3C validator reported no illegal-character errors. The decoded file targets are unchanged, and click-through from the index to lesson 1, and from lesson 1 to lesson 2 and lesson 10 to the practice set, was verified in the browser.
- No demo script was edited. No baseline demo ID was removed. No lesson target was changed to a different file.

## 2. Coverage status

| Area | Lesson | Status | Basis |
|---|---|---|---|
| POUR, conformance levels, WCAG 2.2 additions, removed 4.1.1 | 1 | Covered | All nine new success criteria are taught in a table; the 86-criterion total and the 31/24/31 level split are stated; individual criteria outside the additions are not taught one by one. |
| Accessibility tree, role/name/state/value, name computation, descriptions, landmarks, headings, skip links | 2 | Covered | AccName 1.2 order is stated and labelled as a simplification; HTML-AAM landmark scoping is demonstrated by the lesson page itself; the heading-navigation statistic is attributed and qualified. |
| Keyboard operation, `tabindex`, focus visibility, dialog focus, roving tabindex, obscured focus | 3 | Covered | WCAG 2.1.1, 2.1.2, 2.4.3, 2.4.7, 2.4.11, 2.4.12, and 2.4.13 are covered; grid and tree keyboard models are not. |
| ARIA roles, states, properties, hiding, live regions, the “rules of ARIA” history | 4 | Covered | WAI-ARIA 1.2 is the model; the discontinued Using ARIA document is treated as historical; live-region roles and attributes are demonstrated and inspected in the accessibility tree. |
| Contrast, use of colour, typography, 200% zoom, reflow, forced colours | 5 | Covered | Formula, thresholds, large-text definition, 1.4.11, 1.4.4, 1.4.10, 1.4.12, and forced-colours behaviour are covered; colour science beyond sRGB and WCAG is not. |
| Forms, labels, grouping, autocomplete, validation, error summaries, authentication, redundant entry | 6 | Covered | 1.3.5, 2.5.3, 3.3.1–3.3.4, 3.3.7–3.3.9, 2.2.1, and 4.1.2/4.1.3 are covered; server-side implementation is described but not built. |
| Images, audio, video, motion, target size, dragging and pointer gestures | 7 | Covered | 1.1.1, 1.2.1–1.2.5, 1.4.2, 2.2.2, 2.3.1, 2.3.3, 2.5.1, 2.5.2, 2.5.4, 2.5.5, 2.5.7, and 2.5.8 are covered; media production is not. |
| APG tabs, modal dialog, accordion, combobox, menu button | 8 | Partial | Five patterns are covered. Grid, treegrid, carousel, date picker, toolbar, tree view, and the rest of the APG catalogue are not. |
| SPA, React, Next.js accessibility | 9 | Partial | Route announcements, focus, titles, `useId`, semantic components, toasts, metadata, `next/link`, and `next/image` are described and sourced. No running React or Next.js application is included, so framework behaviour was not executed. |
| Testing, auditing, conformance, legal landscape | 10 | Partial | The limits of automation, a layered test strategy, WCAG-EM, VPAT/ACR, and the main legal instruments are covered. Legal applicability is not determined, and screen-reader testing needs local tools. |
| Practice set | `02 — Practice & Challenges/` | Existing asset | Counts verified: 20 quiz questions, 10 bug-hunt levels, contrast and markup checks. Not rewritten or audited to the lesson standard. |
| Interview banks | `03 — Interview Prep/` | Existing asset | Counts verified: 100 + 100 entries, IDs 1–100 and 101–200. Not rewritten or audited. |
| Capstone starter | — | Out of scope | No starter files. `PROJECT.md` supplies the brief, acceptance checks, and rubric. |
| WCAG 3, ARIA 1.3 | — | Out of scope | WCAG 3 is a draft; ARIA 1.3 is in development. |
| Native mobile, PDF, office document accessibility | — | Out of scope | The module is scoped to web content. |
| Legal advice or certification | — | Out of scope | Lesson 10 is a technical summary and explicitly directs the reader to confirm the applicable law and version. |

## 3. Claim verification

| Claim taught | Source used | Result |
|---|---|---|
| WCAG 2.2 was published as a W3C Recommendation on 5 October 2023; it adds nine success criteria and removes 4.1.1; it contains 86 criteria (31 A, 24 AA, 31 AAA). | W3C *What’s New in WCAG 2.2*; WCAG 2.2 Recommendation | Verified against the W3C pages. |
| WCAG conformance is cumulative; AA includes A; a claim covers complete pages and complete processes and relies on accessibility-supported technologies. | WCAG 2.2 Conformance Requirements | Verified. The lesson does not claim that AA is automatically the legal standard. |
| The browser computes an accessibility tree from the DOM and CSS; assistive technology consumes platform APIs; the tree is not a DOM copy and varies across browsers. | AccName 1.2; HTML-AAM 1.0; MDN accessibility tree | Verified by source and by inspecting the Chrome accessibility tree. |
| The accessible-name order is `aria-labelledby`, `aria-label`, host-language labeling, name from content, then `title`; the full algorithm is recursive and role-dependent. | AccName 1.2 | Verified and explicitly labelled as a simplification. |
| `aria-labelledby` takes precedence; missing references can leave an element unnamed; a bare `div` has a generic role and may not accept a name. | AccName 1.2; WAI-ARIA 1.2; ARIA in HTML | Verified by source; the form demonstration exposed the expected name and description. |
| `header` is a banner and `footer` is contentinfo only under the HTML-AAM scoping conditions; a footer inside `main` is not contentinfo. | HTML-AAM 1.0 | Verified; the lesson page’s own accessibility tree exposed banner, main, and the named breadcrumb navigation, but not contentinfo. |
| Positive `tabindex` values are permitted by HTML and discouraged by the APG, not forbidden by WCAG. | HTML Standard; APG keyboard interface; WCAG 2.1.1 | Verified. |
| A native modal `dialog` with `showModal()` enters the top layer, makes the rest of the document inert, and exposes a modal dialog; Escape closes it and focus returns to the opener. | HTML Standard; MDN `showModal()`; APG dialog pattern | Verified in Chrome 158: the accessibility tree exposed one modal dialog named “Native Modal Dialog”, the background tabs were absent, and Escape closed it. The demo's close listener then returned focus to the opener. The lesson also notes that with a single control, Tab may pass through browser chrome before returning; it cannot reach page content behind the modal. |
| The discontinued *Using ARIA* document retains four rules, not five; the frequently quoted fifth rule comes from WCAG 4.1.2 and APG practice. | *Using ARIA*, Discontinued Draft, 24 February 2026; WCAG 4.1.2; APG | Verified against the W3C document. The lesson presents the four rules as historical and informative. |
| `role="status"` implies `aria-live="polite"` and `aria-atomic="true"`; `role="alert"` implies `aria-live="assertive"` and `aria-atomic="true"`. | WAI-ARIA 1.2 | Verified by source and by Chrome’s accessibility tree: `status` had `live=polite`, `atomic=true`; `alert` had `live=assertive`, `atomic=true`. |
| “Assertive” requests interruption; actual timing depends on the screen reader and its settings. | WAI-ARIA 1.2; APG; MDN live regions | Verified as a request model, not a guarantee. The lesson does not claim immediate interruption. |
| WCAG relative luminance uses the 0.03928 threshold in the 2.x definition; the mathematically correct sRGB threshold is 0.04045 and the 8-bit difference is negligible. | WCAG 2.2 definitions; W3C WAI relative-luminance page | Verified. The demonstration uses the WCAG 2.x value and the limitation is stated. |
| Normal text needs 4.5:1 at AA; large text needs 3:1; 7:1 and 4.5:1 are the AAA values; 3:1 applies to non-text components; 44 by 44 is AAA, not AA. | WCAG 1.4.3, 1.4.6, 1.4.11, 2.5.5, 2.5.8 | Verified. The demonstration returned 21.00:1 for black on white and 4.48:1 for `#777777` on white. |
| `prefers-reduced-motion` is a user preference, not an A or AA success criterion; related criteria are 2.2.2 (A) and 2.3.3 (AAA). | MDN; WCAG 2.2.2, 2.3.3 | Verified. |
| WCAG 3.3.8 treats copy/paste and password-manager support as mechanisms that reduce the memory burden; object recognition and personal content are exceptions at AA but not at AAA. | WCAG 3.3.8, 3.3.9 | Verified against the W3C Understanding documents. |
| `aria-errormessage` exists but has less consistent support than `aria-describedby`. | WAI-ARIA 1.2; MDN | Verified as a support caveat; the lesson recommends `aria-describedby` unless the target environment is tested. |
| Next.js includes a route announcer that reads `document.title`, then the `h1`, then the pathname. | Next.js accessibility documentation | Verified. The lesson warns about duplicate announcements when adding a custom route live region. |
| React `useId` generates a unique ID stable across server rendering and hydration and is not a list key. | React `useId` documentation | Verified. |
| `next/image` requires an `alt` prop; decorative images use `alt=""`. | Next.js Image documentation | Verified. |
| Automated tools cover a subset of WCAG; the “30 percent” figure is not stable; a 2024 Deque study reported 57 percent of issues in its sample. | Deque 2024 study; axe-core documentation; Lighthouse scoring documentation | Verified as a study result, not as a universal coverage figure. The lesson states that the percentage depends on what is counted. |
| WCAG-EM has five steps: define scope, explore, select a sample, evaluate, report. | W3C WCAG-EM 1.0 | Verified. |
| A VPAT is a self-reported template for an Accessibility Conformance Report, not a certification. | ITI VPAT documentation | Verified. |
| ADA Title II uses WCAG 2.1 AA; compliance dates were extended in April 2026 to 26 April 2027 and 26 April 2028 depending on entity size. | U.S. Department of Justice small-entity compliance guide | Verified. |
| Section 508 incorporates WCAG 2.0 A and AA. | U.S. Access Board Revised Section 508 standards | Verified. |
| The European Accessibility Act applies from 28 June 2025; EN 301 549 v3.2.1 is the version cited in the Official Journal at the time of writing; v4.1.1, published 2 September 2026, adopts WCAG 2.2. | EUR-Lex Directive 2019/882; AccessibleEU; Deque EN 301 549 summary | Verified. The lesson states that the Official Journal citation determines the presumption of conformity and must be rechecked. |
| WCAG 2.2 AA is not automatically the legal standard everywhere. | The instruments above | Verified; the lesson uses a version table instead of a blanket claim. |

## 4. Common misconceptions corrected

| Misconception | Correction in the module |
|---|---|
| “There are five rules of ARIA, and they are current standards.” | The *Using ARIA* document is a Discontinued Draft dated 24 February 2026. It retains four rules for historical reference and is not a conformance standard. The accessible-name rule often added as a fifth comes from WCAG 4.1.2 and the APG. |
| “ARIA only changes what screen readers hear.” | ARIA changes the accessibility tree, which is consumed by magnifiers, voice control, switch access, and braille displays as well as screen readers. ARIA still adds no keyboard behavior, focus, styling, or form submission. |
| “A full page load announces the title and resets focus to the top.” | Browsers and screen readers vary. A new document gives assistive technology a new title and reading context; it does not guarantee that focus moves to the top of the content. |
| “Seventy percent of screen-reader users navigate by headings.” | WebAIM’s Screen Reader User Survey #10 reports 71.6% of respondents using headings as their first strategy on a long page. The sample is self-selected; the lesson presents the figure with that qualification and does not treat it as a universal profile. |
| “44 by 44 CSS pixels is the AA target-size requirement.” | 24 by 24 is the AA minimum (2.5.8). 44 by 44 is the AAA requirement (2.5.5) and a common platform guideline. |
| “Automated tools catch about 30 percent of accessibility problems.” | Coverage depends on whether the unit is success criteria, individual issues, or user tasks. Deque’s 2024 study reported 57% of issues in its sample; no single percentage is a reliable planning figure. Automated checks remain a filter, not a conformance result. |
| “Positive `tabindex` is forbidden.” | It is permitted by HTML and strongly discouraged by the APG because it creates a separate focus order. It is not a standalone WCAG failure. |
| “`prefers-reduced-motion` is a WCAG A/AA requirement.” | It is a CSS user preference. WCAG 2.2.2 (A) covers automatic moving content; WCAG 2.3.3 (AAA) covers motion animation from interactions. |
| “`role="alert"` always interrupts speech immediately.” | Assertive is a request. Actual behavior depends on the screen reader, browser, and user settings. |
| “A WCAG 2.2 AA claim is the universal legal baseline.” | Laws reference different versions: ADA Title II uses WCAG 2.1 AA, Section 508 uses WCAG 2.0 A/AA, and the EAA relies on the EN 301 549 version cited in the Official Journal. |
| “EN 301 549 v4.1.1 is already the basis for every EAA conformity claim.” | v4.1.1 was published on 2 September 2026 and adopts WCAG 2.2, but the version cited in the Official Journal at the time of writing is v3.2.1. The lesson tells the reader to check the current citation. |
| “A native modal dialog traps Tab inside the dialog.” | Native `showModal()` makes page content inert and exposes a modal dialog, but with a single control, Tab may move to browser chrome before returning. The lesson describes that behavior and reserves the strict focus-cycle language for a custom focus trap. |

## 5. Verification evidence

| Check | Result |
|---|---|
| W3C Nu validator, 11 HTML files | 0 errors on all 11 files in the completed run. Validator info was limited to trailing slashes on void elements. A later re-check was rate-limited by Cloudflare after six files. |
| html-validate, final 11 HTML files | 0 errors using the recommended rules with style-only rules disabled. |
| External reference URLs | 87 unique URLs; 87/87 returned a 2xx HTTP response. |
| Structural and content verifier | PASS: 10 lessons, numbered sections, 7–13 references and 7–8 review questions per lesson, no duplicate IDs, all relative links resolve, no banned copy, no exclamation marks in prose, and every baseline demo script byte-identical to the baseline. |
| Inline script syntax | 5/5 script blocks passed `node --check`. |
| Contrast calculator vectors | 21.00:1 (black/white), 4.48:1 (`#777777`/white, fails 4.5), 4.54:1 (`#767676`/white, passes), demo default 15.80:1. |
| Chrome accessibility tree | Landmarks, toolbar name, button pressed states, form name/description/invalid state, tablist/tab/selected, modal dialog name and modal state, live-region attributes. |
| Chrome interaction | Roving tabindex and toggle state; live-region text updates; form summary focus and reset; tab switching and hidden panels; dialog open, background removal from the tree, Escape close, and focus return. |
| axe-core 4.10.2 | 0 violations across the 11 pages for tags `wcag2a`, `wcag2aa`, `wcag21aa`, and `wcag22aa`. |

## 6. Known gaps and unverified behaviour

- **Screen-reader speech was not observed.** The accessibility tree and live-region properties were inspected, but no NVDA, JAWS, VoiceOver, TalkBack, or Narrator session was run. The lessons distinguish “exposed in the tree” from “announced by a particular screen reader”.
- **Only Chrome was exercised.** Firefox and Safari differences, especially for native dialogs, `inert`, and live regions, are described but not executed.
- **Physical input and OS settings were not tested.** Touch target spacing, pinch zoom, forced-colours mode, reduced motion, screen magnification, and switch input were not exercised on a device.
- **The React and Next.js patterns were not executed.** Lesson 9 is sourced from the framework documentation; no application was built or run.
- **The practice set and interview banks are legacy.** Their counts are verified; their content is not rewritten to the lesson standard and may still contain promotional or exclamatory phrasing.
- **The project has no reference implementation.** `PROJECT.md` states acceptance checks but no candidate solution was run against them.
- **Legal applicability is not determined.** The dates and references in lesson 10 were checked against the cited sources, but whether a product falls within a law is a legal question.

## 7. Conclusion

The module’s ten lessons and index now meet the documentation structure and voice requirements: numbered sections, neutral instructional prose, defined terms, explicit failure modes, authoritative references, and 7–8 review questions per lesson. The common myths listed above were corrected rather than repeated.

No claim of complete WCAG 2.2 coverage, complete APG coverage, or conformance certification is made. The verified scope is the set of mechanisms named in each lesson and the evidence recorded in this document. The unverified items in section 6 are the work required to make a stronger claim.
