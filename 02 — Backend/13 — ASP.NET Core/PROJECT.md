# PROJECT — 13 ASP.NET Core

Status: documentation rewrite complete. Verification is manual and script-based; no .NET SDK, database or container
runtime is available on the authoring host, so the briefs below describe acceptance criteria for a learner or
maintainer to run in a suitable development environment.

## Purpose

This document records what the module delivers and how that delivery is checked. It has three parts:

1. acceptance criteria for the module documentation and lessons;
2. one practice brief for a focused API exercise;
3. one capstone brief for a service that applies the whole module.

The module ships no starter code, runnable project or test harness. The briefs are specifications, not packaged
solutions.

## Deliverables

| Deliverable | Required state |
| --- | --- |
| `index.html` | Module overview with purpose, prerequisites, learning outcomes, a table linking all twelve lessons, practice and supporting assets, coverage notes, out-of-scope topics and links to `README.md`, `AUDIT.md` and `PROJECT.md`. |
| `01 — Core Lessons/1. whatIsAspNetCoreKestrelHostingAndMiddlewarePipeline.html` | Standard lesson: scope, numbered sections, failure modes, references, review questions and preserved demonstration. |
| `01 — Core Lessons/2. dependencyInjectionLifetimesKeyedServicesAndOptions.html` | Same structure; DI lifetimes, keyed services and options verification. |
| `01 — Core Lessons/3. minimalApisRouteGroupsTypedResultsAndControllers.html` | Same structure; Minimal APIs, typed results, filters and MVC comparison. |
| `01 — Core Lessons/4. validationAsyncValidationOpenApi32AndProblemDetails.html` | Same structure; validation, OpenAPI versions, Problem Details and exception handling. |
| `01 — Core Lessons/5. authenticationJwtOidcCookiesPasskeysAndAuthorization.html` | Same structure; authentication schemes, passkeys, authorization, CORS and CSRF. |
| `01 — Core Lessons/6. efCoreDapperIntegrationMigrationsAndScopedDbContext.html` | Same structure; EF Core, Dapper, migrations and transactional outbox. |
| `01 — Core Lessons/7. hybridCacheOutputCachingRateLimitingAndResilience.html` | Same structure; caching, rate limiting and HTTP resilience. |
| `01 — Core Lessons/8. realTimeServerSentEventsSignalRAuthRefreshAndGrpc.html` | Same structure; SSE, SignalR and gRPC. |
| `01 — Core Lessons/9. backgroundServicesChannelsPeriodicTimerAndGracefulShutdown.html` | Same structure; background services, channels and graceful shutdown. |
| `01 — Core Lessons/10. testingWebApplicationFactoryIntegrationAndTestcontainers.html` | Same structure; integration testing, Testcontainers, Respawn and WireMock.Net. |
| `01 — Core Lessons/11. observabilityOpenTelemetryHealthChecksAndAspire.html` | Same structure; OpenTelemetry, logging, health probes and `.NET Aspire`. |
| `01 — Core Lessons/12. nativeAotMinimalApisKestrelHardeningDockerAndProductionOps.html` | Same structure; Native AOT, Kestrel limits, forwarded headers and containers. |
| `README.md` | Contents, usage, documentation checked with versions and URLs, coverage matrix, gaps with decisions, verification performed and not verified. |
| `AUDIT.md` | Audit date, files reviewed and changed, corrections with specific wrong and corrected claims, verification performed and explicit not-verified items. |
| `PROJECT.md` | This file: module acceptance criteria, practice brief and capstone brief. |
| `01 — Core Lessons/aspnet-styles.css` | Unchanged. Existing visual design preserved. |
| `02 — Practice & Challenges/interactive-aspnet-challenges.html` | Unchanged supporting asset. Not claimed to meet the documentation standard. |
| `03 — Interview Prep/1. AspNetCoreBasic.js` | Unchanged supporting asset. 100 questions. |
| `03 — Interview Prep/2. AspNetCoreAdvanced.js` | Unchanged supporting asset. 100 questions. |

## Module acceptance criteria

### A. Structure

- A.1 Twelve lesson files exist with their original filenames in `01 — Core Lessons/`.
- A.2 Each lesson has one `<h1>` in sentence case and a `Scope:` paragraph immediately after it.
- A.3 Each lesson has at least four numbered `<h2>` sections and no unnumbered section headings.
- A.4 Each lesson has a section whose bare heading is `Failure modes and edge cases`.
- A.5 Each lesson has a `References` section with authoritative links, each carrying `target="_blank"` and `rel="noopener noreferrer"`.
- A.6 Each lesson has a final `Review questions` `<h2>` with an `<ol>` of 5–8 questions and no answers or lists after it.
- A.7 Each lesson retains its original `<head>` metadata, style sheet link, top bar, hero eyebrow, demonstration markup, element identifiers, inline script, previous/next links and footer.
- A.8 `index.html` retains its head/style markup and links all twelve lessons, the Arcade page, both interview banks and `README.md`, `AUDIT.md`, `PROJECT.md`; every local link resolves.

### B. Voice and content

- B.1 No exclamation marks, "let's", marketing adjectives, analogies, rhetorical questions, first-person narration or second-person address outside review questions.
- B.2 Every abbreviation and term is expanded or defined at first use.
- B.3 Version-specific claims name the version and cite the release notes or documentation.
- B.4 No lesson or document claims complete coverage or presents a demonstration figure as a measurement.
- B.5 Known incorrect or exaggerated claims from the earlier version are corrected and recorded in `AUDIT.md`.

### C. Behaviour

- C.1 Every inline script parses as JavaScript and its referenced element identifiers exist in the document.
- C.2 Every local `href` and `src` resolves to an existing file.
- C.3 The previous/next chain runs through all twelve lessons and ends at the Arcade page.
- C.4 External reference links return an HTTP success or redirect status on the check date.

### D. Documentation

- D.1 `README.md` lists documentation versions, URLs and dates checked, a coverage matrix, gaps with decisions, verification performed and what was not verified.
- D.2 `AUDIT.md` records files changed, specific corrections, verification evidence and an explicit not-verified section.
- D.3 Demonstrations are described as fixed illustrative models; environment limitations (no .NET SDK, no database, no browser driver) are stated.

### E. Scope control

- E.1 No file outside the module directory is modified.
- E.2 `aspnet-styles.css`, `02 — Practice & Challenges/` and `03 — Interview Prep/` are unchanged.
- E.3 No platform build or content-index rebuild is run as part of this documentation task.

## Practice brief — Hardened orders API

### Context

A small team needs an orders API that can be reviewed for correctness and operational readiness. The service manages
orders stored in PostgreSQL, accepts payments through an outbound HTTP client, and exposes health endpoints. The
exercise is intentionally limited to a single service so each concern can be verified before the capstone adds
realtime and background-processing requirements.

### Functional requirements

1. CRUD-like order endpoints: create an order, fetch one by identifier, list orders with pagination, and cancel an
   order. Use Minimal APIs and route groups (lesson 3).
2. Request validation using the built-in validation support for Minimal APIs (lesson 4); validation failures return
   RFC 9457 Problem Details with `400` or `422` as documented by the implementation, and unhandled exceptions return a
   Problem Details response without stack traces.
3. JWT bearer authentication with an asymmetric signing key and authorization policies for `Reader` and `Admin`
   roles plus a resource-based rule so users can read only their own orders (lesson 5).
4. PostgreSQL persistence through EF Core with a scoped `DbContext` or a pooled `DbContextFactory`; migrations are
   applied explicitly; the connection string comes from configuration (lesson 6).
5. A typed `HttpClient` for the payment gateway configured with `AddStandardResilienceHandler()`; a non-idempotent
   payment endpoint is not retried without an idempotency key (lessons 6–7).
6. `HybridCache` for read-through caching of order details with explicit tag invalidation on update; output caching
   is disabled for authenticated responses (lesson 7).
7. Per-user or per-IP rate limiting on write endpoints with `429` and a meaningful rejection response (lesson 7).
8. `/health/live` checks only process health; `/health/ready` checks PostgreSQL and the payment dependency with
   short timeouts (lesson 11).

### Constraints

- Target ASP.NET Core 10 (LTS) or 11; state which target framework and package versions are used.
- Use configuration and secret storage appropriate to the environment; no credentials in source control.
- All code must compile with the .NET SDK's nullable and warnings-as-errors settings.
- Integration tests use a real PostgreSQL engine (Testcontainers is recommended) rather than the EF Core in-memory
  provider (lesson 10).
- If the host has no Docker daemon, document how the integration tests are skipped or run elsewhere; do not silently
  replace the database provider.

### Observable acceptance criteria

The implementation is verified by sending HTTP requests and inspecting responses and database state. Commands should
be documented by the learner (for example `dotnet build`, `dotnet test`, and HTTP requests with `curl` or a test
client).

| ID | Given | When | Then | Lessons |
| --- | --- | --- | --- | --- |
| P-1 | The service starts with valid configuration | `GET /health/live` and `GET /health/ready` are called | Both return `200` when the database is available and liveness succeeds independently of database state. | 1, 11 |
| P-2 | PostgreSQL is reachable | `GET /health/ready` is called after PostgreSQL is stopped | Readiness returns a non-success status within its timeout; liveness still returns `200`. | 11 |
| P-3 | An unauthenticated request | `POST /api/orders` or `GET /api/orders/{id}` is called without a valid token | The response is `401` with `WWW-Authenticate`; no order is created or returned. | 5 |
| P-4 | A user authenticated as `Reader` | The user calls `POST /api/orders` | The response is `403`; no row is written. | 5 |
| P-5 | A valid create request | The request is sent | The response is `201` with a `Location` header; the order exists in PostgreSQL and a follow-up `GET` returns it. | 3, 4, 6 |
| P-6 | A create request with an invalid field | The request is sent | The response is `400` or `422` with `application/problem+json`; the body has `type`, `title`, `status`, `detail` or validation errors, and no stack trace. | 4 |
| P-7 | An order owned by user A | User B requests it | The response is `403` or `404` according to the documented policy; the order is not exposed. | 5 |
| P-8 | An order exists and is cached | The order is updated or cancelled, then fetched again | The next read returns the updated state; the previous cached entry is not served. | 7 |
| P-9 | A configured write rate limit | The burst limit is exceeded | Excess requests return `429` with retry information documented by the implementation. | 7 |
| P-10 | The payment dependency returns a transient `503` once and then `200` | A payment request is sent | The client retries according to the resilience pipeline and the caller receives the successful result; the gateway stub records the attempts. | 7, 10 |
| P-11 | A list endpoint is requested with a page size and cursor | A second order is inserted and the next page is requested | No order appears twice across pages under the documented ordering, and the page size limit is enforced. | 3, 6 |
| P-12 | The integration test suite runs | `dotnet test` is executed | Tests pass against a disposable PostgreSQL container and fail if the ownership predicate or validation is removed. | 4, 10 |

## Capstone brief — Production orders and notifications service

### Context

A service needs to accept orders, process payments, publish order status updates to connected clients, and run
background work for outbox delivery. The service will be deployed behind a reverse proxy in Kubernetes. The capstone
combines the practice brief's requirements with realtime delivery, background processing, observability, container
packaging and edge hardening. It is the module's consolidation exercise; no starter repository is supplied.

### Functional requirements

1. **HTTP surface:** Minimal APIs grouped by resource; typed results from handlers; OpenAPI document generated,
   including YAML and XML comments if supported by the chosen version; an exception handler that returns Problem
   Details (lessons 3–4).
2. **Validation:** built-in Minimal API validation for synchronous rules and at least one asynchronous rule using
   the .NET 11 async validation API when targeting .NET 11; the same rule returns a Problem Details validation
   response (lesson 4).
3. **Identity and access:** JWT bearer authentication with token validation parameters or OpenID Connect discovery;
   an authorization policy for `Admin`, a resource-based policy for order ownership, CORS for one allowed origin,
   and Fetch Metadata or anti-forgery protection for cookie-based browser endpoints (lesson 5).
4. **Persistence:** EF Core with migrations for orders and outbox messages; Dapper used for at least one read query;
   a transactional outbox written in the same transaction as the order state change; a `BackgroundService` reads
   pending outbox messages and marks them published (lessons 6, 9).
5. **Resilience and caching:** `HybridCache` with tag invalidation for order reads; output cache for an anonymous
   catalogue endpoint with tag eviction; per-user rate limiting on write endpoints; typed `HttpClient` for payments
   with standard resilience handler and idempotency handling for payment capture retries (lesson 7).
6. **Realtime:** SignalR hub that broadcasts order status changes from the outbox worker, with a Redis backplane
   when more than one instance runs; a server-sent events endpoint for a read-only status stream; a gRPC unary method
   for internal inventory lookup or an equivalent service (lesson 8).
7. **Background processing:** at least one `BackgroundService` with a bounded channel, `PeriodicTimer` and
   cancellation-aware shutdown; scoped DbContext access through a scope factory; configurable shutdown timeout
   (lesson 9).
8. **Observability:** OpenTelemetry traces, metrics and logs exported over OTLP to a collector endpoint from
   configuration; `[LoggerMessage]` source-generated log methods in application code; request trace correlation;
   `/health/live` (self only) and `/health/ready` (PostgreSQL and Redis) (lessons 10–11).
9. **Deployment artifact:** an OCI container built with `dotnet publish /t:PublishContainer` from a chiseled base
   image and running as non-root, or a documented equivalent; either the JIT-hosted app or a Native AOT build of a
   compatible endpoint set, with Native AOT compatibility notes (lesson 12).
10. **Edge configuration:** trusted proxy `KnownProxies`/`KnownNetworks` and forwarded headers enabled ahead of rate
    limiting and authentication; Kestrel request-body, header and timeout limits set from documented assumptions;
    HTTPS terminated at the proxy or configured in Kestrel; middleware order documented and tested (lessons 1, 12).

### Constraints

- Target ASP.NET Core 10 (LTS) or 11 and EF Core 10 or 11; record the versions in the repository.
- Do not commit secrets; configuration comes from environment variables or a secret store.
- Native AOT is required only for the subset of endpoints chosen for it; if full AOT is not feasible because of
  chosen libraries, document the specific blockers and publish a JIT container instead. Do not suppress AOT
  warnings without explaining them.
- Integration tests must use a real PostgreSQL engine and must not depend on the in-memory EF Core provider.
- Any Kubernetes manifests, Docker configuration or collector configuration are illustrative unless the learner runs
  them in an environment with those tools.
- The service must remain functional when started without `.NET Aspire`; Aspire is optional local orchestration.

### Observable acceptance criteria

| ID | Given | When | Then | Lessons |
| --- | --- | --- | --- | --- |
| C-1 | A clean environment with the listed SDKs and Docker | The documented build, migration and start commands are run | The app builds with no errors, migrations apply, and `/health/live` and `/health/ready` return `200`. | 1, 6, 10, 12 |
| C-2 | The service is running | A request is sent with an invalid body for each validation rule, including the async rule on .NET 11 | Every invalid request returns `400` or `422` Problem Details with field errors and no stack trace; valid requests return the documented success status. | 3, 4 |
| C-3 | Two users with distinct tokens | User B requests or cancels user A's order | The response is `403` or `404` per documented policy; the order state is unchanged. | 5 |
| C-4 | An order is created | The payment gateway stub returns `503` twice then `200`, and the outbox worker runs | The order reaches `paid` once; the gateway sees the retry attempts; the outbox message is marked published once. | 6, 7, 9 |
| C-5 | The payment gateway stub returns `503` beyond the retry budget | The request is sent | The caller receives a `5xx` Problem Details response consistent with the documented error contract; the outbox or order state records the failure without duplicating a capture. | 4, 7, 9 |
| C-6 | Two service instances share the Redis backplane | A client connected to instance A listens for order status while an order changes on instance B | The connected client receives the status update once after the outbox worker publishes it. | 8, 9 |
| C-7 | A browser or HTTP client opens the server-sent events endpoint | An order status changes | A properly formatted event arrives for the matching order and the endpoint does not block other requests. | 8 |
| C-8 | The gRPC endpoint is called from a test client | A known SKU is requested | The response matches the inventory stub; an unknown SKU returns the documented gRPC status code. | 8 |
| C-9 | A cached order read and the anonymous catalogue endpoint have populated the cache | The order is updated and the catalogue is unpublished | The next reads return the updated state and the catalogue endpoint returns the updated status; no stale cached response is served after tag eviction. | 7 |
| C-10 | A write endpoint has a configured rate limit | Requests exceed the limit | Excess responses are `429` and include retry information when the limiter provides it; the limit is partitioned by the documented key. | 7 |
| C-11 | A process is sent a termination signal while the outbox worker has an in-flight message | The service shuts down | The in-flight message either completes and is marked published or remains pending for redelivery; no exception escapes startup as an unhandled background error. | 9 |
| C-12 | OpenTelemetry export is configured to a collector endpoint | Requests are made and the outbox worker runs | Traces, metrics and logs arrive at the collector, spans carry W3C trace context across the HTTP call and background processing, and log records use structured properties rather than interpolated strings. | 11 |
| C-13 | PostgreSQL is stopped while the service is running | `/health/live` and `/health/ready` are called | Liveness remains `200`; readiness returns failure within its timeout. | 11 |
| C-14 | The app runs behind the provided proxy configuration | A client sends a forged `X-Forwarded-For` from an untrusted source, then a legitimate request through the configured proxy | The untrusted header is ignored; the legitimate client address reaches rate limiting and logs as the proxy reports it. | 1, 12 |
| C-15 | The risk in the container image is inspected | The image is started and a shell command is attempted | The image runs as non-root; a shell is absent on the chiseled image; the app listens on the documented port; startup fails fast clearly if required configuration is missing. | 12 |
| C-16 | The published output is tested | The integration and smoke tests run against the published container or Native AOT binary and the source build | Tests pass against the published artifact with the chosen feature set; if Native AOT is used, publish produces no unresolved AOT warnings. | 10, 12 |

## Out of scope

- Frontend single-page application implementation beyond minimal test clients.
- Identity provider implementation, OAuth 2.0/OpenID Connect flow design and WebAuthn ceremony implementation.
- Cloud-provider provisioning, infrastructure as code, Kubernetes cluster administration, ingress controller
  installation and service mesh configuration.
- Load or performance benchmarking; the acceptance criteria check behavior, not throughput figures.
- Production database backup, replication, failover and disaster recovery drills.
- Packaging a starter solution or a graded grading harness with the module.

## Change log

- 2026-12-18: Audit date for documentation rewrite; module overview, twelve lessons, README and AUDIT revised; this
  project document added.
- 2026-12-23: Documentation references rechecked and module documents finalized.
