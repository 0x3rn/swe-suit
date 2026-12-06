# 07 — Django Coverage Audit

**Reference Baseline:** Official Django Documentation (`docs.djangoproject.com`, Django 5.1, 5.2 LTS, 6.0, and 6.1.x), Django REST Framework (`drf-spectacular`), Django Ninja (Pydantic v2), `psycopg[pool]`, Celery.

## Curriculum Coverage Matrix

| Area | Official Django Doc Topics Covered | Location | Status |
| :--- | :--- | :--- | :--- |
| **Core & MVT** | Batteries-included philosophy, MVT vs MVC, Project vs Apps, Django 5.2 LTS (to Apr 2028) vs 6.0/6.1 (Python 3.12+–3.15), auto-imported `manage.py shell` (5.2+) | Lesson 1, Q1–15 | Covered |
| **URLs & Middleware** | `path()`, converters, `include()`, `reverse()`, FBVs vs CBVs, Middleware onion order, `HttpRequest`/`HttpResponse`/`StreamingHttpResponse` | Lesson 2, Q16–30, Lab 1 & 2 | Covered |
| **Models & Migrations** | Fields, `on_delete`, `CompositePrimaryKey` (5.2+), `GeneratedField`, `db_default`, `CheckConstraint`/`UniqueConstraint`, `makemigrations`/`migrate`, Expand-and-Contract | Lesson 3, Q31–45 | Covered |
| **ORM & Transactions** | Lazy QuerySets, `select_related`, `prefetch_related`, `Prefetch`, Django 6.1 `fetch_mode` (`FETCH_ONE`, `FETCH_PEERS`, `FETCH_RAISE` -> `FieldFetchBlocked`), `F`, `Q`, `Subquery`/`OuterRef`, `transaction.atomic`, `select_for_update`, `on_commit` | Lesson 4, Q46–65, Lab 3, 4 & 5 | Covered |
| **Templates & Forms** | DTL inheritance, XSS auto-escaping, Django 6.0 Template Partials (`{% partialdef %}`, `{% partial %}`, `template.html#name`), HTMX, `Form`/`ModelForm`, `clean()` | Lesson 5, Q66–80, Lab 6 | Covered |
| **Django Admin** | `ModelAdmin`, `list_display`, `list_select_related`, `autocomplete_fields`, `inlines`, custom `@admin.action`, admin security hardening | Lesson 6, Q81–90 | Covered |
| **Auth & Security** | Custom `AUTH_USER_MODEL` BEFORE first migration, `LoginRequiredMiddleware` + `@login_not_required` (5.1+), `Argon2PasswordHasher`, CSRF, Django 6.0 Native CSP (`ContentSecurityPolicyMiddleware`, `SECURE_CSP`, `CSP.NONCE`), IDOR/ownership checks | Lesson 7, Q91–125, Lab 2, 7 & 8 | Covered |
| **APIs (DRF & Ninja)** | DRF (`ModelSerializer`, `ModelViewSet`, `drf-spectacular`, throttling, permissions) vs Django Ninja (Pydantic v2, async-first, native OpenAPI), dual mounting | Lesson 8, Q126–145 | Covered |
| **Async & Tasks** | ASGI (`asgi.py`), async views, async ORM (`aget`, `afilter`, `acreate`, `async for`), `sync_to_async`, Django 6.0 native `django.tasks` (`@task`, `.enqueue()`), Celery + `transaction.on_commit()` | Lesson 9, Q146–165, Lab 5 & 9 | Covered |
| **Caching, Storage & Pools** | Redis cache (`django.core.cache`), Signals pitfalls vs service layers, `STORAGES`, WhiteNoise, native PostgreSQL `psycopg[pool]` (`CONN_MAX_AGE=0`) | Lesson 10, Q166–180 | Covered |
| **Architecture & Testing** | Services & Selectors, `TestCase` vs `TransactionTestCase`, `Client` (`response.text` in 5.2+), `assertNumQueries()`, `@override_settings`, `pytest-django` | Lesson 11, Q181–190 | Covered |
| **Production & Ops** | `manage.py check --deploy`, Gunicorn/Uvicorn, `ALLOWED_HOSTS`, HTTPS cookies, HSTS, Docker multi-stage builds, OpenTelemetry/Sentry | Lesson 12, Q191–200, Lab 10 | Covered |

## Critical Modern Gotchas Highlighted
- Never enable `OPTIONS: {"pool": True}` together with `CONN_MAX_AGE > 0` (raises `ImproperlyConfigured`).
- Always place `LoginRequiredMiddleware` AFTER `AuthenticationMiddleware` and decorate login/public views with `@login_not_required`.
- Always create your custom `AUTH_USER_MODEL` BEFORE running your very first `manage.py migrate`.
- Always wrap background task enqueuing (`task.enqueue()` / `celery.delay()`) inside `transaction.on_commit(...)` when called inside `transaction.atomic()`.
