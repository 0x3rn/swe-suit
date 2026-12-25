# 17 — Polyglot Backend Comparison & Capstone (Node-NestJS, Python, PHP, Java, C#, Go & Rails)

A twelve-lesson module comparing seven backend ecosystems on the concerns that remain constant across languages, ending with a dual-runtime Node.js and Python ledger API verified by one HTTP contract suite. The material was rewritten to the rules in `_PLATFORM/CONTENT_STANDARD.md` and checked against official vendor pages on 2026-12-24.

## Contents

| Path | Purpose |
| --- | --- |
| `index.html` | Module overview: purpose, prerequisites, outcomes, lesson table, supporting assets, coverage notes, out of scope, document links. |
| `01 — Core Lessons/1. sevenEcosystemsMasterMatrixAndDecisionFramework.html` | Seven-ecosystem comparison matrix, support windows, stack selection framework, contract parity, decision aid. |
| `01 — Core Lessons/2. concurrencyModelsEventLoopVirtualThreadsGoroutinesAndGvl.html` | Concurrency models, event loops, thread pools, GIL, GVL, virtual threads, goroutines, backpressure, bounded concurrency example. |
| `01 — Core Lessons/3. routingValidationAndHttpMiddlewareSideBySide.html` | HTTP boundary pipeline, validation and mass-assignment policy, framework endpoint fragments in seven stacks. |
| `01 — Core Lessons/4. dataAccessOrmsMigrationsNPlusOneAndLockingAcrossStacks.html` | Active Record, Data Mapper, query builders, N+1 prevention, row locking, money precision, expand-and-contract migrations. |
| `01 — Core Lessons/5. authenticationAuthorizationSessionsJwtAndOwaspApiTop10.html` | Sessions versus JWTs, OWASP API Security Top 10 (2023) defenses, constant-time HMAC verification, SSRF filtering. |
| `01 — Core Lessons/6. apiContractsOpenApiRfc9457ProblemDetailsAndVersioning.html` | OpenAPI, RFC 9457 Problem Details, idempotency keys, cursor pagination, additive versioning and deprecation. |
| `01 — Core Lessons/7. backgroundJobsQueuesOutboxAndResumableWorkflows.html` | Queue landscape across stacks, dual-write failure, transactional outbox, delivery semantics, idempotent handlers, DLQ. |
| `01 — Core Lessons/8. cachingStrategiesDistributedLocksAndRealTimeProtocols.html` | Caching layers, TTL jitter, stampede controls, ETag validation, distributed locks and fencing, SSE, WebSockets, gRPC. |
| `01 — Core Lessons/9. observabilityOpenTelemetryW3cTraceContextAndStructuredLogging.html` | Logs, metrics, traces, RED and USE, W3C `traceparent` format and validation, structured log correlation. |
| `01 — Core Lessons/10. testingPyramidsContractTestingTestcontainersAndLocalCi.html` | Test levels, tools by stack, Testcontainers, the 12 capstone contract checks, test-level planner. |
| `01 — Core Lessons/11. containersDeploymentZeroDowntimeScalingAndFinOps.html` | Container image rules, probes, graceful shutdown, deployment platform trade-offs, fleet memory formula, FinOps. |
| `01 — Core Lessons/12. polyglotBackendCapstoneLedgerAndOrderPlatformSpec.html` | Capstone contract, verifier behavior, 12 checks in eight lab groups, `TARGET_URL` mode, failure modes. |
| `01 — Core Lessons/polyglot-styles.css` | Shared stylesheet (unchanged). |
| `02 — Practice & Challenges/interactive-polyglot-challenges.html` | Supporting practice page (out of scope for this rewrite; unchanged). |
| `03 — Interview Prep/1. PolyglotBasic.js`, `2. PolyglotAdvanced.js` | Supporting question banks (out of scope; unchanged). |
| `04 — Runnable Capstone/` | Node.js and Python capstone servers and `verify-polyglot-capstone.mjs` (out of scope; unchanged). |
| `README.md` | This document. |
| `AUDIT.md` | Audit date, files changed, factual corrections, verification performed, not verified. |
| `PROJECT.md` | Practice brief and cross-stack capstone brief with acceptance criteria mapped to lessons. |

## How to use the module

1. Read the lessons in order. Lessons 01–04 establish the comparison and data foundations; Lessons 05–09 cover security, contracts, asynchronous reliability, caching, and observability; Lessons 10–11 cover verification and operations; Lesson 12 specifies the capstone.
2. Open each lesson's interactive lab in a browser. Labs are written as qualitative guidance and contain no measured timings or memory claims.
3. Run the complete code examples in the lessons with the stated commands. Lesson examples use Node.js built-in modules so no package installation is required; the lesson 12 capstone also requires `python` on the PATH for the dual-runtime run.
4. Run the capstone verifier from this module folder:

   ```powershell
   node "04 — Runnable Capstone/verify-polyglot-capstone.mjs"
   ```

   When both local servers boot and pass, the JSON report lists `totalPassed: 24` and `totalTests: 24`, with 12 checks per target (`node-service` and `python-service`). Set `TARGET_URL` to run the same 12 checks against a single externally started implementation.
5. Use `PROJECT.md` for the practice and capstone briefs and map evidence to acceptance criteria.

## Documentation checked

All version and support statements were checked on 2026-12-24. Framework package versions were read from registry metadata on the same date.

| Topic | Source | Version or status recorded on 2026-12-24 | URL |
| --- | --- | --- | --- |
| Node.js | Node.js previous releases page | 26.15.1 latest LTS (`Lithium`, released 2026-05-05); Node 24 and Node 22 remain LTS; Node 25 EOL; Node 27 alpha | https://nodejs.org/en/about/previous-releases |
| Node.js API | Node.js documentation | v26 API documentation | https://nodejs.org/api/ |
| NestJS | npm registry `@nestjs/core` | 12.7.6 | https://registry.npmjs.org/@nestjs/core/latest |
| Python | Python Developer's Guide versions page | 3.15 current bugfix (first release 2026-10-09); 3.14, 3.13, 3.12, 3.11 supported; 3.10 EOL 2026-10-01 | https://devguide.python.org/versions/ |
| Python free-threading | PEP 779 | Free-threaded builds officially supported in 3.14 and later | https://peps.python.org/pep-0779/ |
| FastAPI | PyPI JSON metadata | 0.168.4 | https://pypi.org/pypi/fastapi/json |
| Django | PyPI JSON metadata; Django documentation | 6.1.4 current package release | https://pypi.org/pypi/django/json |
| Uvicorn | PyPI JSON metadata | 0.58.0 | https://pypi.org/pypi/uvicorn/json |
| PHP | PHP supported versions page | 8.6 (released 2026-11-19) and 8.5 active; 8.4 active until 2026-12-31; 8.3 security; 8.2 security until 2026-12-31 | https://www.php.net/supported-versions.php |
| Laravel | Laravel release notes | Laravel 13 requires PHP 8.3–8.6; bug fixes until Q3 2027; security until 2028-03-17 | https://laravel.com/docs/13.x/releases |
| Java and Spring Boot | Spring Boot project page and documentation | Spring Boot 4.2.1 current; Spring Boot 4.x requires Java 17+; Java 25 used as the current LTS baseline | https://spring.io/projects/spring-boot |
| .NET | .NET support policy | .NET 11 STS (11.0.1) and .NET 10 LTS (10.0.16) supported; .NET 8 and .NET 9 out of support on 2026-11-10 | https://dotnet.microsoft.com/en-us/platform/support/policy/dotnet-core |
| Go | Go release history | Go 1.27.5 latest (Go 1.27 released 2026-08-19); current plus two prior majors supported (1.27, 1.26, 1.25) | https://go.dev/doc/devel/release |
| Ruby | Ruby maintenance branches | 4.0 normal maintenance (released 2025-12-25); 3.4 normal maintenance; 3.3 legacy until 2027-03-31; 4.1 preview | https://www.ruby-lang.org/en/downloads/branches/ |
| Rails | Rails maintenance policy and site | Rails 8.1.4.1 current (released 2026-11-04) | https://guides.rubyonrails.org/maintenance_policy.html |
| HTTP semantics | RFC 9110 | `422 Unprocessable Content`; HTTP methods and status codes | https://www.rfc-editor.org/rfc/rfc9110.html |
| Problem Details | RFC 9457 | `application/problem+json`, five core members, extension members | https://www.rfc-editor.org/rfc/rfc9457.html |
| HTTP caching | RFC 9111 | Cache semantics and validators | https://www.rfc-editor.org/rfc/rfc9111.html |
| OpenAPI | OpenAPI Specification 3.1.0 | Schema dialect JSON Schema 2020-12 | https://spec.openapis.org/oas/v3.1.0.html |
| JWT | RFC 7519 and RFC 8725 | JWT format and best current practices | https://www.rfc-editor.org/rfc/rfc7519.html |
| W3C Trace Context | W3C Recommendation | `traceparent` version 00 fields; all-zero identifiers invalid; `ff` forbidden | https://www.w3.org/TR/trace-context/ |
| OWASP API Top 10 | OWASP API Security Top 10 2023 | API1–API10 categories | https://owasp.org/API-Security/editions/2023/en/0x11-t10/ |
| SSE | WHATWG HTML Living Standard | Event stream format and reconnection | https://html.spec.whatwg.org/multipage/server-sent-events.html |
| WebSocket | RFC 6455 | Upgrade handshake and framing | https://www.rfc-editor.org/rfc/rfc6455.html |
| gRPC | gRPC documentation | HTTP/2-based RPC with Protocol Buffers | https://grpc.io/docs/what-is-grpc/introduction/ |
| Capstone verifier | `04 — Runnable Capstone/verify-polyglot-capstone.mjs` | 12 checks per server; `RATE_LIMIT_MAX=14`; `TARGET_URL` runs one target | local file |

## Coverage matrix

| Module topic | Lesson coverage | Depth and notes |
| --- | --- | --- |
| Ecosystem comparison and stack selection | Lesson 01 | Matrix, support windows, five-question framework, contract parity table, failure modes, decision aid. |
| Concurrency and scheduling | Lesson 02 | All seven models, concurrency versus parallelism, backpressure, runtime diagnosis, bounded worker pool example. |
| Routing, validation, and middleware | Lesson 03 | Comparison table across seven frameworks, strict validation policy, framework fragments; fragments are illustrative, not standalone applications. |
| Data access and persistence | Lesson 04 | ORM patterns, N+1 prevention, locking, money precision example, expand-and-contract migrations; PostgreSQL-specific locking. |
| Security | Lesson 05 | Sessions versus JWTs, OWASP API Top 10 (2023) table, HMAC constant-time example, SSRF range list. |
| API contracts and idempotency | Lesson 06 | RFC 9457 members, contract parity elements, idempotency decision table with runnable example, pagination, additive versioning. |
| Background jobs | Lesson 07 | Queue tools by stack, dual-write, transactional outbox, delivery semantics, idempotent handler example, DLQ. |
| Caching and real-time protocols | Lesson 08 | Four cache layers, TTL jitter, single-flight, ETag example, distributed locks and fencing, SSE/WebSocket/gRPC comparison. |
| Observability | Lesson 09 | Logs, metrics, traces, RED and USE, traceparent anatomy and validation, log correlation example. |
| Testing | Lesson 10 | Test levels, tooling table, Testcontainers, the 12 capstone checks, structural assertion example, test planner. |
| Containers and operations | Lesson 11 | Image rules, probes, graceful shutdown, platform table, fleet memory arithmetic example, FinOps practices. |
| Capstone | Lesson 12 | Contract table, verifier behavior and output shape, `TARGET_URL` mode, eight grouped lab views of the 12 checks, failure modes. |

## Known gaps and decisions

| Gap | Decision | Reason |
| --- | --- | --- |
| No measured benchmark, latency, memory, image-size, or cold-start data | Defer | Values depend on hardware, versions, payload, and configuration; the module explains how to measure and labels illustrative examples instead of inventing numbers. |
| Framework endpoint fragments in Lesson 03 are not full compilable projects | Cover as fragments | The lesson compares boundary structure, not project scaffolding; complete runnable examples are supplied separately in Node.js. |
| Capstone only implements Node.js and Python | Out of scope | The capstone folder is out of scope for this rewrite; Lesson 12 documents `TARGET_URL` for adding other stacks. |
| Practice page and interview question-bank contents were not audited | Out of scope | The rewrite brief excludes `02 — Practice & Challenges` and `03 — Interview Prep`; the index no longer asserts an unverified question count. |
| Exact Java patch release, Adoptium/OpenJDK vendor build details, and Spring Boot support end dates beyond the reviewed project page were not independently re-verified | Defer | Lesson statements stay at the Java 25 LTS and Spring Boot 4.2.1 level that the official project page supports. |
| Redis/Valkey distributed lock safety proofs | Defer | Lesson 08 states the fencing-token requirement and links to the primary discussion rather than presenting a lock recipe as unconditionally safe. |
| Mail, search, payments, and identity-provider integration | Out of scope | Not part of the module's declared comparison scope; mentioned only where needed for security or queue examples. |

## Verification performed

- Official vendor pages and registries listed above were fetched on 2026-12-24 and the recorded versions and dates were read from them.
- The capstone verifier was run from the module root with `node "04 — Runnable Capstone/verify-polyglot-capstone.mjs"`. It returned `parityVerified: true`, `totalPassed: 24`, `totalTests: 24`, with 12 of 12 checks passing for `node-service` and 12 of 12 for `python-service`.
- Lesson code examples were checked by running them with Node.js where the lesson states a command and expected output. The Lesson 06, Lesson 07, Lesson 08, Lesson 09, Lesson 10, Lesson 11, and Lesson 12 complete examples were executed during verification; the Lesson 01, Lesson 02, Lesson 03, and Lesson 04 examples were also executed.
- Inline scripts in all twelve lessons and the module index were extracted and checked with `node --check`; every `getElementById` target was confirmed present in its file; local links and stylesheet references were resolved; previous and next navigation links were checked against lesson order.
- The project validator was run with `node apply-lessons.mjs --track backend --module "17 — Polyglot" --no-build --no-report` and reported zero errors and zero warnings for the module.

## Not verified

- No browser visual or accessibility audit of the rewritten pages was performed; layout depends on the unchanged `polyglot-styles.css`.
- Framework code fragments in Lesson 03 were reviewed against documentation but were not compiled or executed as standalone projects in each ecosystem.
- The exact current Java patch version, OpenJDK vendor builds, and any Spring Boot support dates not shown on the fetched project page were not re-checked.
- The contents of `02 — Practice & Challenges` and `03 — Interview Prep` were not read or validated; question counts there are unverified and not asserted.
- The capstone servers were not load-tested, containerized, or deployed; the verifier checks functional HTTP behavior only.
- Individual lab interactions were checked for script syntax and element targets, not exercised through an automated browser test.
