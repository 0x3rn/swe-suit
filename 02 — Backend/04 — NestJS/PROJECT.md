# PROJECT — 04 NestJS

Status: documentation rebuild complete. The briefs below are specifications; the module ships no starter repository, package manifest or automated acceptance-test harness.

## Purpose

This document defines two learner projects for the module:

1. a **practice brief** for a focused authenticated orders API that applies lessons 1 through 9;
2. a **capstone brief** for a multi-instance order platform that also applies lesson 10.

Each brief states context, functional requirements, constraints and observable acceptance criteria. Every criterion names the lessons that support it. The criteria describe behavior that can be checked from a terminal with HTTP requests, test commands, database queries or client scripts. They are not claims that the module's static pages already satisfy them.

The learner builds each project in a separate NestJS v12 workspace. No production secrets, hosted services or cloud accounts are required; local processes or containers for the database and Redis are sufficient.

## Practice brief — authenticated orders API

### Context

A small team needs an HTTP API that creates and reads customer orders. The service runs on NestJS v12 with a relational database. Routes are protected by default, request bodies are validated, errors use one response shape, writes are transactional, and readiness reports whether the database is reachable. The project is delivered with unit and end-to-end tests.

### Functional requirements

1. **Application structure.** Provide a root module and feature modules for orders and authentication or identity. Register the order repository or database client as a provider with an explicit lifecycle. Keep business rules in services, not controllers. (Lessons 1, 3)
2. **HTTP routes.** Serve versioned routes under `/v1`:
   - `POST /v1/auth/login` issues a signed JSON Web Token (JWT) for a seeded user or test user;
   - `POST /v1/orders` creates an order owned by the authenticated caller;
   - `GET /v1/orders/:id` returns an order only to its owner or an authorized administrator;
   - `GET /v1/orders` lists only the authenticated caller's orders;
   - `GET /v1/health/live` and `GET /v1/health/ready` expose liveness and readiness.
   Controllers return plain values and do not switch to library-specific `@Res()` mode. (Lessons 2, 4, 8, 10)
3. **Validation.** Register a global `ValidationPipe` through `APP_PIPE` (or a shared application configuration function used by both bootstrap and tests) with `whitelist: true`, `forbidNonWhitelisted: true` and `transform: true`. Order input uses `class-validator` and `class-transformer` decorators. (Lessons 4, 5, 9)
4. **Guards and authorization.** Register the JWT authentication guard and any role guard with `APP_GUARD` so routes are protected by default. Use `@Public()` metadata for login and health routes. Return `401` for missing or invalid credentials and `403` for an authenticated caller who lacks permission. Enforce order ownership in the service, not only in a guard. Register the authentication guard as a normal provider plus `{ provide: APP_GUARD, useExisting: JwtAuthGuard }` so tests can override it cleanly. (Lessons 3, 4, 7, 9)
5. **Errors and logging.** Use typed NestJS HTTP exceptions for expected failures. A global exception filter catches unexpected errors, logs method, path and stack on the server, returns a stable JSON error body with `title`, `status` and `instance`, and never exposes a stack trace or internal message to the client. (Lessons 2, 6)
6. **Configuration.** Load environment variables with `@nestjs/config`, validate required variables such as `DATABASE_URL`, `JWT_SECRET` and `PORT` with a schema (Standard Schema such as Zod, or Joi v18 or later), and read required values with `getOrThrow()`. (Lessons 6, 7)
7. **Persistence and transactions.** Choose Prisma, Drizzle or TypeORM. Create orders and order lines in one transaction using the transaction-scoped client. Use migrations; never use `synchronize: true`. (Lessons 3, 8)
8. **Health checks.** Use `@nestjs/terminus` for liveness and readiness. Liveness must not depend on the database. Readiness checks the database and returns `200` when healthy or degraded and `503` when down. Mark both health routes public. (Lessons 7, 8)
9. **Tests.** Provide a documented test command. Unit tests use `Test.createTestingModule()` with a stubbed repository or service. End-to-end tests create the Nest application, register the same global enhancers as production, use the same HTTP adapter as production, test both success and failure cases, and call `await app.close()` in cleanup. (Lessons 4, 6, 9)

### Constraints

- Use NestJS v12 packages and the documented Node.js runtime requirement: v20.19 or later, or v22.12 or later on the 22.x line.
- Register the global validation pipe and guards in a place that tests also load. A pipe configured only in `main.ts` is not acceptable.
- Guards may read verified identity and metadata, but must not make authorization decisions from unvalidated request-body fields such as `role`, `ownerId` or `isAdmin`.
- Do not return entity objects directly if they contain password hashes or other excluded fields; use response DTOs, `@Exclude()` with a class serializer path, or explicit mapping.
- Do not commit real secrets. Test configuration may use local-only values.
- Do not use `@nestjs/bullmq`, WebSockets, microservices or the production raw-body webhook flow in this practice project; those belong to the capstone.
- Document the database setup, environment variables, migration command and test command.

### Observable acceptance criteria

The table defines terminal-checkable behavior for a learner implementation. A criterion passes only when the named observation is verified, not when the code merely appears to contain the feature.

| ID | Given | When | Then | Lessons |
| --- | --- | --- | --- | --- |
| PR-1 | A clean workspace with required environment variables absent, for example no `DATABASE_URL` or `JWT_SECRET` | The application is started | Startup exits non-zero before listening and the error names the missing or invalid variable | 1, 6 |
| PR-2 | A running application and a valid login | `POST /v1/auth/login` succeeds and a protected request is sent without a token | Login returns a token; the protected request returns `401`; `/v1/health/live` is reachable without a token | 4, 7 |
| PR-3 | A valid customer token | `POST /v1/orders` is sent with unknown field `role: "admin"` and otherwise valid fields | The response is `400`; no order is created; the error body is JSON with `status` | 2, 4, 5, 6 |
| PR-4 | A valid customer token | `POST /v1/orders` is sent with valid fields, including a line item | The response is `201`; the order's owner comes from the verified token subject, not from a client-supplied owner field | 2, 5, 7 |
| PR-5 | Two users, A and B, each with an order | User B requests user A's order and attempts to read the list | B receives `403` or `404` according to the documented policy for the single order; B's list contains only B's orders; A's order is unchanged | 7 |
| PR-6 | An authenticated caller with role `customer` | The caller adds `role: "admin"` or `ownerId` to an order payload and requests an administrator-only test route | The role is not granted from the body; the administrator route returns `403` for the customer while a valid administrator token is allowed | 4, 7 |
| PR-7 | A test configuration that makes the order repository throw an unexpected `Error` | A create request is sent while server logs are captured | The client receives `500` with the stable error shape and no stack trace; the server log contains method, path and stack for the failure | 6, 9 |
| PR-8 | A create request containing two lines whose second line violates a unique or check constraint | The request is submitted | The request fails with the documented mapped client error; neither the order nor the first line is persisted | 5, 8 |
| PR-9 | A running application with the database available | `/v1/health/live` and `/v1/health/ready` are requested | Liveness returns `200` without a database indicator; readiness returns `200` with an `ok` or `degraded` status | 7, 8 |
| PR-10 | A test configuration where the database readiness indicator reports down | `/v1/health/ready` is requested | The response is `503` with an error status; `/v1/health/live` still returns `200` | 8 |
| PR-11 | A unit test that compiles the orders service with `Test.createTestingModule()` and overrides the repository provider | The order business-rule test runs with no database process available | The unit test passes without a database connection | 3, 9 |
| PR-12 | A clean checkout with dependencies installed | The documented type-check/build command and test command are run | The commands exit successfully; end-to-end tests use the production adapter and clean up with `app.close()`; no open-handle warning is reported | 1, 4, 9 |
| PR-13 | A running application and captured logs | Login and order requests are exercised | Captured application logs do not contain `JWT_SECRET`'s value or the raw authorization token | 6, 9 |

## Capstone brief — multi-instance order platform

### Context

An order platform runs as two or more identical NestJS v12 instances behind a load balancer. The platform must serve a versioned HTTP API, perform background notification work, run a scheduled cleanup job once per tick across instances, push order-status changes to authorized browser clients, answer an internal service request, accept signed payment webhooks, expose health probes, and shut down without leaking database, Redis or queue connections. A second internal service or test client calls the platform over TCP.

The learner may reuse the practice project's domain model and extend it. The acceptance criteria below require the additional production concerns from lesson 10.

### Functional requirements

1. **HTTP API and bootstrap.** Keep the practice API behavior: validation, protected-by-default guards, ownership, transactions, stable error responses, configuration validation and Terminus health checks. Add API versioning with URI versioning and `defaultVersion: '1'`; add `useSecurityHeaders()` once immediately after application creation; configure CORS with an explicit allowlist, allowed methods and credentials; listen on a configurable port and host, including `0.0.0.0` when the deployment requires external access. (Lessons 1, 2, 4, 5, 6, 7, 8, 10)
2. **Background notification job.** On order creation, enqueue a `send-order-notification` job in a Redis-backed BullMQ queue registered with `@nestjs/bullmq`. The job payload contains only serializable identifiers and plain JSON. The consumer is a provider decorated with `@Processor()` and extends `WorkerHost`; it sends one notification through a replaceable mailer or notification service. Make the handler idempotent with a unique delivery record or unique business key, and configure retries with backoff and bounded completed/failed retention. (Lessons 1, 3, 4, 10)
3. **Scheduled cleanup across replicas.** Use `@nestjs/schedule` with `ScheduleModule.forRoot()` imported once. Define a daily cleanup job in Coordinated Universal Time (UTC) using `@Cron()`, protect it with `@OnOneInstance({ key })` and `@WithoutOverlapping()` from `@nestjs/locks`, and configure a shared `LockStore` backed by PostgreSQL or Redis. Record each execution in a `job_runs` table or equivalent observable store. (Lessons 3, 8, 10)
4. **WebSocket order updates.** Expose a socket.io gateway in a namespace such as `orders`. A client subscribes to an order with a message such as `orders:watch`. Verify the handshake or message token inside a `WsJwtGuard` bound to the message handler, using `WsException` on failure; enforce that the subscriber owns the order or has an operations role. Do not rely on an async `handleConnection()` as an authentication gate. Publish status changes to the order's room; keep shared routing or presence state consistent across instances. (Lessons 4, 7, 10)
5. **Internal microservice endpoint.** Start a TCP microservice (or an additional TCP listener from a hybrid application) that exposes at least one `@MessagePattern({ cmd: 'order.total' })` handler in a controller and one `@EventPattern('order.status.changed')` handler. Validate message payloads. A client service uses `ClientsModule.register()`, `@Inject()` on the named `ClientProxy`, `firstValueFrom()` and a `timeout()` operator for `send()`. Use `emit()` for the one-way event. (Lessons 2, 4, 5, 10)
6. **Payment webhook.** Provide `POST /v1/webhooks/payments` with `rawBody: true`. Verify a Hash-based Message Authentication Code (HMAC) over `req.rawBody` with a shared secret, reject missing, malformed or mismatched signatures with `400`, compare equal-length byte buffers with `crypto.timingSafeEqual()`, and parse the JSON only after verification. Store the provider event identifier under a unique constraint and make the side effect idempotent so a replayed event returns `200` without repeating the payment transition. (Lessons 5, 6, 8, 10)
7. **Rate limiting across instances.** Rate-limit the login route with `@nestjs/throttler` and a shared `ThrottlerStorage` backed by Redis or another shared store. Tighten the login route with `@Throttle()` and keep the global guard registration. (Lessons 7, 10)
8. **Structured logging and shutdown.** Use `ConsoleLogger({ json: true })` in production mode, with no options that break strict JSON per line. Call `enableShutdownHooks()` in the production bootstrap and implement cleanup for database, Redis and queue resources in lifecycle hooks. All shutdown hooks must settle promptly. (Lessons 6, 8, 10)
9. **Tests.** Keep unit, integration and end-to-end tests. Cover queue retry/duplicate behavior, webhook replay and tampering, WebSocket unauthorized access, microservice timeout and cleanup, and the shared state needed by the multi-instance checks. Use `Test.createTestingModule()`, provider overrides and explicit `app.close()` cleanup. (Lessons 8, 9, 10)

### Constraints

- Use NestJS v12 and the documented Node.js runtime requirement. Use the official NestJS integration packages for BullMQ, scheduling, locks, WebSockets, microservices, Terminus, configuration, JWT, throttling and Swagger/OpenAPI as applicable.
- A local PostgreSQL database and Redis instance may be used through containers or local processes. Provide start, migration, seed and test commands in the project README.
- Use migrations for the database schema. `synchronize: true` is forbidden.
- Use `@nestjs/bullmq` and BullMQ, not the legacy `@nestjs/bull` package. Do not pass a `repeat` option to `Queue#add()`; recurring queue jobs must use the scheduler API described in lesson 10 if they are used at all.
- Queue job payloads must be plain JSON-serializable values. Consumers must assume at-least-once delivery and must remain safe when retried or redelivered.
- In a multi-instance deployment, in-memory throttling, in-memory locks and in-process WebSocket state are not acceptable for shared correctness. Document the shared stores used.
- Do not use an async `handleConnection()` or `afterInit()` as the only authentication or setup gate. Perform asynchronous setup in an awaited lifecycle hook such as `onModuleInit()` and authorize messages with guards or connection middleware.
- Do not return or log `JWT_SECRET`, `WEBHOOK_SECRET`, database credentials, authorization headers or full webhook payloads.
- Do not disable the built-in body parser while relying on `rawBody`. Do not compare signatures with `===` or with buffers of different lengths.
- No frontend application, real payment provider account, cloud deployment or production load test is required. Kafka, NATS, RabbitMQ, GraphQL and real-time Redis adapter administration are out of scope.

### Observable acceptance criteria

Environment assumptions: a local PostgreSQL database, a local Redis instance, two application instances or test harnesses using the same shared stores, and a test HTTP/WebSocket/TCP client. The learner documents the base URL, ports, test command and how to start two instances.

| ID | Given | When | Then | Lessons |
| --- | --- | --- | --- | --- |
| CP-1 | A clean checkout with dependencies installed | The documented build, migration and test commands are run | The commands exit successfully; no test relies on `synchronize: true`; unit and end-to-end suites pass and close their applications | 1, 8, 9 |
| CP-2 | A running application | `POST /v1/webhooks/payments` is requested with a missing, malformed or tampered `x-webhook-signature` | The response is `400`; the order state and payment history are unchanged | 6, 10 |
| CP-3 | A valid signed payment event for an unpaid order | The same raw request body and event identifier are delivered twice | Both responses are `200`; the order transitions to paid once and the payment history has one entry for that event identifier | 8, 10 |
| CP-4 | An order is created through `POST /v1/orders` | The response returns and the queue is inspected and the consumer is run | A `send-order-notification` job exists with plain JSON identifiers; the consumer is a registered provider extending `WorkerHost`; one notification is recorded | 1, 4, 10 |
| CP-5 | A notification job for an order has already succeeded | The same order notification is enqueued again and the worker processes a duplicate delivery or a retried attempt after a simulated failure | The notification record or side effect occurs exactly once; a failed attempt is retried according to the configured attempts and backoff; the job payload remains serializable | 4, 8, 10 |
| CP-6 | Two application instances share the configured lock store | The scheduled cleanup tick runs on both instances, or the protected job is invoked through the scheduler on both with the same tick | Exactly one execution is recorded in `job_runs`; the second instance skips the tick; no overlapping run starts while the first holds the lease | 3, 10 |
| CP-7 | The application has started with the scheduling module | A test inspects the registered cron jobs or counts executions after one tick | `ScheduleModule.forRoot()` is registered once; each scheduled handler is registered once, not duplicated per feature module | 10 |
| CP-8 | A connected socket with no token or an invalid token | The client sends `orders:watch` immediately after connecting, before any asynchronous connection work can finish | The handler is rejected with a `WsException`; the socket does not join the order room and receives no order status event | 4, 7, 10 |
| CP-9 | Two users and their orders, plus one socket per user | A status update is published for user A's order | A's authorized socket receives the event; B's socket does not receive it; B cannot subscribe to A's order room | 7, 10 |
| CP-10 | A running platform with the TCP microservice listening | A client sends `{ cmd: 'order.total' }` with a valid order identifier through a `ClientProxy` and `firstValueFrom()` | The call resolves to the order total within the configured timeout; an invalid payload is rejected; the client uses `send()` with a timeout operator rather than leaving the cold Observable unsubscribed | 5, 10 |
| CP-11 | A running platform and a client configured with a short timeout | The TCP microservice is stopped and the client calls `order.total` | The caller fails with a timeout or mapped `503`/`504` response within the configured timeout instead of waiting indefinitely | 10 |
| CP-12 | Two instances and two clients or test drivers | The configured login limit is exceeded across the pair while requests alternate between instances | Requests beyond the shared limit receive `429` from both instances; resetting or waiting the configured interval restores access | 7, 10 |
| CP-13 | A running production-mode application | A response to `/v1/orders` is inspected and a cross-origin preflight is sent from an allowed origin and from a disallowed origin | Security headers are present and `X-Powered-By` is absent; the allowed origin receives an `Access-Control-Allow-Origin` matching that origin and preflight permits `PATCH`; the disallowed origin receives no matching allow-origin header | 10 |
| CP-14 | A running application with URI versioning and `defaultVersion: '1'` | `/v1/orders` and `/orders` are requested | The versioned route is served; the unversioned route returns `404`; an invalid body still returns `400` with the stable error shape | 2, 5, 6, 10 |
| CP-15 | A production-mode application and captured stdout/stderr | Requests, queue jobs and an error are exercised | Each emitted application log line parses as a standalone JSON object; no line contains `JWT_SECRET`, `WEBHOOK_SECRET`, database password, raw authorization header or webhook secret | 6, 9, 10 |
| CP-16 | Two application instances with the database and Redis available | One instance receives a termination signal in a Linux container or test wrapper that delivers `SIGTERM` | `onModuleDestroy()`, `beforeApplicationShutdown()` and `onApplicationShutdown()` run in order; database, Redis and queue resources close; the process exits without hanging | 8, 10 |
| CP-17 | The test harness and a clean checkout | The ownership check is removed from the order lookup and the relevant test is run | The cross-user access test fails, proving the test detects the defect; restoring the check makes it pass | 7, 9 |
| CP-18 | The test harness and a clean checkout | Signature verification is changed from constant-time comparison to a short-circuit string comparison and the tampered-body test is run | The tampered-body test fails, proving the test detects signature acceptance; restoring the verified comparison makes it pass | 10 |
| CP-19 | A running application with the database stopped after startup | `/v1/health/live` and `/v1/health/ready` are requested | Liveness remains `200`; readiness returns `503` with a failing dependency status; both routes are reachable without a token | 7, 8, 10 |

## Out of scope

- Frontend user interface and browser client implementation.
- Cloud deployment manifests, infrastructure as code, production TLS termination and secret-manager integration.
- Real payment-provider certification; a local HMAC test sender is sufficient.
- Kafka, NATS, RabbitMQ, GraphQL, server-sent events, WebSocket Redis adapter implementation and multi-region operation.
- Load testing beyond the named concurrency and duplicate-delivery scenarios.
- A packaged starter repository or hidden grading harness for either brief.

## Change log

- 2026-12-18: Module documentation rebuild recorded. Ten lessons and the module overview rewritten; practice and capstone briefs specified; README and AUDIT replaced; supporting practice, interview and style-sheet assets left unchanged.
