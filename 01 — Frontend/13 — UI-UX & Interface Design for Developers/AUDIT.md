# Audit record — UI-UX and interface design for developers

Audit date: 7 December 2026.

Scope: the ten lessons in `01 — Core Lessons/`, `index.html`, `README.md`, and `PROJECT.md`. The supporting files in `02 — Practice & Challenges/` and `03 — Interview Prep/` were not rewritten and are not covered by this audit. No file under `_PLATFORM` was edited, and the platform content-index generator, application build, and platform test suite were not run.

This is a scoped audit. It records what was checked and what remains unverified. It is not a WCAG conformance audit, a usability study, or a legal review.

## 1. Structural and voice checks

| Check | Method | Result |
| :--- | :--- | :--- |
| Ten lesson files present and linked from the index | Python parser (`lxml.html`) over the module files | Pass |
| Numbered `h2` sections and numbered `h3` subsections in every lesson | Parser regex on rendered heading text | Pass |
| Failure-modes section in every lesson | Parser search for a section heading containing "Failure modes" or "edge cases" | Pass, 10 of 10 |
| References section with at least six HTTPS links, `target="_blank"`, and `rel="noopener noreferrer"` | Parser over each References section | Pass; each lesson has 9 or 10 references |
| Six to eight review questions per lesson | Parser count of `ol > li` in the review section | Pass; every lesson has 8 |
| Demonstration identifiers preserved | Manifest of original IDs checked against the rewritten DOM | Pass, 10 of 10 |
| Inline demonstration scripts present | Parser and headless-browser execution | Pass, 10 of 10 |
| No exclamation marks in visible lesson or index text | Parser text extraction excluding code, pre, script, and style | Pass |
| No "let's", welcome copy, or banned marketing adjectives in the lessons and index | Parser text scan for the standard's banned list | Pass |
| No second-person address in lesson narrative before the review questions | Parser scan; references and quoted source titles excluded | Pass after rewording three examples |
| Local relative links resolve | Resolve every `href` against the file system | Pass |
| Index links all ten lessons | String and parser check | Pass |

The structural script is a temporary verification tool and is not part of the module. Its checks are described in `README.md` so they can be repeated manually.

## 2. Browser interaction checks

The ten demonstrations were executed in headless Chrome through the DevTools Protocol at a local `file://` URL. Each test also listened for uncaught exceptions and console errors. All ten passed.

| Lesson | Interaction tested | Result |
| :--- | :--- | :--- |
| 1 | Enable the squint blur and read the computed filter | Pass |
| 2 | Move both range controls and read the card padding, gap, and labels | Pass |
| 3 | Change measure to 80ch and line height to 1.8; read the sample styles | Pass |
| 4 | Activate light, pure-black, and elevated-dark modes; read stage colors and note | Pass; transitions require a short wait because the stage animates |
| 5 | Trigger save, wait for success, trigger failure, wait for error | Pass; loading, success, and error strings and disabled state verified |
| 6 | Toggle numeric alignment off and on; read alignment and numeric variant | Pass |
| 7 | Select onboarding and rename tasks; read recommendations | Pass |
| 8 | Run three-choice and twelve-choice trials; activate the target | Pass; target count and result labels verified |
| 9 | Run both transitions, read duration and end state, then enable reduced motion | Pass |
| 10 | Check all ten boxes and read the score | Pass; 10 / 10 and the revised caveat text verified |

These checks prove that the scripts run and that the DOM state changes as described. They do not prove visual quality, contrast, focus-ring visibility, or assistive-technology output.

## 3. External reference checks

Ninety-one unique external URLs are cited across the lessons, index, README, and PROJECT. An automated HTTP check returned 200 for 61. The remaining 30 were:

- 29 W3C URLs that returned HTTP 403 to the automated client (bot protection). The specific W3C pages used for the lesson claims were fetched through the available page-fetch tool and returned 200, including WCAG 2.2 target size, text spacing, contrast, non-text contrast, reflow, target size enhanced, no keyboard trap, animation from interactions, and the WAI forms tutorial.
- 1 FTC report URL. The FTC blocks automated requests and returned an inconsistent 404/403 response. The URL used, `https://www.ftc.gov/reports/bringing-dark-patterns-light`, is the report page cited by multiple secondary sources; it could not be confirmed automatically from this environment. This is recorded as unverified.

No reference uses `http://`, a local file, or a placeholder URL. Every reference opens in a new tab with `rel="noopener noreferrer"`.

## 4. Claim corrections

The rewrite corrected or qualified the following claims. Each row states the previous problem and the treatment in the lesson.

| # | Topic | Previous claim | Treatment |
| :--- | :--- | :--- | :--- |
| 1 | Scanning | Users scan a page "in 2 seconds" | Removed. The lesson states that no fixed time describes comprehension for all pages. |
| 2 | Scanning | F-pattern and Z-pattern presented as reliable patterns | F-pattern described as an observation from text-heavy eye-tracking studies; Z-pattern identified as a design heuristic without equivalent evidence. |
| 3 | Gestalt | "The 6 Gestalt principles every developer uses" | Reclassified as tendencies, not laws; common region identified as a later addition; no universal list or pixel values. |
| 4 | Spacing | 4/8 px and twelve-column grids presented as rules | Reclassified as conventions; Material's 8 dp grid and the divisibility of 12 are cited; alternatives are allowed. |
| 5 | Proximity | Fixed 6 px label gap and 24 px field gap | Replaced with the relationship "inner space < outer space"; exact values are design decisions. |
| 6 | Typography | 45–75 characters presented as a universal measure | Marked as guidance; Bringhurst's range noted alongside Butterick's 45–90; `ch` described as an approximation. |
| 7 | Typography | 16 px presented as a minimum; 1.5 line height implied as a requirement | 16 px is a common default and practical baseline, not a WCAG minimum; WCAG 1.4.12 requires robustness under user spacing overrides, not author-set 1.5. |
| 8 | Color | 60-30-10 presented as a UI rule | Reclassified as an interior and graphic-design heuristic, not a measured interface requirement. |
| 9 | Contrast | Ratios stated without the large-text and non-text distinctions | Now separates 4.5:1 text, 3:1 large text (18 pt or 14 pt bold), 3:1 non-text, and the inactive-control exception; notes that ratios are not rounded. |
| 10 | Tokens | DTCG color values shown as bare hex strings; described as a W3C standard | Updated to the 2025.10 color object (`colorSpace`, `components`, optional `hex`); described as a Final Community Group Report, not a W3C Recommendation. |
| 11 | Dark mode | Pure black and pure white declared universally wrong | Replaced with a trade-off: maximum contrast and reported halation versus user preference and OLED behavior; test rather than prohibit. |
| 12 | Targets | 44 px presented as the WCAG requirement | WCAG 2.5.8 AA is 24 × 24 CSS px with five exceptions; 2.5.5 AAA is 44 × 44; Apple 44 pt and Material 48 dp are platform guidance. |
| 13 | States | "All 8 UI states" presented as exhaustive | Treated as a checklist; selected, read-only, indeterminate, and dragged states are noted as additional. |
| 14 | Forms and tables | "95% of real software work" is forms and tables | Removed. The lesson states the scope without an unsupported percentage. |
| 15 | Forms | Single-column layout described as "proven faster" | Softened to a common recommendation; coupled-field exceptions and the limits of the evidence are stated. |
| 16 | UX laws | Nine items presented uniformly as "time-tested laws" | Classified as formal models, empirical findings, and design heuristics; each entry states its status. |
| 17 | Memory | "Working memory holds 5–7 chunks" | Corrected: Miller reported 7 ± 2; Cowan estimated about 4 chunks; neither is a menu-item cap. |
| 18 | Response time | Doherty threshold presented as a universal 400 ms target | Contextualized to the 1982 IBM Systems Journal study of transaction systems; described as guidance, not a perceptual constant. |
| 19 | Usability testing | Five users "prove" 85% of problems are found | Explained as a model estimate with assumptions (`L` = 31%, independent problems, representative users); iterative rounds recommended. |
| 20 | Motion | "Always animate only transform and opacity" | Qualified: these are generally cheaper and often composited, but behavior depends on the browser and context; layout-triggering properties require measurement. |
| 21 | Motion | 150–250 ms presented as a standard | Marked as typical design-system ranges and guidance, not a specification. |
| 22 | Dark patterns | "Increasingly illegal" without scope | Separated deceptive design from legality; cites DSA Article 25 and the FTC Act, and states that jurisdiction and conduct matter. |
| 23 | Modal | Native dialog focus restoration implied as automatic in all cases | Qualified: verify native behavior; custom dialogs must restore focus explicitly. |
| 24 | Figma | Auto Layout mapped to flexbox without qualification | Added the grid alternative, `min-width: 0`, fit-content caveats, and the difference between a frame measurement and a behavioral specification. |

## 5. Percentages and numbers retained

Numbers were retained only when the lesson states their source or context:

- WCAG contrast ratios (4.5:1, 3:1) and target sizes (24 px, 44 px).
- Large-text definitions (18 pt, 14 pt bold, approximately 24 px and 18.66 px).
- Reflow (320 CSS px, 256 CSS px) and resize (200%) thresholds.
- Spacing and type examples, explicitly labeled as examples.
- Miller's 7 ± 2 and Cowan's approximately 4 chunks, with the distinction stated.
- Doherty's approximately 400 ms, with the original study context.
- Nielsen's `L` = 31% and approximately 85% with five users, with the model assumptions.
- Design-system duration ranges, explicitly labeled as guidance.
- 60-30-10, explicitly labeled as a heuristic.

No percentage is presented as a measured outcome of an interface change.

## 6. Known limitations and unverified items

| Item | Status |
| :--- | :--- |
| Visual rendering, layout at intermediate widths, and screenshots | Not verified beyond scripted DOM behavior. The pages were parsed and the demonstrations were executed in headless Chrome; no visual screenshot review was performed. |
| Contrast ratios of the demonstration palettes | Not measured in this audit. The lessons state that the demonstrations are illustrations and that a contrast tool is required. |
| Focus-ring visibility, keyboard traversal order, and screen-reader output | Not tested with a keyboard-only session or a screen reader. The lessons cite the relevant criteria and state the limitation. |
| FTC report URL | Could not be confirmed automatically because the FTC blocks automated requests; recorded as unverified. |
| W3C URLs other than the specifically fetched pages | Returned 403 to the automated client; the path structure is standard and the fetched pages returned 200. Not every one of the 29 was fetched individually. |
| `02 — Practice & Challenges/` consistency with the rewritten lessons | Not checked. The file was not rewritten and contains older wording and at least one "effortless" usage. The module overview states that the lessons are authoritative where they disagree. |
| `03 — Interview Prep/` consistency with the rewritten lessons | Not checked. The banks predate this pass. |
| The README coverage matrix | Scoped to the named sources; it is not a line-by-line mapping of every source section. |
| Legal accuracy of the DSA and FTC discussion | General context only, not legal advice. Jurisdiction-specific review is out of scope. |

## 7. Platform boundary

- No file under `_PLATFORM` was created, modified, or deleted.
- `_PLATFORM/scripts/build-content-index.mjs` was not run.
- The platform application build and test suite were not run.
- No source file outside the module directory was edited.

## 8. Files changed

- `01 — Core Lessons/1. visualHierarchyAndGestaltPrinciples.html` through `10. figmaHandoffCritiqueAndDevUxWorkflow.html` — all ten lessons rewritten.
- `index.html` — rewritten module overview; all lesson, practice, interview, and project links retained.
- `README.md` — rewritten with scope, baseline, coverage matrix, gaps, and verification notes.
- `AUDIT.md` — this record.
- `PROJECT.md` — added with a scoped capstone, executable browser checks, acceptance criteria, and rubric.
- `01 — Core Lessons/uiux-styles.css` — unchanged.
- `02 — Practice & Challenges/interactive-uiux-challenges.html` — unchanged.
- `03 — Interview Prep/1. UIUXInterviewBasic.js` and `2. UIUXInterviewAdvanced.js` — unchanged.

## 9. Audit conclusion

The documentation-standard pass is complete for the ten lessons, the index, and the support documents. Structural, voice, local-link, identifier, and demonstration-behavior checks pass. The module is not certified for accessibility conformance, visual quality, or legal compliance; those remain scoped limitations rather than completed work.
