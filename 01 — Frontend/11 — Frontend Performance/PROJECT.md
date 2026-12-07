# Project brief — Frontend Performance module

## Context

This module is part of the Frontend track curriculum. The lessons previously mixed tutorial narration, marketing language, unsupported benchmark claims, and an incomplete structure. The task was to bring the module to the documentation standard used by the rebuilt modules: numbered sections, neutral voice, precise claims, authoritative references, review questions, and an honest statement of coverage.

## Objective

Rewrite the module overview and the ten core lessons so that each lesson is a standalone, documentation-grade explanation of one performance topic, and record the module's actual coverage, verification, and gaps.

## Deliverables

- `index.html` — module overview with purpose, prerequisites, learning outcomes, lesson table, supporting assets, a consolidation exercise, a coverage table, and out-of-scope notes.
- `01 — Core Lessons/1. …html` through `10. …html` — ten lessons in the standard format.
- `README.md` — scope, status, contents, how to use, coverage sources, verification commands, known gaps.
- `AUDIT.md` — structure, voice, coverage, claim, and link audit with a gaps table.
- `PROJECT.md` — this brief, acceptance criteria, verification procedure, and rubric.
- `verify-content.mjs` — a reproducible local verifier for structure, voice, preserved demonstrations, local links, and optional external reference reachability.
- `01 — Core Lessons/perf-styles.css` — shared style sheet; layout, components, and variables preserved, with the link colour aligned to the theme accent and a `pre code` colour rule for readability.

## Constraints

- Work only inside this module directory.
- Do not edit `_PLATFORM`, and do not run the platform content-index script or the platform application build and tests.
- Preserve the shared style sheet's layout, components, and variables. Small corrections for legibility, such as code-block colour, button label contrast, and link colour, are allowed and must be recorded.
- Preserve the inline scripts, the demonstration element identifiers, the lesson links, and the previous/next navigation.
- Use current, sourced thresholds and definitions. Do not introduce benchmark numbers that depend on a specific device, network, or codebase.
- State coverage as scoped. Do not claim full coverage of web performance.

## Acceptance criteria

| ID | Criterion | Evidence | Applies to |
|---|---|---|---|
| AC-1 | Every lesson has six or more numbered sections, a failure-modes section, at least five references, and six to eight review questions. | `node verify-content.mjs` passes for the overview and all ten lessons. | Lessons 1–10 |
| AC-2 | Lesson prose contains no exclamation marks, no first-person hortative phrasing, and none of the banned marketing adjectives. | The verifier checks prose with code and preformatted blocks excluded. | Lessons 1–10 and index |
| AC-3 | The original demonstration identifiers, inline scripts, and navigation links are preserved, and the demonstrations still behave correctly at their boundaries. | The verifier checks the identifiers, compiles each inline script, and executes the three demos against a DOM stub with boundary and invalid-input cases. | Lessons 1, 3, 4 |
| AC-4 | Every external reference URL is reachable. | `node verify-content.mjs --links` reports every URL as 2xx or 3xx after redirects. | Lessons 1–10 |
| AC-5 | The module overview links to all ten lessons, the practice file, and both interview banks. | The verifier counts ten distinct lesson links and checks the practice and interview paths; local links must resolve. | `index.html` |
| AC-6 | Each major claim is traceable to an authoritative source, and the current Core Web Vitals thresholds and metric rules are stated correctly. | The claim table in `AUDIT.md` lists the value, the source, and the audit date; the verifier's demo tests assert the threshold boundaries. | Lessons 1–10 |
| AC-7 | The pass modifies only files inside this module and does not touch `_PLATFORM`. | `git status --porcelain` shows changes only under this module, and no platform script was invoked. | Module |
| AC-8 | README, AUDIT, and PROJECT are present and describe the module honestly, including unverified areas and deferred work. | Manual review of the three files; they name the practice and interview assets as outside the pass, the missing capstone, and the absence of a browser check. | Documentation |

## Verification procedure

From this directory:

```
node verify-content.mjs
node verify-content.mjs --links
```

The first command covers AC-1 through AC-3 and AC-5. The second adds AC-4. AC-6 is covered by the claim table in `AUDIT.md` and by the boundary tests inside the verifier. AC-7 is checked with `git status` and by confirming that no `_PLATFORM` file appears in the diff. AC-8 is a manual review.

Result on 2026-12-07: the overview and all ten lessons passed, and 75 of 75 external references were reachable.

## Rubric

| Criterion | Weight | Lesson that teaches the evidence |
|---|---|---|
| AC-1 structure | Required | All lessons demonstrate the target structure. |
| AC-2 voice | Required | All lessons. |
| AC-3 preserved demonstrations | Required | Lessons 1 (thresholds), 3 (subparts), 4 (blocking and yielding). |
| AC-4 references | Required | All lessons; each reference list is checked. |
| AC-5 overview links | Required | `index.html`. |
| AC-6 claim accuracy | Required | Lesson 1 (metrics and thresholds), lesson 3 (subparts), lesson 5 (CLS), lesson 9 (caching and bfcache), lesson 10 (budgets). |
| AC-7 scope | Required | Module boundary; no lesson content depends on it. |
| AC-8 documentation | Required | README, AUDIT, and this brief. |

A criterion is either met or not met. There is no partial credit for a failing structural check, a broken link, or a demonstration that no longer runs.

## Definition of done

The module is done for this pass when:

1. The verifier passes with and without `--links`.
2. The diff contains no change outside the module.
3. The README, AUDIT, and PROJECT agree with each other and with the verifier output.
4. The three demonstrations have been checked in a browser for layout and initial output, and by hand for keyboard focus and interaction. The headless pass on 2026-12-07 covered layout and initial output; focus and interaction remain a manual check and are recorded as an open item in `AUDIT.md`.

## Deferred work

- Rewriting the practice quiz, bug hunt, telemetry inspector, and interview banks to the same standard.
- Adding a runnable capstone with starter files and executable acceptance tests.
- Running the platform content-index rebuild and the platform verification after the module is merged.
- A browser and accessibility pass over the lesson pages.
