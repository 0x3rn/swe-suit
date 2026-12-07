# 02 — Node.js

Module 02 of the Backend track. Ten lessons on the Node.js runtime, the built-in modules used by backend services, and the production practices that keep a service correct under load: the event loop, module systems, files and paths, streams, events, HTTP, cryptography, concurrency, SQLite and testing, and diagnostics.

## Status

A documentation-standard pass was completed on 2026-12-07. The module overview, the ten lessons, this README, and `AUDIT.md` were rewritten; `PROJECT.md` was added. The shared style sheet received one additive `skip-link` rule for keyboard navigation; no existing rule was changed. Verification used a temporary local script that was removed after the pass; its results and the checks it performed are recorded in `AUDIT.md`.

Not rewritten in that pass:

- `02 — Practice & Challenges/interactive-node-challenges.html` — a 20-question quiz, a 10-level bug hunt, and an event-loop predictor;
- `03 — Interview Prep/1. NodeInterviewBasic.js` and `2. NodeInterviewAdvanced.js` — 200 question-and-answer entries;
- `04 — Runnable Node Labs/node-labs.test.mjs` — nine executable tests, preserved unchanged.

Those three assets remain available as supporting material. Their claims and wording were not brought to the documentation standard, and the interview banks were not re-verified. The runnable lab was executed on Node.js 26.13.1 and all nine tests pass; it still imports `DatabaseSync`, which Node.js 26 documents as a deprecated alias for `Database` (the current class name).

## Contents

| Path | Contents |
|---|---|
| `index.html` | Module overview: purpose, prerequisites, outcomes, lesson table, practice assets, consolidation exercise, coverage notes, out-of-scope notes |
| `01 — Core Lessons/` | Ten standalone lessons and the shared style sheet |
| `02 — Practice & Challenges/` | Existing practice page (quiz, bug hunt, event-loop predictor) |
| `03 — Interview Prep/` | Two existing 100-question interview banks |
| `04 — Runnable Node Labs/` | Existing zero-dependency `node:test` lab |
| `README.md` | Scope, status, usage, verification, coverage, known gaps |
| `AUDIT.md` | Structure, voice, claim, demonstration, and link audit |
| `PROJECT.md` | Brief, acceptance criteria, verification procedure, rubric |

## How to use

Open `index.html` from the file system. The lessons are standalone HTML files and require no server, package installation, or build step.

Run the lab from this directory:

```
node --test "04 — Runnable Node Labs/node-labs.test.mjs"
```

The lab requires a Node.js release that provides `node:sqlite` (22.5 or later). It was verified on Node.js 26.13.1.

Each lesson ends with references and review questions. The demonstrations are models: they describe an ordering, a rule, or a diagnostic path, and they do not measure the page, open sockets, or allocate the sizes they describe. The lab is the execution evidence for the APIs it covers.

## Verification

A temporary Node.js verifier was run from this directory during the pass and then removed. It checked the overview and the ten lessons for tag balance, the required structure, numbered sections and subsections, the failure-modes section, at least five external references per lesson, six to eight review questions, banned voice patterns, preserved demonstration identifiers, local link targets, inline-script syntax, and the demonstration logic against a DOM stub. A separate mode checked every external reference over HTTP. The checks and their results are recorded in `AUDIT.md`; the script is not part of the delivered module.

The runnable lab remains in the module and can be re-run:

```
node --test "04 — Runnable Node Labs/node-labs.test.mjs"
```

Results on 2026-12-07, Node.js 26.13.1:

- Structural, voice, identifier, local-link, and demonstration checks — 11/11 files pass (overview and ten lessons).
- External reference check — 72/72 references reachable.
- `node --test "04 — Runnable Node Labs/node-labs.test.mjs"` — 9 tests pass, 0 fail.
- Chrome 158 through the DevTools Protocol at 390×844 mobile emulation and 1280×900 desktop — all ten demonstrations produced their expected output, and the audited pages showed no page-level horizontal scrolling.

Not run in this pass, by instruction: the platform content-index rebuild, the platform `verify` command, and the platform application build and tests. The module checks and the lab were run instead.

## Coverage

Coverage was checked against these sources on 2026-12-07:

- the Node.js 26.x API documentation for events, modules, packages, TypeScript, fs, path, os, process, buffer, stream, web streams, string decoder, http, net, dns, tls, crypto, permissions, worker threads, child processes, cluster, sqlite, test, util, perf_hooks, v8, and report;
- the Node.js Learn guides for the event loop, non-blocking work, `process.nextTick`, the event emitter, backpressure in streams, security best practices, the test runner, and memory diagnostics;
- the libuv design overview and thread-pool documentation;
- the V8 documentation, including the Orinoco garbage collector article;
- the SQLite SQL language documentation;
- the OWASP password-storage and command-injection cheat sheets, and NIST SP 800-38D for GCM;
- RFC 9112 for HTTP/1.1.

The coverage matrix and the claim-level record are in `AUDIT.md`. Coverage is scoped to the module title: the runtime model and the built-in modules used by a backend service. The module does not claim complete coverage of Node.js.

Deliberately out of scope: web frameworks and their middleware, client-server databases, TypeScript compilation and bundlers, container orchestration and deployment platforms, TLS certificate provisioning, native addon development, browser and front-end APIs beyond the standards Node.js implements, and performance tuning of third-party libraries.

## Known gaps

- The practice page and the interview banks are legacy material. Their voice was not rewritten, their claims were not re-verified, and their question counts were not audited in this pass.
- The module has no runnable capstone with starter files and acceptance tests. `index.html` includes a consolidation exercise with functional requirements and acceptance criteria; implementing and testing that project is deferred.
- Only Node.js 26.13.1 was executed. Statements about Node.js 22 and 24 are taken from their documentation and release notes; version-specific defaults and flags can differ, so each lesson states the version boundary where one exists.
- Default values stated in the lessons (timeouts, stream high-water marks, `maxBuffer`, permission and SQLite stability levels) are those documented for Node.js 26 on the audit date and can change in later releases.
- The runnable lab uses `DatabaseSync`, a deprecated alias in Node.js 26. It passes on the audit date but should be updated to `Database` when the lab is next revised.
- External reference URLs can move. The link check proves reachability on the audit date, not permanence.
- The demonstrations were checked by rendering the pages and by executing their scripts against a DOM stub and in headless Chrome. Pointer interaction was exercised through the DevTools Protocol; keyboard focus order and screen-reader behaviour were not tested.
