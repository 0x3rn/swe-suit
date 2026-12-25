# Audit — 00 — Backend Architecture & Ecosystem Selection Map

- **Audit date:** 2026-12-18
- **Scope:** `02 — Backend / 00 — Backend Architecture & Ecosystem Selection Map`
- **Auditor:** Content rewrite pass against `_PLATFORM/CONTENT_STANDARD.md` and the module rewrite brief.

## 1. Files reviewed

- `index.html`
- `README.md`, `AUDIT.md` (previous version), and the absence of `PROJECT.md`
- `01 — Core Lessons/1. theSevenBackendEcosystemsCompared.html` through `01 — Core Lessons/10. architectureDecisionFrameworkAndAdrs.html` (all ten lessons)
- `01 — Core Lessons/map-styles.css`
- `02 — Practice & Challenges/interactive-map-challenges.html`
- `03 — Interview Prep/1. BackendMapBasic.js` and `2. BackendMapAdvanced.js`
- Validator rules in the repository root `apply-lessons.mjs` and the shared rewrite brief.

## 2. Files changed

| File | Change |
| --- | --- |
| `01 — Core Lessons/1. theSevenBackendEcosystemsCompared.html` | Rewritten: weighted procedure, dated version table, three runnable health endpoints, lockfile correction section 1.3, preserved demo. |
| `01 — Core Lessons/2. microFrameworksVsBatteriesIncluded.html` | Rewritten: framework-style comparison table, complete Express 5.3.0 example, decision checklist, preserved demo. |
| `01 — Core Lessons/3. monolithModularMonolithAndMicroservices.html` | Rewritten: topology comparison table, extraction triggers, ownership-boundary script, preserved demo with thresholds labeled as illustrative heuristics. |
| `01 — Core Lessons/4. apiParadigmsRestGraphqlGrpcTrpcAndEvents.html` | Rewritten: seven communication styles, idempotency and JWT corrections, complete SSE server, preserved demo. |
| `01 — Core Lessons/5. databaseAndStorageSelectionMap.html` | Rewritten: store-family table, Redis and MongoDB durability corrections, pgvector trade-off, complete Python SQLite ledger, preserved demo. |
| `01 — Core Lessons/6. computeAndDeploymentModels.html` | Rewritten: deployment model table, operational concerns, complete Node.js shutdown-drain script, preserved demo. |
| `01 — Core Lessons/7. concurrencyAndPerformanceModelsAcrossLanguages.html` | Rewritten: concurrency comparison for seven runtimes, measurement guidance, complete ordering script, preserved demo. |
| `01 — Core Lessons/8. realWorldProductBlueprints.html` | Rewritten: six blueprint hypotheses, validation evidence table, JWT confidentiality correction, complete Python conditional stock script, preserved demo. |
| `01 — Core Lessons/9. careerRoadmapAndPolyglotLearningOrder.html` | Rewritten: T-shaped model, primary-stack decision table, module sequence, complete roadmap script, preserved demo. |
| `01 — Core Lessons/10. architectureDecisionFrameworkAndAdrs.html` | Rewritten: reversibility, innovation-token metaphor, weighted scoring with dated evidence, ADR structure and filled example, complete score script, preserved token simulator. |
| `index.html` | Rewritten: purpose, prerequisites, learning outcomes, lesson table with resolving links, coverage notes, out-of-scope list, links to README, AUDIT and PROJECT. |
| `README.md` | Rewritten: contents table, usage, documentation checked with dates, coverage matrix, gaps and decisions, verification performed and not verified. |
| `AUDIT.md` | Rewritten: this record. |
| `PROJECT.md` | Created: one practice brief and one capstone brief with context, requirements, constraints and observable acceptance criteria mapped to lessons. |

**Not changed:** `01 — Core Lessons/map-styles.css`, `02 — Practice & Challenges/interactive-map-challenges.html`, `03 — Interview Prep/1. BackendMapBasic.js`, `03 — Interview Prep/2. BackendMapAdvanced.js`. Element IDs, inline script logic and demo markup were preserved; only copy, headings, tables, code, references and script output strings were changed.

## 3. Corrections made

The previous module was replaced where it used incorrect, unsupported or promotional statements. Each entry names the wrong claim and the correction now in the lessons.

| Wrong claim or problem | Correction and location |
| --- | --- |
| A simpler, promotional framing of the "100% coverage" kind in the previous module records and lesson copy. | The module now describes coverage by topic with a matrix, names gaps as deferred or out of scope, and states in lessons that documentation coverage is not performance or fit. Previous claims were removed rather than reworded into stronger form. See README "Known gaps and decisions" and every lesson's stated coverage limits. |
| "JWT is encrypted." | Corrected in lessons 4 and 8: a signed JWT is a JWS (RFC 7515) that prevents tampering but does not hide claims; confidentiality requires JWE (RFC 7516) or TLS. |
| "A lockfile makes installs bit-for-bit reproducible." | Corrected in lesson 1 section 1.3: a lockfile pins resolved dependency versions and integrity hashes, but builds are not bit-for-bit reproducible across platforms, toolchains and timestamps. |
| "PATCH is inherently idempotent." | Corrected in lesson 4: PATCH is not safe and not inherently idempotent (RFC 5789); idempotency depends on the server's implementation, and HTTP idempotency is defined in RFC 9110. |
| "Redis persistence makes Redis durable by default." | Corrected in lesson 5: RDB snapshots and AOF with `everysec` can lose recent writes; durability depends on configuration and acknowledgment, so critical records belong in a transactional store. |
| "MongoDB transactions work on any deployment." | Corrected in lesson 5: multi-document transactions require a replica set or sharded cluster, not a standalone server, with documented timeouts and write concerns. |
| "Node.js is single-threaded." | Corrected in lesson 7: JavaScript execution on the main thread is single-threaded, but libuv maintains a worker thread pool (default 4) for file system, DNS and some cryptographic work, and `worker_threads` provides explicit parallelism. |
| "Solo founder ships paying customers in Week 2" and similar time claims. | Removed. Lesson 8 labels the solo-founder stack a starting hypothesis and lesson 9 states it makes no claim about how long mastery takes. |
| "Battle-tested", "strictly", "zero microservices" and other unqualified or marketing wording in demo output. | Removed or replaced with specific documented behavior; the illustration labels the stacks as starting points, not benchmarks. |
| Mobile-optimized "10 days" or speed claims in roadmap/blueprint option labels. | Removed time claims from option labels and outputs in lessons 8 and 9. |
| Corrupted characters and broken relative links in the previous `index.html`, lessons and documentation. | Rewritten as UTF-8 with actual em dashes in file and folder names; every local link was checked to resolve. |
| Unsupported performance comparisons and benchmarks. | Removed. Lesson 7 requires local measurement with method disclosed; lessons 1 and 10 use dated official documentation and weighted judgement, not performance claims. |
| Practice challenge files and interview question sets claimed as rewritten. | Documented as existing supporting assets linked but not modified in this pass. |

## 4. Verification performed

- **Validator:** ran `node apply-lessons.mjs --track backend --module "00 — Backend Architecture" --no-build --no-report` from the project root. Result for this module: **0 errors, 0 warnings**.
- **Script syntax and DOM targets:** extracted every inline `<script>` from the ten lessons and checked it with `node --check`; confirmed each `getElementById` target exists in the same page and each `.tok` selector matches the six checkbox inputs. The demo script logic and event listener wiring were preserved.
- **Links:** resolved every local `href`/stylesheet reference in the ten lessons, `index.html` and `README.md` against the filesystem; all exist. Checked each lesson uses `map-styles.css` and the previous/next chain follows lesson order 1 to 10.
- **Executed deterministic examples:**
  - Node.js v26.13.1: lesson 1 Node.js health endpoint (`GET /health` returned 200 with `{"status":"ok","runtime":"node"}`, unknown path returned 404); lesson 4 SSE server (captured with `curl.exe -sN`, event stream matched stated output); lesson 6 shutdown-drain script (matched stated output); lesson 7 `ordering.cjs` (matched stated output: `sync 1`, `sync 2`, `nextTick`, `promise`, `queueMicrotask`, `timeout`); lesson 9 roadmap script for goal `ai` and unknown goal exit code 1 (matched stated output); lesson 10 score script (matched stated output, maximum 95, Option A 79, Option B 55).
  - Python 3.15.2: lesson 5 SQLite ledger script (matched stated output); lesson 8 SQLite conditional stock script (matched stated output).
- **Content checks:** current versions recorded in the lesson tables were compared with official documentation and package metadata viewed on 2026-12-19, including Node.js 26.15.1 LTS, Express 5.3.0, NestJS 11, FastAPI 0.168.3, Django 6.1, Laravel 13.x, Spring Boot 4.2.0, ASP.NET Core 11.0, Go 1.27.5 (`net/http`), Rails 8.1.4.1, PostgreSQL 19.0, SQLite 3.55.0, Redis persistence docs, MongoDB transactions, pgvector 1.0.0, OpenAPI 3.2.1, GraphQL September 2026 Edition, RFC 9110/5789/6455/7515/7516/7519/9457, WHATWG Server-sent events, PEP 779, JEP 444, Cloud Run, AWS Lambda, Cloudflare Workers, Deno Deploy, Kubernetes v1.38, Dan McKinley (2015) and Michael Nygard (2011).
- **Validator hygiene:** confirmed no exclamation marks, "let's", marketing terms, corrupted-character patterns or unqualified coverage/complete claims remain in prose; demo outputs use neutral wording.

## 5. Not verified

- **Go, FastAPI and Express runnable examples were not executed** on the verification machine: Go and FastAPI packages were not installed, and the Express 5.3.0 example requires `npm install express@5.3.0`. Their code was reviewed by hand only; the stated outputs were not observed.
- **Cloud provider behaviour, pricing, quotas, cold-start timing, region availability and managed-service limits** were taken from documentation viewed on 2026-12-19 and not exercised against live accounts.
- **Remote documentation links** were not monitored for availability or later changes after the recorded date. A few secondary reference links (for example Meilisearch/OpenSearch docs in lesson 5, AWS Lambda runtime environment page in lesson 6, and some PHP/Puma/Ruby reference pages in lesson 7) were retained as category references and not individually fetched.
- **Practice challenge page and interview question sets** were not modified, run or tested in this pass; only their existence and relative links were checked.
- **Browser rendering, CSS appearance, keyboard accessibility and cross-browser behaviour** of the rewritten pages were not tested in a browser.
- **External links' live status** (HTTP status at review time) was not systematically checked beyond source retrieval for the documented claims.
