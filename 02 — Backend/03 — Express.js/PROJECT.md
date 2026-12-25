# PROJECT — 03 Express.js

This file contains two specifications for learners: a practice brief that follows the first four lessons, and a capstone brief that exercises the full module. Each brief states its context, functional requirements, constraints and observable acceptance criteria; every criterion is mapped to the lesson or lessons that support it. Both are specifications, not starter code. The module does not ship a runnable reference implementation.

## Practice brief — Order intake API (lessons 1 to 4)

### Context

A small team needs an HTTP service that accepts customer orders into an in-memory store while a database-backed version is being designed. The service will be exercised directly by the team's HTTP client and, later, by an automated checker. It must be written in Express 5 on Node.js 18 or later. The focus is correct routing, request parsing, middleware order and error responses; persistence is deliberately out of scope.

### Functional requirements

1. `GET /healthz` returns status `200` with JSON body `{ "status": "ok" }`.
2. `POST /v1/orders` accepts a JSON body shaped `{ "sku": string, "qty": integer }` and returns `201 Created` with a `Location` header of the form `/v1/orders/{id}` and a body `{ "data": { "id", "sku", "qty", "status": "created" } }`. Prices are not accepted from the client.
3. `GET /v1/orders/:id` returns the stored order as `{ "data": { ... } }`, or a `404` error response when no order has that identifier.
4. `GET /v1/orders` lists orders with the optional query parameters `status` and `page`. `page` defaults to `1` and must be an integer from `1` to `1000`. The response body is `{ "data": [ ... ], "page": n }`.
5. `GET /v1/orders/recent` returns the five most recently created orders. This static route must be reachable even though `GET /v1/orders/:id` also exists.
6. `GET /v1/orders/{/:id}` is not required; the parameter route in item 3 covers it. Every route path must be valid under `path-to-regexp` 8, including the routes above when expressed as parameters.
7. Every response carries an `X-Request-Id` header. A client-supplied `X-Request-Id` that matches `^[A-Za-z0-9_-]{8,64}$` is reused; any other value is replaced with a generated identifier.
8. Request bodies are parsed only as JSON with the default parser limit of `100kb`. Requests with a different content type that still expect a body are rejected with `415`.
9. Errors use the `application/problem+json` media type with at least `title`, `status` and `requestId` members. Validation failures use `422` and include an `errors` array naming each invalid field.
10. The service keeps orders in memory for the lifetime of the process. Restarting the process loses all orders, and this behaviour is documented in the project README.

### Constraints

- Node.js 18 or later and Express 5.x; no other runtime dependency is required.
- The application is built by a factory function in a module that does not call `listen`; a separate entry point reads `PORT` from the environment and starts the server. The normal scripts are ECMAScript modules.
- `express.json()` is mounted with an explicit limit; malformed JSON and oversized bodies must reach the centralized error handler rather than crashing the process.
- No database, Redis, authentication or file upload is implemented in this brief.
- Error responses never include stack traces, SQL or internal error messages for unexpected failures.
- Test commands and any test files are named in the README.

### Observable acceptance criteria

Each criterion is written as an HTTP-observable statement that a reviewer can check with an HTTP client or an automated test using Supertest.

| ID | Given | When | Then | Lessons |
| --- | --- | --- | --- | --- |
| PB-1 | A running service | `GET /healthz` is requested | Status is `200`; body is `{ "status": "ok" }`; `Content-Type` includes `application/json`. | 1, 2 |
| PB-2 | A valid body `{ "sku": "PRO-1", "qty": 2 }` | `POST /v1/orders` is requested | Status is `201`; `Location` is `/v1/orders/{id}`; body contains the order with `status: "created"`; a subsequent `GET` on the `Location` returns the same order. | 1, 2, 6 |
| PB-3 | No parser is mounted before a route that reads `req.body` (test variant) | `POST /v1/orders` is requested | The route observes `req.body === undefined`; with the parser mounted, the same request succeeds. This proves the parser order is required. | 1, 2, 3 |
| PB-4 | A stored order | `GET /v1/orders/{id}` is requested with that id | Status is `200` and the body matches PB-2; with an unknown id the status is `404` with `application/problem+json`. | 1, 2, 4 |
| PB-5 | Both routes registered | `GET /v1/orders/recent` is requested | The static route responds; it is not captured as `id = "recent"` by the parameter route. | 1, 3 |
| PB-6 | Orders in several statuses and more than one page | `GET /v1/orders?status=created&page=2` is requested | Only matching orders appear; the response reports `page: 2`; `page=0`, `page=1001` and `page=abc` return `400`. | 1, 2, 5 |
| PB-7 | A request with `X-Request-Id: abc` (too short) and one with `X-Request-Id: req_1234abcd` | Each is requested | The short value is replaced by a generated identifier; the valid value is echoed; the header value in the response equals the value in the error body `requestId`. | 2, 4 |
| PB-8 | Body `{ "sku": "PRO-1", "qty": 0 }` or a body with a missing `sku` | `POST /v1/orders` is requested | Status is `422`; media type is `application/problem+json`; `errors` names the failing field (`qty` or `sku`); no order is created. | 4, 5 |
| PB-9 | Extra field `"role": "admin"` in an otherwise valid body | `POST /v1/orders` is requested | The order is created without any `role` property, and no error is raised for the extra field under the default stripping schema. | 4, 5 |
| PB-10 | Malformed JSON `{"sku":` | `POST /v1/orders` is requested | Status is `400`; `application/problem+json`; the process stays alive and a later valid request succeeds. | 2, 4 |
| PB-11 | A JSON body larger than `100kb`, and a top-level scalar `42` | Each is posted | The oversized body returns `413`; the scalar returns `400` because the default strict mode accepts only arrays and objects. | 2, 4 |
| PB-12 | An unknown path `GET /v1/nope` | It is requested | Status is `404` with the same Problem Details shape as other errors. | 3, 4 |
| PB-13 | A test route that throws an unexpected `Error('secret detail')` | It is requested | Status is `500`; the body contains a generic title and no stack or message text; the server log contains the original error and the request identifier. | 4 |

### Definition of done for the practice brief

- Every criterion PB-1 to PB-13 passes in an automated test run whose command is documented.
- A structural check of the route table shows only Express 5 path syntax; `app.del`, `req.param` and two-argument `res.json`/`res.send` signatures do not appear in the source.
- The README lists the run command, the test command, the port and the in-memory persistence limitation.

## Capstone brief — Multi-tenant order fulfilment service (lessons 1 to 10)

### Context

A business unit needs an Express 5 service that lets authenticated customers create orders against a wallet balance, attach one supporting document, export their orders as a stream, follow order status through a live event stream, receive payment-provider webhooks, and request email receipts asynchronously. Operations require structured logs, rate limiting, a catalog cache and a clean shutdown when the platform stops the instance. The service runs as multiple identical web processes behind a proxy, with a separate worker process sharing the same PostgreSQL database and Redis deployment.

### Functional requirements

1. **Runtime and structure.** The application is assembled by `createApp(dependencies)` in `app.mjs`; `server.mjs` is the only file that creates the HTTP server, reads configuration, constructs production dependencies and installs signal handlers. Routers, controllers, services and repositories follow the dependency rule from lesson 6.
2. **Authentication.** Requests to `/v1/orders*` carry `Authorization: Bearer <token>`. The service verifies the token signature with an explicit algorithm allowlist, checks `exp`, `iss` and `aud`, and stores `{ userId, role }` on `res.locals.auth`. Missing or invalid tokens receive `401`. Role checks alone never replace per-record ownership checks.
3. **Orders.** `POST /v1/orders` validates `{ sku, qty }` with a schema that strips unknown keys, calculates the price on the server from the catalog repository, debits the caller's wallet and inserts the order in one database transaction, and returns `201` with a `Location` header. `GET /v1/orders/:id` returns only an order owned by the caller; an order owned by another user returns `404`. `GET /v1/orders` returns only the caller's orders.
4. **Wallet safety.** A wallet balance can never become negative. When a debit cannot be covered, the transaction commits no order and the response is `409` with a Problem Details body.
5. **Catalog cache.** `GET /v1/catalog/:id` is public. It uses a Redis cache-aside read with a TTL and sets `X-Cache: HIT` or `X-Cache: MISS`. `PATCH /v1/catalog/:id`, restricted to the `admin` role, updates the database and invalidates the cached entry after the transaction commits.
6. **Uploads.** `POST /v1/orders/:id/attachment` accepts one `multipart/form-data` file part named `file` of at most 5 MiB and one of three accepted content types. The service verifies the file signature, stores it under a generated name, and records the key on the order. Only the owning customer can upload to an order.
7. **Streamed export.** `GET /v1/orders/export` authenticates the caller and streams the caller's orders as `text/csv` through `pipeline()` with a `Content-Disposition` attachment header. No full result set is buffered in memory.
8. **SSE status stream.** `GET /v1/orders/:id/events` authenticates and authorizes the owner, responds with `text/event-stream` frames in the `id`/`event`/`data` format terminated by blank lines, sends a comment heartbeat inside the proxy idle timeout, and removes its timer and subscription when the client disconnects.
9. **Webhook.** `POST /webhooks/payments` is mounted with `express.raw()` before `express.json()`. It verifies an HMAC over the raw body with a timestamp tolerance, rejects malformed or forged signatures with `400`, deduplicates by event identifier, and returns `202` for accepted events.
10. **Receipt job.** `POST /v1/orders/:id/receipt` persists the request, adds a BullMQ job with retries and exponential backoff, and returns `202`. A separate worker process sends the receipt at most once per order even when the job is retried, and leaves exhausted jobs in the failed set.
11. **Rate limiting and CORS.** `express-rate-limit` is mounted with a shared Redis store, `standardHeaders: 'draft-8'` and `legacyHeaders: false`. CORS allows an explicit list of origins with credentials enabled; other origins receive no allow header.
12. **Proxy trust.** `trust proxy` is set to the exact topology documented in the project README (a hop count or trusted addresses), never `true`.
13. **Logging.** `pino-http` is mounted first. It accepts a valid `X-Request-Id` or generates a UUID, redacts `authorization`, `cookie` and `set-cookie`, and includes the request identifier in error logs and error responses.
14. **Timeouts and shutdown.** The server sets `keepAliveTimeout` above the documented proxy idle timeout, `headersTimeout` above `keepAliveTimeout`, and a request timeout matching the upload allowance. On `SIGTERM` the service fails readiness, stops accepting connections, finishes in-flight requests, closes the worker, queues and pool within a stated deadline, and exits `0`.

### Constraints

- Node.js 18 or later; Express 5.x; PostgreSQL via `pg`; Redis for cache, rate-limit store and BullMQ; any JWT verification library that supports an algorithm allowlist; Zod, Multer, Helmet, `cors`, `pino-http` and Supertest are permitted.
- The PostgreSQL pool, the Redis clients and the BullMQ queue are created once per process and injected; no pool or client is constructed in a request handler.
- The server entry point must not be imported by tests; the application factory accepts services so HTTP tests can use fakes.
- All configuration arrives through environment variables validated once at startup; no secret is committed to the repository.
- The web process and the worker process are started separately, with commands documented in the README.
- Money is stored and computed in integer cents; responses never expose raw database rows, stack traces or internal error messages.
- The project README states the proxy topology, the proxy idle timeout value used for the server settings, and the shutdown deadline.

### Observable acceptance criteria

The criteria below are terminal-checkable against a local deployment of the capstone (PostgreSQL, Redis, the web process and the worker process). A reviewer checks them with an HTTP client, database queries, log inspection and process signals.

| ID | Given | When | Then | Lessons |
| --- | --- | --- | --- | --- |
| CB-1 | A running web process | `GET /healthz` and `GET /readyz` are requested while dependencies are reachable | Both return `200`; when PostgreSQL is stopped, `/readyz` returns a non-200 status while `/healthz` still returns `200`. | 3, 10 |
| CB-2 | A valid token for a user with sufficient balance, and a valid `{ "sku": "PRO-1", "qty": 2 }` body | `POST /v1/orders` is requested | Status is `201` with `Location: /v1/orders/{id}`; one row exists in `orders`; the wallet balance decreased by exactly `qty` times the stored catalog price; `GET` on the `Location` returns the same order. | 1, 2, 6, 8 |
| CB-3 | A body with `"role": "admin"` and `"qty": 2` | `POST /v1/orders` is requested | The order is created; no `role` column or field is changed anywhere; a database query for the user's role shows the original role. | 5 |
| CB-4 | A body failing schema bounds (`qty: 0`) | `POST /v1/orders` is requested | Status is `422`, media type is `application/problem+json`, and `errors` names `qty`; no order row and no wallet change result. | 4, 5 |
| CB-5 | Orders owned by user A and user B | User A requests user B's order by id and tries to upload to it | Both requests return `404`; no order data or attachment key is returned, and the stored order is unchanged. | 6, 7, 8 |
| CB-6 | A wallet with balance equal to one order's cost | Two orders for the full cost are submitted concurrently | Exactly one returns `201` and the other `409`; the final wallet balance is `0` and never negative; exactly one order exists. | 8 |
| CB-7 | A malformed JSON body and a body over the parser limit | Each is posted to `POST /v1/orders` | Malformed JSON returns `400` and the oversized body returns `413`; both use the Problem Details shape; the process stays up. | 2, 4 |
| CB-8 | The configured rate limit for one user/IP | Requests beyond the limit are sent, including with a forged `X-Forwarded-For` value | Excess requests return `429` with a `Retry-After` value; the forged header does not produce a fresh allowance; the limit holds across two web processes sharing the Redis store. | 7 |
| CB-9 | Allowed origin `https://app.example.com` and disallowed origin `https://evil.example` | Browser-style CORS requests with credentials are sent | The allowed origin receives `Access-Control-Allow-Origin: https://app.example.com` and `Vary: Origin`; the disallowed origin receives no allow-origin header. | 7 |
| CB-10 | A valid upload of an accepted type, an oversized file, and a text file renamed and declared as `image/png` | `POST /v1/orders/:id/attachment` is requested for each | The valid file returns `201` with a generated key that does not contain the original file name; the oversized file returns `413`; the spoofed file returns `422` after content inspection. | 5 |
| CB-11 | A user with enough orders to exceed one buffer | `GET /v1/orders/export` is requested and the client reads slowly | The response is `text/csv` with a `Content-Disposition` attachment header, contains exactly the caller's orders, and completes without unbounded memory growth relative to the result size. | 5, 6 |
| CB-12 | A slow or disconnected export client | The client aborts mid-download | The server logs the error without changing the already-sent status, closes the connection and does not crash; a following export for another user succeeds. | 4, 5 |
| CB-13 | An authorized order owner and a second user | Each opens `GET /v1/orders/:id/events` | The owner receives `text/event-stream` frames with `id`, `event`, `data` and a blank-line terminator; a status change is delivered; a comment heartbeat arrives inside the configured proxy idle timeout; the non-owner receives `404` with no stream. | 2, 4, 7, 9 |
| CB-14 | An open SSE stream | The client disconnects, then the diagnostics endpoint `GET /internal/stats` (enabled in test mode) is queried | Active stream count and heartbeat timer count return to zero within one second; subsequent status changes are not written to the closed response. | 9 |
| CB-15 | The webhook secret and a payment event in raw JSON | A signed request is sent with a correct HMAC, a modified body, a truncated signature and the same event twice | The correct request returns `202`; the modified body and truncated signature return `400` (not `500`); the duplicate event returns `202` but the side effect is applied only once. | 7 |
| CB-16 | A valid order and the worker process running | `POST /v1/orders/:id/receipt` is requested | Status is `202` before the mail is sent; the worker records exactly one sent marker for the order even when the job is forced to retry; a job that exhausts its attempts remains in the failed set. | 9 |
| CB-17 | A warm cache for one catalog product | `GET /v1/catalog/:id` is requested twice, then an admin updates the product with `PATCH`, then it is requested again | The first read returns `X-Cache: MISS`, the second `HIT`; after the update the next read returns `MISS` and the new value; a concurrent admin update and read never leaves the old value cached after the update completes. | 7, 8 |
| CB-18 | Normal request traffic including an invalid token and a failed request | The web process log output is inspected | Every line is valid JSON; `authorization`, `cookie` and `set-cookie` values appear only as `[redacted]`; the response `X-Request-Id` matches the `requestId` in the error record for the same request. | 3, 4, 10 |
| CB-19 | An in-flight request that takes longer than the readiness check (a slow export) and the web process | `SIGTERM` is sent to the web process | `/readyz` starts returning non-200 immediately; the in-flight export completes with its full body; new connections are refused; the process closes the worker, queues and pool and exits with code `0` before the documented deadline. | 10 |
| CB-20 | A clean checkout and a running worker | The documented test command is run | Service unit tests, Supertest HTTP tests (including the 404 and error-handler shape), and the safety tests for CB-5 and CB-6 pass; the app module does not bind a port during tests. | 4, 6, 7, 8 |
| CB-21 | The source tree | A search is run for `app.del(`, `req.param(`, `res.send(2`, `res.json(` with two arguments, `express-async-handler` and route strings containing `/*'` or `:id?` | None of the removed Express 4 forms or wrappers remains; every route string with a wildcard uses a named wildcard. | 1, 2, 4, 10 |

### Definition of done for the capstone brief

- Criteria CB-1 to CB-21 are demonstrated in a recorded test run, with the commands and environment values listed in the project README.
- The README states the proxy topology, proxy idle timeout, server timeout values, shutdown deadline and how to start both processes.
- `AUDIT.md` or an equivalent project note lists any criterion that was not exercised, if the implementation is submitted partially.

## Out of scope for both briefs

- Frontend implementation and browser code that consumes the APIs or event streams.
- OAuth 2.0 or OpenID Connect token issuance; tokens are assumed to be issued elsewhere.
- Cloud deployment, container manifests and infrastructure as code.
- Multi-region replication, sharding, load generators and performance benchmarks.
- Presigned object-storage uploads (described in lesson 5, optional and not part of the capstone criteria).
