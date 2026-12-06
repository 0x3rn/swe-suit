# 06 — FastAPI Coverage Audit

**Reference Baseline:** Official FastAPI Documentation (`fastapi.tiangolo.com`, FastAPI `0.165.x` series), Starlette ASGI 3.0, Pydantic v2 (`pydantic-core`), SQLAlchemy 2.0 Async / SQLModel, `pwdlib[argon2]`, `PyJWT`, `httpx.AsyncClient`.

## Curriculum Coverage Matrix

| Area | Official FastAPI Doc Topics Covered | Location | Status |
| :--- | :--- | :--- | :--- |
| **Core & ASGI** | Starlette + Pydantic v2 + OpenAPI 3.1, ASGI 3.0 (`scope`, `receive`, `send`), `fastapi[standard]`, `fastapi dev` vs `fastapi run`, Python 3.11+–3.15 requirement, version pinning | Lesson 1, Q1–15, Lab 1 | Covered |
| **Routing & Parameters** | Path ops, route precedence, `Enum`, `Annotated`, `Path`, `Query`, `Cookie`, `Header`, `Form`, Parameter Models (`Annotated[FilterParams, Query()]`) | Lesson 2, Q16–30, Lab 2 | Covered |
| **Pydantic v2** | `BaseModel`, `Field`, `ConfigDict` (`extra="forbid"`, `from_attributes`, `strict`), `field_validator`, `model_validator`, `computed_field`, `model_dump()`, `422` errors | Lesson 3, Q31–45, Lab 3 | Covered |
| **Responses & Errors** | Return types (`-> UserPublic`) vs `response_model` priority, secret field stripping, `status` codes, `HTTPException`, custom exception handlers, `413` body limits & `400` form limits | Lesson 4, Q46–60, Lab 4 & 10 | Covered |
| **Dependency Injection** | `Depends`, `Annotated` aliases, sub-dependencies, per-request caching (`use_cache`), `yield` teardown, `scope="function"` vs `scope="request"`, router/app deps | Lesson 5, Q61–75, Lab 5 & 6 | Covered |
| **Concurrency & Async** | `async def` event loop vs `def` AnyIO 40-thread pool, blocking I/O pitfalls, `httpx.AsyncClient`, `run_in_threadpool`, CPU-bound process pools | Lesson 6, Q76–90, Lab 7 | Covered |
| **Databases** | SQLAlchemy 2.0 `AsyncSession` (`expire_on_commit=False`), SQLModel, `selectinload`/`joinedload` N+1 fixes, cursor vs offset pagination, Alembic async migrations | Lesson 7, Q91–115 | Covered |
| **Security & Auth** | `OAuth2PasswordBearer`, `OAuth2PasswordRequestForm`, `pwdlib[argon2]` (replacing `passlib`), `PyJWT` (replacing `python-jose`), `SecurityScopes`, RBAC + IDOR/ownership checks, `secrets.compare_digest` | Lesson 8, Q116–140, Lab 8 | Covered |
| **Lifespan & Middleware** | `@asynccontextmanager async def lifespan(app)` + `app.state` (replacing `@app.on_event`), `CORSMiddleware`, `TrustedHostMiddleware`, pure ASGI middleware vs `BaseHTTPMiddleware`, `UploadFile` streaming, `BackgroundTasks` vs durable queues | Lesson 9, Q141–160 | Covered |
| **Real-Time & Streaming** | `WebSocket`, `WebSocketDisconnect`, Redis Pub/Sub fan-out, native `fastapi.sse.EventSourceResponse` & `ServerSentEvent` (GET & POST for AI/MCP), `StreamingResponse` | Lesson 10, Q161–175, Lab 9 | Covered |
| **Architecture & Testing** | `APIRouter`, domain-first folder structure, `pydantic-settings`, `with TestClient(app)`, `httpx.AsyncClient(transport=ASGITransport(app=app))`, `app.dependency_overrides` | Lesson 11, Q176–190, Lab 5 | Covered |
| **Production & Ops** | `fastapi run --workers`, Gunicorn + `UvicornWorker`, K8s 1-worker-per-pod vs VPS multi-worker, multi-stage Docker (`uv`), OpenTelemetry, structured logs, `ORJSONResponse`, `/health/live` & `/health/ready` | Lesson 12, Q191–200 | Covered |

## Deprecated Patterns Explicitly Warned Against
- `@app.on_event("startup")` / `@app.on_event("shutdown")` → replaced by `lifespan`
- `passlib` and `python-jose` → replaced by `pwdlib[argon2]` and `PyJWT`
- Pydantic v1 `.dict()`, `.json()`, `.parse_obj()`, `class Config:` → replaced by `.model_dump()`, `.model_dump_json()`, `.model_validate()`, `model_config = ConfigDict(...)`
- `Query(...)` / `Depends(...)` as default value without `Annotated` → prefer `Annotated[T, Query(...)]` / `Annotated[T, Depends(...)]`
- `AsyncClient(app=app)` (removed in `httpx >= 0.28`) → use `AsyncClient(transport=ASGITransport(app=app), base_url="http://test")`
- `CORSMiddleware(allow_origins=["*"], allow_credentials=True)` → browsers reject wildcard origins when credentials are enabled
