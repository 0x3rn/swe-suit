# Audit — Module 17 (Polyglot Backend Comparison & Capstone)

**Audit date:** 2026-12-24. The rewrite brief listed an audit date of 2026-12-18; the rewrite and verification were performed on 2026-12-24, and that date is used here and in `README.md`.

## Files reviewed

- All twelve lesson HTML files in `01 — Core Lessons/`.
- `index.html`, `README.md`, and `AUDIT.md` (the previous versions).
- `04 — Runnable Capstone/verify-polyglot-capstone.mjs` (read-only source for the contract and test assertions).
- `01 — Core Lessons/polyglot-styles.css` was left unchanged.
- Supporting files under `02 — Practice & Challenges`, `03 — Interview Prep`, and `04 — Runnable Capstone` were not edited and their contents were not audited.

## Files changed

| File | Change |
| --- | --- |
| `01 — Core Lessons/1. sevenEcosystemsMasterMatrixAndDecisionFramework.html` | Rewritten to the lesson skeleton; corrected versions and support windows; removed fabricated benchmark figures; added contract parity table, runnable Problem Details check, required failure modes, references, and review questions; updated decision-aid script strings while keeping IDs and handlers. |
| `01 — Core Lessons/2. concurrencyModelsEventLoopVirtualThreadsGoroutinesAndGvl.html` | Rewritten; added GIL/GVL/thread-pool/backpressure definitions, bounded concurrency example, diagnosis table; replaced fabricated simulator timings with qualitative outcomes; preserved IDs and handler shape. |
| `01 — Core Lessons/3. routingValidationAndHttpMiddlewareSideBySide.html` | Rewritten; removed analogy and marketing wording; updated stack versions; added validation example and failure modes; corrected framework fragments; kept `stackSwitch`/`codeCompareOut` logic. |
| `01 — Core Lessons/4. dataAccessOrmsMigrationsNPlusOneAndLockingAcrossStacks.html` | Rewritten; defined ORM, Active Record, Data Mapper, Unit of Work, N+1; corrected absolute claims; added money-precision example, deadlock and migration explanation; preserved `dbChallenge`/`dbAdviseOut` ids and handlers. |
| `01 — Core Lessons/5. authenticationAuthorizationSessionsJwtAndOwaspApiTop10.html` | Rewritten; corrected JWT and cookie claims; expanded SSRF ranges; added constant-time HMAC example and updated lab text; preserved `owaspSel`/`owaspOut`. |
| `01 — Core Lessons/6. apiContractsOpenApiRfc9457ProblemDetailsAndVersioning.html` | Rewritten; removed analogy; corrected 422 phrase and `traceparent` treatment; added idempotency decision table and runnable example; preserved `probType`/`probInst`/`probOut` ids and builder behavior. |
| `01 — Core Lessons/7. backgroundJobsQueuesOutboxAndResumableWorkflows.html` | Rewritten; replaced delivery-law overstatement with delivery-semantics explanation; added outbox, DLQ, dual-write definitions and idempotent handler example; kept `qArch`/`qFail`/`qOut` scenario logic with corrected strings. |
| `01 — Core Lessons/8. cachingStrategiesDistributedLocksAndRealTimeProtocols.html` | Rewritten; removed invented latency/cost/multiplier figures; added TTL jitter, stampede, ETag, fencing-token definitions and ETag example; preserved `rtFeat`/`rtAdvOut` logic with qualified guidance. |
| `01 — Core Lessons/9. observabilityOpenTelemetryW3cTraceContextAndStructuredLogging.html` | Rewritten; defined observability signals and W3C fields; added correlated log example; replaced fixed millisecond waterfall with illustrative span structure; tightened traceparent validation; preserved `tpInput`/`tpOut`. |
| `01 — Core Lessons/10. testingPyramidsContractTestingTestcontainersAndLocalCi.html` | Rewritten; defined test levels and Testcontainers; removed analogy and timing estimates; aligned the 12 capstone checks with the verifier; added structural Problem Details check; preserved `bugCatSel`/`planTestOut`. |
| `01 — Core Lessons/11. containersDeploymentZeroDowntimeScalingAndFinOps.html` | Rewritten; removed fabricated image sizes, cold starts, RAM figures, fleet GB, cost percentage, and fixed grace period; added fleet arithmetic example and cold-start hardware failure mode; replaced footprint estimator with tuning and replica planner while preserving `opsStack`/`repInput`/`estOpsOut` and listeners. |
| `01 — Core Lessons/12. polyglotBackendCapstoneLedgerAndOrderPlatformSpec.html` | Rewritten; aligned all 12 verifier assertions with `verify-polyglot-capstone.mjs`; clarified `TARGET_URL` single-target mode and `RATE_LIMIT_MAX=14`; added transfer invariant example and failure modes; preserved `capCaseSel`/`capOut` option structure and handlers. |
| `index.html` | Rewritten overview with required sections (Purpose, Prerequisites, Learning outcomes, Lesson table, Practice and supporting assets, Coverage notes, Out of scope, document links); preserved head style block, stylesheet link, topbar nav targets, and lesson URLs; removed unverified interview count and full-parity claim. |
| `README.md` | Rewritten with contents table, usage, documentation checked table with URLs and date, coverage matrix, gaps and decisions, verification performed, and not verified. |
| `AUDIT.md` | Rewritten as this audit record. |
| `PROJECT.md` | Created with one practice brief and one cross-stack capstone brief, each with requirements, constraints, and acceptance criteria mapped to lessons. |

## Corrections made

| Location | Previous wrong or unsupported claim | Correction |
| --- | --- | --- |
| Lesson 01 and index | Claimed full contract parity as a slogan and ranked stacks with invented RAM/startup/benchmark figures ("ship 3x faster", "50,000+ sockets", "20MB static container", "ultra-low p99 GC pause"). | Replaced with structural comparison and support table; no unmeasured speed, memory, or size figures. Contract parity is defined as satisfying the same 12 black-box HTTP checks. Vendor benchmarks are labelled as vendor benchmarks. |
| Lessons 01, 02, 11 | Version claims included "Node 24", "Go 1.25", "Rails 8.2", "Laravel 12", "Spring Boot 4" without patch context, ".NET 8–11", and "Ruby 3.3–4.0". | Corrected to versions checked on 2026-12-24: Node 26.15.1 LTS (plus 24 and 22 LTS), Python 3.15 current, PHP 8.6/8.5 active and 8.4 active until 2026-12-31, Laravel 13, Spring Boot 4.2.1 with Java 25 LTS baseline, .NET 10 LTS and .NET 11 STS (.NET 8 and 9 out of support on 2026-11-10), Go 1.27.5 (1.27/1.26/1.25 supported), Ruby 4.0/3.4 normal maintenance and 3.3 legacy, Rails 8.1.4.1. |
| Lesson 01 | Stated free-threaded Python as "3.13+/3.14 opt-in" ambiguously and "Always/NEVER" style absolutes. | States free-threaded builds are optional, experimental in 3.13 and officially supported in 3.14+ per PEP 779; default CPython holds the GIL. |
| Lesson 02 | Claimed exact simulator times ("~95ms", "~86ms"), "~12MB extra RAM", "~1MB total stack", "Millions of goroutines", ">3–5 Puma threads", "100–300 database connections", and "Java 21 pinning fixed in 24+". | Replaced with qualitative scheduler outcomes labelled as illustrative and not measured. Clarified Node.js main thread plus libuv thread pool, Go M:N scheduling, Puma worker/thread bounds without fixed counts, PostgreSQL connection limits as workload-dependent, and Java 24 JEP 491 reducing `synchronized` pinning while pinning remains a property to check. |
| Lesson 03 | Called snippets "production-hardened"; used "Polyglot Rosetta Stone" analogy; listed Rails 8.2, Laravel 12, NestJS 11, Go 1.25; used 422 Unprocessable Entity in guidance. | Snippets are labelled illustrative fragments; versions updated to NestJS 12, Laravel 13, Spring Boot 4.2, Go 1.27, Rails 8.1; additions include explicit validation, mass-assignment policy, and `422 Unprocessable Content`. |
| Lesson 04 | Used "ALWAYS" and "Universal Database Truth", presented `LIMIT 50` and a `5s` `lock_timeout` as universal, and wrote "OOM-kill your container". | Reframed constraints as default engineering practice with exceptions; `LIMIT 50` is an example server-side maximum; `lock_timeout` duration depends on database and maintenance window; added N+1, locking, and expand-and-contract detail and a money-precision example. |
| Lesson 05 | Said HttpOnly session cookies are "immune" to XSS/localStorage token theft; described SSRF blocking with only a short CIDR list; wrote "422 Unprocessable Entity"; classified timing side-channel loosely as "API2 / API10". | Notes HttpOnly blocks script reading but XSS can still act in-session; CSRF remains relevant; lists loopback, RFC 1918, CGNAT, link-local, metadata, IPv6 unique-local, multicast, unspecified, and redirect/DNS-rebinding handling; uses `422 Unprocessable Content`; timing comparison is described as related to API2/API10 with constant-time controls. |
| Lesson 06 | Showed `traceparent` as a response header in the RFC 9457 example and used "422 Unprocessable Entity"; included an analogy about shipping labels/warehouses. | Uses `422 Unprocessable Content`, labels `traceparent` as a request propagation header, and exposes the identifier via the documented `traceId` body extension; analogy removed; idempotency rules and runnable example added. |
| Lesson 07 | Asserted an "At-Least-Once Delivery Law" that every queue guarantees at-least-once and that "exactly-once" is magic; claimed Rails 8.1 `ActiveJob::Continuable`; simulator gave absolute "ZERO LOST WORK" outputs after 1ms crash context. | States many queues provide at-least-once delivery and exactly-once claims require proof; explains at-most-once, at-least-once, effectively-once, transactional outbox limits, and external side-effect caveats; removed unverified `ActiveJob::Continuable` claim; simulator outputs describe failure sequences with caveats and no millisecond figure. |
| Lesson 08 | Claimed gRPC/Protobuf is "5–10x smaller and faster", Redis/Valkey "0.5–2 ms", CDN "0–15 ms", in-process "<0.05 ms", disk cache "0.5–4 ms" and "10–30x lower cost", edge absorbs "98% of traffic", plus "ultra-hot" marketing wording. | Replaced latency and cost columns with qualitative relative trade-offs; gRPC size/speed advantage depends on message shape and must be measured; no traffic share percentage; added TTL jitter, stampede, ETag, distributed lock, and fencing-token definitions and an ETag example. |
| Lesson 09 | Simulated a fixed "Total: 118ms" polyglot waterfall with millisecond offsets; implied `traceparent` parser accepts any version; cited unverified "Rails 8.1 `Rails.event`". | Replaced with explicitly illustrative span structure containing no measured durations; parser accepts version 00, rejects `ff`, all-zero trace/parent identifiers, and malformed lengths; removed unverified Rails claim; added correlated structured log example. |
| Lesson 10 | Gave fabricated test durations ("~1ms", "~50–200ms", "~20ms", "~150ms", "~1–3s") and used an electrical-inspector analogy; said the verifier runs 12 identical tests "against both" without describing `TARGET_URL`; cited unverified Rails `config/ci.rb`. | Removed durations and analogy; defined test levels and Testcontainers; aligned the 12 checks per runtime (24 total when both pass) and `TARGET_URL` single-target mode; documented `RATE_LIMIT_MAX=14`; removed unverified Rails CI claim. |
| Lesson 11 | Published invented image sizes, cold-start times, RAM per replica, fleet GB totals, "70–90% cheaper", a fixed "20–30s" grace window, and "production engineers vs hobbyists" framing. | Removed all unmeasured values and cost percentages; calculator now shows stack tuning guidance and replica count only, stating values must be measured; grace period depends on measured request/job duration; added failure mode for comparing cold starts on different hardware; updated stack versions. |
| Lesson 12 | Test 03 used `initialBalanceCents: -500` where the verifier sends `-50` and expects three errors; test 10 omitted the deduplication `duplicate: true` assertion; test 12 example threshold differed from `RATE_LIMIT_MAX=14` and omitted `Retry-After: 60`; text implied `TARGET_URL` runs all 24 checks. | Aligned every assertion with `verify-polyglot-capstone.mjs`: three errors for test 03, create/transfer/idempotency details for tests 04 and 06–09, `duplicate: false` then `duplicate: true` for test 10, `RATE_LIMIT_MAX=14` and `Retry-After: 60` for test 12, and 12 checks in `TARGET_URL` mode. |
| Index | Claimed "200 Cross-Stack Interview Q&As" and "100% contract parity", used "Grand Finale" marketing language, and described "2x12" tests without noting the two runtimes. | Removed unverified Q&A count and full-parity claim; presents 7 ecosystems, 12 lessons, 2 server implementations, and 12 checks per runtime; supporting question-bank links remain without a count; added PROJECT link and required overview sections. |
| README/AUDIT | Previous README/AUDIT were incomplete and included promotional claims and unverified test claims. | Rewritten with dated source table, coverage matrix, decisions, verification evidence, and explicit not-verified sections. |

## Inline script changes

Element IDs, event listener structure, and output element usage were preserved in all twelve lessons. String literals carrying false or unmeasured claims were changed:

- Lesson 01: decision aid recommendations updated to checked versions and removed speed/socket/container claims.
- Lesson 02: simulator outcomes made qualitative; option labels no longer state fixed request counts or timings.
- Lesson 03: fragments updated to checked versions; Go fragment validates currency and amount explicitly.
- Lesson 04: guidance removed "OOM-kill", "ALWAYS", and implied universal `LIMIT 50`; migration guidance describes separate deploys.
- Lesson 05: attack inspector uses `422 Unprocessable Content`, broader SSRF ranges, and corrected timing classification.
- Lesson 06: generator uses correct HTTP reason phrases, removes `traceparent` from response headers, and retains body `traceId`.
- Lesson 07: simulator removes millisecond claims and absolute results; adds delivery caveats.
- Lesson 08: protocol advice removes multiplier, traffic percentage, and latency claims; notes measurement for gRPC payload comparison.
- Lesson 09: parser rejects unsupported versions and all-zero identifiers; trace output contains no measured durations.
- Lesson 10: planner removes millisecond estimates and describes the 12-check verifier and `TARGET_URL`.
- Lesson 11: footprint profiles replaced with tuning guidance and a measurement statement; replica input still drives output and input clamping.
- Lesson 12: check details aligned with verifier assertions, headers, and rate-limit configuration.

## Verification performed

- **Project validator:** `node apply-lessons.mjs --track backend --module "17 — Polyglot" --no-build --no-report` was run from the project root and reported:

  `PASS 02 — Backend / 17 — Polyglot Backend Comparison & Capstone (Node-NestJS, Python, PHP, Java, C#, Go & Rails) — 12 lesson(s), 0 error(s), 0 warning(s)`

- **Inline script syntax:** all inline `<script>` bodies (one per lesson, 12 total) were extracted to temporary files and checked with `node --check`; all parsed.
- **DOM targets:** all 40 `getElementById(...)` references across the lesson files were checked against `id` attributes in the same file; all targets exist.
- **Local links and assets:** 123 local `href`/`src` references across lessons and index were resolved against the filesystem (URL-decoded), including stylesheet links, lesson URLs, practice/interview/capstone links, and `#` anchors; all resolve.
- **Navigation chain:** previous and next links in lesson top bars and footers were checked against lesson order 01 through 12; each lesson links to its adjacent lesson.
- **Runnable examples:** the complete examples in Lessons 01–12 were executed with Node.js and produced the stated output, including `fleet-memory.mjs 256 4` printing `{"perReplicaMiB":256,"replicas":4,"totalWithHeadroomMiB":1332}` and `apply-transfer.mjs` printing the `201`/`409` balance transitions.
- **Capstone verifier:** `node "04 — Runnable Capstone/verify-polyglot-capstone.mjs"` was run from the module folder and returned `parityVerified: true`, `totalPassed: 24`, `totalTests: 24`, with `node-service` 12/12 and `python-service` 12/12.
- **Cleanup:** temporary verification scripts and extracted script files under the temp directory were deleted after checks. No files outside the module were created or modified, and no files inside the module other than the lessons, `index.html`, `README.md`, `AUDIT.md`, and `PROJECT.md` were changed.

## Not verified

- No browser rendering, responsive layout, or accessibility check was run. The stylesheet was not changed, and lab HTML structure was preserved apart from rewritten copy and options.
- Framework code fragments in Lesson 03 were reviewed against documentation but were not compiled or run as standalone applications in NestJS, FastAPI, Laravel, Spring Boot, ASP.NET Core, Go, or Rails.
- The exact current Java patch release (for example 25.x.y) and vendor-specific OpenJDK builds were not re-verified from an Oracle or Adoptium download page; lessons state the Java 25 LTS baseline only. Spring Boot support dates beyond the fetched project page were not verified.
- The contents of `02 — Practice & Challenges`, `03 — Interview Prep`, and `04 — Runnable Capstone` were not audited or changed. Question counts in `03 — Interview Prep` remain unverified and are no longer asserted in the index.
- The capstone servers were not load-tested, containerized, or deployed; the verifier was not modified. The reported 24 of 24 checks cover functional contract assertions only.
- Lab interactions were verified by script syntax, handler/ID presence, and static inspection, not by clicking through each control in a browser.
- Python version-specific behavior was not exercised beyond running the existing Python capstone server through the verifier; Lesson 02 and Lesson 05 Python statements rest on the cited documentation.
