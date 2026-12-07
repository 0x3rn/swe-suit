# Frontend Performance

Module 11 of the Frontend track. Ten lessons on the performance of a web page as users experience it: Core Web Vitals, the critical rendering path, loading and interactivity optimisation, asset delivery, React rendering, HTTP caching, and the measurement practices that keep a page within its targets.

## Status

A documentation-standard pass was completed on 2026-12-07 for the module overview, the ten lessons, this README, `AUDIT.md`, and `PROJECT.md`.

The supporting practice file (`02 — Practice & Challenges/interactive-perf-challenges.html`) and the two interview banks (`03 — Interview Prep/`) were not rewritten in that pass. They remain available and are described as supporting material, not as audited lesson content.

## Contents

| Path | Contents |
|---|---|
| `index.html` | Module overview: purpose, prerequisites, outcomes, lesson table, exercise, coverage notes |
| `01 — Core Lessons/` | Ten lessons, one shared style sheet, and the module content verifier |
| `02 — Practice & Challenges/` | 20-question quiz, 10-level bug hunt, and a page telemetry inspector |
| `03 — Interview Prep/` | Two 100-question interview banks (basic and advanced) |
| `AUDIT.md` | Structure, voice, coverage, claim, and link audit with known gaps |
| `PROJECT.md` | Deliverables, acceptance criteria, verification procedure, rubric |
| `verify-content.mjs` | Reproducible structural and demo-logic checks for the module |

## How to use

Open `index.html` from the file system. No server, package installation, or build step is required.

The lessons in `01 — Core Lessons/` are standalone HTML files. Lessons 1, 3, and 4 contain interactive demonstrations:

- Lesson 1 grades three entered values against the published LCP, INP, and CLS thresholds. It does not measure the page.
- Lesson 3 applies the four-subpart LCP model to four entered values and identifies the largest share.
- Lesson 4 compares a single blocking task with the same work split into chunks that yield, while a click counter shows whether input is handled.

Each lesson ends with references and review questions. The quiz and interview banks are supporting revision material; their questions are not part of the audited lesson content.

## Coverage

Coverage was checked against these sources on 2026-12-07:

- web.dev Core Web Vitals articles, including the metric guides and optimization guides;
- MDN references for performance, HTTP, CSS, HTML media, and JavaScript modules;
- Chrome DevTools documentation for the Performance panel and memory analysis;
- RFC 9111 (HTTP caching), RFC 5861 (stale extensions), RFC 9113 (HTTP/2), RFC 9114 (HTTP/3), RFC 9000 (QUIC), RFC 7932 (Brotli), and RFC 8878 (Zstandard);
- React 19.3 documentation and the Next.js App Router documentation for version 16.5.0.

The coverage matrix, the claim-level verification, and the list of deliberate gaps are in `AUDIT.md`. The module does not claim full coverage of web performance. It is scoped to the metrics, rendering, delivery, and measurement practices needed to diagnose and improve a web page.

Deliberately out of scope: backend and database optimisation beyond TTFB, native application performance, WebGL and WebGPU, WebAssembly performance, media streaming protocols and DRM, vendor-specific RUM and experimentation configuration, Workbox APIs, and general CSS architecture.

## Verification

Run from this directory:

```
node verify-content.mjs
node verify-content.mjs --links
```

The first command checks the module overview and all ten lessons for tag balance, numbered sections, references, review questions, failure-mode sections, banned voice patterns, preserved demonstration identifiers, local link targets, and inline script syntax. It also executes the three demonstrations against a DOM stub and asserts their boundary behaviour.

The second command adds an HTTP check of every external reference URL.

Last run on 2026-12-07: 11/11 audited HTML files (the overview and ten lessons) passed the structural and demo checks, and 75/75 external references were reachable.

Not run in this pass, by instruction: the platform content-index rebuild, the platform `verify` command, and the platform application build and tests. Lessons 1, 3, and 4 were rendered and inspected in headless Chrome 158 on 2026-12-07 to confirm layout and initial demonstration output. The demonstrations were exercised in Node with a DOM stub; the headless pass did not script clicks, so browser interaction and focus behaviour remain a manual check.

## Known gaps

- The practice quiz, bug hunt, telemetry inspector, and interview banks are legacy material. Their claims were not re-verified, and their voice was not rewritten.
- The module has no `04 — Runnable Capstone` directory. A consolidation exercise with acceptance criteria is included in `index.html`; a runnable capstone is deferred.
- Browser support statements are date-sensitive. Each lesson links to the compatibility documentation, and support should be checked again at implementation time.
- External reference URLs can move. The link check proves reachability on the audit date, not permanence.
- The threshold values and metric definitions are those published by the cited sources on the audit date. The Core Web Vitals definitions are versioned and can change.
