# 06 — FastAPI

A twelve-lesson module on the Python web framework FastAPI, covering the request lifecycle, routing and parameter models, Pydantic v2 validation and serialization, response models and error handling, dependency injection, concurrency, databases, authentication, middleware, real-time transports, application structure and testing, and production deployment. The lessons were rebuilt to the documentation standard in `_PLATFORM/CONTENT_STANDARD.md`; coverage is scoped to the module title and the official FastAPI documentation, not to every Python web topic. Versions and documentation URLs were checked on 2026-12-20.

## Contents

| Path | Purpose |
| --- | --- |
| `index.html` | Module overview: purpose, prerequisites, learning outcomes, lesson table, supporting assets, coverage notes and scope. |
| `01 — Core Lessons/1. whatIsFastApiAsgiAndSetup.html` | FastAPI, Starlette, Pydantic, ASGI and WSGI, OpenAPI, installation and running the application. |
| `01 — Core Lessons/2. routingPathQueryAndParameterModels.html` | Route order, path and query parameters, `Annotated` metadata, headers, cookies, forms and parameter models. |
| `01 — Core Lessons/3. pydanticV2ValidationSerializationAndErrors.html` | Validation versus serialization, fields, validators, configuration, computed fields and error responses. |
| `01 — Core Lessons/4. responseModelsStatusCodesAndErrorHandling.html` | Response models and filtering, response classes, status codes, exceptions, handlers and request body limits. |
| `01 — Core Lessons/5. dependencyInjectionYieldAndScopes.html` | `Depends`, caching, generator dependencies, yield scopes, router and application dependencies. |
| `01 — Core Lessons/6. asyncDefVsDefConcurrencyAndEventLoop.html` | Event loop, coroutines, `async def` versus `def`, the threadpool, blocking calls and CPU-bound work. |
| `01 — Core Lessons/7. databasesSqlAlchemyAsyncSqlModelAndAlembic.html` | SQLAlchemy async engine and session, SQLModel comparison, eager loading, pagination and Alembic migrations. |
| `01 — Core Lessons/8. securityOAuth2JwtPwdlibAndRbac.html` | OAuth2 password flow, `pwdlib[argon2]` hashing, PyJWT tokens, scopes, RBAC and ownership checks. |
| `01 — Core Lessons/9. middlewareLifespanCorsFilesAndBackgroundTasks.html` | Lifespan, middleware ordering, CORS, file uploads and background tasks versus task queues. |
| `01 — Core Lessons/10. websocketsSseStreamingAndRealTimeApis.html` | Native Server-Sent Events, WebSockets, connection registries and streaming responses. |
| `01 — Core Lessons/11. projectArchitectureApiRoutersSettingsAndTesting.html` | `APIRouter`, `pydantic-settings`, `TestClient`, `httpx.AsyncClient` and dependency overrides. |
| `01 — Core Lessons/12. productionDeploymentObservabilityAndPerformance.html` | Workers, containers, proxy headers, connection pools, health probes, structured logs and OpenTelemetry. |
| `01 — Core Lessons/fastapi-styles.css` | Shared style sheet. Unchanged during the rewrite. |
| `02 — Practice & Challenges/interactive-fastapi-challenges.html` | 20-question quiz, 10-case bug hunt and endpoint blueprint builder. Existing material, not rewritten. |
| `03 — Interview Prep/1. FastApiBasic.js` | 100 core questions and answers (IDs 1–100). Existing material, not rewritten. |
| `03 — Interview Prep/2. FastApiAdvanced.js` | 100 advanced questions and answers (IDs 101–200). Existing material, not rewritten. |
| `04 — Runnable Python Labs/test_fastapi_labs.py` | 10 `unittest` test methods. Existing material, not rewritten and not run as part of this audit. |
| `PROJECT.md` | One practice brief and one capstone brief with functional requirements, constraints and observable acceptance criteria. |
| `AUDIT.md` | Audit date, files reviewed and changed, factual corrections, verification performed and what was not verified. |

## How to use the module

Open `index.html` in a browser. The lessons are standalone HTML files and load the shared style sheet from `01 — Core Lessons/fastapi-styles.css`, so the folder structure must stay intact. Each lesson has the same layout: a scope paragraph, numbered sections that begin with definitions, tables, complete code blocks with stated output or effect, an interactive browser lab, failure modes and edge cases, references to primary documentation, and review questions. The browser labs are simplified models of server behavior; they do not run Python, FastAPI or a database.

Suggested sequence: read a lesson, run its browser lab, run the Python code blocks in a local project using the versions listed below, answer the review questions without notes, and then attempt the supporting exercises in `02 — Practice & Challenges`. The practice and interview files retain older wording (for example, references to FastAPI 0.165+ and claims that were corrected in the lessons), so the lessons take precedence where they differ. `PROJECT.md` describes a practice project that exercises lessons 1–11 and a capstone that exercises all 12 lessons.

## Documentation checked

All sources below were checked on 2026-12-20. Package versions are the latest releases on the Python Package Index (PyPI) on that date, confirmed through the PyPI JSON API; documentation pages are the current pages on that date.

| Source | Version or URL checked |
| --- | --- |
| FastAPI | 0.168.3 (requires Python >= 3.11; classifiers 3.11–3.15) — https://pypi.org/project/fastapi/0.168.3/ and https://fastapi.tiangolo.com/ |
| FastAPI release notes | Current page through 0.168.3 — https://fastapi.tiangolo.com/release-notes/ |
| FastAPI documentation topics | Tutorial, advanced, deployment and how-to pages linked from the lesson references — https://fastapi.tiangolo.com/tutorial/ , https://fastapi.tiangolo.com/advanced/ , https://fastapi.tiangolo.com/deployment/ |
| Pydantic | 2.14.4 (`pydantic-core` 2.50.5) — https://pypi.org/project/pydantic/2.14.4/ and https://docs.pydantic.dev/latest/ |
| Starlette | 1.11.2 — https://pypi.org/project/starlette/1.11.2/ and https://starlette.dev/ |
| Uvicorn | 0.58.0 — https://pypi.org/project/uvicorn/0.58.0/ and https://uvicorn.dev/settings/ |
| uvicorn-worker | 0.4.0 — https://pypi.org/project/uvicorn-worker/ |
| httpx | 0.29.0 — https://pypi.org/project/httpx/0.29.0/ and https://www.python-httpx.org/ |
| SQLAlchemy | 2.1.10 — https://pypi.org/project/SQLAlchemy/2.1.10/ and https://docs.sqlalchemy.org/en/21/ |
| Alembic | 1.20.1 — https://pypi.org/project/alembic/1.20.1/ and https://alembic.sqlalchemy.org/ |
| pwdlib | 0.4.2 — https://pypi.org/project/pwdlib/0.4.2/ |
| PyJWT | 2.15.1 — https://pypi.org/project/PyJWT/2.15.1/ and https://pyjwt.readthedocs.io/ |
| pydantic-settings | 2.16.4 — https://pypi.org/project/pydantic-settings/2.16.4/ and https://docs.pydantic.dev/latest/concepts/pydantic_settings/ |
| sse-starlette | 4.0.1 (referenced for comparison with native `fastapi.sse`) — https://pypi.org/project/sse-starlette/ |
| ASGI specification | ASGI 3.0 — https://asgi.readthedocs.io/en/latest/ |
| PostgreSQL manual | Current manual, `max_connections` and connection settings — https://www.postgresql.org/docs/current/runtime-config-connection.html |
| Kubernetes documentation | Liveness, readiness and startup probes — https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/ |
| OpenTelemetry | Current documentation — https://opentelemetry.io/docs/ |
| OWASP | Password storage and JWT cheat sheets — https://cheatsheetseries.owasp.org/ |
| JWT | RFC 7519 — https://www.rfc-editor.org/rfc/rfc7519 |
| HTTP semantics | RFC 9110 — https://www.rfc-editor.org/rfc/rfc9110 |
| OAuth 2.0 | RFC 6749 — https://www.rfc-editor.org/rfc/rfc6749 |

## Coverage matrix

The matrix maps the main areas of the official FastAPI documentation and the supporting references to the lesson that covers them.

| Documentation area | Lesson |
| --- | --- |
| FastAPI features, ASGI versus WSGI, Starlette and Pydantic roles, OpenAPI, `fastapi[standard]`, `fastapi dev` and `fastapi run`, Python version support and pinning | 1 |
| Path operations, route order, `Enum` parameters, `Annotated`, `Path`, `Query`, `Header`, `Cookie`, `Form`, parameter models, per-location configuration | 2 |
| Pydantic v2 models, `Field`, `ConfigDict`, `field_validator`, `model_validator`, `computed_field`, strict mode, mutable defaults, validation and serialization, `422` error bodies | 3 |
| Response models and filtering, response classes and custom responses, status codes, `HTTPException`, custom exception handlers, `max_body_size` and `form_limits` | 4 |
| Dependencies, sub-dependencies, `Annotated` dependency aliases, `use_cache=False`, generator dependencies and yield scopes, router and application dependencies, callable class dependencies | 5 |
| `async def` versus `def`, coroutines, the event loop, AnyIO threadpool, blocking I/O, `asyncio.to_thread`, CPU-bound work and process pools | 6 |
| SQLAlchemy async engine and `AsyncSession`, SQLModel comparison, `MissingGreenlet`, eager loading and N+1 queries, offset and keyset pagination, Alembic migrations | 7 |
| OAuth2 password bearer flow, `pwdlib[argon2]` password hashing, PyJWT signed tokens and algorithm checks, access and refresh tokens, scopes, RBAC, ownership checks and IDOR | 8 |
| Lifespan and `@app.on_event` deprecation, middleware ordering, pure ASGI versus `BaseHTTPMiddleware`, CORS, `UploadFile` validation, `BackgroundTasks` versus task queues | 9 |
| Native `fastapi.sse` `EventSourceResponse` and `ServerSentEvent`, `Last-Event-ID` replay, WebSockets and authentication, connection registries across workers, `StreamingResponse` | 10 |
| Application layout, `APIRouter`, `pydantic-settings` and `SecretStr`, `TestClient`, `httpx.AsyncClient` with `ASGITransport`, `dependency_overrides` and async tests | 11 |
| Worker processes, container deployment with `uv` and Docker, Gunicorn with `uvicorn-worker`, trusted proxy headers and `root_path`, liveness and readiness probes, structured logging, native OpenTelemetry support, response-time and connection pool considerations | 12 |

## Known gaps and decisions

| Gap | Decision |
| --- | --- |
| Full OAuth 2.0 authorization-code flows, OpenID Connect, external identity providers and SAML | Out of scope. Lesson 8 covers the OAuth2 password bearer flow, JWT validation, scopes and RBAC, which is the path in the official FastAPI tutorial. Full flow design belongs to a dedicated authentication topic. |
| GraphQL, template engines, frontend frameworks and WebSocket client libraries | Out of scope. Lesson 10 covers the server side of SSE, WebSockets and streaming responses. |
| Operating PostgreSQL, Redis, PgBouncer, a message broker, a Kubernetes cluster or a container registry | Out of scope. Lessons 7, 10 and 12 explain how FastAPI interacts with those systems and state the constraints they impose; installation and administration guides are not included. |
| Cloud-provider configuration, continuous integration pipelines and infrastructure as code | Out of scope. Lesson 12 gives platform-neutral commands and a Dockerfile; provider-specific deployment is left to the provider documentation. |
| Task queues in detail (Celery, ARQ, Dramatiq) and transactional outbox patterns | Deferred. Lesson 9 compares `BackgroundTasks` with task queues and states the delivery limits; queue configuration and worker code are not taught. |
| Detailed Starlette, Uvicorn and Pydantic internals, and the Rust implementation of `pydantic-core` | Out of scope. The lessons explain the observable behavior needed to use the frameworks safely. |
| Deep performance tuning, load-testing methodology and benchmarks | Deferred. Lesson 12 describes where to measure and which options exist, and deliberately avoids fixed speed-up figures. |
| Monitoring backends (Prometheus, Jaeger, Grafana) and OpenTelemetry Collector configuration | Out of scope. Lesson 12 covers the application side: structured logs, health probes and FastAPI's native OpenTelemetry support with OTLP environment variables. |
| Practice arcade, interview banks, runnable lab file and style sheet written to the documentation standard | Deferred. `02 — Practice & Challenges/`, `03 — Interview Prep/`, `04 — Runnable Python Labs/test_fastapi_labs.py` and `fastapi-styles.css` were outside the rewrite scope. The files were left untouched; links were checked but their internal wording was not corrected. |
| Python code blocks executed as an automated suite | Deferred. Selected code examples were executed during this audit with the pinned versions where practical; the remaining examples, the supporting `test_fastapi_labs.py` file and the browser labs were not run. See `AUDIT.md`. |

## Verification performed

- Ran the module validator from the project root: `node apply-lessons.mjs --track backend --module "06 — FastAPI" --no-build --no-report`. Final result: `PASS 02 — Backend / 06 — FastAPI — 12 lesson(s), 0 error(s), 0 warning(s)`.
- Checked that every lesson starts with a `<!doctype html>` document, has one `<h1>`, at least four numbered `<h2>` sections including failure modes, references and 5–8 review questions, and links `fastapi-styles.css`.
- Checked that every inline `<script>` in `index.html` and the twelve lessons parses with `node --check`, that every `getElementById` target exists in its document, that every local `href` and `src` resolves to an existing file, and that the previous/next links chain through lessons 1 to 12.
- Checked the external documentation URLs used in lesson references and module documents on 2026-12-20, and confirmed the package versions recorded above through the PyPI JSON API.
- Executed selected Python code blocks from the lessons in a temporary virtual environment with the recorded package versions; the examples run and the differences found are listed in `AUDIT.md`.
- Searched the lesson text for leftover analogies, marketing adjectives, exclamation marks, second-person narration and the deprecated patterns corrected during the rewrite.

## What was not verified

- The Python code blocks were not all executed. Code that requires PostgreSQL, Redis, a message broker, a live OpenTelemetry collector, Docker, Kubernetes, Gunicorn, or browser WebSocket and `EventSource` clients was checked by reading the official documentation and by syntax inspection only, unless `AUDIT.md` lists it as executed.
- The interactive browser labs were checked for JavaScript syntax and element identifiers, not exercised in a real browser or automated browser engine.
- The supporting files `02 — Practice & Challenges/interactive-fastapi-challenges.html`, the two interview JavaScript files, `04 — Runnable Python Labs/test_fastapi_labs.py` and `fastapi-styles.css` were not rewritten or audited for accuracy. Their links resolve; their claims (for example version 0.165+ references and wording about removed packages) may be outdated.
- Deployment commands, the Dockerfile build, Uvicorn and Gunicorn process behavior, proxy header handling at runtime, Kubernetes probes and OpenTelemetry export were not run in a live environment.
- No coverage percentage is claimed. The matrix records which documentation areas each lesson addresses and which topics were left out.
