# 07 — Django Learning Hub (Django 5.2 LTS · Django 6.0 & 6.1 · Python 3.12–3.15)

Welcome to the plain-English, production-grade **Django** learning hub. Every lesson is checked against the official Django documentation (`docs.djangoproject.com`) and covers both rock-solid Django fundamentals and the latest **Django 5.1, 5.2 LTS, 6.0, and 6.1** breakthroughs.

---

## What Is Inside

- **`index.html`** — Visual dashboard linking all 12 interactive lessons, the Offline Arcade, 200 Interview Q&As, and Runnable Python Labs.
- **`AUDIT.md`** — Full syllabus audit mapped against official Django 5.2 LTS / 6.0 / 6.1, DRF, and Django Ninja documentation.
- **`01 — Core Lessons/`** — 12 zero-setup interactive HTML lessons with live browser simulators:
  1. What Is Django? MVT Architecture, Projects vs Apps & Setup (Django 5.2 LTS / 6.0 / 6.1)
  2. URLs, Views (FBV vs CBV), Middleware & Request/Response Lifecycle
  3. Models, Fields, `CompositePrimaryKey`, Constraints & Zero-Downtime Migrations
  4. Deep ORM, `select_related`, `prefetch_related`, Django 6.1 `fetch_mode` (`FETCH_PEERS`/`FETCH_RAISE`), `F`/`Q`/`Subquery` & `transaction.atomic`
  5. Templates, Django 6.0 Template Partials (`{% partialdef %}`), HTMX & Forms/ModelForms
  6. Django Admin Mastery, Custom Actions & Admin N+1 Performance
  7. Auth, Custom `AUTH_USER_MODEL`, `LoginRequiredMiddleware`, Argon2, CSRF & Django 6.0 Native CSP
  8. Building APIs: Django REST Framework (DRF) vs Django Ninja (Pydantic v2 + Async)
  9. Async Django, Async ORM (`aget`/`afilter`), Django 6.0 Native `django.tasks` & Celery
  10. Caching (Redis), Signals vs Service Layers, File Storage & Native `psycopg[pool]` Pooling
  11. Clean Architecture (Services & Selectors) & Automated Testing (`TestCase`, `assertNumQueries`)
  12. Production Deployment (`manage.py check --deploy`), Gunicorn/Uvicorn, WhiteNoise, Docker & Observability
- **`02 — Practice & Challenges/interactive-django-challenges.html`** — Offline Arcade with a 20-Question Mastery Quiz, 10-Level Production Bug Hunt, and Live Django Code Generator.
- **`03 — Interview Prep/`** — 200 structured Q&As (`1. DjangoBasic.js` Q1–100 and `2. DjangoAdvanced.js` Q101–200).
- **`04 — Runnable Python Labs/test_django_labs.py`** — 10 zero-dependency executable Python `unittest` labs proving URL routing, `LoginRequiredMiddleware`, `FETCH_PEERS`/`FETCH_RAISE`, `F()` atomicity, `atomic` + `on_commit`, Template Partials + XSS escaping, CSP headers, CSRF constant-time checks, `django.tasks` enqueuing, and `check --deploy` rules.

---

## Quick Start

### 1. Open the Hub in Your Browser (Zero Setup)
Open `index.html` directly in any modern browser. Every lesson, simulator, and arcade works 100% offline.

### 2. Run the Verified Python Labs Locally
```bash
python -m unittest -v "04 — Runnable Python Labs/test_django_labs.py"
```

### 3. Start a Real Modern Django Project
```bash
uv init my-django-app
cd my-django-app
# For maximum stability (security fixes until April 2028): Django 5.2 LTS
# For native Tasks, Template Partials, CSP & fetch_mode: Django 6.1+ (Python 3.12+)
uv add "django>=6.1,<6.2" "psycopg[pool]" "argon2-cffi"
uv run django-admin startproject config .
uv run python manage.py runserver
```
