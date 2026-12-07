# UI-UX and interface design for developers

A ten-lesson, browser-native module on interface design for engineers. The material covers visual hierarchy, spacing and layout, typography, color and design tokens, component states, forms and data display, navigation, UX models, responsive motion, and design handoff. Every lesson is a standalone HTML page with numbered sections, a demonstration, failure modes, references, and review questions.

The module is documentation-grade rather than tutorial narration. It distinguishes normative requirements (WCAG success criteria, platform guidance, specification rules) from design conventions (spacing scales, type ratios, control counts, duration ranges). Unsupported statistics and overgeneralized "laws" were removed or qualified.

## Scope

This module teaches the interface decisions a frontend developer makes in code: hierarchy, grouping, spacing, type, color, states, forms, tables, navigation, responsive behavior, motion, and handoff. It assumes HTML, CSS, and enough JavaScript to read the demonstrations. It does not teach visual brand identity, illustration, full user-research programmes, native platform development, or legal compliance advice.

## Files

```
index.html                     Module overview: purpose, prerequisites, outcomes,
                               lesson table, practice, project, coverage, scope.
01 — Core Lessons/             10 standalone lessons and the shared style sheet.
  1. visualHierarchyAndGestaltPrinciples.html
  2. layoutGridsSpacingAndRhythm.html
  3. typographyScaleReadabilityAndCopy.html
  4. colorSystemsTokensAndDarkMode.html
  5. interactiveComponentsAndStates.html
  6. formsTablesCardsAndDashboards.html
  7. navigationInformationArchitectureAndFlows.html
  8. lawsOfUxAndCognitiveLoad.html
  9. responsiveDesignMotionAndMicrointeractions.html
  10. figmaHandoffCritiqueAndDevUxWorkflow.html
  uiux-styles.css
02 — Practice & Challenges/    Existing 20-question quiz, 10-level flaw exercise,
                               and refactoring lab. Not rewritten in this pass.
03 — Interview Prep/           Existing 200-question banks. Not rewritten in this pass.
PROJECT.md                     Scoped capstone with acceptance criteria and rubric.
README.md                      This file.
AUDIT.md                       Scoped audit record and known limitations.
```

## How to use

Open `index.html` in a current browser. No install, server, or build step is required. The lessons load `01 — Core Lessons/uiux-styles.css` with a relative path, so the module directory must remain intact. Each lesson's demonstration runs inline and has no external dependency.

Suggested order: read the lesson, run the demonstration, answer the review questions without notes, then use the matching section of the practice file. The lessons are sequential; later lessons assume the vocabulary of earlier ones.

## Documentation baseline checked

The content was checked against the following sources. "Living" means the source is updated continuously and the checked date identifies the state used.

| Source | Version or state | URL |
| :--- | :--- | :--- |
| Web Content Accessibility Guidelines | WCAG 2.2, W3C Recommendation (5 October 2023) | https://www.w3.org/TR/WCAG22/ |
| WCAG 2.2 Understanding documents | Living, checked 7 December 2026 | https://www.w3.org/WAI/WCAG22/Understanding/ |
| W3C WAI tutorials (forms, tables) | Living | https://www.w3.org/WAI/tutorials/ |
| WAI-ARIA Authoring Practices | Living, dialog pattern checked | https://www.w3.org/WAI/ARIA/apg/ |
| MDN Web Docs: CSS and accessibility | Living | https://developer.mozilla.org/en-US/docs/Web/CSS |
| Design Tokens Format Module | 2025.10, Final Community Group Report (28 October 2025) | https://www.designtokens.org/TR/2025.10/format/ |
| Material Design 3 | Living | https://m3.material.io/ |
| Apple Human Interface Guidelines | Living | https://developer.apple.com/design/human-interface-guidelines/ |
| Nielsen Norman Group articles | Living | https://www.nngroup.com/articles/ |
| Laws of UX (Jon Yablonski) | Living reference | https://lawsofux.com/ |
| Figma Help Center (Auto Layout, variables, variants, Dev Mode) | Living | https://help.figma.com/ |
| Federal Trade Commission dark-pattern materials | 2022 report, *Bringing Dark Patterns to Light* | https://www.ftc.gov/reports/bringing-dark-patterns-light |
| Regulation (EU) 2022/2065 (Digital Services Act) | In force | https://eur-lex.europa.eu/eli/reg/2022/2065/oj |

## Coverage matrix

Coverage is scoped to the module title. A lesson covers the concept named in the row; it does not claim to cover every subsection of the source.

| Source area | Covered in | Notes |
| :--- | :--- | :--- |
| Visual hierarchy; use of color; meaningful sequence; focus order | Lesson 1 | Hierarchy levers, grouping, scanning-pattern limits, truthfulness of the squint test. |
| Proximity; layout grids; reflow; text spacing; resize text | Lesson 2 | Spacing scales, inner/outer space, 12-column grid, container queries, concentric radii, WCAG 1.4.10/1.4.12/1.4.4. |
| Type scales; line height; measure; numerals; labels and errors | Lesson 3 | Relative units, `clamp()`, tabular figures, validation timing, WCAG 3.3.1/3.3.3. |
| Contrast; non-text contrast; use of color; design tokens; dark theme | Lesson 4 | 4.5:1, 3:1, DTCG 2025.10 format, token tiers, `prefers-color-scheme`, dark surfaces. |
| Target size; focus visible; focus not obscured; keyboard; states | Lesson 5 | 24 px AA and 44 px AAA targets, Apple 44 pt and Material 48 dp guidance, eight-state model as a heuristic. |
| Forms; errors; labels; input purpose; tables; reflow | Lesson 6 | Form structure, validation, semantic tables, numeric alignment, responsive strategies, dashboard context. |
| Navigation; IA; dialogs; focus management; history | Lesson 7 | Navigation shells, progressive disclosure, modal/drawer/page/inline choice, ARIA dialog pattern. |
| Hick, Fitts, Jakob, Miller/Cowan, Doherty, peak-end, Tesler; cognitive load | Lesson 8 | Model-versus-heuristic classification; working-memory correction; limits of the five-user and 400 ms claims. |
| Responsive layout; container queries; motion; reduced motion; loading | Lesson 9 | Content-driven breakpoints, reflow, transform/opacity performance, WCAG 2.3.3/2.2.2, skeletons. |
| Figma handoff; usability testing; critique; deceptive patterns | Lesson 10 | Auto Layout mapping, token ownership, five-user model assumptions, DSA Article 25 and FTC context. |

## Known gaps and decisions

The following gaps are deliberate and recorded so the module does not claim complete coverage.

| Gap | Decision |
| :--- | :--- |
| The 20-question quiz, the 10-level flaw exercise, and the 200 interview questions predate this rewrite. | Defer. They remain usable, but their wording and claims may not match the lessons. The lesson text is authoritative where they disagree. |
| No permanent automated browser test is committed to the module. | The ten demonstrations were executed in headless Chrome through a temporary DevTools script and all passed; the script was removed after verification. A permanent test runner is not included. |
| No screen-reader, switch-access, or disabled-user testing. | Out of scope for a documentation module. The lessons state this limitation and point to the relevant criteria. |
| No full WCAG conformance audit, legal advice, or jurisdiction-specific compliance review. | Out of scope. Lesson 10 explains the legal context and recommends professional review. |
| No exhaustive coverage of every design system, platform convention, or UX research method. | Out of scope by the module title. The overview lists the covered source areas. |
| RTL, localization, and language-specific typography receive only brief mention. | Defer to a dedicated internationalization module. |
| The lessons do not validate every cited URL on every run; reference links were checked during the rewrite. | Living sources can change. The URL and the checked date are recorded above. |

## Verification performed during the rewrite

- **Structure:** every lesson contains numbered `h2` sections, at least one `h3` subsection, a failure-modes section, a references section with at least six authoritative HTTPS links that open in a new tab, and six to eight review questions.
- **Voice:** the lessons were scanned for exclamation marks, "let's", banned marketing adjectives, and second-person address outside the review questions.
- **Identifiers and scripts:** all original demonstration element identifiers and inline scripts were retained; changed script text was limited to output strings.
- **Demonstrations:** all ten were executed in headless Chrome through a temporary DevTools script. Each interaction produced the expected DOM state and reported no console errors. The script was removed after verification; the checks are recorded in `AUDIT.md`.
- **Links:** every relative link in the module was resolved against the file system, and the reference URLs used for the major claims were fetched or checked against the publisher's page.
- **Claims:** the specific corrections are listed in `AUDIT.md`, including the DTCG color-value format, the WCAG target-size distinction, the Miller/Cowan working-memory correction, the five-user model assumptions, and the status of the 60-30-10 and 8 px rules as conventions.
- **Platform boundary:** no file under `_PLATFORM` was edited, and the platform content-index generator, application build, and platform test suite were not run.

## Limitations

The lessons are static HTML. The demonstrations model behavior with timers and inline state; they do not measure real users, real network latency, contrast ratios, or assistive-technology output. The module is a teaching reference, not a substitute for a design system, a usability study, or an accessibility audit.
