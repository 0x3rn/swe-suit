# 00 — Backend Architecture & Ecosystem Selection Map

This module is the entry decision map for the `02 — Backend` track. It compares seven backend ecosystems, framework styles, deployment topologies, API paradigms, data stores, compute models and concurrency models, then shows how to validate a blueprint and record architecture decisions. Lessons rely on dated official documentation and runnable local examples rather than performance claims or preference.

## Contents

| File or folder | Purpose |
| --- | --- |
| [`index.html`](index.html) | Module overview, prerequisites, learning outcomes, lesson table, coverage notes and out-of-scope list. |
| [`01 — Core Lessons/1. theSevenBackendEcosystemsCompared.html`](01%20%E2%80%94%20Core%20Lessons/1.%20theSevenBackendEcosystemsCompared.html) | Lesson 1: weighted comparison of the seven ecosystems and a version table, with health endpoint examples. |
| [`01 — Core Lessons/2. microFrameworksVsBatteriesIncluded.html`](01%20%E2%80%94%20Core%20Lessons/2.%20microFrameworksVsBatteriesIncluded.html) | Lesson 2: micro-frameworks and batteries-included frameworks, documented components and an Express example. |
| [`01 — Core Lessons/3. monolithModularMonolithAndMicroservices.html`](01%20%E2%80%94%20Core%20Lessons/3.%20monolithModularMonolithAndMicroservices.html) | Lesson 3: monolith, modular monolith and microservices; service extraction signals and ownership model. |
| [`01 — Core Lessons/4. apiParadigmsRestGraphqlGrpcTrpcAndEvents.html`](01%20%E2%80%94%20Core%20Lessons/4.%20apiParadigmsRestGraphqlGrpcTrpcAndEvents.html) | Lesson 4: communication styles, HTTP idempotency, JWT confidentiality and an SSE example. |
| [`01 — Core Lessons/5. databaseAndStorageSelectionMap.html`](01%20%E2%80%94%20Core%20Lessons/5.%20databaseAndStorageSelectionMap.html) | Lesson 5: store categories, Redis persistence, MongoDB transaction requirements, pgvector and a SQLite ledger example. |
| [`01 — Core Lessons/6. computeAndDeploymentModels.html`](01%20%E2%80%94%20Core%20Lessons/6.%20computeAndDeploymentModels.html) | Lesson 6: compute and deployment models, operational requirements and a Node.js shutdown drain example. |
| [`01 — Core Lessons/7. concurrencyAndPerformanceModelsAcrossLanguages.html`](01%20%E2%80%94%20Core%20Lessons/7.%20concurrencyAndPerformanceModelsAcrossLanguages.html) | Lesson 7: concurrency models across seven runtimes, libuv thread pool, measurement guidance and callback ordering. |
| [`01 — Core Lessons/8. realWorldProductBlueprints.html`](01%20%E2%80%94%20Core%20Lessons/8.%20realWorldProductBlueprints.html) | Lesson 8: six illustrative blueprints as hypotheses, validation evidence and a conditional stock update. |
| [`01 — Core Lessons/9. careerRoadmapAndPolyglotLearningOrder.html`](01%20%E2%80%94%20Core%20Lessons/9.%20careerRoadmapAndPolyglotLearningOrder.html) | Lesson 9: T-shaped learning order, primary stack selection, module sequence and a roadmap script. |
| [`01 — Core Lessons/10. architectureDecisionFrameworkAndAdrs.html`](01%20%E2%80%94%20Core%20Lessons/10.%20architectureDecisionFrameworkAndAdrs.html) | Lesson 10: reversibility, innovation tokens, weighted scoring with dated evidence, ADR structure and a score script. |
| [`01 — Core Lessons/map-styles.css`](01%20%E2%80%94%20Core%20Lessons/map-styles.css) | Shared style sheet for the module; unchanged from the original module. |
| [`02 — Practice & Challenges/interactive-map-challenges.html`](02%20%E2%80%94%20Practice%20%26%20Challenges/interactive-map-challenges.html) | Existing practice challenges, linked from the module. Not rewritten in this pass. |
| [`03 — Interview Prep/1. BackendMapBasic.js`](03%20%E2%80%94%20Interview%20Prep/1.%20BackendMapBasic.js) | Existing basic interview question set. Not rewritten in this pass. |
| [`03 — Interview Prep/2. BackendMapAdvanced.js`](03%20%E2%80%94%20Interview%20Prep/2.%20BackendMapAdvanced.js) | Existing advanced interview question set. Not rewritten in this pass. |
| [`PROJECT.md`](PROJECT.md) | Practice brief and capstone brief with observable acceptance criteria mapped to lessons. |
| [`AUDIT.md`](AUDIT.md) | Audit date, changes, corrections, verification performed and what was not verified. |

## How to use this module

1. Start with lesson 1 to establish the weighted criteria and the current version table, then read lessons 2 to 10 in order. Each lesson defines its terms on first use and states its scope before the details.
2. Run the deterministic examples locally where a runtime is available: Node.js 26 for the JavaScript programs and Python 3.11 or newer for the SQLite programs. Lesson 2's Express example additionally requires `npm install express@5.3.0`; lesson 1's Go and FastAPI examples require those runtimes.
3. Treat every version in the lesson tables as recorded on 2026-12-19 and verify the linked official documentation before adopting it. Use the references section of each lesson as the citation trail.
4. Use the demonstration selector in each lesson as a study aid, not as a measurement or a recommendation without the evidence listed in its output.
5. Apply the criteria in [`PROJECT.md`](PROJECT.md) to produce acceptance evidence for the practice brief and the capstone brief. Record architecture decisions with the ADR structure from lesson 10.
6. Practice challenges and interview question sets are supporting assets linked from [`index.html`](index.html); they are maintained separately from the lesson text.

## Documentation checked

All sources below were checked on 2026-12-19 unless a publication or release date is stated. "Version checked" records the version, edition or status shown by the source on that date; a generic "current documentation" entry means the page did not expose a pinned version relevant to the claim.

| Lesson(s) | Source | Version checked | URL | Date checked |
| --- | --- | --- | --- | --- |
| 1, 6, 7, 9 | Node.js releases and support status | v26.15.1 latest Long-Term Support; v24 and v22 also LTS; v27 Alpha | https://nodejs.org/en/about/previous-releases | 2026-12-19 |
| 1, 6, 7 | Node.js API documentation: HTTP, CLI, worker_threads, cluster, event loop guide | Node.js 26 documentation | https://nodejs.org/api/http.html | 2026-12-19 |
| 1, 7 | Node.js event loop, timers and process.nextTick | Current documentation | https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick | 2026-12-19 |
| 1, 2, 9 | Express documentation | 5.3.0 current line; Express 4 end of life 2027-12-31 | https://expressjs.com/ | 2026-12-19 |
| 1, 2, 8, 9 | NestJS documentation | Version 11 | https://docs.nestjs.com/ | 2026-12-19 |
| 1 | Deno runtime documentation | Current documentation (page updated 2026-07-29) | https://docs.deno.com/runtime/ | 2026-12-19 |
| 1 | Bun documentation | 1.5.0 | https://bun.com/docs | 2026-12-19 |
| 1, 2, 8, 9 | FastAPI documentation and PyPI metadata | 0.168.3; requires Python 3.11 or newer | https://pypi.org/project/fastapi/ | 2026-12-19 |
| 1, 2, 8, 9 | Django documentation | 6.1 | https://docs.djangoproject.com/en/stable/ | 2026-12-19 |
| 1, 2, 8, 9 | Laravel documentation | 13.x (installer references PHP 8.5) | https://laravel.com/docs/13.x | 2026-12-19 |
| 1, 2, 8, 9 | Spring Boot documentation | 4.2.0 | https://docs.spring.io/spring-boot/index.html | 2026-12-19 |
| 1, 2, 8, 9 | ASP.NET Core documentation | 11.0 (moniker aspnetcore-11.0, updated 2026-12-01) | https://learn.microsoft.com/en-us/aspnet/core/?view=aspnetcore-11.0 | 2026-12-19 |
| 1, 2, 7, 8, 9 | Go package documentation for net/http; Effective Go | go1.27.5 (published 2026-12-08); Go 1.27 | https://pkg.go.dev/net/http | 2026-12-19 |
| 1, 2, 8, 9 | Ruby on Rails Guides | v8.1.4.1 (Rails 8.1 release notes October 2025) | https://guides.rubyonrails.org/ | 2026-12-19 |
| 1, 5, 7, 8, 10 | PostgreSQL documentation | 19.0 (released 2026-11-19) | https://www.postgresql.org/docs/current/ | 2026-12-19 |
| 5, 8 | SQLite download and write-ahead logging documentation | 3.55.0 | https://www.sqlite.org/download.html | 2026-12-19 |
| 5 | Redis persistence documentation | Current documentation (mentions Redis 8.10 features) | https://redis.io/docs/latest/operate/oss_and_stack/management/persistence/ | 2026-12-19 |
| 5 | MongoDB transaction and production consideration documentation | Current documentation | https://www.mongodb.com/docs/manual/core/transactions/ | 2026-12-19 |
| 5, 8 | pgvector repository and documentation | v1.0.0 | https://github.com/pgvector/pgvector | 2026-12-19 |
| 4, 8, 10 | OpenAPI Specification | 3.2.1, published 2026-09-10 | https://spec.openapis.org/oas/latest.html | 2026-12-19 |
| 4 | GraphQL Specification | September 2026 Edition | https://spec.graphql.org/September2026/ | 2026-12-19 |
| 4 | gRPC introduction documentation | Current documentation | https://grpc.io/docs/what-is-grpc/introduction/ | 2026-12-19 |
| 4 | tRPC concepts documentation | Current documentation | https://trpc.io/docs/concepts | 2026-12-19 |
| 4, 8, 10 | RFC 9110 HTTP Semantics; RFC 5789 PATCH; RFC 6455 WebSocket; RFC 7519 JWT; RFC 7515 JWS; RFC 7516 JWE; RFC 9457 Problem Details; RFC 8259 JSON | RFCs as published by the RFC Editor | https://www.rfc-editor.org/rfc/rfc9110 | 2026-12-19 |
| 4, 8 | WHATWG HTML Living Standard — Server-sent events | Living Standard | https://html.spec.whatwg.org/multipage/server-sent-events.html | 2026-12-19 |
| 5, 8 | Amazon S3, Cloudflare R2 and ClickHouse documentation | Current documentation | https://developers.cloudflare.com/r2/ | 2026-12-19 |
| 5 | Meilisearch and OpenSearch documentation | Current documentation | https://www.meilisearch.com/docs | 2026-12-19 |
| 6, 10 | Google Cloud Run documentation and container runtime contract | Current documentation | https://cloud.google.com/run/docs | 2026-12-19 |
| 6 | AWS Lambda documentation | Current documentation | https://docs.aws.amazon.com/lambda/latest/dg/welcome.html | 2026-12-19 |
| 6 | Cloudflare Workers and Deno Deploy documentation | Current documentation | https://developers.cloudflare.com/workers/ | 2026-12-19 |
| 6, 10 | Kubernetes documentation | v1.38 current documentation | https://kubernetes.io/docs/concepts/overview/ | 2026-12-19 |
| 7, 9 | Python asyncio, multiprocessing, sqlite3 documentation and tutorial | Python 3 documentation (local runtime 3.15.2; FastAPI requires 3.11+) | https://docs.python.org/3/library/asyncio.html | 2026-12-19 |
| 7 | PEP 779 — Criteria for supported status for free-threaded Python | Final PEP | https://peps.python.org/pep-0779/ | 2026-12-19 |
| 7 | OpenJDK JEP 444: Virtual Threads | Finalized in JDK 21 | https://openjdk.org/jeps/444 | 2026-12-19 |
| 7 | Microsoft Learn: C# async/await and ThreadPool | Current .NET documentation | https://learn.microsoft.com/en-us/dotnet/csharp/asynchronous-programming/ | 2026-12-19 |
| 7 | PHP manual for PHP-FPM, Laravel Octane, FrankenPHP, Puma and Ruby documentation | Current documentation (Laravel 13.x Octane page) | https://www.php.net/manual/en/install.fpm.php | 2026-12-19 |
| 1 | npm CLI documentation for npm ci and package-lock.json | npm CLI v11 | https://docs.npmjs.com/cli/v11/commands/npm-ci | 2026-12-19 |
| 4, 5, 8, 10 | Microservices.io Saga pattern; Martin Fowler MonolithFirst and MicroservicePremium | Current articles viewed 2026-12-19 | https://microservices.io/patterns/data/saga.html | 2026-12-19 |
| 10 | Dan McKinley, "Choose Boring Technology" | Published 2015-03-30 | https://mcfunley.com/choose-boring-technology | 2026-12-19 |
| 10 | Michael Nygard, "Documenting Architecture Decisions" | Published 2011-11-15 | https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions | 2026-12-19 |

## Coverage matrix

The matrix maps topics in official documentation and specifications to the lesson where each is used. It describes coverage by topic, not a percentage.

| Documentation area or section | Representative official sources | Lesson(s) |
| --- | --- | --- |
| Runtime release status, support lines and package ecosystems | Node.js releases; framework version selectors; PyPI metadata; Rails Guides | 1 |
| HTTP server and routing basics; framework-supplied features versus team-built features | Express 5.x guide; FastAPI docs; Django docs; Laravel docs; Rails Guides; Spring Boot docs; ASP.NET Core docs; Go net/http | 1, 2 |
| Deployment topology, data ownership, local and distributed transactions, service extraction | Martin Fowler MonolithFirst and MicroservicePremium; PostgreSQL transactions; Node.js modules | 3 |
| HTTP method semantics and idempotency; PATCH; WebSocket; Server-Sent Events; GraphQL execution; gRPC; tRPC; JSON Web Token, Signature and Encryption | RFC 9110; RFC 5789; RFC 6455; WHATWG Server-sent events; GraphQL September 2026; gRPC intro; tRPC concepts; RFC 7519; RFC 7515; RFC 7516 | 4 |
| Relational transactions; SQLite WAL; Redis persistence; MongoDB transactions; pgvector indexes; object and analytical storage roles | PostgreSQL 19; SQLite WAL; Redis persistence; MongoDB transactions manual; pgvector README; S3, R2 docs; ClickHouse docs | 5 |
| Managed container runtime contract, event functions, edge worker runtime, Kubernetes orchestration; scale-to-zero, connection and shutdown behaviour | Cloud Run docs and container contract; AWS Lambda docs; Cloudflare Workers docs; Deno Deploy docs; Kubernetes overview; Node.js HTTP server close behaviour | 6 |
| Concurrency scheduling, thread pools, event loops, virtual threads, GVL/GIL, free-threaded Python, async/await | Node.js event loop and CLI; Python asyncio and PEP 779; Go concurrency; JEP 444; .NET async and ThreadPool; PHP-FPM; Laravel Octane; Puma | 7 |
| Data integrity patterns for a product stack; inventory update under concurrency; token confidentiality | SQLite documentation; PostgreSQL docs; RFC 9110; RFC 7519/7515/7516 | 8 |
| Repository module sequence for the track | Module folder names and lesson references in this repository | 9 |
| Weighted decision methods, one-way/two-way doors, innovation-token metaphor, ADR format | Dan McKinley (2015); Michael Nygard (2011); OpenAPI 3.2.1; PostgreSQL docs; Cloud Run and Kubernetes docs | 1, 10 |

## Known gaps and decisions

| Gap | Decision | Reason |
| --- | --- | --- |
| Measured latency, throughput, cold-start and cost comparisons between ecosystems or deployment models | Out of scope | These depend on workload, hardware, region, plan and date; the module instead requires a measured prototype and labels vendor material as vendor material. |
| Provider pricing, quotas and region availability | Defer; re-check at decision time | Provider pages change frequently; lessons link the official pages and require current evidence. |
| Deep GraphQL schema design, federation and persisted queries | Defer | Lesson 4 covers protocol selection and cost-control risks; schema engineering belongs in a dedicated API module. |
| Kafka operations, delivery tuning and schema registry | Defer | Lesson 4 states delivery expectations and consumer idempotency requirements; broker operations are not part of this selection map. |
| Detailed comparison of MySQL, DynamoDB and Cassandra beyond their category roles | Defer | The track's ecosystem focus is the seven languages and frameworks; alternative store examples are named only to illustrate categories. |
| Embedding-model choice, chunking strategies and vector recall tuning | Defer | Lesson 5 explains pgvector 1.0.0 approximate index trade-offs and requires recall measurement on the team's own dataset. |
| Pinned version numbers for search engine documentation and Deno Deploy | Defer | Sources were checked as current documentation on 2026-12-19 without a version number; verify before adoption. |
| Exact Go, Java, C# and Ruby runnable examples in every lesson | Defer | Runnable examples use Node.js and Python, which is the module prerequisite; other runtimes appear in comparison tables with documentation links. |
| Rewriting practice challenges and interview preparation files | Out of scope | The module brief restricts edits to lessons, index, README, AUDIT and PROJECT; those files are linked as existing supporting assets. |
| Security audit, penetration testing, legal or compliance advice | Out of scope | The module covers architecture selection and points to secure design practices; dedicated security modules and professional review are required. |

## Verification performed

- Ran `node apply-lessons.mjs --track backend --module "00 — Backend Architecture" --no-build --no-report` from the project root; the final run reported 0 errors and 0 warnings for the module.
- Parsed every inline script from the ten lessons and `index.html` with `node --check` after extracting the script bodies; all parsed without syntax errors.
- Checked that every `getElementById` target used by an inline script exists in the same file, and that each `querySelectorAll` selector matches the expected demo checkboxes.
- Resolved every local `href` in the ten lessons and `index.html` against the filesystem; all target files exist, and every lesson includes the `map-styles.css` link and previous/next navigation matching the lesson order.
- Ran the deterministic Node.js examples on Node.js v26.13.1: lesson 1 health endpoint, lesson 4 SSE server with `curl -N`, lesson 6 shutdown drain, lesson 7 ordering script, lesson 9 roadmap script and lesson 10 scoring script. Their observed output matched the stated output where the example was executed on this machine.
- Ran the deterministic Python SQLite examples on Python 3.15.2: lesson 5 ledger transaction and lesson 8 stock reservation; observed output matched the stated output.
- Checked the inline script outputs for removed promotional claims, unsupported figures and corrupted characters through the validator and manual review.

## Not verified

- Go, FastAPI, Express and framework example code that requires runtimes or packages not installed on the verification machine: lesson 1's Go and FastAPI health endpoints, and lesson 2's Express 5.3.0 server (the Express code requires installing the package). Only the lesson 1 Node.js standard-library endpoint and the pure Node.js/Python scripts were executed.
- Cloud provider behaviour, pricing, quotas, cold-start measurements, region availability and managed-service limits; these were taken from official documentation viewed on 2026-12-19 and not tested against live accounts.
- Live HTTP responses of external documentation links and any changes made to those pages after 2026-12-19.
- Behaviour of the existing practice challenges and interview preparation files; they were not modified or run in this pass.
- Formal accessibility, browser rendering or cross-browser testing of the HTML pages in this module.
