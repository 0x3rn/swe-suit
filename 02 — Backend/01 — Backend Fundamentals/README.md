# 01 — Backend Fundamentals

A ten-lesson module on how a backend serves a request. The material is language-agnostic and uses PostgreSQL, HTTP RFCs and OWASP guidance as concrete references. The lessons were rebuilt to the documentation standard in `_PLATFORM/CONTENT_STANDARD.md`; coverage is scoped to the module title, not to every backend topic.

## Contents

| Path | Purpose |
| --- | --- |
| `index.html` | Module overview: purpose, prerequisites, outcomes, lesson table, exercise, coverage and scope. |
| `01 — Core Lessons/1. howTheWebAndBackendsWork.html` | Request path, DNS, TCP/TLS, reverse proxies, statelessness, horizontal scaling. |
| `01 — Core Lessons/2. httpProtocolMethodsHeadersAndStatusCodes.html` | HTTP/1.1, HTTP/2, HTTP/3, safe and idempotent methods, headers, status codes. |
| `01 — Core Lessons/3. restApisRoutingSerializationAndVersioning.html` | REST constraints, routing, JSON, Problem Details, pagination, versioning. |
| `01 — Core Lessons/4. architectureLayersMvcAndCleanBoundaries.html` | Layered boundaries, MVC, dependency injection, middleware. |
| `01 — Core Lessons/5. validationErrorHandlingAndIdempotency.html` | Validation, error taxonomy, idempotency keys, retries. |
| `01 — Core Lessons/6. databasesTransactionsAndPersistenceBasics.html` | Relational and non-relational stores, ACID, isolation, constraints, indexes, pooling, N+1. |
| `01 — Core Lessons/7. cachingRateLimitingAndQueues.html` | HTTP caching, cache-aside, stampede, rate limiting, queues and outbox. |
| `01 — Core Lessons/8. authSessionsJwtAndBackendSecurity.html` | Authentication, authorization, password storage, sessions, JWT, OWASP API risks. |
| `01 — Core Lessons/9. concurrencyRaceConditionsAndDistributedBasics.html` | TOCTOU, lost updates, locking, distributed failure, shutdown. |
| `01 — Core Lessons/10. loggingMonitoringTestingAndDeployments.html` | Logs, metrics, traces, health checks, tests, deployment strategies. |
| `01 — Core Lessons/backend-styles.css` | Shared style sheet. Unchanged during the rebuild. |
| `02 — Practice & Challenges/interactive-backend-challenges.html` | 20-question quiz, 10 incident cases, backoff calculator. Existing material, not rewritten. |
| `03 — Interview Prep/1. BackendFundamentalsBasic.js` | 100 core questions and answers. Existing material, not rewritten. |
| `03 — Interview Prep/2. BackendFundamentalsAdvanced.js` | 100 advanced questions and answers. Existing material, not rewritten. |
| `PROJECT.md` | Acceptance criteria for the module and for the consolidation exercise. |
| `AUDIT.md` | Audit record, corrections, verification evidence and known limitations. |

## How to use the module

Open `index.html` in a browser. No build step, server, database or network connection is required. Each lesson is standalone; the shared style sheet is loaded from `01 — Core Lessons/backend-styles.css`, so the files should stay in their module-relative locations. The demonstrations are browser models, not live services.

Suggested sequence: read a lesson, run its demonstration, answer the review questions without notes, then attempt the matching section of the practice file. The interview banks are revision material.

## Documentation-standard rebuild

The ten lessons and `index.html` were rewritten in December 2026 to the structure required by `_PLATFORM/CONTENT_STANDARD.md`: numbered sections, a scope statement, failure modes, authoritative references and 8 review questions per lesson. Styles, scripts, element identifiers, local links and demonstrations were preserved. Demonstration logic was corrected where it contradicted the prose (the cursor-pagination URL and the B-tree height model).

The following were **not** rewritten and are not claimed to meet the standard:

- `02 — Practice & Challenges/interactive-backend-challenges.html`
- `03 — Interview Prep/1. BackendFundamentalsBasic.js`
- `03 — Interview Prep/2. BackendFundamentalsAdvanced.js`
- `01 — Core Lessons/backend-styles.css`

The supporting files still use the earlier informal voice and contain a small number of simplified claims (for example, the quiz describes keyset pagination as an O(1) seek and calls idempotency retries "completely safe"). `AUDIT.md` records this as a known gap.

## Documentation checked

The coverage matrix was checked against the following sources on 2026-12-07. RFC versions are the published editions; PostgreSQL, OWASP, Kubernetes and OpenTelemetry pages are the current documentation on that date.

| Source | Version or URL checked |
| --- | --- |
| HTTP Semantics | RFC 9110, June 2022 — https://www.rfc-editor.org/rfc/rfc9110 |
| HTTP Caching | RFC 9111, June 2022 — https://www.rfc-editor.org/rfc/rfc9111 |
| HTTP/1.1, HTTP/2, HTTP/3 | RFC 9112, RFC 9113, RFC 9114, June 2022 — https://www.rfc-editor.org/rfc/rfc9112 |
| QUIC | RFC 9000, May 2021 — https://www.rfc-editor.org/rfc/rfc9000 |
| HPACK | RFC 7541, May 2015 — https://www.rfc-editor.org/rfc/rfc7541 |
| PATCH | RFC 5789, March 2010 — https://www.rfc-editor.org/rfc/rfc5789 |
| Problem Details | RFC 9457, July 2023 — https://www.rfc-editor.org/rfc/rfc9457 |
| Idempotency-Key | draft-ietf-httpapi-idempotency-key-header-09, 21 November 2026 — https://datatracker.ietf.org/doc/html/draft-ietf-httpapi-idempotency-key-header |
| JWT, JWS, JWE | RFC 7519, RFC 7515, RFC 7516, May 2015 — https://www.rfc-editor.org/rfc/rfc7519 |
| JWT best current practices | RFC 8725, May 2020 — https://www.rfc-editor.org/rfc/rfc8725 |
| PostgreSQL manual | PostgreSQL 19 current manual, checked 2026-12-07 — https://www.postgresql.org/docs/current/ |
| OWASP cheat sheets | Current pages, checked 2026-12-07 — https://cheatsheetseries.owasp.org/ |
| OWASP API Security Top 10 | 2023 edition — https://owasp.org/API-Security/editions/2023/en/0x11-t10/ |
| W3C Trace Context | W3C Recommendation, 2021 — https://www.w3.org/TR/trace-context/ |
| Kubernetes probes and termination | v1.37 documentation, checked 2026-12-07 — https://kubernetes.io/docs/ |
| OpenTelemetry | Current documentation, checked 2026-12-07 — https://opentelemetry.io/docs/ |
| REST | Fielding, *Architectural Styles and the Design of Network-based Software Architectures*, 2000 — https://www.ics.uci.edu/~fielding/pubs/dissertation/rest_arch_style.htm |

## Coverage matrix

| Documentation area | Lesson |
| --- | --- |
| DNS (RFC 1034/1035), TCP (RFC 9293), TLS 1.3 (RFC 8446), HTTP semantics (RFC 9110), forward and reverse proxies, forwarded headers (RFC 7239), stateless scaling | 1 |
| HTTP/1.1 (RFC 9112), HTTP/2 (RFC 9113), HTTP/3 (RFC 9114), QUIC (RFC 9000), HPACK (RFC 7541), method properties and status codes (RFC 9110), PATCH (RFC 5789), 429 (RFC 6585) | 2 |
| REST constraints and representations (Fielding), routing, JSON (RFC 8259), timestamps (RFC 3339), problem details (RFC 9457), linking (RFC 8288), Sunset (RFC 8594), offset and keyset pagination, versioning strategies | 3 |
| Layered architecture (Fowler), hexagonal architecture (Cockburn), clean architecture (Martin), MVC (Reenskaug, framework documentation), dependency injection, middleware ordering | 4 |
| Boundary validation and mass assignment (OWASP), error taxonomy, problem details (RFC 9457), idempotent methods (RFC 9110), Idempotency-Key (IETF draft), retry policy and jitter | 5 |
| Relational and non-relational models, ACID, isolation levels and anomalies (PostgreSQL manual), constraints, B-tree indexes, `EXPLAIN`, write-ahead logging, connection limits, PgBouncer, N+1 queries, migrations | 6 |
| HTTP caching (RFC 9111), stale extensions (RFC 5861), validators and conditional requests, cache-aside, stampede mitigation, token bucket and other rate limiters (IETF rate-limit draft), queue delivery semantics, visibility timeout and dead-letter queues (AWS SQS), transactional outbox | 7 |
| Authentication and authorization, password storage (OWASP, RFC 9106), session management and cookies (OWASP, RFC 6265), JWT/JWS/JWE (RFC 7519/7515/7516), JWT best practices (RFC 8725), OAuth 2.0 scope (RFC 6749), OWASP API Security Top 10 (2023), BOLA, SQL injection, SSRF, CSRF | 8 |
| TOCTOU (CWE-367), lost updates, conditional updates, row locks and isolation (PostgreSQL manual), optimistic concurrency, distributed locking and fencing, timeouts and retries, CAP and PACELC, replication lag, graceful shutdown (Kubernetes, Node.js) | 9 |
| Structured logging (OWASP, Twelve-Factor), metrics (RED, USE, percentiles), SLOs and alerting (Google SRE), OpenTelemetry and W3C Trace Context, liveness and readiness probes (Kubernetes), test levels, canary, blue-green, expand and contract | 10 |

## Known gaps and decisions

| Gap | Decision |
| --- | --- |
| OAuth 2.0 and OpenID Connect flows, identity-provider integration | Out of scope. Lesson 8 states the distinction between OAuth 2.0 and OpenID Connect and covers token validation, but does not teach flow design. Cover in the authentication track. |
| WebAuthn and passkey implementation | Mentioned as an authentication factor; implementation is out of scope. |
| TLS configuration, cipher suites, key management | Out of scope. Lesson 1 covers the handshake at the level needed to understand the request path. |
| Database replication setup, failover, sharding, storage internals | Out of scope. Lesson 6 covers isolation and indexing; lesson 9 covers replication lag as a failure mode. |
| Cloud, container orchestration, service mesh, infrastructure as code | Out of scope. Lesson 10 covers deployment strategies and probes, not platform administration. |
| Framework-specific implementation (Express, NestJS, Django, Rails, Spring) | Examples only. The lessons state concepts; the linked framework documentation remains the authority. |
| Performance engineering, capacity planning, load-balancer algorithms | Out of scope. Caching and rate limiting are covered as correctness and load-control mechanisms. |
| Language-specific concurrency primitives (threads, goroutines, worker threads) | Out of scope. Lesson 9 covers shared state, database concurrency control and distributed failure, not runtime schedulers. |
| Practice and interview files written to the documentation standard | Deferred. They are retained as supporting material; the audit records the limitation. |
| A runnable capstone project | Not present. The module provides a consolidation exercise and `PROJECT.md` acceptance criteria instead. The standard's `04 — Runnable Capstone` directory is not part of this module. |
| Browser-executed demonstrations under automation | The demonstrations were executed in a DOM harness during the audit; they were not opened in a full browser by an automated browser driver. See `AUDIT.md`. |

## Verification

The audit ran the following checks from the module directory:

- structural check of all ten lessons (title, scope, numbered headings, failure modes, references, 6–8 review questions, preserved demo identifiers, local links, tag balance);
- prohibited-language scan (exclamation marks, "let's", marketing terms, filler, second person outside review questions);
- inline-script syntax check with the JavaScript parser;
- demonstration behavior test in a minimal DOM harness (38 assertions in the final run; an earlier, more granular run used 49);
- module index link and lesson-table check;
- external reference URL status check.

Results and limitations are recorded in `AUDIT.md`. No claim of complete coverage of backend engineering is made.
