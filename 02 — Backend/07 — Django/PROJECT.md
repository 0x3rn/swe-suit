# 07 — Django project briefs

This file contains two project briefs for the Django module: one practice brief for the core lessons and one capstone brief that combines the module topics in a deployable service. The acceptance criteria are observable statements that another developer can test. Lesson references point to the supporting material in `01 — Core Lessons/`.

## Practice brief — Order Desk core with service and selector tests

### Context

A small team maintains an internal order desk for a single company. Staff create orders for existing customers, view an order list scoped to the signed-in customer, mark orders paid, and refund paid orders. The current prototype puts queries and state changes directly in views. The team wants a Django 6.1 implementation that keeps read and write workflows explicit and proves the important behavior with automated tests.

The application uses a custom user model from the first migration. It stores order totals in integer cents so money values never depend on binary floating point. It uses Django database constraints for invariants and a service function for refunds. A refund queues a notification after the database transaction commits.

### Functional requirements

1. The project defines `accounts.User` by subclassing `AbstractUser` with a unique email field, sets `AUTH_USER_MODEL = "accounts.User"`, and creates the custom user model before the first migration.
2. The `orders.Order` model has:
   - a `customer` foreign key to the user model with `on_delete=models.PROTECT`;
   - a `status` field restricted to `draft`, `paid` and `refunded`, defaulting to `draft` with `db_default`;
   - `subtotal_cents` and `tax_cents` integer fields, with a check constraint that `subtotal_cents` is greater than zero;
   - a `total_cents` generated field equal to `subtotal_cents + tax_cents`;
   - a `created_at` timestamp and an index on customer plus descending creation time.
3. The site exposes:
   - an order list for the signed-in user at the named route `orders:list`;
   - an order detail page at `orders:detail`;
   - an order create page using a `ModelForm` that accepts only customer-editable fields and includes a CSRF token;
   - a POST-only endpoint `orders:mark-paid` that marks a draft order paid and returns the updated row partial for HTMX requests.
4. `orders/selectors.py` provides `orders_for_customer(*, customer, status=None)`, which scopes results to the customer, loads the customer with `select_related()`, applies stable ordering, and returns an unevaluated queryset. A strict variant applies `QuerySet.fetch_mode(models.FETCH_RAISE)`.
5. `orders/services.py` provides `refund_order(*, order_id, actor)`, which runs in one `transaction.atomic()` block, locks the row with `select_for_update()`, allows only the owning customer and only `paid` orders to be refunded, saves the status change, and registers a notification function with `transaction.on_commit()`. The service accepts identifiers and the acting user, not an HTTP request, and raises a domain exception when the order is not refundable.
6. Django admin registers `Order` with a changelist that uses `list_select_related`, search fields, an autocomplete field for the customer, a read-only total column, an inline for order items, and a bulk action that changes only draft orders. Related admin classes define `search_fields` for the autocomplete widget.
7. Templates use inheritance, autoescaping, one named partial for the order row rendered through the `template.html#partial` syntax, and the `json_script` filter for structured data. A base template is shared by list, detail and create pages.
8. The test suite uses Django's test runner and `TestCase`, creates shared fixture data once per class with `setUpTestData()`, uses a test-only settings module with `MD5PasswordHasher`, and covers selectors, services, views, templates and callbacks.

### Constraints

- Target Django 6.1 with Python 3.12 or newer; do not rely on a feature from a later release.
- Keep business rules in selectors and services, not in views, forms, templates or admin actions. Use `transaction.on_commit()` for side effects that must not run before commit.
- Use database constraints for invariants that must hold under concurrent writes. Do not use signals to implement the order workflow.
- Do not put secrets, real customer data or production host names in the repository. Settings must read configuration from environment variables where a value changes between environments.
- Tests must not require network access, Redis, a message broker or a shared database server. A local SQLite database is acceptable for this practice brief.
- Follow the version notes in the lessons: `CompositePrimaryKey` is available from Django 5.2, template partials from 6.0, fetch modes from 6.1, and `LoginRequiredMiddleware` from 5.1.

### Acceptance criteria

| ID | Observable, testable criterion | Supporting lessons |
| --- | --- | --- |
| P-AC1 | `python manage.py check` exits with status 0 and `python manage.py makemigrations --check --dry-run` reports no missing migrations after the initial migration set is committed. The first migration in `accounts` creates the custom user table, and `AUTH_USER_MODEL` is set to `accounts.User`. | Lessons 1, 3, 7 |
| P-AC2 | Creating an `Order` with `subtotal_cents=0` raises an `IntegrityError` at the database level, while `Order.objects.create(customer=user, subtotal_cents=2500, tax_cents=250)` saves with `total_cents == 2750` and default status `draft`. | Lesson 3 |
| P-AC3 | `orders_for_customer(customer=user)` returns only that customer's orders in descending creation order; the list is produced with exactly one SQL query inside `assertNumQueries(1)`. | Lessons 4, 11 |
| P-AC4 | A queryset returned by the strict selector raises `FieldFetchBlocked` when test code accesses an order relation that was not loaded by `select_related()`, and does not issue a lazy query when that access happens. | Lessons 4, 11 |
| P-AC5 | `refund_order(order_id=paid_order.pk, actor=owner)` changes the status to `refunded` and schedules exactly one notification callback. `refund_order` raises `Order.DoesNotExist` when the actor is a different customer and raises the domain exception without changing status when the order is still `draft`. | Lessons 4, 11 |
| P-AC6 | Inside a `TestCase`, `captureOnCommitCallbacks(execute=True)` executes the refund notification once and records the order identifier. When the block raises an exception, no callback executes. | Lessons 4, 11 |
| P-AC7 | A signed-in customer sees their own order subtotal in the `orders:list` response and does not see another customer's order amount. The response contains the shared page layout, and the HTMX mark-paid response contains the row partial rather than the full page. | Lessons 2, 5 |
| P-AC8 | A POST to `orders:mark-paid` without a CSRF token returns HTTP 403, while a valid POST by the owning customer changes a draft order to paid and leaves another customer's order unchanged. A POST to the mark-paid route for a paid order does not change its status or return a 500 response. | Lessons 2, 4, 5, 7 |
| P-AC9 | Template tests show that a script tag supplied as customer note text is escaped in the rendered HTML, while marked-safe template literals render without errors; the order JSON is present in a `type="application/json"` script element. | Lesson 5 |
| P-AC10 | Admin system checks report no errors. `CustomerAdmin` and `ProductAdmin` define `search_fields`, the `Order` changelist displays customer and formatted total columns, and the mark-paid admin action updates draft rows only. | Lesson 6 |
| P-AC11 | Running `python manage.py test orders --settings=config.settings_test --parallel 1` and with four parallel workers produces the same passing result and uses `MD5PasswordHasher` only from the test settings module. | Lessons 11 |
| P-AC12 | A short `README` in the project lists the setup commands, environment variables, test command and an explanation of where selectors, services and transaction boundaries live. | Lessons 1, 11 |

## Capstone brief — Production-ready multi-tenant order API and operations package

### Context

The order desk now serves several tenant organizations through a browser interface and a JSON API. Each tenant has its own customers, orders and staff. The application runs as multiple containers behind a TLS-terminating reverse proxy, uses PostgreSQL, a shared Redis cache, background task workers and object storage for uploaded documents. The team needs a single release package that can be built into an image, checked before deployment, migrated safely and observed in production.

The exact choice of API framework is left open: the implementation uses either Django REST Framework 3.18.3 or Django Ninja 1.8.0, documents the choice, and follows that framework's documented authentication and permission mechanisms. Background work uses either Celery 5.7.0 or `django.tasks` with a production backend, again documented. The application must not depend on features outside the documented baseline.

### Functional requirements

1. **Settings and checks.** Split settings into a shared base module, a production module and a test module. Production settings read `SECRET_KEY`, `ALLOWED_HOSTS`, `CSRF_TRUSTED_ORIGINS`, HTTPS-related flags and HSTS seconds from the environment. The module rejects empty or wildcard host lists and origins without a scheme. `SECRET_KEY_FALLBACKS` supports key rotation. `manage.py check --deploy --settings=config.settings.production --fail-level WARNING` runs in CI and uses production-like environment variables.
2. **HTTP hardening.** Production enables `SECURE_SSL_REDIRECT`, secure and HTTP-only session cookies, secure CSRF cookie, HSTS with a documented starting value, and the Content Security Policy settings from Lesson 7 where templates are served. `SECURE_PROXY_SSL_HEADER` is enabled only when `DJANGO_TRUST_PROXY_HTTPS=1` is set behind the trusted proxy. HSTS subdomain and preload flags stay off until the acceptance checklist records that every subdomain supports HTTPS and preload is intended.
3. **Identity and tenant isolation.** The custom user model is created before the first migration. `LoginRequiredMiddleware` protects all views by default; only the login and health endpoints are decorated with `@login_not_required`. Every queryset for tenant data includes a tenant filter derived from the authenticated user. A user in tenant A cannot read, update, cancel or refund a tenant B order through a browser view or API endpoint.
4. **API surface.** The API exposes order list, detail, create, pay and refund endpoints with pagination, validation errors with documented status codes, throttling, authentication, permissions and a documented schema endpoint generated by `drf-spectacular` for DRF or Ninja's OpenAPI schema. The API and web views share the same services and selectors.
5. **Workflows and transactions.** Order creation, payment and refund are service functions that own their `transaction.atomic()` blocks. Stock or order status changes use conditional database updates or row locks. Task enqueue and receipt/refund email calls are registered with `transaction.on_commit()`. Each task accepts an idempotency key and is safe to run twice without sending a duplicate message or double-applying a refund.
6. **Background processing.** Web processes do not run task workers. One or more worker processes consume tasks from the configured backend. Tests cover enqueue-after-commit behavior and idempotency without requiring a live broker; for `django.tasks` this uses the built-in DummyBackend or ImmediateBackend as appropriate, and for Celery it uses eager task execution or an isolated test worker.
7. **Caching.** A cache-aside function reads a tenant-scoped product or price list from Redis using a versioned key. Updates invalidate the key through the same service that changes the data. The implementation states its protection against a cache stampede, for example a short lock or a recomputation mutex, and tests show that a stale value is not returned after the documented invalidation event.
8. **Data access and performance.** List endpoints and admin changelists use `select_related()` or `prefetch_related()`; strict selectors use `fetch_mode(models.FETCH_RAISE)` from Django 6.1. The database configuration uses either psycopg's native pool with `OPTIONS={"pool": True}` and `CONN_MAX_AGE=0`, or a documented alternative with its own reason. Query-count tests protect critical list and detail workflows from N+1 regressions.
9. **Static and media assets.** Static files use `collectstatic` at image build time with WhiteNoise and `CompressedManifestStaticFilesStorage`. Uploaded documents use an object storage backend configured from environment variables, never the container's ephemeral filesystem. Media access is authorized and is not served from the static `STATIC_ROOT`.
10. **Container and release process.** The multi-stage image uses uv to install locked dependencies, runs as a non-root user, sets `DJANGO_SETTINGS_MODULE`, collects static assets with build-only placeholder values, and does not contain production secrets. The web command runs Gunicorn for WSGI or an ASGI application server with documented worker settings and proxy trust. A single release job runs `migrate --noinput` with the new image before traffic shifts to new replicas; the web container command does not run migrations. Production deploys use pinned base and uv image references.
11. **Health, logs and alerts.** The application exposes a liveness endpoint that does not depend on the database and a readiness endpoint that reports failure when the database is unavailable. Application logs go to standard output in a format that includes timestamp, level, request method, path, status code and duration. The operations notes list alerts for error rate, latency, worker restarts, queue depth, database connections and failed migration jobs.
12. **Scaling and shared state.** Sessions, cache, uploaded documents and task queue state are stored outside the container filesystem so any replica can serve the next request. The team calculates the maximum database connection count from replicas, workers, threads and pool sizes and records it with headroom for migrations and administration.
13. **Tests and project documentation.** The test suite runs with test settings and in parallel, covers tenant isolation, CSRF on web forms, API permissions and throttling, service rollback, callback execution, cache invalidation, strict fetch mode and query budgets. The repository contains a README with setup and test commands, an environment variable table, a release sequence and a deployment checklist result.

### Constraints

- Use the documentation baseline of this module: Django 6.1, Django REST Framework 3.18.3 or Django Ninja 1.8.0, and Celery 5.7.0 if Celery is selected. Do not use deprecated DRF built-in schema generation; use `drf-spectacular`.
- Do not place secrets in the repository, image layers or build arguments. Build-time placeholder values for `collectstatic` must not be usable production secrets.
- Do not run migrations from every replica's container command. Schema changes must be backward compatible with the previous release for rolling deployments.
- Do not rely on `runserver`, `DEBUG=True`, wildcard `ALLOWED_HOSTS`, local container files for shared state or unverified performance multipliers.
- Any performance, worker-count, pool or cache setting must be justified by a measurement plan or a documented constraint rather than an asserted multiplier.
- The solution must not depend on the supporting interview banks, arcade or runnable lab files; those are optional practice material.

### Acceptance criteria

| ID | Observable, testable criterion | Supporting lessons |
| --- | --- | --- |
| C-AC1 | With production-like environment variables set, `python manage.py check --deploy --settings=config.settings.production --fail-level WARNING` exits with status 0. Removing `DJANGO_SECRET_KEY`, setting `ALLOWED_HOSTS` to an empty string or including `*`, or omitting a scheme from a CSRF trusted origin makes settings import raise an error before the server starts. | Lessons 1, 7, 12 |
| C-AC2 | Inspecting the production settings shows `DEBUG=False`, non-empty explicit `ALLOWED_HOSTS`, secure session and CSRF cookies, HTTP-only session cookie, `SECURE_SSL_REDIRECT=True`, a positive `SECURE_HSTS_SECONDS`, and `SECURE_PROXY_SSL_HEADER` active only when `DJANGO_TRUST_PROXY_HTTPS=1`. A test confirms a spoofed `X-Forwarded-Proto` header is ignored when the flag is unset. | Lessons 7, 12 |
| C-AC3 | Sending `GET` to a protected web page without a session returns a redirect to login containing the `next` parameter; the login page returns 200 because it uses `@login_not_required`. An authenticated request from tenant A for a tenant B order returns 404 or 403 for both web and API routes, and the test suite includes one such assertion per route type. | Lessons 2, 7, 8 |
| C-AC4 | The API schema endpoint returns 200 with the expected content type; invalid order creation input returns the documented validation status (400 for DRF, 422 for Ninja); an unauthenticated API request is rejected; throttling can be forced in a test by overriding the throttle rate and returns HTTP 429. | Lessons 8, 11 |
| C-AC5 | A service transaction that raises before commit leaves the database unchanged and enqueues no task. A successful payment or refund invokes the callback once inside `captureOnCommitCallbacks(execute=True)`. Running the task function twice with the same idempotency key sends one receipt or performs one refund side effect; a test asserts the side-effect count is one. | Lessons 4, 9, 11 |
| C-AC6 | With a task backend that records results instead of executing tasks, the recorded task arguments contain the order identifier and idempotency key. Starting the web process does not start a task worker; worker configuration is a separate command or process in the repository. | Lesson 9 |
| C-AC7 | The cache test shows a first read of the product or price list calls the loader, a second read returns the cached value without calling the loader, and an update call changes the stored value and removes or versions the old key so the next read returns the new value. | Lesson 10 |
| C-AC8 | Query-count tests show that listing 2 orders and listing 50 orders for one tenant both execute the same bounded number of queries, and strict selectors raise `FieldFetchBlocked` when an unloaded relation is accessed. Database settings either show `OPTIONS["pool"]` with `CONN_MAX_AGE=0` or the documented alternative with a test asserting the configured values. | Lessons 4, 10, 11 |
| C-AC9 | After `collectstatic --noinput` with build-time placeholder settings, `STATIC_ROOT` contains the collected manifest and referenced assets. The Dockerfile runs `collectstatic` during build, has no production secret in any layer or environment default, creates and uses a non-root user, and its web command does not contain `migrate`. `docker run --rm <image> id -u` prints a non-zero user identifier. | Lessons 10, 12 |
| C-AC10 | The release notes and pipeline definition show one migration job run with the new image before the web rollout. A test run against a fresh database completes `migrate --noinput` without error and `makemigrations --check --dry-run` reports no trailing changes. | Lessons 3, 12 |
| C-AC11 | A liveness request returns 200 while the database is stopped or mocked unavailable; a readiness request returns a non-success status while the database is unavailable and 200 when restored. Application log output contains a request line with method, path, status code and duration in a single stdout record. | Lesson 12 |
| C-AC12 | A secure request with the configured settings includes HSTS, `X-Content-Type-Options`, and secure cookie attributes in test responses; the CSP header appears when template CSP settings are enabled, and a template using the nonce context processor or `{% csp_nonce_attr %}` renders the nonce markup. | Lessons 5, 7, 12 |
| C-AC13 | Session, cache, uploaded document and task queue state are configured through external services or shared backends; no component required across replicas writes only to the container filesystem. A test or configuration check asserts that `STORAGES["staticfiles"]` uses the compressed manifest backend and that media storage is not `FileSystemStorage` in production settings. | Lessons 10, 12 |
| C-AC14 | The full test suite passes with `--settings=config.settings_test` both serially and with `--parallel`; repeated runs do not depend on database row order, fixed ports, external network access or shared temporary files. Test settings use the fast password hasher, while production settings do not. | Lessons 11, 12 |
| C-AC15 | The repository README documents environment variables, the release sequence, the connection budget calculation, proxy trust assumptions, log and alert expectations, and a completed `check --deploy` result. A reviewer can follow the commands in a staging environment and observe each result without editing settings source. | Lessons 1, 12 |
