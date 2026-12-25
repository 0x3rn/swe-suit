# 07 — Django

Django module containing 12 core lessons, a module overview, an audit record and project briefs. The lessons are static HTML pages that can be opened directly in a browser; the code blocks inside them target Django 6.1 and related libraries and are not bundled with a Django project.

## Contents

| File or folder | What it contains |
| --- | --- |
| [`index.html`](index.html) | Module overview, purposes, prerequisites, outcomes, lesson cards, lesson table, practice assets, coverage notes and links to the three module documents. |
| [`README.md`](README.md) | This file: contents, use, documentation baseline, coverage matrix, known gaps, verification performed and unverified items. |
| [`AUDIT.md`](AUDIT.md) | Audit date, reviewed and changed files, factual corrections, verification performed and the explicit not-verified section. |
| [`PROJECT.md`](PROJECT.md) | One practice brief and one capstone brief with context, requirements, constraints and observable acceptance criteria mapped to lessons. |
| [`01 — Core Lessons/`](01%20%E2%80%94%20Core%20Lessons/) | Lessons 1 to 12 as HTML files plus the shared `django-styles.css` stylesheet. |
| Lesson 1 | [Django, the MVT pattern, projects and apps](01%20%E2%80%94%20Core%20Lessons/1.%20whatIsDjangoMvtProjectsAppsAndSetup.html) |
| Lesson 2 | [URLs, views and middleware](01%20%E2%80%94%20Core%20Lessons/2.%20urlsViewsMiddlewareAndRequestResponse.html) |
| Lesson 3 | [Models, constraints and migrations](01%20%E2%80%94%20Core%20Lessons/3.%20modelsFieldsConstraintsAndMigrations.html) |
| Lesson 4 | [QuerySets, fetch modes and transactions](01%20%E2%80%94%20Core%20Lessons/4.%20deepOrmQuerysetsOptimizationAndTransactions.html) |
| Lesson 5 | [Templates, partials, forms and HTMX](01%20%E2%80%94%20Core%20Lessons/5.%20templatesPartialsFormsAndHtmx.html) |
| Lesson 6 | [Admin configuration and performance](01%20%E2%80%94%20Core%20Lessons/6.%20djangoAdminMasteryAndPerformance.html) |
| Lesson 7 | [Authentication, custom users, CSP and security](01%20%E2%80%94%20Core%20Lessons/7.%20authenticationCustomUserPermissionsAndSecurity.html) |
| Lesson 8 | [APIs with Django REST Framework and Django Ninja](01%20%E2%80%94%20Core%20Lessons/8.%20apisWithDjangoRestFrameworkAndDjangoNinja.html) |
| Lesson 9 | [Async views, background tasks and Celery](01%20%E2%80%94%20Core%20Lessons/9.%20asyncDjangoBackgroundTasksAndCelery.html) |
| Lesson 10 | [Caching, signals, storage and connection pooling](01%20%E2%80%94%20Core%20Lessons/10.%20cachingSignalsFileStorageAndPerformance.html) |
| Lesson 11 | [Services, selectors and automated tests](01%20%E2%80%94%20Core%20Lessons/11.%20testingArchitectureAndServiceLayerPatterns.html) |
| Lesson 12 | [Production settings, deployment checks and scaling](01%20%E2%80%94%20Core%20Lessons/12.%20productionDeploymentCheckDeployAndScaling.html) |
| [`02 — Practice & Challenges/`](02%20%E2%80%94%20Practice%20%26%20Challenges/) | Existing interactive arcade with a 20-question quiz, 10 bug-hunt levels and a blueprint generator. Not rewritten in this documentation pass. |
| [`03 — Interview Prep/`](03%20%E2%80%94%20Interview%20Prep/) | Existing JavaScript question banks `1. DjangoBasic.js` and `2. DjangoAdvanced.js`, 100 entries each. Not rewritten in this documentation pass. |
| [`04 — Runnable Python Labs/`](04%20%E2%80%94%20Runnable%20Python%20Labs/) | Existing `test_django_labs.py` with 10 `unittest` test functions. Not rewritten or executed in this documentation pass. |

## How to use the module

1. Open [`index.html`](index.html) in a browser. The page links every lesson and describes prerequisites and outcomes.
2. Read Lessons 1 to 12 in order. Each lesson begins with a scope paragraph, defines terms on first use, uses numbered second-level sections, and ends with failure modes, references and review questions. The review questions have no answers in the page; answer them from the lesson and the linked documentation.
3. Use a local Django project to run the code blocks. The lessons state which files each snippet belongs in and what effect running or saving it has. The snippets assume a project named `config` with an app structure introduced in Lesson 1 and extended through later lessons.
4. Check version labels before copying a feature: fetch modes are Django 6.1, template partials and `django.tasks` are Django 6.0, `LoginRequiredMiddleware` is Django 5.1, CSP settings and the CSP context processor are Django 6.1, and `CompositePrimaryKey` is Django 5.2.
5. Treat the interactive panels as explanatory simulations. They read form values or button clicks and print fixed explanations; they do not run Django, query a database or execute management commands. Where a panel's wording differs from Django, the lesson text states the correct behavior.
6. Practice and supporting files in folders `02` to `04` are optional. They were not part of the rewritten lesson set and their version-specific claims were not audited against the lesson baseline.

## Documentation checked

All documentation and package metadata below were checked on **2026-12-21**. Versions describe the baseline used when rewriting lessons; patch releases move within a series, so pin exact versions in a real project.

| Source | Version checked | URL | Notes |
| --- | --- | --- | --- |
| Django documentation | **6.1** (current stable series; `en/stable/` redirected to `en/6.1/` on the check date) | <https://docs.djangoproject.com/en/stable/> and <https://docs.djangoproject.com/en/6.1/> | Lessons 1–12. Django 6.1.4 was the latest 6.1 patch; 6.1 is mainstream-supported to April 2027 and extended to December 2027. |
| Django 5.2 LTS and 6.0 support context | Django 5.2.20 and Django 6.0.11 | <https://docs.djangoproject.com/en/6.1/releases/> and <https://www.djangoproject.com/download/> | Used for version-history notes. Django 5.2 LTS supports Python 3.10–3.14 with extended support to April 2028; Django 6.0 supports Python 3.12–3.14 with extended support to April 2027; Django 6.1 supports Python 3.12–3.15. |
| Django REST Framework documentation | **3.18.3**, released **2026-10-06** | <https://www.django-rest-framework.org/> | Lessons 8 and 12 references. 3.18.3 requires Python 3.10 or newer and Django 5.2, 6.0 or 6.1; its built-in OpenAPI schema generation is deprecated in favor of `drf-spectacular`. |
| Django REST Framework package metadata | **3.18.3** | <https://pypi.org/project/djangorestframework/> | Release date and requirement metadata checked on PyPI. |
| Django Ninja documentation and metadata | **1.8.0**, uploaded 2026-11-08 | <https://django-ninja.dev/> and <https://pypi.org/project/django-ninja/> | Lesson 8; requires Django 3.1 or newer, Python 3.7 or newer and Pydantic 2.x. Authentication guide path is `/guide/authentication/`. |
| Celery package metadata | **5.7.0** | <https://pypi.org/project/celery/> | Lesson 9 background task concepts. |
| Django testing documentation | Django 6.1 | <https://docs.djangoproject.com/en/6.1/topics/testing/> and <https://docs.djangoproject.com/en/6.1/topics/testing/tools/> | Lesson 11; `captureOnCommitCallbacks()`, `assertNumQueries()`, `TestCase`, `TransactionTestCase`, `response.text` and parallel test runs. |
| Django fetch modes documentation | Django 6.1 ("New in Django 6.1") | <https://docs.djangoproject.com/en/6.1/topics/db/fetch-modes/> | Lessons 4 and 11; `FETCH_ONE`, `FETCH_PEERS`, `FETCH_RAISE` and `FieldFetchBlocked`. |
| Django system checks and deployment documentation | Django 6.1 | <https://docs.djangoproject.com/en/6.1/ref/checks/>, <https://docs.djangoproject.com/en/6.1/howto/deployment/checklist/> and source `django/core/checks/security/` on `stable/6.1.x` | Lesson 12; check identifiers W003–W025 and `check --deploy` behavior. |
| Gunicorn documentation | Current documentation at new site | <https://gunicorn.org/reference/settings/> and <https://gunicorn.org/design/> | Lesson 12; the older `docs.gunicorn.org` settings and design paths return 404 and were not used. |
| Uvicorn documentation | Current documentation | <https://uvicorn.dev/> and <https://uvicorn.dev/deployment/> | Lesson 12; the former `uvicorn.org` host did not resolve and was not used. |
| uv Docker guide | Current documentation | <https://docs.astral.sh/uv/guides/integration/docker/> | Lesson 12; multi-stage builds, `UV_COMPILE_BYTECODE`, `UV_LINK_MODE`, `uv sync --frozen`. |
| WhiteNoise documentation | Stable documentation | <https://whitenoise.readthedocs.io/en/stable/> | Lesson 12 static-file deployment. |
| HackSoft Django Styleguide | Repository README on `master` | <https://github.com/HackSoftware/Django-Styleguide> | Lesson 11; cited as a community convention for services and selectors, not as official Django documentation. |
| Python documentation | Python 3 documentation | <https://docs.python.org/3/library/unittest.mock.html> and <https://docs.python.org/3/library/asyncio.html> | Lessons 9 and 11. |

## Coverage matrix

| Official documentation section or topic | Where covered |
| --- | --- |
| Django overview, model-template-view (MVT) request flow, project and app layout, settings and management commands | Lesson 1 |
| URL dispatcher, path converters, `include()`, `reverse()`, function and class-based views, middleware, request and response objects | Lesson 2 |
| Models, field types and options, `on_delete`, constraints, `CompositePrimaryKey` (5.2+), `GeneratedField`, `db_default`, migrations | Lesson 3 |
| QuerySet evaluation and caching, `select_related()`, `prefetch_related()`, `Prefetch`, `F` and `Q` objects, `Subquery`/`OuterRef`, fetch modes (6.1), `transaction.atomic()`, `select_for_update()`, `on_commit()` | Lesson 4 |
| Django template language, inheritance, auto-escaping, template partials (6.0), forms, `ModelForm` validation, HTMX request/response pattern | Lesson 5 |
| Django admin site, `ModelAdmin`, list configuration, related loading, `autocomplete_fields`, inlines, actions and admin security checks | Lesson 6 |
| Custom user models (`AUTH_USER_MODEL`), authentication backends, password hashers, permissions and groups, `LoginRequiredMiddleware` (5.1+), `@login_not_required`, CSRF, Content Security Policy settings and nonces (6.1), object-level authorization | Lesson 7 |
| Django REST Framework serializers, viewsets, routers, authentication, permissions, throttling, pagination and schema generation with `drf-spectacular`; Django Ninja schemas, operations, authentication, async support and mounting alongside Django views | Lesson 8 |
| Asynchronous views, async ORM methods, `sync_to_async`, Web Server Gateway Interface (WSGI) and Asynchronous Server Gateway Interface (ASGI), `django.tasks` (`@task`, `.enqueue()`) (6.0), Celery, beat scheduling, `on_commit()` dispatch, outbox and idempotency | Lesson 9 |
| Cache backends, Redis integration, cache key design and invalidation, signals and their caveats, `STORAGES`, static and media file storage, psycopg connection pooling with `CONN_MAX_AGE=0` | Lesson 10 |
| Application structure with service and selector functions (community convention), `SimpleTestCase`, `TestCase`, `TransactionTestCase`, `LiveServerTestCase`, `setUpTestData()`, `assertNumQueries()`, `captureOnCommitCallbacks()`, `response.text`, `FETCH_RAISE`, test password hashers, `--parallel` | Lesson 11 |
| Deployment checklist, `manage.py check --deploy`, `--fail-level` and production settings modules, security check identifiers, HTTPS and HSTS settings, proxy header trust, CSRF trusted origins, Gunicorn and Uvicorn, WhiteNoise and `collectstatic`, multi-stage uv Dockerfile, non-root runtime user, migration release job, scaling, connection budgets, logs and health checks | Lesson 12 |

## Known gaps and decisions

| Gap | Decision | Reason and detail |
| --- | --- | --- |
| Lesson code was not executed against a live Django project during this rewrite. | Report as not verified; keep code blocks complete and cite their expected effect. | The environment used for the rewrite had no Django installation and no application project. Static syntax checks cover inline JavaScript only, not Python or SQL code. See "Not verified". |
| Supporting assets in `02 — Practice & Challenges`, `03 — Interview Prep` and `04 — Runnable Python Labs` were not rewritten. | Out of scope; leave unchanged. | The rewrite brief limits edits to the lesson pages and module documents and forbids modifying those folders. Their version-specific content may not match the lesson baseline; `index.html` labels them as supporting material. |
| Inline simulator panels are fixed heuristics, not live Django command execution. | Keep markup and inline scripts; describe limits in lesson prose and README. | The brief requires preserving demo markup, element identifiers and inline scripts byte-for-byte. Lesson 12 explicitly states that the panel's W020 label differs from Django 6.1, where W020 means empty `ALLOWED_HOSTS`, not the wildcard value `["*"]`. |
| Services and selectors are not official Django features. | Cover as a community convention; defer framework-level adoption to the reader's project. | The contract and examples are attributed to the HackSoft Django Styleguide in Lesson 11. |
| Version-specific features (fetch modes, template partials, CSP settings, `django.tasks`, `LoginRequiredMiddleware`, `CompositePrimaryKey`) do not exist in all supported versions. | Cover now with explicit version labels; direct older projects to equivalent explicit queries or settings. | Django 6.1 is the documentation baseline; Django 5.2 LTS is noted where its Python and support window matter. |
| Django REST Framework built-in schema generation is deprecated in 3.18.3. | Cover `drf-spectacular` as the maintained schema path; do not teach the deprecated generator. | Lesson 8 references the DRF 3.18.3 documentation checked on 2026-12-21. |
| Provider-specific deployment, Kubernetes, backup/restore runbooks, load testing and third-party observability vendors. | Out of scope. | Lessons teach Django settings and process-level deployment facts; provider and vendor choices change independently of Django. |
| Supporting interview banks and arcade quizzes may contain pre-rewrite claims. | Defer; not audited in this pass. | The rewrite did not change files outside the lesson pages and module docs. Answer keys should be checked against the lesson references before relying on them. |
| Interactive examples use illustrative values rather than measured benchmarks. | Keep values labelled as illustrations; no invented performance numbers. | Lesson 11 and Lesson 12 prose identifies simulator outputs as illustrative; worker counts in Lesson 12 are examples that require measurement. |

## Verification performed

The following checks were performed as part of this rewrite:

- Ran the module validator from the project root:
  `node apply-lessons.mjs --track backend --module "07 — Django" --no-build --no-report`
  The final run reported `PASS 02 — Backend / 07 — Django — 12 lesson(s), 0 error(s), 0 warning(s)`.
- Checked all 12 lesson HTML files for the required structure: document type and `lang`, one `h1`, a `Scope:` paragraph after `h1`, at least four numbered `h2` sections, `Failure modes and edge cases`, `References`, and `Review questions` with 5–8 list items and no list items after the review section. This was performed by the module validator and by a separate structural check.
- Compared every inline `<script>` block in Lessons 1–12 byte-for-byte with the version in Git `HEAD` and confirmed the script content, demonstration controls, element identifiers, topbar, footer links and stylesheet link were preserved. Demonstration header text was reworded in Lessons 1 and 2; panel structure, controls, identifiers and scripts are unchanged. Lessons 11 and 12 head metadata and titles were also compared.
- Extracted every inline `<script>` block to a temporary file and ran `node --check` on it; deleted the temporary files afterward.
- Checked that every `getElementById` call in the lesson scripts refers to an element present in the same page, that every local `href` and `src` resolves to an existing file, that every lesson and `index.html` load `django-styles.css`, and that previous/next links chain through Lessons 1 to 12 with the original module navigation targets preserved (including Lesson 12's next link to the practice arcade).
- Checked the documentation and package URLs listed in "Documentation checked" for HTTP status on 2026-12-21, including the redirect from `https://docs.djangoproject.com/en/stable/` to the 6.1 documentation, the DRF 3.18.3 release and PyPI metadata, and the replacement Gunicorn and Uvicorn documentation paths.
- Verified that the module directory contains the required `README.md`, `AUDIT.md` and `PROJECT.md`, and that no files were left outside the module by verification scripts.

## Not verified

- Only inline JavaScript was syntax-checked. Python code blocks, SQL statements, settings modules, Django management commands and template snippets were not executed; no Django project was created, and no live database, cache, task broker or browser interaction with the lesson pages was run.
- The Dockerfile and container commands in Lesson 12 were not built or started. Gunicorn, Uvicorn, uv, WhiteNoise, Celery, Django REST Framework and Django Ninja behavior was verified from documentation and source only.
- The supporting quiz, interview and lab files were not run or audited; their counts and file presence were inspected, but their answers, test results and version accuracy were not validated.
- External documentation was checked for availability and relevant content on 2026-12-21; links can change after that date.
- Visual layout and interactive panel behavior were not rendered in a browser; only markup, attribute, identifier and script checks were run.
