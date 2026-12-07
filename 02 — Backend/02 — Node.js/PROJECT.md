# Project brief — 02 — Node.js

## Context

This module is part of the Backend track curriculum. Its lessons previously used tutorial narration, marketing language, unverified numeric claims, and an incomplete structure: no references, no review questions, no failure-mode sections, and several claims that were technically wrong or dated (for example, a "single-threaded" runtime described without the libuv thread pool, TypeScript support described without its strip-only limits, and `node:sqlite` described as stable when it is a release candidate).

The task was to bring the module to the documentation standard used by the rebuilt modules: numbered sections, neutral voice, precise and sourced claims, authoritative references, review questions, and an honest statement of coverage.

## Objective

Rewrite the module overview and the ten core lessons so that each lesson is a standalone, documentation-grade explanation of one Node.js topic, and record the module's actual coverage, verification, and gaps in `README.md`, `AUDIT.md`, and this brief.

## Deliverables

- `index.html` — module overview with purpose, prerequisites, learning outcomes, lesson table, practice assets, a consolidation exercise with acceptance criteria, a coverage table, out-of-scope notes, and notes on the demonstrations.
- `01 — Core Lessons/1. …html` through `10. …html` — ten lessons in the standard format, each preserving its original demonstration identifiers and control behaviour.
- `README.md` — scope, status, contents, usage, verification commands and results, coverage sources, known gaps.
- `AUDIT.md` — structure, voice, claim, demonstration, link, preserved-asset, and gap audit.
- `PROJECT.md` — this brief, acceptance criteria, verification procedure, rubric, definition of done.
- `verify-content.mjs` — a reproducible local verifier for structure, voice, preserved identifiers, local links, inline-script syntax, demonstration behaviour, and optional external-reference reachability.
- `01 — Core Lessons/node-styles.css` — one additive `.skip-link` rule; all existing rules preserved.

## Constraints

- Work only inside this module directory.
- Do not edit `_PLATFORM`, and do not run the platform content-index rebuild, the platform `verify` command, or the platform application build and tests.
- Preserve the shared style sheet's layout, components, and variables. Additive accessibility rules are allowed and are recorded.
- Preserve the inline scripts' element identifiers and interactions, the lesson links, and the previous/next navigation.
- Preserve the practice page, the two interview banks, and the runnable lab as assets. Do not silently rewrite or delete them.
- Use current, sourced definitions and defaults. Do not introduce benchmark numbers that depend on a specific device, network, or codebase.
- State coverage as scoped. Do not claim complete coverage of Node.js.

## Acceptance criteria

| ID | Criterion | Evidence | Applies to |
|---|---|---|---|
| AC-1 | Every lesson has at least six numbered sections, numbered subsections, a failure-modes section, at least five authoritative references, and six to eight review questions. | `node verify-content.mjs` passes for the overview and all ten lessons. | Lessons 1–10 |
| AC-2 | Lesson prose contains no exclamation marks, no first-person hortative phrasing, no second-person address outside exercises, and none of the banned marketing adjectives. | The verifier checks prose with script, style, and code blocks excluded. | Lessons 1–10 and overview |
| AC-3 | The original demonstration identifiers and inline scripts are preserved, and every demonstration produces its expected output. | The verifier checks the identifiers, compiles each inline script, and executes all ten demonstrations against a DOM stub; Chrome 158 was also driven through the DevTools Protocol. | Lessons 1–10 |
| AC-4 | Every external reference URL is reachable. | `node verify-content.mjs --links` reports 72/72 reachable after redirects. | Lessons 1–10 |
| AC-5 | The overview links to all ten lessons, the practice page, both interview banks, and the runnable lab. | The verifier counts ten distinct lesson links and checks the practice, interview, and lab paths; local links must resolve. | `index.html` |
| AC-6 | Each major claim is traceable to an authoritative source, and the version boundaries for `require(esm)`, module detection, type stripping, the Permission Model, and `node:sqlite` are stated correctly. | The claim table in `AUDIT.md` lists the claim, evidence, and audit date; the probe record lists executed outputs. | Lessons 1–10 |
| AC-7 | The pass modifies only files inside this module and does not touch `_PLATFORM`. | `git status` shows changes only under this module; no platform script was invoked. | Module |
| AC-8 | README, AUDIT, and PROJECT describe the module honestly, including unverified areas, legacy assets, and deferred work. | Manual review of the three files; they name the practice and interview assets as outside the pass, the missing runnable capstone, the single-version execution, and the `DatabaseSync` alias. | Documentation |
| AC-9 | The runnable lab still executes and passes without modification. | `node --test "04 — Runnable Node Labs/node-labs.test.mjs"` reports 9 tests passing, 0 failing. | `04 — Runnable Node Labs` |

## Verification procedure

From this directory:

```
node verify-content.mjs
node verify-content.mjs --links
node --test "04 — Runnable Node Labs/node-labs.test.mjs"
```

The first command covers AC-1, AC-2, AC-3 (identifiers, script compilation, and DOM-stub demonstration behaviour), and AC-5. The second adds AC-4. The third covers AC-9. AC-6 is covered by the claim table and runtime probe record in `AUDIT.md`. AC-7 is checked with `git status` and by confirming that no `_PLATFORM` file appears in the diff. AC-8 is a manual review.

Result on 2026-12-07 with Node.js 26.13.1:

- `node verify-content.mjs` — 11/11 files pass.
- `node verify-content.mjs --links` — 72/72 external references reachable.
- `node --test "04 — Runnable Node Labs/node-labs.test.mjs"` — 9 tests pass, 0 fail.
- Chrome 158 DevTools Protocol run at 390×844 mobile emulation and 1280×900 desktop: all ten demonstrations produced expected output; no page-level horizontal scrolling on the audited pages.

Not run in this pass, by instruction: the platform content-index rebuild, the platform `verify` command, and the platform application build and tests. These remain the responsibility of the integration step after the module is merged.

## Rubric

| Criterion | Weight | Lesson that teaches the evidence |
|---|---|---|
| AC-1 structure | Required | All lessons demonstrate the target structure. |
| AC-2 voice | Required | All lessons and the overview. |
| AC-3 preserved demonstrations | Required | Lessons 1–10, one demonstration per lesson. |
| AC-4 references | Required | All lessons; each reference list was checked. |
| AC-5 overview links | Required | `index.html`. |
| AC-6 claim accuracy | Required | Lesson 1 (runtime and event loop), lesson 2 (modules and TypeScript), lesson 6 (HTTP defaults), lesson 7 (crypto and permissions), lesson 9 (SQLite and test runner), lesson 10 (diagnostics). |
| AC-7 scope | Required | Module boundary; no lesson content depends on it. |
| AC-8 documentation | Required | README, AUDIT, and this brief. |
| AC-9 runnable lab | Required | `04 — Runnable Node Labs/node-labs.test.mjs`. |

A criterion is either met or not met. There is no partial credit for a failing structural check, a broken link, or a demonstration that no longer runs.

## Definition of done

The module is done for this pass when:

1. The verifier passes with and without `--links`.
2. The runnable lab passes unchanged.
3. The diff contains no change outside the module.
4. The README, AUDIT, and PROJECT agree with each other and with the verifier output.
5. A browser pass has confirmed that the overview and lessons render at desktop and mobile widths and that every demonstration responds to its control.

All five conditions were met on 2026-12-07. Keyboard traversal and screen-reader behaviour remain a separate accessibility task and are recorded as an open item.

## Deferred work

- Rewriting the practice quiz, bug hunt, and event-loop predictor to the documentation standard, and re-verifying the 200 interview questions.
- Updating the runnable lab from `DatabaseSync` to `Database` and extending it to cover worker threads, child processes, and the Permission Model.
- Adding a runnable capstone with starter files, failing tests, and a learner-facing rubric.
- Re-running the module verifier and lab on Node.js 22 and 24 LTS before stating support for those releases.
- A keyboard and screen-reader accessibility pass, including focus order and focus visibility across the demonstrations.
- Running the platform content-index rebuild and platform verification after the module is merged.
