# Project briefs — 00 — Backend Architecture & Ecosystem Selection Map

This file contains one practice brief and one capstone brief for the module. Each brief states its context, functional requirements, constraints and observable acceptance criteria. A criterion is met only when the named evidence exists and the stated check has been run; unverified criteria must be recorded as not verified.

## 1. Practice brief: tenant invoice and payment service

### Context

An individual or pair builds a small backend service for a business-to-business (B2B) Software as a Service (SaaS) product. Tenants create invoices, record payments against them and receive a confirmation notification after a committed payment. The exercise tests whether the learner can apply the ecosystem, framework, API, data and compute criteria from lessons 1 to 8 while recording decisions with the methods from lesson 10. The service can run locally; no cloud account or real customer data is required.

### Functional requirements

1. Store tenants, invoices and payment records. Every API (Application Programming Interface) operation is scoped to the authenticated tenant; a tenant identifier supplied in a request body cannot override the authenticated tenant.
2. Expose HTTP (Hypertext Transfer Protocol) endpoints to create and read invoices and to record a payment. Recording a payment accepts an `Idempotency-Key` header supplied by the client.
3. Recording a payment writes balanced double-entry ledger rows (equal debits and credits in integer minor units) and marks the invoice paid in one database transaction. Ledger rows are append-only through the API; no endpoint updates or deletes them.
4. Insert a notification event in the same transaction as the payment. A separate worker process reads the event and writes a confirmation message to a local sink (a file or an HTTP test receiver). The worker may be written in the primary stack, but it must be a separate process from the HTTP server.
5. Return errors using the RFC 9457 Problem Details format with a stable `type` or `code` field.
6. Record at least three Architecture Decision Records (ADRs): stack and framework choice, API style and authentication, and data store with deployment topology. Each follows the ADR structure in lesson 10.

### Constraints

- The primary service uses one of the seven ecosystems in the track and a framework from lesson 2. The chosen versions and their official documentation are recorded in the decision records and the project README.
- The primary store is PostgreSQL 19 or SQLite 3.55.0. Redis may be used only for cache or ephemeral data, and the loss of cached data must not lose an invoice, payment or ledger row.
- The project must run from a clean checkout with documented commands. Dependency locks are committed.
- No real personal, card or bank data is used. Secrets are supplied through environment variables or a local untracked configuration file and are not committed.
- The project is a learning exercise, not a financial product. Do not claim compliance, security certification or performance figures that were not tested.

### Acceptance criteria

| ID | Acceptance criterion (observable or testable) | Evidence required | Supporting lessons |
| --- | --- | --- | --- |
| P1 | The stack ADR states criteria, weights, scores, the weighted total, source links with access dates and the date recorded. | ADR file plus a calculation check; a reviewer can reproduce each weighted total from the stated weights and scores. | 1, 2, 10 |
| P2 | Every documented HTTP route is described in a machine-readable API description (OpenAPI 3.2.1 or the framework-generated version, with the exact version stated). A contract test or validator reports no schema errors against the test requests. | API description file and validator or test output. | 2, 4 |
| P3 | A request authenticated as tenant B for tenant A's invoice returns 403 or 404 and contains no invoice data from tenant A. A test asserts both the status and the absence of tenant A's invoice number in the response. | Automated test output with the request and response status. | 3, 8 |
| P4 | Two payment requests with the same `Idempotency-Key` and the same invoice produce one payment record, one balanced pair of ledger rows and the same response status and payment identifier. A different key on an already-paid invoice returns 409 or 422 and writes no ledger rows. | Automated test output plus row counts before and after each request. | 4, 5, 8 |
| P5 | If a failure is forced after the first ledger insert and before commit, the transaction rolls back: invoice status, payment count and ledger count are unchanged from before the request. | Test that raises the failure, with database queries showing unchanged values. | 5, 8 |
| P6 | For every recorded payment, the sum of debit amounts equals the sum of credit amounts, amounts are stored as integers representing minor units, and no floating-point column exists in the ledger schema. | Test output and schema inspection. | 5, 8 |
| P7 | A committed payment leaves exactly one notification event available to the worker. Re-running the worker with the same event does not produce a second confirmation in the sink; the event is marked processed and a duplicate is ignored by event identifier. | Worker test showing one sink entry after two processing attempts. | 4, 5, 8 |
| P8 | The ADR for the compute model names connection pool size, shutdown behaviour and cold-start or scale-to-zero considerations. A shutdown test starts a slow request, sends the termination signal used by the chosen model, and records that the in-flight response completed within the documented grace period and new connections were refused. | ADR section and test output or log excerpt. | 6 |
| P9 | A clean install from the committed lockfile succeeds using the package manager's documented frozen-install command, and the README states that a lockfile does not make builds bit-for-bit reproducible across platforms and toolchains. | Clean install command output and README statement. | 1, 2 |
| P10 | Each ADR contains Title, Status, Context, Decision, Consequences (including at least one negative or accepted cost) and Revisit trigger. A superseded ADR, if any, remains in the repository marked superseded with a link to the replacement. | ADR files and checklist review. | 10 |

## 2. Capstone brief: two-runtime order fulfilment platform

### Context

The learner or team integrates a primary stack with one contrasting runtime from the seven ecosystems. The scenario is an order fulfilment platform: an Order API owns catalog, stock and order data in a relational database, and a Fulfilment Worker in a second runtime consumes business events from an outbox-backed queue and sends customer notifications to a local test receiver. The capstone tests architecture decisions, cross-runtime contracts, data ownership, idempotency, transaction boundaries, graceful shutdown and honest measurement.

### Functional requirements

1. The Order API lets a client browse products, place an order with an idempotent checkout request and read order status. Checkout reserves stock only if sufficient quantity exists and records the stock movement, order and event in one database transaction.
2. The Fulfilment Worker, written in a different runtime from the Order API, consumes order-created events. It sends a confirmation to a local HTTP receiver or file sink, marks the event processed and records delivery attempts. Delivery is at-least-once; duplicate events must not send duplicate confirmations.
3. The worker may update order fulfilment state only through a documented API endpoint or an event contract. It must not connect to the Order API's business tables. Database permissions or separate schemas must reflect this boundary.
4. Returning a failure after an earlier step within checkout rolls back the stock reservation and prevents an event from being published.
5. Both processes expose a health endpoint, write structured logs with a correlation identifier and expose at least one counter or gauge for requests or jobs and errors.
6. Both processes handle their platform's termination signal: the API completes in-flight requests within a deadline and refuses new connections; the worker stops fetching new events and either finishes or releases the current event.
7. The repository contains ADRs for ecosystem and framework choice, topology and service extraction, API contract and authentication, data stores, and compute model; a runbook with start, test, backup and restore commands; and an API description.
8. A load test run against checkout and order status records the exact command, concurrency, duration, runtime versions, hardware and observed latency/error figures. The report labels the run as a single-environment measurement, not a general benchmark.

### Constraints

- Two distinct runtimes from lesson 1 are required: the Order API uses one primary stack and the Fulfilment Worker uses another. Each may use only its own process; shared in-process libraries do not satisfy the two-runtime requirement.
- Primary data is stored in PostgreSQL 19 or SQLite 3.55.0. A local queue or database-backed outbox is acceptable. If Redis is used, it is limited to cache or ephemeral state whose loss does not lose an order, stock movement or pending event.
- The system runs locally or on a local development machine with documented commands. Cloud services and managed platforms are optional; a cloud deployment choice must still be justified with the lesson 6 criteria and dated documentation.
- All version claims cite official documentation with URLs and dates. No performance comparison is stated unless measured in this project with the method disclosed.
- No real customer data, payment credentials or production secrets are used. The repository must not contain secrets; dependency lockfiles are committed.
- If signed JSON Web Tokens (JWTs) are used for authentication, the design must treat them as readable by holders, keep confidential fields out of the payload, and describe their integrity-only protection accurately.

### Acceptance criteria

| ID | Acceptance criterion (observable or testable) | Evidence required | Supporting lessons |
| --- | --- | --- | --- |
| C1 | ADRs cover stack/framework, topology, API, data and compute decisions. At least two ADRs include criteria, weights, scores, weighted totals and dated source links; a reviewer can recompute the totals and identify which choices were classified as one-way doors and why. | ADR set, calculation check and reviewer checklist. | 1, 2, 3, 4, 5, 6, 10 |
| C2 | The Order API has a machine-readable API description covering every route used by the worker and tests, and an error test for an unknown route and a validation failure both return RFC 9457 Problem Details with the documented media type. | API description plus contract validator output and error-response test. | 2, 4 |
| C3 | A contract test between the Order API's event or API schema and the Fulfilment Worker fails when a required field is removed or renamed in a test fixture, and passes for the committed contract. | Failing and passing contract-test output or log. | 3, 4 |
| C4 | Repeating a checkout with the same `Idempotency-Key` returns the same order identifier and leaves one order, one stock decrement and one event. Two concurrent checkouts for the last unit result in exactly one success and one documented rejection (409 or 422), with stock never below zero. | Automated tests and final stock/order/event counts. | 4, 5, 7, 8 |
| C5 | The Fulfilment Worker has no database grant or connection string permitting direct access to the Order API's business tables. An attempted direct query or connection by the worker's credentials fails, and the event/API contract test passes. | Database role or permission test output and repository configuration. | 3, 5 |
| C6 | A checkout failure injected after stock reservation leaves stock unchanged, creates no order and creates no event. Separately, a committed order always has one outbox event. | Two test outputs with before/after row counts. | 5, 8 |
| C7 | Processing the same event twice produces one confirmation at the sink. An event whose handler always fails stops after the configured retry limit, is recorded in a dead-letter destination, and does not block another valid event. | Worker tests with sink count, attempt count and dead-letter record. | 4, 6, 8 |
| C8 | On termination signal, the Order API completes an in-flight slow request within its grace deadline and refuses new connections. The worker stops accepting new events and either completes or returns the current event so it can be retried; logs show the sequence for both processes. | Shutdown test output for both processes. | 6, 7 |
| C9 | A backup of the primary database is restored into an empty local database using the runbook commands, and a verification query matches order, stock and outbox counts before and after restore. If Redis is used, stopping and clearing it does not lose orders, stock movements or pending events. | Restore command output, before/after query output and Redis-loss test. | 5, 8 |
| C10 | Each process exposes a health endpoint, emits structured log entries with a correlation identifier and no secret values, and reports at least one request/job counter and one error counter. A test request can be traced from API log to worker log using the identifier. | Sample logs, metric output and a check for absent secret values. | 6, 7 |
| C11 | The load test command and its output record runtime and library versions, hardware, concurrency, duration, latency distribution and error rate. The report labels it as a local measurement and contains no unmeasured comparison with another ecosystem or platform. | Load test script, raw output and report. | 1, 7, 10 |
| C12 | Cross-tenant or cross-customer access tests return 403 or 404 with no foreign data. If JWTs are used, a test decodes a token and asserts that no confidential fields are present, and the documentation states that a signed token is not encrypted. | Security test output and documentation excerpt. | 4, 8 |
| C13 | The project README maps each component to the lesson concepts it applies, names the contrasting runtime and explains which mechanism (for example concurrency model, framework conventions or deployment model) the second runtime contributes. | README mapping table and short written rationale. | 7, 9 |

## 3. Definition of done for both briefs

- Every acceptance criterion has a recorded status: passed with linked evidence, or not verified with the reason. Partial work is listed honestly.
- All stated commands run from a clean checkout using only documented prerequisites and committed dependency locks.
- All example data and identifiers are fictional or generated locally.
- Version numbers and documentation links carry the date checked; no benchmark, coverage or performance claim is left without its source or measurement method.
