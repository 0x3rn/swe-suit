# 01 — Backend Fundamentals (100% Plain-English Hub)

A complete, language-agnostic, zero-setup learning hub covering every foundational concept required to engineer reliable, secure, scalable backends (applies equally to Node.js, Python, Go, Java, C#, PHP, and Ruby).

## Contents

- **`index.html`** — Visual hub dashboard.
- **`01 — Core Lessons/`** — 10 plain-English lessons with live interactive browser demos:
  1. `1. howTheWebAndBackendsWork.html` — DNS, TCP/TLS, reverse proxies, stateless horizontal scaling.
  2. `2. httpProtocolMethodsHeadersAndStatusCodes.html` — HTTP/1.1, HTTP/2, HTTP/3 (QUIC), safe vs. idempotent methods, status codes.
  3. `3. restApisRoutingSerializationAndVersioning.html` — Resource URLs, Offset vs. Cursor pagination, RFC 9457 Problem Details, versioning.
  4. `4. architectureLayersMvcAndCleanBoundaries.html` — Controllers, Services, Repositories, Dependency Injection, middleware pipelines.
  5. `5. validationErrorHandlingAndIdempotency.html` — Boundary validation, allowlisting, operational vs. programmer errors, exponential backoff + jitter, idempotency keys.
  6. `6. databasesTransactionsAndPersistenceBasics.html` — SQL vs. NoSQL, ACID, constraints, B-Tree indexes, connection pooling, N+1 queries.
  7. `7. cachingRateLimitingAndQueues.html` — HTTP caching, Redis Cache-Aside, stampedes, Token Bucket rate limiting, background queues & DLQs.
  8. `8. authSessionsJwtAndBackendSecurity.html` — AuthN vs. AuthZ, Argon2id/scrypt passwords, Sessions vs. JWTs, HttpOnly cookies, OWASP defenses (SQLi, IDOR, SSRF, Mass Assignment).
  9. `9. concurrencyRaceConditionsAndDistributedBasics.html` — TOCTOU double-spend bugs, atomic SQL updates, optimistic/pessimistic locking, timeouts, circuit breakers, graceful shutdown (`SIGTERM`).
  10. `10. loggingMonitoringTestingAndDeployments.html` — Structured JSON logs, RED metrics, OpenTelemetry tracing, `/healthz` vs. `/readyz`, Expand-Contract migrations.
- **`02 — Practice & Challenges/interactive-backend-challenges.html`** — 20-Q Mastery Quiz, 10-Level Production Incident Bug-Hunt, and Retry Backoff + Jitter / HTTP Design Lab.
- **`03 — Interview Prep/`** — 200 structured interview Q&As (`1. BackendFundamentalsBasic.js` Q1–100 + `2. BackendFundamentalsAdvanced.js` Q101–200).
