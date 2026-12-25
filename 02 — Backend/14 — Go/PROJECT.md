# Project briefs — 14 — Go

This file defines two specifications for practice: a **practice brief** for a small instrumented service and a **capstone brief** for a multi-tenant webhook delivery service. Both are specifications only. No starter repository, tests, or runnable project are bundled with this module.

The criteria are written so they can be checked by a person or an automated test. Lesson numbers refer to the lessons in `01 — Core Lessons/`.

---

## 1. Practice brief — Instrumented order API

### 1.1 Context

A team is moving a small order service to Go 1.27. The service must create, read, list, and cancel orders stored in PostgreSQL, expose the behavior through an HTTP API built on `net/http`, and stay correct when clients retry requests or cancel them concurrently. The service is a single binary deployed as a non-root container image.

### 1.2 Functional requirements

1. **Create an order.** `POST /orders` accepts a JSON body with `customer_id`, `sku`, and `quantity`. A successful request returns `201 Created`, a `Location` header, and the stored order as JSON.
2. **Idempotency.** `POST /orders` requires an `Idempotency-Key` header. A retry with the same key and the same request body returns the original status and body without creating a second order. The same key with a different body returns `422`. A missing key returns `400`. The key record, the request fingerprint, the stored response, and the order row are written in one transaction.
3. **Read and list.** `GET /orders/{id}` returns one order or `404`. `GET /orders?limit=&cursor=` returns orders for the authenticated customer in a stable order with a keyset cursor and a documented maximum page size. An invalid or tampered cursor returns `400`.
4. **Cancel.** `POST /orders/{id}/cancel` changes an active order to cancelled. Cancellation is idempotent by `Idempotency-Key` and uses a conditional update or row lock, so two concurrent cancellations produce one success and one conflict. Cancelling a non-cancellable order returns `409`.
5. **Persistence.** The service uses PostgreSQL through `database/sql` with the third-party pgx driver or through `pgxpool`. Schema constraints enforce positive quantity and uniqueness of `(customer_id, idempotency_key)`. Every query receives the request context. Every `rows` value is closed and `rows.Err()` is checked. Serialization failures (SQLSTATE `40001`) retry the whole transaction with bounded attempts and backoff.
6. **HTTP behavior.** The server sets explicit read-header, read, write, and idle timeouts, caps request body size, and recovers handler panics at one boundary while logging the stack trace. On `SIGTERM` or `SIGINT`, the server stops accepting connections, lets in-flight requests finish within a bounded shutdown timeout, and exits with status 0.
7. **Outbound notification.** After an order is created, the service sends one webhook with a background context derived from the request. The webhook client has a finite timeout, disables redirects or validates every redirect target, drains and closes response bodies, retries only failures that are safe to retry with backoff and jitter, and refuses destinations whose resolved address is loopback, private, link-local, unspecified, multicast, or an IPv4-mapped IPv6 form of those ranges. A destination allowlist or HTTPS-only policy is applied before dialing.
8. **Observability.** Each request emits one structured JSON log record to standard output with a request identifier, method, matched route pattern, status, and duration. Logs exclude `Authorization` headers, cookies, and request bodies. A runtime-adjustable log level is exposed through configuration. A readiness endpoint checks database connectivity; a liveness endpoint reports the process state. `pprof` handlers are served only on a separate loopback-only admin listener.
9. **Project storage.** Any generated PDF or receipt stored for an order is written and read through an `os.Root` opened on the service's storage directory. The API never accepts a raw filesystem path.

### 1.3 Constraints

- **Toolchain:** Go 1.27.x. Code that uses a feature introduced earlier is marked with that release. The module targets a single Linux binary built with `CGO_ENABLED=0` when dependencies permit.
- **Dependencies:** the standard library, pgx v5, and `golang.org/x/sync/errgroup` are allowed. A web framework or ORM is not used. `sqlc` may be used to generate database code.
- **Database:** PostgreSQL current release. The total maximum connections across all replicas plus administrative headroom stays below the server's `max_connections`. Pool settings are configurable and recorded with the reasoning.
- **Security:** all SQL uses placeholders. Secrets come from environment variables and are never logged. Webhook destinations must pass the address policy after `netip.Addr.Unmap()`.
- **Determinism:** unit tests do not depend on wall-clock sleeps or public network access. Virtual time is used where the code waits on timers.
- **Deployment:** the container image runs as a non-root user, has certificate authorities and time-zone data, and sets `GOMEMLIMIT` below the container memory limit with measured headroom. Tuning values are configuration, not hardcoded overrides.

### 1.4 Acceptance criteria

Each criterion is observable by a test, a command, or an HTTP client. The lesson column names the lessons that teach the mechanism.

| ID | Acceptance criterion | Lesson(s) |
| --- | --- | --- |
| P1 | `go vet ./...`, `go test ./...`, and `go test -race -count=1 ./...` pass from a clean checkout. | 6, 10 |
| P2 | A valid create request returns `201` with a `Location` header and a JSON body. Replaying the same key and body returns the same status and body, and the database contains exactly one order row. The same key with a different body returns `422`; a missing key returns `400`. | 4, 7, 9 |
| P3 | Two concurrent create requests with the same key produce one order row and two consistent responses; a unique constraint or transaction serialization prevents duplicates. | 6, 9 |
| P4 | Two concurrent cancel requests for the same order produce one success and one `409`, and the order is cancelled once. A cancellation retried with the same key returns the first response. | 6, 9 |
| P5 | Cross-customer reads and cancellations return `403` or `404` according to the documented policy; the policy is stated in the service README. | 7, 9 |
| P6 | Listing with a cursor returns no duplicate or missing orders when a new order is inserted ahead of the cursor; an invalid cursor returns `400`; a request above the maximum page size is rejected or clamped as documented. | 7, 9 |
| P7 | The HTTP handler tests inspect status, headers, and decoded JSON rather than raw error-message bytes. An unsupported method returns `405` with an `Allow` header. A request body above the configured limit is rejected without reading additional bytes into memory beyond the limit. | 7, 10 |
| P8 | Killing a request context cancels the in-flight database query; a query error is wrapped with `%w` and mapped to `404`, `409`, or `500` with `errors.Is` or `errors.As`. A handler panic is recovered at one boundary and logged with a stack trace while the process keeps serving. | 4, 5, 7 |
| P9 | `SIGTERM` stops new connections, completes or cancels in-flight requests within the configured shutdown timeout, and exits with status 0. `http.ErrServerClosed` is not logged as a crash. | 7 |
| P10 | The webhook client refuses `http://169.254.169.254/`, `http://127.0.0.1/`, `http://[::ffff:127.0.0.1]/`, private ranges, and non-allowlisted hosts; the test covers an IPv4-mapped IPv6 loopback address. Response bodies are drained and closed. A retryable failure is attempted no more than the configured limit. | 8 |
| P11 | A virtual-time test using `testing/synctest` exercises the retry backoff schedule without waiting for real time. The test completes in virtual time and asserts the delay sequence. A fuzz target runs on a request-decoding function without panics on malformed UTF-8, duplicate keys, or truncated bodies. | 4, 10 |
| P12 | A benchmark using `b.Loop()` and `b.ReportAllocs()` reports `ns/op`, `B/op`, and `allocs/op` for the hot JSON encode or decode path; the Go version and CPU are recorded next to the results. | 10 |
| P13 | Log output is one JSON object per line with `request_id`, `method`, `route`, `status`, and `duration`; tests search the output for secret sentinel values and find none. The log level changes at run time through the documented mechanism. Readiness returns not-ready when the database is unreachable and ready when it is reachable; liveness stays successful in both cases. | 11 |
| P14 | The public `ServeMux` does not serve `/debug/pprof/`; the admin listener binds to loopback and serves `pprof` handlers. A heap or goroutine profile can be fetched from the admin address during a test. | 7, 11 |
| P15 | Stored receipts are accessible only through an `os.Root`; `../` traversal and a symlink pointing outside the storage root both fail. Webhook trigger tokens are generated with `crypto/rand.Text` and compared with `crypto/subtle.ConstantTimeCompare`. Order identifiers are UUIDs generated with the standard `uuid` package. | 3, 12 |
| P16 | The container runs as a non-root user; an HTTPS request from the container succeeds, and `time.LoadLocation` loads a named zone. `CGO_ENABLED=0`, `-trimpath`, and symbol stripping are present in the build stage. `govulncheck ./...` reports no reachable known vulnerabilities for the module graph at the check date, and the result plus the toolchain patch version are recorded. | 1, 11, 12 |
| P17 | `runtime.MemStats` or `debug.ReadGCStats` and a short `gctrace=1` run in staging are recorded with `GOMEMLIMIT` set below the container limit. The reported values and headroom are documented; no fixed container size is claimed as a rule. | 11, 12 |
| P18 | `database/sql` statistics and configuration show `MaxOpenConns` as configured; a test that opens and closes many queries leaves no checked-out connections after completion. The sum of per-replica pools plus other clients is below PostgreSQL `max_connections`. | 9 |

### 1.5 Definition of done

All criteria P1 to P18 pass or are explicitly documented as not verified with a reason. A short report records the Go version, PostgreSQL version, browser and CPU used for benchmarks, the number of replicas assumed in the connection budget, and any criterion deferred.

---

## 2. Capstone brief — Multi-tenant webhook delivery service

### 2.1 Context

A platform needs to deliver webhooks for tenant events with at-least-once semantics. Tenants register HTTPS endpoints, the service accepts events, and background workers deliver each event to every matching endpoint. Deliveries can fail and must be retried; receivers may be slow, unavailable, or adversarial. Operators need structured logs, runtime profiles, and the ability to inspect a recent execution trace after a latency spike without running a trace recorder continuously.

The capstone combines HTTP servers and clients, relational persistence, concurrency control, context cancellation, testing under virtual time, observability, security controls, garbage collection tuning, and container deployment.

### 2.2 Functional requirements

1. **Tenant and endpoint management.** `POST /v1/endpoints` registers an HTTPS URL and a signing secret is derived or stored according to the documented policy. `GET /v1/endpoints` lists the tenant's endpoints. `DELETE /v1/endpoints/{id}` stops future deliveries to the endpoint. Tenant identity is established from an API token generated with `crypto/rand.Text` and verified in constant time; one tenant cannot read or modify another tenant's endpoints, events, or deliveries.
2. **Event intake.** `POST /v1/events` accepts an event type and JSON payload, requires an `Idempotency-Key`, stores the event and one delivery row per matching endpoint in one transaction, and returns `202 Accepted` with the event identifier. Replaying the same key with the same payload returns the original response and creates no new rows. The same key with a different payload returns `422`.
3. **Delivery worker.** A bounded pool of worker goroutines claims pending deliveries from PostgreSQL and sends each with a PostgreSQL-generated attempt identifier. Workers never exceed the configured concurrency limit, and claiming uses row locks or `FOR UPDATE SKIP LOCKED` so two workers do not send the same pending delivery concurrently.
4. **Retries and backoff.** A non-2xx response or transport error schedules a retry with exponential backoff and jitter until a configured maximum attempt count. `Retry-After` on `429` or `503` is honored when it is within the remaining deadline. Each delivery has an overall context deadline. A cancel request for an event stops further attempts; a delivery already in flight may still reach the receiver, and receivers deduplicate by the delivery identifier header.
5. **Outbound HTTP safety.** Every request is HTTPS with a finite timeout. Redirects are disabled or each redirect target is revalidated by the same policy. The transport resolves the destination and rejects any address that is loopback, private, link-local, unspecified, multicast, or an IPv4-mapped IPv6 form of those ranges after `Unmap()`. DNS rebinding and hostnames that resolve to mixed public and private addresses are rejected. Response bodies are drained up to a configured cap and closed.
6. **Storage of delivery artifacts.** For debugging, the service stores each failed response body under a configured spool directory through `os.Root`, keyed by tenant and delivery identifier. Stored files are never served directly from the filesystem by the public listener; an authenticated admin handler reads them through the root.
7. **Admin and operations.** A separate admin listener on loopback serves `/debug/pprof/` (including the Go 1.27 `goroutineleak` profile) and a `/healthz` health endpoint. The public listener exposes `/livez` and `/readyz`. A flight recorder keeps a bounded execution-trace window; when a request exceeds a configurable latency threshold, a snapshot is written to a configured path with a bounded rate limit.
8. **Observability.** Public requests and delivery attempts emit structured JSON logs with correlation identifiers (`request_id`, `event_id`, `delivery_id`, and `trace_id` when a trace is active). Metrics concepts are documented: the log fields and database queries needed to compute delivery success rate, attempt latency, retry count, and queue depth are listed, including which dimensions are bounded. Credentials, signing secrets, payload bodies, and API tokens are never logged.
9. **Graceful shutdown.** On `SIGTERM`, the service stops accepting HTTP requests, stops claiming new deliveries, waits for in-flight HTTP handlers and in-flight deliveries up to a shutdown timeout, and releases claimed-but-unsent deliveries back to pending so another replica can process them. No delivery is silently dropped; duplicates after a crash are allowed under at-least-once semantics and documented.
10. **Configuration and migrations.** All limits, timeouts, pool sizes, and memory settings come from documented environment variables. Database schema changes ship as ordered SQL migrations applied before the new binary serves traffic, with an explicit expand-and-contract note when a change is not backward compatible.

### 2.3 Constraints

- **Toolchain and dependencies:** Go 1.27.x, PostgreSQL current release, `net/http`, `database/sql` with pgx v5 or `pgxpool`, `golang.org/x/sync/errgroup`, `golang.org/x/vuln/cmd/govulncheck`, and optionally `sqlc`. No web framework and no ORM. OpenTelemetry packages may be added only if the exporter and sampling configuration are documented; the core criteria do not depend on an external collector.
- **Concurrency:** every goroutine started by the service has an owner, a cancellation path, and a wait point. Shared state is guarded by a documented synchronization mechanism and tested with `-race`.
- **Database:** total connections across all replicas plus administrative headroom stay below `max_connections`. Transactions stay short and never contain outbound HTTP calls.
- **Security:** placeholder parameters only; constant-time comparison for tokens; `os.Root` containment for spooled files; no secrets in logs or error responses; webhook signing uses a standard MAC construction and the secret is not emitted in logs.
- **Tests:** deterministic where possible; `testing/synctest` for backoff and timer behavior; integration tests against a disposable PostgreSQL database enabled by an environment variable and skipped with a clear message when it is absent. No test depends on the public internet.
- **Deployment:** a multi-stage Dockerfile builds a static binary (`CGO_ENABLED=0`, `-trimpath`, `-ldflags="-s -w"`) and runs it as `nonroot` from a distroless static image with certificate authorities and time-zone data. The deployment sets `GOMEMLIMIT` below the container limit from measurements; `GOGC` and `GOMAXPROCS` are documented rather than assumed.

### 2.4 Acceptance criteria

| ID | Acceptance criterion | Lesson(s) |
| --- | --- | --- |
| C1 | `go vet ./...`, `go test ./...`, `go test -race -count=1 ./...` pass. The race detector reports no races in ingestion, worker pool, retry scheduler, or shutdown tests. | 6, 10 |
| C2 | Registering an endpoint over plain HTTP, to a loopback address, to an RFC 1918 address, or to `[::ffff:127.0.0.1]` is rejected or fails at delivery without opening a connection. A redirect from an allowed host to a blocked host is not followed. An allowlisted HTTPS `httptest`-style TLS server receives the delivery. | 8, 12 |
| C3 | Event intake with a new key writes one event and one delivery per matching endpoint atomically; a constraint failure leaves no partial rows. Replaying the key returns the same status and body with no new rows. The same key with a different payload returns `422`. | 7, 9 |
| C4 | Two workers started against one pending delivery cause exactly one HTTP request. The claim query uses row locking or `SKIP LOCKED`; a test asserts the attempt count is one. | 5, 9 |
| C5 | A receiver returning `500` causes retries with increasing jittered delays and stops at the configured maximum attempt count. A `429` with `Retry-After` delays the next attempt by at least the indicated interval when it fits the deadline. A delivery past its overall deadline is marked failed and not retried. | 5, 8, 10 |
| C6 | A `testing/synctest` test exercises the backoff scheduler in virtual time, asserts the planned attempt times, and completes without real sleeps. Stopping the parent context ends the scheduler and a goroutine-count check shows no growth after many cycles. | 5, 10 |
| C7 | A receiver that never finishes its response causes the client timeout to fire; the response body is closed and the delivery is scheduled for retry. A slow receiver does not block other workers beyond the configured concurrency limit; a concurrency counter test proves the limit is never exceeded. | 5, 8 |
| C8 | On `SIGTERM`, `/readyz` becomes not-ready, new claims stop, in-flight handlers and deliveries finish or release claims within the shutdown timeout, and the process exits with status 0. A test or scripted run shows no delivery stuck in a claimed state afterward. | 5, 7 |
| C9 | Cross-tenant requests for endpoints, events, deliveries, and spooled artifacts return `403` or `404` according to the documented policy. API token comparisons use `crypto/subtle.ConstantTimeCompare`; tokens generated at provisioning use `crypto/rand.Text`; no token, signing secret, or raw payload appears in logs, checked with sentinel values. | 12 |
| C10 | Spooled response bodies are readable only through an `os.Root`; `../` paths and symlinks that escape the spool fail. Event and delivery identifiers use the standard `uuid` package. | 3, 12 |
| C11 | Every delivery attempt logs one JSON record with identifiers and outcome; request logs include `request_id`, method, matched route pattern, status, and duration. Changing the log level at run time changes verbosity without restarting. The metrics section documents bounded label values for delivery status, attempt outcome, endpoint, and queue depth without tenant or delivery identifiers as labels. | 11 |
| C12 | The public listener does not expose `/debug/pprof/`. The loopback admin listener serves CPU, heap, goroutine, and `goroutineleak` profiles. After a load test that completes its work, the goroutineleak profile reports no leaked goroutines blocked on unreachable primitives; a deliberately leaked goroutine in a test fixture is reported by the profile. | 11 |
| C13 | A flight recorder snapshot is written when a slow request crosses the configured threshold, at most once per configured interval, and `go tool trace` opens the snapshot. The overhead and snapshot size are recorded; the bounds are described as hints per the `runtime/trace` documentation. | 11 |
| C14 | Handler panics are recovered at one boundary with a logged stack; errors are wrapped with `%w` and classified with `errors.Is`/`As`; database outage returns `503` on `/readyz` and a consistent error response on API routes while `/livez` stays successful. | 4, 7 |
| C15 | A fuzz target runs against the event payload validator and the webhook URL parser; seeded malformed inputs run under `go test`, and a timed fuzz run does not panic. A benchmark using `b.Loop()` and `b.ReportAllocs()` reports the JSON encode/decode cost, with Go version and CPU recorded. | 10 |
| C16 | Database integration tests run against a disposable PostgreSQL instance, cover serialization retry of the whole transaction on SQLSTATE `40001`, verify `rows.Close` and `rows.Err` handling, and assert that pool statistics show no checked-out connections after completion. The cluster connection budget (replicas times pool maximum plus admin headroom) is below `max_connections`. | 9 |
| C17 | The container image runs as a non-root user without a shell; an outbound HTTPS request succeeds and `time.LoadLocation` resolves a named zone; a read-only root filesystem works with a writable mounted spool directory. The image size and binary size are measured and recorded, not assumed. | 1, 12 |
| C18 | `GOMEMLIMIT` is set below the container memory limit using measurements of live heap and non-Go memory. A staged load run with `GODEBUG=gctrace=1` and runtime heap profiles shows the chosen limit in effect. `GOMAXPROCS` is left automatic on Linux or set with a documented reason. `govulncheck ./...` reports no reachable known vulnerabilities at the check date, and the toolchain patch version is recorded. | 1, 11, 12 |
| C19 | The README documents the at-least-once semantics, duplicate-suppression identifier, retry policy, secret-handling policy, connection budget, environment variables, migration order, and every criterion that was not verified with its reason. | 4, 8, 9, 12 |

### 2.5 Definition of done

The service builds and runs from the documented commands; criteria C1 to C19 pass or are listed as not verified with a specific reason; the database is left in a clean state by integration tests; and the final report records the Go version, PostgreSQL version, container base image digest, machine used for benchmarks, and the measured memory and connection budgets.
