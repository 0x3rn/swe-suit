# Project briefs — Module 17

Two briefs are provided: a practice brief that applies the comparison method to a small service decision and contract, and a cross-stack capstone brief that extends the runnable Node.js and Python ledger API with a third implementation.

## Brief 1 — Practice: Stack selection record and ledger contract slice

### Context

A product team operates a Rails 8.1 billing application with a PostgreSQL database. It needs an internal HTTP endpoint that calculates a fee preview for a proposed transfer and a short architecture note recommending how to build and operate the endpoint. The team has four engineers who are fluent in Ruby, have limited Go experience, and maintain the service on call. A vendor has published a benchmark claiming its Go HTTP router has higher request throughput than Rails.

### Functional requirements

1. Produce an architecture decision record (ADR) for the fee-preview service that compares at least three candidate implementations from the seven module ecosystems.
2. The ADR records the chosen stack and framework version, the support end date from the official support page, the primary workload type, the database interaction, and the operational owner.
3. Implement the contract either in a new minimal service in a chosen stack or as a new authenticated endpoint in an existing test harness:
   - `POST /v1/fee-previews` accepts `amountCents` as a positive integer, `currency` as `USD` or `EUR`, and optional `accountId`.
   - Unknown fields are rejected according to one documented policy.
   - Success returns `201` with `feeCents` computed with integer arithmetic and an identifier.
   - Invalid input returns `422` with `Content-Type: application/problem+json`, RFC 9457 core members, and a field-level `errors` array.
   - Missing or invalid bearer token returns `401` with the same Problem Details content type.
   - A request carrying another tenant's `accountId` returns `404` with the same Problem Details content type.
   - Replaying an `Idempotency-Key` with the same body returns the stored `201` and header `Idempotency-Replayed: true`; the same key with a different body returns `409` with `application/problem+json`.
   - A `traceparent` request header with a valid version `00` value is propagated in logs as `traceId`.

### Constraints

- Do not use the vendor benchmark as decision evidence; the ADR must label it as a vendor benchmark and state why it is insufficient.
- Do not record invented latency, memory, image-size, or cost figures. If the team measures the fee endpoint, record hardware, runtime versions, payload, and warm-up procedure.
- Fee calculation must use integer minor units and reject negative, zero, and non-integer amounts.
- The service implementation is limited to the endpoint above and one automated test file for it; database persistence may be in-memory for the practice brief.

### Observable acceptance criteria

| Criterion | Testable statement | Supporting lessons |
| --- | --- | --- |
| AC1 Stack selection evidence | The ADR lists three candidate stacks with a trade-off, chosen version, official support end date, and rationale tied to team workload and operating capacity. | Lesson 01 |
| AC2 Benchmark treatment | The ADR contains the phrase "vendor benchmark" next to the vendor throughput claim and explains that it does not measure the fee workload. | Lesson 01, Lesson 11 |
| AC3 Concurrency plan | The ADR states whether the fee computation runs in-process or in a worker and names the bounded downstream resource (database or connection pool). | Lesson 02 |
| AC4 Validation and mass assignment | A request with an unknown field or invalid bounds returns `422` with `application/problem+json` and a non-empty `errors` array; tenant identity cannot be supplied or overridden in the body. | Lesson 03, Lesson 05, Lesson 06 |
| AC5 Money representation | A test with `amountCents = 2500` returns an integer `feeCents`; a test with `0`, `-1`, and `25.5` each returns `422`. | Lesson 04 |
| AC6 Object-level authorization | A request authenticated as tenant B with tenant A's `accountId` returns `404` with `application/problem+json` and no account data. | Lesson 05, Lesson 06 |
| AC7 Idempotency behavior | Repeating the same key and body returns the original identifier and `Idempotency-Replayed: true`; repeating the key with a different amount returns `409` with `application/problem+json`. | Lesson 06 |
| AC8 Trace correlation | Sending `traceparent: 00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01` results in a log record whose `traceId` is `4bf92f3577b34da6a3ce929d0e0e4736`. | Lesson 09 |
| AC9 Automated evidence | The test file exits with status 0, and every check above has a named test that fails when the corresponding behavior is removed. | Lesson 10 |
| AC10 Operational note | The ADR specifies readiness and liveness endpoints, a graceful shutdown step on `SIGTERM`, and states that memory limits are to be set from measurements rather than defaults. | Lesson 11 |

## Brief 2 — Cross-stack capstone: add a third implementation and verify parity

### Context

The module ships two capstone servers, `04 — Runnable Capstone/node-service/server.mjs` (Node.js) and `04 — Runnable Capstone/python-service/server.py` (Python), plus the verifier `04 — Runnable Capstone/verify-polyglot-capstone.mjs`. Both local targets pass the 12 checks per runtime when the verifier runs with both servers. A team wants to validate that the contract is genuinely portable by implementing the same API in a third stack (for example Go 1.27, PHP 8.6 with Laravel 13, Java 25 with Spring Boot 4.2, C# on .NET 10 LTS, or Ruby 4.0 with Rails 8.1) and running the same black-box suite against it.

### Functional requirements

1. Implement a new server in a stack different from Node.js and Python, outside the original `node-service` and `python-service` directories, without modifying the verifier's existing checks or the two existing implementations.
2. The new server listens on a configurable address and port, reads `WEBHOOK_SECRET` and `RATE_LIMIT_MAX` from environment variables, and exposes the contract in Lesson 12:
   - `GET /health`
   - `POST /v1/accounts`
   - `GET /v1/accounts/:id`
   - `POST /v1/transfers`
   - `POST /v1/webhooks/settlement`
   - Per-tenant rate limiting with `429` and `Retry-After: 60`
3. Use tokens `tok-tenant-alpha` (tenant `tenant_alpha`) and `tok-tenant-beta` (tenant `tenant_beta`) to match the verifier fixtures.
4. Use durable or shared storage, or document the in-memory limitation explicitly. If a database is used, provide a schema migration that creates accounts, a unique idempotency store keyed by tenant and key, a unique processed-webhook table, and a ledger table; the transfer debit, credit, ledger insert, and idempotency record must commit in one transaction.
5. Run the verifier against the new server with `TARGET_URL=http://127.0.0.1:<port>` and include the JSON report in the submission.

### Constraints

- Do not edit files under `04 — Runnable Capstone/node-service`, `04 — Runnable Capstone/python-service`, or the verifier script. The grader runs the original verifier unchanged.
- The verifier's `TARGET_URL` mode runs 12 checks against one target and skips the runtime-name assertion; the report must show `totalTests: 12` and `totalPassed: 12` for that target.
- Do not return stack traces, framework default error pages, or HTML errors; every error response must use `application/problem+json`.
- Signature comparison must use constant-time comparison over equal-length byte buffers after validating the header format.
- No fabricated performance claims in the submission; a load test is optional and must state its environment if included.

### Observable acceptance criteria

| Criterion | Testable statement | Supporting lessons |
| --- | --- | --- |
| AC1 Build and start | The new server starts locally from documented commands, prints a readiness line with its port, and responds `200` to `GET /health` with `status: "ok"` and its runtime label. | Lesson 01, Lesson 11 |
| AC2 Contract parity | `node "04 — Runnable Capstone/verify-polyglot-capstone.mjs"` with `TARGET_URL` pointed at the new server reports `totalPassed: 12` and `totalTests: 12`, and the unmodified dual-runtime run still reports 24 passed of 24. | Lesson 10, Lesson 12 |
| AC3 Error envelope | For every failed check in the verifier, the response status matches expectation, `Content-Type` includes `application/problem+json`, and the body contains RFC 9457 members with a 32-character `traceId`. | Lesson 05, Lesson 06 |
| AC4 Account creation and property-level protection | `POST /v1/accounts` with injected `role: "admin"` and `tenantId: "tenant_beta"` under `tok-tenant-alpha` returns `201`, sets `tenantId` to `tenant_alpha`, omits `role`, and returns `balanceCents: 10000`. | Lesson 03, Lesson 05, Lesson 12 |
| AC5 Concurrency safety | With concurrent transfer requests against one source account, the sum of debits never exceeds the initial balance, and every rejected overdraft returns `409` without changing either balance. | Lesson 02, Lesson 04 |
| AC6 Idempotency atomicity | A repeated `Idempotency-Key` with the same body returns the stored transfer identifier and `idempotency-replayed: true`; a different body under the same key returns `409`; killing the process after commit and retrying still produces one ledger effect. | Lesson 04, Lesson 06 |
| AC7 Webhook integrity and deduplication | A valid HMAC-SHA256 signature over the raw body returns `200` with `accepted: true` and `duplicate: false`, then `duplicate: true` on resend of the same `eventId`; a tampered payload returns `401` with `application/problem+json`. | Lesson 05, Lesson 07, Lesson 12 |
| AC8 Rate limiting | Repeated authenticated requests from tenant alpha past the configured limit return `429` with `application/problem+json` and `Retry-After: 60`, while tenant beta remains unaffected by alpha's exceeded limit unless the chosen policy documents otherwise and the verifier still passes. | Lesson 05, Lesson 06, Lesson 12 |
| AC9 Trace propagation | `GET /health` with a valid `traceparent` returns a response `traceparent` sharing the incoming 32-hex trace identifier with a new 16-hex span identifier and flags `01`; an invalid input still returns `200` with a generated 32-hex trace identifier. | Lesson 09, Lesson 12 |
| AC10 Outbox or job evidence | If the implementation sends confirmation jobs or webhooks asynchronously, a business write and an outbox row commit atomically, and a worker deduplicates an event delivered twice by an event identifier unique constraint. | Lesson 07 |
| AC11 Operational readiness | The submission documents a container build as a non-root user, separate liveness and readiness endpoints, a `SIGTERM` drain sequence, and memory settings derived from a measured local run with the measurement method stated. | Lesson 11 |
| AC12 Honest reporting | The submission lists the exact runtime, framework, and package versions used, their support status as checked on the submission date, every command run, and any check or environment that was not verified. | Lesson 01, Lesson 10, AUDIT conventions |
