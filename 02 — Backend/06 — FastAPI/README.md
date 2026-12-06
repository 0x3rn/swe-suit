# 06 — FastAPI Learning Hub (FastAPI 0.165+ · Pydantic v2 · Starlette · Python 3.11–3.15)

Welcome to the plain-English, production-grade **FastAPI** learning hub. Every lesson is written so you do not need external research to understand *why* FastAPI works the way it does, what breaks in production, and how modern FastAPI (`0.165+`, Python `3.11+`–`3.15`) is structured according to the official FastAPI, Starlette, and Pydantic v2 documentation.

---

## What Is Inside

- **`index.html`** — Interactive visual dashboard linking all 12 core lessons, the Offline Arcade, 200 Interview Q&As, and Runnable Python Labs.
- **`AUDIT.md`** — Full syllabus audit mapped against official FastAPI documentation and release notes.
- **`01 — Core Lessons/`** — 12 zero-setup interactive HTML lessons with live browser simulators:
  1. What Is FastAPI? ASGI 3.0, Starlette, Pydantic v2 & Modern Setup (`fastapi[standard]`, `fastapi dev` / `fastapi run`)
  2. Routing, Path/Query Parameters & Pydantic Parameter Models (`Annotated`, `Query()`, `Cookie()`, `Header()`, `Form()`)
  3. Pydantic v2 Validation, Serialization & `422` Errors (`pydantic-core`, `Field`, `ConfigDict`, validators, `model_dump()`)
  4. Response Models, Status Codes, Error Handling & Size Limits (`-> ReturnType` vs `response_model`, `HTTPException`, `413`/`400` limits)
  5. Dependency Injection (`Depends`), `yield` Cleanup & `scope="function"` vs `"request"`
  6. `async def` vs `def`, Event Loop Blocking & AnyIO Threadpools (the #1 FastAPI production pitfall)
  7. Databases with SQLAlchemy 2.0 Async, SQLModel & Alembic Migrations (sessions, N+1 prevention, pagination)
  8. Security, OAuth2, PyJWT, `pwdlib` (Argon2) & RBAC/Ownership Authorization
  9. Lifespan Events, Pure ASGI Middleware, CORS, File Uploads & `BackgroundTasks`
  10. WebSockets, Native Server-Sent Events (`fastapi.sse.EventSourceResponse`) & `StreamingResponse`
  11. Bigger Applications (`APIRouter`), `pydantic-settings`, `TestClient` & Async Testing (`httpx.AsyncClient`)
  12. Production Deployment, Multi-Worker Sizing, Docker (`uv`), Observability & Performance
- **`02 — Practice & Challenges/interactive-fastapi-challenges.html`** — Offline Arcade with a 20-Question Mastery Quiz, 10-Level Production Bug Hunt, and Live FastAPI Endpoint Blueprint Generator.
- **`03 — Interview Prep/`** — 200 structured Q&As (`1. FastApiBasic.js` Q1–100 and `2. FastApiAdvanced.js` Q101–200).
- **`04 — Runnable Python Labs/test_fastapi_labs.py`** — Zero-dependency executable `unittest` suite proving ASGI 3.0 contracts, `Annotated` validation, response filtering, DI caching + `yield` scopes, event loop blocking vs thread offloading, JWT verification, SSE wire framing, and `413` body limits directly on Python 3.11–3.15.

---

## Quick Start

### 1. Study in Your Browser (Zero Setup)
Open `index.html` directly in any modern browser. Every lesson, simulator, and arcade challenge works 100% offline.

### 2. Run the Verified Python Labs Locally
```bash
python -m unittest -v "04 — Runnable Python Labs/test_fastapi_labs.py"
```

### 3. Start a Real FastAPI Project (Modern 2025/2026 Standard)
```bash
uv init my-api
cd my-api
uv add "fastapi[standard]>=0.165.0,<0.166.0"
uv run fastapi dev main.py
```
Or with `pip`:
```bash
pip install "fastapi[standard]>=0.165.0,<0.166.0"
fastapi dev main.py
```
> **Why pin the minor version?** FastAPI uses `0.x.y` versioning where minor bumps (`0.164` → `0.165`) can include stricter request parsing or breaking changes. Always pin `>=0.165.0,<0.166.0` in production.
