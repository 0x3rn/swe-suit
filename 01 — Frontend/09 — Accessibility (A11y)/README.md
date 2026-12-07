# 09 — Accessibility (A11y)

Documentation-grade lesson set for web accessibility: WCAG 2.2, the accessibility tree, keyboard and focus management, WAI-ARIA, visual accessibility, forms, media, APG widget patterns, framework integration, and testing. The module is part of the Frontend track and is written for learners who already know HTML, CSS, and basic JavaScript.

This README records what the module covers, what it deliberately does not cover, and the verification performed for the December 2026 documentation pass.

## Scope

The module teaches the parts of web accessibility that most often determine whether an interface can be used: the standards model, semantic exposure, keyboard operation, ARIA, contrast and zoom, forms, media and pointer input, common widget patterns, client-side application behaviour, and a testing process.

It is scoped to web content and web applications. It is not a complete WCAG implementation guide, an APG catalogue, a legal opinion, or a certification. The lessons state where a claim is a simplification and link to the authoritative source.

## Files

```
index.html                         Module overview, lesson table, project brief, coverage
01 — Core Lessons/
  1. foundationsPourAndWcag22.html
  2. accessibilityTreeSemanticsAndLandmarks.html
  3. keyboardNavigationAndFocusManagement.html
  4. ariaRulesRolesStatesAndLiveRegions.html
  5. colorContrastTypographyAndZoom.html
  6. accessibleFormsErrorsAndAuth.html
  7. mediaImagesMotionAndTouchTargets.html
  8. apgWidgetPatternsLive.html
  9. spaReactNextjsAccessibility.html
  10. testingAuditingAndCompliance.html
  a11y-styles.css                 Shared stylesheet for the module
02 — Practice & Challenges/
  interactive-a11y-challenges.html  Existing practice set: quiz, bug hunt, contrast checker
03 — Interview Prep/
  1. A11yInterviewBasic.js          Existing bank, 100 entries
  2. A11yInterviewAdvanced.js       Existing bank, 100 entries
README.md
AUDIT.md
PROJECT.md
```

## How to use

1. Open `index.html` and read the lessons in order. Each lesson is a standalone HTML file.
2. Run the demonstration on lessons 3, 4, 5, 6, and 8. The demonstrations are keyboard-operable and require no build step.
3. Answer the review questions at the end of each lesson before consulting the interview banks.
4. Use the practice set for retrieval practice: a 20-question quiz, a 10-level bug hunt, and a contrast and markup checker.
5. Build the consolidation project described in `PROJECT.md` and check it against the acceptance criteria.

The lesson pages and the practice set run from the local file system. No server, package manager, or network connection is required.

## Coverage

Status values are **Covered**, **Partial**, **Existing asset**, and **Out of scope**. "Covered" means the lesson teaches the mechanism and its main failure modes, not every clause of the source document.

| Area | Where | Status | Note |
|---|---|---|---|
| WCAG 2.2 principles, conformance levels, the 2023 additions, removed 4.1.1 | Lesson 1 | Covered | All 86 success criteria are not taught individually. |
| Accessibility tree, role/name/state/value, name computation, landmarks, headings, skip links | Lesson 2 | Covered | Platform API internals are summarised; browser variation is stated. |
| Keyboard operation, `tabindex`, focus visibility, dialog focus, roving tabindex, obscured focus | Lesson 3 | Covered | Grid and tree keyboard models are not covered. |
| WAI-ARIA roles, states, properties, hiding, live regions, the discontinued “rules of ARIA” | Lesson 4 | Covered | The 80+ roles are not enumerated; the lesson teaches the model and common states. |
| Contrast formula and thresholds, use of colour, text spacing, 200% zoom, reflow, forced colours | Lesson 5 | Covered | Colour science beyond sRGB and WCAG is out of scope. |
| Forms, labels, grouping, autocomplete, validation, error summaries, accessible authentication, redundant entry | Lesson 6 | Covered | Server-side validation is described, not implemented. |
| Images, audio, video, motion, target size, dragging and pointer gestures | Lesson 7 | Covered | Media production workflow is out of scope. |
| APG tabs, modal dialog, accordion, combobox, menu button | Lesson 8 | Partial | Other APG patterns, including grid, treegrid, carousel, and date picker, are out of scope. |
| SPA, React, Next.js accessibility | Lesson 9 | Partial | Patterns are described and sourced; no running React or Next.js application is included. |
| Testing, auditing, WCAG-EM, VPAT/ACR, legal landscape | Lesson 10 | Partial | The legal summary is not legal advice; screen-reader testing cannot be executed from a static page. |
| Practice quiz, bug hunt, contrast checker | `02 — Practice & Challenges/` | Existing asset | Not rewritten in this pass and not audited to the lesson standard. |
| 200 interview questions | `03 — Interview Prep/` | Existing asset | Not rewritten in this pass; counts verified, content not audited. |
| Capstone starter files | — | Out of scope | `PROJECT.md` provides the brief, acceptance criteria, and rubric, not a scaffold. |
| WCAG 3, ARIA 1.3 | — | Out of scope | WCAG 3 is a draft; ARIA 1.3 is in development. |
| Native mobile apps, PDF, office documents | — | Out of scope | The module is scoped to web content. |
| Legal advice or a jurisdiction-specific determination | — | Out of scope | Lesson 10 summarises instruments and tells the reader to confirm the applicable version. |
| Automated conformance certification | — | Out of scope | Automated tools check a subset and are treated as filters, not certificates. |

## Verification performed

The following checks were run on 7 December 2026 from the module directory and a temporary test directory. No platform build, platform test suite, or `build-content-index.mjs` run was performed.

| Check | Command or method | Result |
|---|---|---|
| Structure, numbering, references, review-question counts, banned copy, duplicate IDs, internal links, script and demo-ID preservation | `node %TEMP%\a11y-verify.mjs` | PASS. 10 lessons; 7–13 references and 7–8 review questions per lesson; no duplicate IDs; every baseline demo ID present; every inline demo script byte-identical to the baseline; all relative links resolve. |
| W3C HTML conformance | POST each of the 11 HTML files to `https://validator.w3.org/nu/?out=json` | 0 errors on all 11 files in the completed run. A later re-check was rate-limited by Cloudflare after six files; the final exact files were re-checked with html-validate and returned 0 errors. |
| Independent HTML validation | `html-validate` recommended rules, with style-only rules disabled | 0 errors on the final 11 HTML files. |
| External references | 87 unique `https://` links fetched from the lesson and index references | 87/87 returned a 2xx HTTP response. |
| Inline script syntax | Extract 5 inline script blocks; `node --check` each | 5/5 syntax OK. |
| Contrast formula and demo colours | Reimplement the lesson's WCAG relative-luminance function; compare known pairs | Black on white 21.00:1; `#777` on white 4.48:1 (fails 4.5); `#767676` on white 4.54:1 (passes); demo default 15.80:1; new error text 7.90:1; new success text 6.78:1. |
| Headless browser behaviour and accessibility tree | Chrome 158 headless, CDP; navigate the lesson demos, interact, inspect `Accessibility.getFullAXTree` | Lesson 2 exposes banner, main, and navigation named “Breadcrumb”. Lesson 3 toolbar is named “Text formatting”; roving tabindex moves from `[0,-1,-1,-1]` to `[-1,0,-1,-1]` on ArrowRight; Tab leaves the toolbar for the next page element. Lesson 4 exposes `status` with `live=polite`, `atomic=true` and `alert` with `live=assertive`, `atomic=true`. Lesson 5 returns 21.00:1 and 4.48:1 for the tested pairs. Lesson 6 exposes the textbox as “Email address (required)” with the hint and error in its description and `invalid=true` after a failed submit; the summary receives focus and links to `#aEmail`; a valid submit resets the state. Lesson 8 exposes the tablist and selected tabs, the dialog as “Native Modal Dialog” with `modal=true`, removes the background tabs from the tree while modal, and returns focus to the opener after Escape. |
| Automated rule engine | axe-core 4.10.2, tags `wcag2a`, `wcag2aa`, `wcag21aa`, `wcag22aa`, on all 11 HTML files | 0 violations across 11 pages in that rule set. This is a rule-engine result, not a conformance claim. |

## Not verified

- **Screen-reader announcements.** NVDA, JAWS, VoiceOver, TalkBack, and Narrator were not available in this environment. The accessibility tree and live-region properties were inspected, but actual speech output, verbosity settings, and announcement timing were not tested.
- **Assistive-technology and browser matrix.** Only headless Chrome 158 was exercised. The lessons describe Firefox, Safari, and mobile combinations; those combinations were not executed.
- **Touch, magnification, and operating-system settings.** Target-size, pinch-zoom, forced-colours, reduced-motion, and screen-magnifier behaviour were not tested on a physical device or with a screen magnifier.
- **Legal applicability.** The dates and references in lesson 10 were checked against the cited official or primary sources, but whether a specific product is in scope is a legal question. The lesson does not provide legal advice.
- **The practice set and interview banks.** Their question counts were checked (20 quiz questions, 10 bug levels, 100 + 100 interview entries), but their content was not rewritten or audited against this standard.
- **The consolidation project.** No starter files or reference implementation exist, so the acceptance criteria in `PROJECT.md` have not been run against a candidate solution.

## Sources checked

The lessons cite the relevant source for each major claim. The main documents checked for this pass were:

- [WCAG 2.2](https://www.w3.org/TR/WCAG22/) and [What’s New in WCAG 2.2](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/)
- [WAI-ARIA 1.2](https://www.w3.org/TR/wai-aria-1.2/) and [ARIA in HTML](https://www.w3.org/TR/html-aria/)
- [ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/), including the tabs, dialog, accordion, combobox, and menu button patterns
- [Accessible Name and Description Computation 1.2](https://www.w3.org/TR/accname-1.2/) and [HTML-AAM 1.0](https://www.w3.org/TR/html-aam-1.0/)
- [Using ARIA, Discontinued Draft, 24 February 2026](https://www.w3.org/TR/using-aria/)
- [WCAG-EM 1.0](https://www.w3.org/TR/WCAG-EM/) and [WAI evaluation resources](https://www.w3.org/WAI/test-evaluate/)
- [Next.js accessibility documentation](https://nextjs.org/docs/architecture/accessibility) and [React `useId`](https://react.dev/reference/react/useId)
- [ADA Title II web rule](https://www.ada.gov/resources/small-entity-compliance-guide/), [Section 508](https://www.access-board.gov/ict/), [EN 301 549 v4.1.1 update](https://accessible-eu-centre.ec.europa.eu/content-corner/news/european-accessibility-standard-en-301-549-has-been-updated-2026-09-07_en), and [Directive (EU) 2019/882](https://eur-lex.europa.eu/eli/dir/2019/882/oj)

See `AUDIT.md` for the claim-by-claim status and the list of common misconceptions corrected in this pass.
