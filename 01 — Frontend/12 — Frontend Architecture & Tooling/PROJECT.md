# Project brief — Frontend Architecture and Tooling module

## Context

This module is part of the Frontend track curriculum. The lessons previously mixed tutorial narration, marketing language, unsupported performance multipliers, version claims that were already out of date, and an incomplete structure. The task was to bring the module to the documentation standard used by the rebuilt modules: numbered sections, neutral voice, precise and sourced claims, authoritative references, review questions, and an honest statement of coverage.

## Objective

Rewrite the module overview and the ten core lessons so that each lesson is a standalone, documentation-grade explanation of one architecture or tooling topic, and record the module's actual coverage, verification, and gaps.

## Deliverables

- `index.html` — module overview with purpose, prerequisites, learning outcomes, lesson table, supporting assets, a consolidation exercise, a coverage table, out-of-scope notes, and demonstration notes.
- `01 — Core Lessons/1. …html` through `10. …html` — ten lessons in the standard format, each with one preserved demonstration.
- `README.md` — scope, status, contents, how to use, coverage sources, verification commands, known gaps.
- `AUDIT.md` — structure, voice, coverage, claim, and link audit with a gaps table.
- `PROJECT.md` — this brief, acceptance criteria, verification procedure, and rubric.
- `verify-content.mjs` — a reproducible local verifier for structure, voice, preserved demonstrations, local links, and optional external reference reachability.
- `01 — Core Lessons/arch-styles.css` — shared style sheet; layout, components, and variables preserved.

## Constraints

- Work only inside this module directory.
- Do not edit `_PLATFORM`, and do not run the platform content-index script or the platform application build and tests.
- Preserve the shared style sheet's layout, components, and variables.
- Preserve the inline scripts, the demonstration element identifiers, the lesson links, and the previous/next navigation.
- Use current, sourced versions and definitions. Do not introduce benchmark numbers that depend on a specific device, network, or codebase; where a vendor benchmark is cited, label it as a vendor claim.
- State coverage as scoped. Do not claim full coverage of any tool.

## Acceptance criteria

| ID | Criterion | Evidence | Applies to |
|---|---|---|---|
| AC-1 | Every lesson has six or more numbered sections, a failure-modes section, at least five external references, and six to eight review questions. | `node verify-content.mjs` passes for the overview and all ten lessons. | Lessons 1–10 |
| AC-2 | Lesson prose contains no exclamation marks, no first-person hortative phrasing, and none of the banned marketing adjectives. | The verifier checks prose with code, preformatted text, and scripts excluded. | Lessons 1–10 and index |
| AC-3 | The original demonstration identifiers, inline scripts, and navigation links are preserved, and every demonstration still behaves correctly at its boundaries. | The verifier compiles each inline script and executes all ten demonstrations against a DOM stub with valid, invalid, boundary, and state-change cases. | Lessons 1–10 |
| AC-4 | Every external reference URL is reachable. | `node verify-content.mjs --links` reports every URL as 2xx or 3xx after redirects. | Lessons 1–10 |
| AC-5 | The module overview links to all ten lessons, the practice file, and both interview banks. | The verifier counts ten lesson links and checks the practice and interview paths; local links must resolve. | `index.html` |
| AC-6 | Each major claim is traceable to an authoritative source, and the version-sensitive claims are stated with the checked version or date. | The claim table in `AUDIT.md` lists the value, the source, and the audit date; the lessons cite the documentation for each major mechanism. | Lessons 1–10 |
| AC-7 | The pass modifies only files inside this module and does not touch `_PLATFORM`. | `git status --porcelain` shows changes only under this module, and no platform script was invoked. | Module |
| AC-8 | README, AUDIT, and PROJECT are present and describe the module honestly, including unverified areas and deferred work. | Manual review of the three files; they name the practice and interview assets as outside the pass, the missing capstone, and the limits of the browser check. | Documentation |
| AC-9 | The shared style sheet still loads and the lesson layout is inspectable in a browser. | Headless Chrome 158 renders the overview and all ten lessons at 1280 × 2600; every page uses `arch-styles.css` and the demonstrations show their initial output. | Module |

## Verification procedure

From this directory:

```text
node verify-content.mjs
node verify-content.mjs --links
```

The first command covers AC-1 through AC-3 and AC-5. The second adds AC-4. AC-6 is covered by the claim table in `AUDIT.md`. AC-7 is checked with `git status` and by confirming that no `_PLATFORM` file appears in the diff. AC-8 is a manual review. AC-9 is covered by the headless-browser screenshot pass recorded in `AUDIT.md`.

## Rubric

| Criterion | Weight | Lesson that teaches the evidence |
|---|---|---|
| AC-1 structure | Required | All lessons demonstrate the target structure. |
| AC-2 voice | Required | All lessons. |
| AC-3 preserved demonstrations | Required | Lessons 1–10, one demonstration each. |
| AC-4 references | Required | All lessons; each reference list is checked. |
| AC-5 overview links | Required | `index.html`. |
| AC-6 claim accuracy | Required | Lessons 1 (FSD), 3 (bundlers), 4 (package managers), 5 (ESLint), 6 (CSS), 7 (testing), 8 (microfrontends), 9 (configuration), 10 (observability). |
| AC-7 scope | Required | Module boundary; no lesson content depends on it. |
| AC-8 documentation | Required | README, AUDIT, and this brief. |
| AC-9 rendered layout | Required | The overview and all ten lessons. |

A criterion is either met or not met. There is no partial credit for a failing structural check, a broken local link, or a demonstration that no longer runs.

## Definition of done

The module is done for this pass when:

1. The verifier passes with and without `--links`.
2. The diff contains no change outside the module.
3. The README, AUDIT, and PROJECT agree with each other and with the verifier output.
4. The overview and lessons have been rendered in a browser and inspected for missing styles, broken layout, and initial demonstration output. Keyboard focus and screen-reader behavior remain a manual check and are recorded as open items.
5. No platform script, platform build, or platform test has been run.

## Deferred work

- Rewriting the practice quiz, architecture bug hunt, and two interview banks to the same standard.
- Adding a runnable capstone with starter files and executable acceptance tests.
- Running the platform content-index rebuild and the platform verification after the module is merged.
- A screen-reader and keyboard pass over the interactive demonstrations.
- A visual-regression baseline for the curriculum pages themselves.
