# 06 — FastAPI Project Briefs

This document contains one practice brief and one capstone brief for the module. Each brief lists context, functional requirements, constraints and acceptance criteria that can be checked from the outside, together with the lessons that support each criterion. The briefs assume the package versions recorded in `README.md` and do not require rewriting the lessons.

---

## Practice brief: Single-tenant order tracker API

### Context

A small operations team tracks customer orders in a spreadsheet and wants a small HTTP API for creating and reviewing orders. The API is a single service with no other internal dependencies. It runs as one process against SQLite through the async `aiosqlite` driver and is exercised with an automated test suite. The purpose is to practise the core request, validation, database and security patterns from lessons 1 through 11 without introducing external infrastructure.

### Functional requirements

1. **FR-1 — Application entry point and documentation.** The application exposes an OpenAPI document at `/openapi.json`, an interactive documentation page at `/docs`, and the order routes described below. The app must start with `fastapi run` and with `fastapi dev` during development.
2. **FR-2 — Order creation and retrieval.** `POST /orders` accepts a JSON body with `sku` (non-empty string), `quantity` (integer greater than or equal to 1), and optional `notes` (string up to 500 characters). `GET /orders/{order_id}` returns one order or `404`. `GET /orders` returns a paginated list with `limit` (default 20, maximum 100) and a keyset cursor.
3. **FR-3 — Separate API schemas and storage models.** The database table has columns for internal cost and a `version` counter that must never appear in API responses. Input, public output and storage models are separate Pydantic and SQLAlchemy classes.
4. **FR-4 — Order status and updates.** `PATCH /orders/{order_id}/status` accepts one of `pending`, `paid`, `shipped` or `cancelled`. Only the owner of an order may change its status; another authenticated user receives `404`.
5. **FR-5 — User registration and login.** `POST /users` creates a user with a unique email and a password stored as an Argon2 hash. `POST /auth/token` accepts OAuth2 password-form fields and returns a signed JWT access token valid for 15 minutes.
6. **FR-6 — Authentication and authorization.** Every order route requires a valid bearer token. Missing, malformed or expired tokens return `401` with a `WWW-Authenticate: Bearer` header. An authenticated user who attempts an administrative listing route without the `admin` role receives `403`.
7. **FR-7 — Request limits.** Configure `max_body_size` for JSON requests and `form_limits` for form input so that oversized bodies are rejected before endpoint code runs. Document the configured values in the configuration module.
8. **FR-8 — Health endpoints.** `GET /health/live` returns `200` without touching the database. `GET /health/ready` returns `200` when a `SELECT 1` succeeds and `503` when it fails.
9. **FR-9 — Schema migrations.** The schema is created by an Alembic migration that can be applied with `alembic upgrade head`. Application startup does not call `Base.metadata.create_all()`.
10. **FR-10 — Test suite.** A `pytest` suite exercises the endpoints, overrides the database dependency with an isolated test session, and verifies that overrides are cleared after each test.

### Constraints

- Use FastAPI 0.168.3, Pydantic 2.14.4, SQLAlchemy 2.1.10, Alembic 1.20.1, `pwdlib[argon2]` 0.4.2, PyJWT 2.15.1, `pydantic-settings` 2.16.4 and httpx 0.29.0; the application must run on Python 3.11 or newer.
- The practice project must run without PostgreSQL, Redis or other external services: use SQLite through `aiosqlite` and an in-memory or temporary file database for tests.
- The JWT signing key must come from the environment through a `pydantic-settings` class and be typed as `SecretStr`; the repository must contain no real secret and no `.env` file with credentials.
- Application code must not call `@app.on_event`; startup and shutdown resources use `lifespan`.
- The test suite must not open a real network port and must not depend on the order in which tests run.
- Do not use `pickle`, `eval` or dynamic imports on request data.

### Acceptance criteria

| ID | Observable or testable criterion | Supporting lessons |
| :--- | :--- | :--- |
| AC-1 | `GET /openapi.json` returns `200` with JSON containing all routes; opening `/docs` in a browser renders the operation list. The app starts with `fastapi run src/main.py`. | Lessons 1, 2, 11 |
| AC-2 | `POST /orders` with `{"sku": "", "quantity": 0}` returns `422` and the error body lists both field locations. A body containing an unknown top-level field returns `422` when the input model forbids extra fields. | Lessons 2, 3, 4 |
| AC-3 | A created order appears in `GET /orders` and `GET /orders/{id}` with no `internal_cost` or `version` key, even though those columns exist in the database row. The internal columns are still populated in storage. | Lessons 3, 4, 7 |
| AC-4 | `GET /orders?limit=2` returns two orders and a cursor; following the cursor returns the next older orders with no duplicates or gaps when a new order is inserted between the two requests. `limit=101` returns `422`. | Lessons 2, 3, 7 |
| AC-5 | A test creates a user through `POST /users`, confirms the stored password value is an Argon2 hash rather than the plain password, logs in through `POST /auth/token`, and uses the returned bearer token on an order route. A second login with a wrong password returns `401` with the same error body as an unknown username. | Lessons 4, 8 |
| AC-6 | A request without a token or with an expired token returns `401` and includes `WWW-Authenticate: Bearer`. A valid token for a non-admin on `GET /admin/orders` returns `403`. A second user requesting another user's `PATCH /orders/{id}/status` receives `404`, and the original admin or owner still sees the unchanged status. | Lessons 4, 5, 8 |
| AC-7 | Sending a JSON body larger than the configured `max_body_size` returns `413` before the endpoint runs, as observed by a counter or log that stays unchanged. The configuration values are visible in the settings object. | Lessons 4, 9, 11 |
| AC-8 | With the database dependency overridden to fail a ping, `/health/live` still returns `200` and `/health/ready` returns `503`; with a working database, both return `200`. | Lessons 4, 5, 12 |
| AC-9 | On a fresh database, `alembic upgrade head` creates the schema and `alembic current` reports the head revision. Starting the application without running the migration does not create tables automatically. | Lessons 7, 12 |
| AC-10 | Running `pytest -q` passes all tests in any test order. A test that sets a dependency override in a `finally` block or fixture leaves no entry in `app.dependency_overrides` after completion. | Lessons 5, 11 |
| AC-11 | Every route is implemented with either `async def` plus async database calls or a plain `def` when blocking work is required; a review of the source finds no `time.sleep`, `requests` or synchronous database calls inside an `async def` route or dependency. | Lessons 5, 6, 7 |
| AC-12 | The OpenAPI document shows the OAuth2 password flow configured with token URL `/auth/token`, and no response schema in it includes internal columns or password fields. | Lessons 2, 4, 8 |

---

## Capstone brief: Production-ready ticket service

### Context

A support organisation needs a ticket API that will run as containers behind a TLS-terminating reverse proxy on Kubernetes. Two application replicas run concurrently. Each ticket belongs to one tenant and one owner; operators can view tickets for their tenant, while administrators can view all tenants. Operators need live ticket activity and a short chat channel per ticket. The service must report its health to the orchestrator, export telemetry, and avoid losing work that must not be dropped. This capstone combines all 12 lessons and requires external services (PostgreSQL, Redis and a reverse proxy), which may be run with Docker Compose for local verification.

### Functional requirements

1. **FR-1 — Domain structure and configuration.** The code is split into domain packages (tickets, users, notifications, core configuration). Settings are validated at startup with `pydantic-settings`; missing required values stop startup with a clear validation error. Secrets are typed with `SecretStr` and come from the container environment.
2. **FR-2 — Ticket lifecycle.** Operators create, read, list, update and close tickets. Listing supports keyset pagination and includes each ticket's owner and message count without N+1 queries. Input and output schemas are separate; internal fields never appear in responses.
3. **FR-3 — Persistence and migrations.** PostgreSQL is accessed through SQLAlchemy's async engine and `AsyncSession` with `expire_on_commit=False`. Schema changes are managed by Alembic revisions; the deployed application never calls `create_all()`.
4. **FR-4 — Authentication, roles and scopes.** Passwords are hashed with `pwdlib[argon2]`. Access tokens are signed JWTs with `sub`, `exp`, `role`, `scopes` and `type` claims; refresh tokens are stored hashed server-side and exchanged for new access tokens. Routes enforce RBAC, OAuth2 scopes where applicable, and tenant/owner checks. Token and password verification never blocks the event loop.
5. **FR-5 — Request context, limits and CORS.** A pure ASGI middleware assigns a request identifier and timing header. CORS allows requests only from the configured frontend origin with credentials enabled. Request bodies have a `max_body_size` limit. Ticket attachment uploads are read in bounded chunks and validated by file content, not by `content_type` or filename; stored files use generated names outside the code directory.
6. **FR-6 — Lifecycle resources.** Shared HTTP client, database engine and Redis client are created in `lifespan` startup and closed at shutdown. A `/health/live` endpoint answers without dependencies; `/health/ready` verifies database and Redis access with a timeout.
7. **FR-7 — Real-time updates.** A `GET /tickets/{id}/events` endpoint streams ticket updates with `fastapi.sse`, supports reconnection with `Last-Event-ID`, and resumes missed events from persisted event records. A WebSocket at `/ws/tickets/{id}/chat` accepts authenticated connections, rejects invalid tokens before `accept()`, broadcasts messages to clients in the same ticket, and uses Redis Pub/Sub so replicas in different containers deliver messages to each other.
8. **FR-8 — Background work.** Creating a ticket schedules a best-effort audit log entry with `BackgroundTasks`. Generating a ticket export report is submitted to a durable task queue (for example ARQ or Celery) backed by Redis; the API returns `202 Accepted` with a job identifier and a separate endpoint reports job status and result location.
9. **FR-9 — Testing.** Unit and integration tests cover validation, authorization failures, ownership `404` responses, dependency overrides, SSE frame shape, WebSocket rejection and broadcast, task queue handoff with a fake queue, and settings validation. The test suite clears all dependency overrides and does not rely on test order.
10. **FR-10 — Container packaging and deployment topology.** A multi-stage `uv` Dockerfile builds the image, runs as a non-root user, copies only the lock file, dependencies and source, and configures a container health check. Each container runs one Uvicorn worker; a local Compose file defines the API, PostgreSQL, Redis and a reverse proxy for verification.
11. **FR-11 — Proxy and connection budget.** The application trusts `X-Forwarded-*` headers only from the reverse proxy's address range; a request sent directly from an untrusted address with a forged `X-Forwarded-For` header is recorded with its real peer address. The README of the capstone records worker count, pool settings and the database's configured `max_connections`, and the product does not exceed that limit.
12. **FR-12 — Observability and release process.** The service writes structured JSON logs containing the request identifier, route, status and duration, excluding credentials and request bodies. OpenTelemetry traces and metrics are exported to a configured OTLP endpoint (or a console exporter for local verification). Migrations run as a one-time release step before new containers start.

### Constraints

- Pin FastAPI 0.168.3, Pydantic 2.14.4, SQLAlchemy 2.1.10, Alembic 1.20.1, `pwdlib[argon2]` 0.4.2, PyJWT 2.15.1, `pydantic-settings` 2.16.4, httpx 0.29.0 and `uvicorn-worker` 0.4.0 where Gunicorn is used; support Python 3.11 or newer.
- The application must remain stateless between requests in each worker process; per-request state must not be stored in module globals or on lifespan-shared objects. In-memory coordination is allowed only for per-connection objects owned by one worker process.
- No secret values, private keys or real credentials may appear in the repository, container image layers or logs.
- The service must not run `--reload` in a container, must not start more than one Uvicorn worker per container, and must not run database migrations from application startup.
- The WebSocket and SSE implementations must behave the same when two API containers run at the same time.
- The capstone must state explicitly which work is best-effort in-process work and which work is durable, and must explain what happens to each on a container restart.

### Acceptance criteria

| ID | Observable or testable criterion | Supporting lessons |
| :--- | :--- | :--- |
| AC-1 | Removing a required environment variable (for example `JWT_SECRET`) makes the application fail during startup before it accepts any request, and the error names the field. With all variables set, the application starts through `fastapi run` and serves `/openapi.json`. | Lessons 1, 11, 12 |
| AC-2 | Creating and retrieving a ticket through the domain routers returns `201` then `200`, and the response contains no internal cost, password or tenant-internal keys. Route paths appear in the OpenAPI document under their tags. | Lessons 2, 3, 4, 11 |
| AC-3 | A list request across 25 tickets with three messages each executes a constant number of SQL statements (one for tickets, one for related data), verified with an event listener or query counter. Requesting a ticket list with `limit=101` returns `422`. | Lessons 2, 3, 7 |
| AC-4 | On a fresh database, `alembic upgrade head` creates all tables and indexes and a downgrade of the newest revision can be applied in a disposable copy. Starting the API container against an empty database without the migration step fails readiness and does not create tables. | Lessons 7, 12 |
| AC-5 | A user registered through the API has an Argon2 hash in the database. A valid login returns an access token whose decoded claims include `sub`, `exp`, `role`, `type` and `scopes`; the signature is verified with the configured algorithm list only. An expired token or one signed with a different algorithm returns `401` with `WWW-Authenticate: Bearer`. | Lessons 4, 6, 8 |
| AC-6 | With two tenants, user A receives `404` when reading, updating or streaming user B's ticket, while an administrator can read both. An operator without the required scope receives `403` with a `WWW-Authenticate` challenge. A refresh token presented as an access token is rejected. | Lessons 4, 5, 8 |
| AC-7 | While a login or password verification runs, a concurrent `/health/live` request on the same worker completes within a short bound; a test using two concurrent requests confirms that hashing is not running on the event loop. No synchronous database or HTTP calls appear inside `async def` handlers or dependencies. | Lessons 6, 8 |
| AC-8 | A request to a Nginx/Compose proxy receives `Access-Control-Allow-Origin` only for the configured frontend origin with credentials enabled. Preflight `OPTIONS` succeeds for the configured methods and headers and fails for an unlisted origin. An unhandled exception response carries CORS headers only if the ASGI wrapper is configured as described in lesson 9. | Lessons 9, 12 |
| AC-9 | Uploading a file larger than the configured body limit returns `413`; uploading a non-image file whose name ends in `.png` and whose `content_type` is `image/png` returns `415`. Stored filenames are generated by the server and contain no client path segments. | Lessons 4, 9 |
| AC-10 | Stopping PostgreSQL makes `/health/ready` return `503` within the timeout while `/health/live` continues to return `200`; restarting PostgreSQL brings `/health/ready` back to `200` without restarting the API container. | Lessons 4, 9, 12 |
| AC-11 | With two API containers behind the proxy, a chat message sent on a WebSocket connected to container 1 is received by a socket connected to container 2. A connection with an invalid token is rejected before acceptance. The SSE endpoint replayed from a stored event identifier returns only events after that identifier, including across a container restart. | Lessons 8, 10, 12 |
| AC-12 | After `POST /tickets/{id}/export` returns `202`, stopping and restarting the API container before the worker finishes still results in the report being generated once the queue worker processes the job. A `BackgroundTasks` audit entry is documented as best effort and is not expected to survive such a restart. | Lessons 9, 12 |
| AC-13 | `pytest -q` passes in any order with no dependency override left in `app.dependency_overrides`. Async tests using `httpx.AsyncClient` configure `ASGITransport(app=app)` and handle lifespan explicitly; synchronous tests use `with TestClient(app) as client:`. | Lessons 5, 11 |
| AC-14 | `docker build` produces an image that runs as a non-root user and starts one Uvicorn process per container. The Compose stack starts PostgreSQL, Redis, the proxy and two API containers; both API containers pass health checks and serve requests through the proxy. | Lessons 11, 12 |
| AC-15 | A direct request to the API container's port with a forged `X-Forwarded-For: 203.0.113.9` header is logged with the real direct peer address, while the same header sent through the trusted proxy is accepted. Running the pool arithmetic `replicas × workers × (pool_size + max_overflow)` gives a total at or below the database's configured `max_connections` (or PgBouncer is placed in front of the database and documented). | Lessons 7, 9, 12 |
| AC-16 | Structured log lines parse as JSON and include the request identifier returned by the proxy request, status code and duration; logs from an invalid login contain no password or token value. OpenTelemetry spans are visible for ticket requests, including dependency and serialization spans, in the configured exporter or console output. | Lessons 8, 9, 11, 12 |
| AC-17 | The release procedure documents running `alembic upgrade head` once before new API containers start. Starting two API containers simultaneously while a migration is pending does not attempt the migration twice inside the application processes. | Lessons 7, 12 |
