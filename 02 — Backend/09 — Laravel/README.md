# 09 — Laravel

A twelve-lesson module on Laravel 13 for PHP 8.3–8.6. The lessons and module documents were rebuilt to the documentation standard in `_PLATFORM/CONTENT_STANDARD.md`. Coverage is scoped to the module title: the framework mechanisms required to build and operate a Laravel backend application, not every package or feature in the Laravel ecosystem.

## Contents

| Path | Purpose |
| --- | --- |
| `index.html` | Module overview: purpose, prerequisites, learning outcomes, lesson table, practice and supporting assets, coverage notes, out-of-scope topics, and links to the module documents. |
| `01 — Core Lessons/1. whatIsLaravelArchitectureBootstrapAndLifecycle.html` | Laravel release and PHP version policy, directory structure, `bootstrap/app.php`, request lifecycle, health route, starter kits. |
| `01 — Core Lessons/2. serviceContainerDependencyInjectionProvidersAndFacades.html` | Service container, automatic dependency injection, binding types, service providers, facades, testing and Octane scope. |
| `01 — Core Lessons/3. routingControllersMiddlewareAndRouteModelBinding.html` | Routing, controllers, implicit and explicit route model binding, scoped bindings, middleware groups and ordering, rate limiting, route caching. |
| `01 — Core Lessons/4. formRequestsValidationApiResourcesAndJsonApi.html` | Validation boundary, form requests, authorization in requests, API resources, Laravel 13 JSON:API resources, error responses. |
| `01 — Core Lessons/5. eloquentOrmRelationshipsStrictModeAndPerformance.html` | Eloquent models, casts and attributes, mass assignment, relationships, lazy versus eager loading, N+1 queries, strict mode, chunking. |
| `01 — Core Lessons/6. migrationsSchemaDesignTransactionsAndQueryBuilder.html` | Migrations and rollback safety, constraints and indexes, transactions, locks, after-commit callbacks, Query Builder compared with Eloquent. |
| `01 — Core Lessons/7. authenticationSanctumPoliciesGatesAndSecurity.html` | Authentication versus authorization, password hashing, Sanctum tokens and SPA cookies, abilities, CSRF, Sanctum versus Passport, policies and gates, signed URLs. |
| `01 — Core Lessons/8. bladeComponentsLivewireInertiaAndModernFrontend.html` | Blade escaping, components and layouts, Livewire, Inertia, Laravel 13 starter kits, headless API clients, frontend selection. |
| `01 — Core Lessons/9. queuesJobsBatchesHorizonAndTaskScheduling.html` | Queue drivers and workers, job serialization, retries and backoff, timeouts, idempotency, unique jobs, batches, Horizon, task scheduling. |
| `01 — Core Lessons/10. cachingEventsBroadcastingReverbAndLaravelAiSdk.html` | Cache stores and lifetimes, stale-while-revalidate, atomic locks, events, listeners, observers, broadcasting with Reverb, Laravel AI SDK. |
| `01 — Core Lessons/11. testingWithPestPhpunitFactoriesFakesAndArchitectureTests.html` | Pest and PHPUnit, database reset traits, factories, HTTP and JSON feature tests, first-party fakes, time manipulation, mocks, architecture tests. |
| `01 — Core Lessons/12. productionDeploymentOctaneFrankenPhpOptimizationAndOps.html` | Production configuration, configuration caching and `env()`, release sequence, migration safety, Octane with FrankenPHP, process supervision, monitoring. |
| `01 — Core Lessons/laravel-styles.css` | Shared style sheet. Unchanged during the rebuild. |
| `02 — Practice & Challenges/interactive-laravel-challenges.html` | Existing arcade: 20-question quiz, 10-level bug hunt, Laravel 13 code generator. Not rewritten. |
| `03 — Interview Prep/1. LaravelBasic.js` | Existing question bank: 100 questions and answers. Not rewritten. |
| `03 — Interview Prep/2. LaravelAdvanced.js` | Existing question bank: 100 questions and answers. Not rewritten. |
| `README.md` | This file: contents, usage, sources checked, coverage matrix, known gaps, verification and limitations. |
| `AUDIT.md` | Audit record: scope, files changed, corrections from the previous version, verification evidence and unverified items. |
| `PROJECT.md` | Practice brief and capstone brief with context, requirements, constraints and observable acceptance criteria mapped to lessons. |

## How to use the module

Open `index.html` in a browser. No build step, web server, database or network connection is required to read the lessons or run the browser labs. Each lesson is standalone and loads the shared style sheet from `01 — Core Lessons/laravel-styles.css`, so the files should stay in their module-relative locations.

Suggested sequence: read a lesson, inspect its tables and code examples, run the browser lab, answer the review questions without notes, then use the matching part of the practice arcade or interview banks. The labs are models of a rule or decision procedure; their output is not evidence about a real deployment. Running the PHP examples requires a Laravel 13 project with PHP 8.3 or later and the service named by the example.

The supporting files in `02 — Practice & Challenges` and `03 — Interview Prep` are existing material retained from the earlier version of the module. They run offline and are linked from the index, but they were outside the rewrite scope and were not audited for every claim. Their wording and some simplifications differ from the lessons; `AUDIT.md` records this limitation.

## Documentation checked

The lesson claims and the coverage matrix were checked on 2026-12-22 against the following sources. Laravel documentation URLs on `laravel.com/docs/13.x/...` redirect to the current PHP documentation path.

| Source | Version | URL | Date checked |
| --- | --- | --- | --- |
| Laravel documentation | 13.x | https://laravel.com/docs/13.x | 2026-12-22 |
| Laravel installation and release notes (supported PHP versions 8.3–8.6; Laravel 13 release date 2026-03-17; bug fixes through Q3 2027; security fixes through 2028-03-17) | 13.x | https://laravel.com/docs/13.x/installation and https://laravel.com/docs/13.x/releases | 2026-12-22 |
| Laravel framework source (checked for details the documentation refers to by class name, including `Route::prepareForSerialization()`, Eloquent `$guarded` defaults, and request forgery middleware) | 13.x | https://github.com/laravel/framework | 2026-12-22 |
| Pest architecture testing documentation | Current | https://pestphp.com/docs/arch-testing | 2026-12-22 |
| FrankenPHP documentation | Current | https://frankenphp.dev/docs/ | 2026-12-22 |
| Official Laravel documentation pages listed in each lesson's References section (55 unique URLs) | 13.x | Linked in each lesson | 2026-12-22 |

Laravel 12 was released on 2025-02-24 with PHP 8.2–8.5 support; its bug-fix support ended on 2026-08-13 and security fixes continue until 2027-02-24. The module targets Laravel 13 and does not restate Laravel 12 behavior as current. Earlier versions are mentioned only to explain a migration path or a failure mode.

## Coverage matrix

| Documentation area and sections | Lesson |
| --- | --- |
| Installation and configuration, directory structure, request lifecycle, `bootstrap/app.php`, starter kits, frontend options, releases and support policy, health route | 1 |
| Service container, binding types, automatic injection, service providers, facades, contracts, Octane dependency injection scopes | 2 |
| Routing, route parameters, controllers, route model binding, fallback routes, middleware, middleware groups and aliases, middleware ordering and priority, rate limiting, route caching, URL generation | 3 |
| Validation, form requests, preparing input, conditional rules, error responses, API resources, resource collections, conditional relationships, JSON:API resources | 4 |
| Eloquent models, attributes and casts, mass assignment, relationships, eager loading, lazy loading prevention, strict mode, collections, chunking, cursors | 5 |
| Migrations, schema builder, constraints, indexes, transactions, row locking, deadlock retries, after-commit callbacks, Query Builder, pagination | 6 |
| Authentication, password hashing, sessions, Sanctum token and SPA authentication, abilities, CSRF protection, Passport, OAuth 2.0 comparison, authorization policies and gates, signed URLs | 7 |
| Blade templates, output escaping, components, layouts, slots, Livewire integration, Inertia integration, Laravel 13 starter kits, headless API clients | 8 |
| Queues, connections and drivers, jobs, serialization, retries, backoff, timeouts, failed jobs, unique jobs, middleware, batches, chains, Horizon, task scheduling, overlap and single-server locks | 9 |
| Cache stores, TTL, `remember`, `flexible`, `touch`, atomic locks, concurrency limiting, events, listeners, observers, queued listeners after commit, broadcasting, channel authorization, Reverb, AI SDK agents, tools and fakes | 10 |
| Testing environment, Pest and PHPUnit runners, parallel testing, database testing, `RefreshDatabase`, `DatabaseMigrations`, `DatabaseTruncation`, factories and states, HTTP tests and assertions, HTTP client fakes, mocking, time manipulation, Pest architecture tests | 11 |
| Deployment, server requirements, optimization and caching, configuration caching, `env()` behavior, reloading services, debug mode, health route, Octane servers, FrankenPHP, worker recycling, maximum execution time, process supervision, Horizon and Reverb deployment, Pulse | 12 |

## Known gaps and decisions

| Gap | Decision |
| --- | --- |
| Practice arcade and interview banks were not rewritten to the documentation standard. They retain earlier formatting and some simplified claims. | Out of scope for this rebuild. They remain linked as supporting material, and the index and audit identify the limitation. |
| Inline `<script>` contents in the lessons were preserved verbatim from the previous version, as required by the rewrite constraints. Some script output strings contain informal wording, exclamation marks, simplified claims or unverified details, including a reference to `OCTANE_MAX_REQUESTS` in Lesson 12 and a claim about relation serialization in Lesson 9. | The prose states the corrected behavior. The scripts were not edited; `AUDIT.md` lists each conflict. |
| Livewire version and starter-kit details change independently of the framework docs. The lesson 8 prose avoids pinning a Livewire version or starter-kit dependency list beyond what the Laravel 13 documentation states. The preserved page `<title>` and inline script still mention earlier version text. | Documented as a known limitation in `AUDIT.md`. Readers should verify starter-kit package versions in the generated project. |
| The lessons describe code but do not execute PHP against a live Laravel application, database, queue, Redis, Reverb server or AI provider. | Out of scope for a static documentation module. The code examples are written to be complete and are checked against the documentation and source; runtime verification requires a Laravel 13 environment. |
| Legacy Laravel versions before Laravel 11 are not taught. Laravel 12 behavior is not the baseline. | Out of scope. Earlier behavior appears only where it explains a migration path or a failure mode. |
| Packages outside the core backend path are not covered: Cashier, Socialite, Dusk, Telescope, Envoy, Sail details, Fortify internals, Nightwatch, Pulse card development, Octane Swoole and RoadRunner setup, Pusher and Ably broadcast drivers beyond comparison. | Deferred or out of scope. The lessons name the packages where they affect a decision, such as Sanctum versus Passport or Reverb versus hosted broadcasters. |
| OAuth 2.0 server flow design and OpenID Connect integration. | Out of scope. Lesson 7 distinguishes Sanctum and Passport and states when a full OAuth 2.0 server is required. |
| Performance claims and benchmarks. | Not included. The module explains query, cache, queue and worker costs and how to measure them; it does not publish benchmark numbers. Lab output strings that mention approximate timings are models, not measurements. |
| No runnable capstone starter repository. | `PROJECT.md` defines a practice brief and a capstone brief with observable acceptance criteria; a starter repository is not shipped. |
| No independent human review. | The rewrite and checks were performed by a single agent; a second reviewer is recommended before publication. |
| External reference URLs may change after the check date. | The 55 unique reference URLs returned HTTP 2xx/3xx responses on 2026-12-22. Content accuracy after that date is not guaranteed. |

## Verification performed

The following checks were run from the project root on 2026-12-22 after the final content edits:

- **Project validator:** `node apply-lessons.mjs --track backend --module "09 — Laravel" --no-build --no-report` reported 0 errors and 0 warnings for the module. Results are recorded in `AUDIT.md`.
- **Lesson structure:** a temporary Node.js script checked all 12 lessons for doctype, `lang`, one `<h1>`, a `Scope:` paragraph immediately after the `<h1>`, at least four `<h2>` sections with numbered sections, a `Failure modes and edge cases` section, a `References` section whose links use `target="_blank"` and `rel="noopener noreferrer"`, and a `Review questions` section with 5–8 list items.
- **Preserved markup and scripts:** the same script compared each lesson with the original file from `git show HEAD:`. It confirmed the style sheet link, all original element identifiers, option values, event handlers, previous/next top bar and footer links, and that every inline `<script>` block is byte-for-byte identical to the original.
- **Script syntax and targets:** each of the 12 extracted inline scripts passed `node --check`, and every `getElementById` target referenced by a script exists in its page.
- **Local links:** every local `href` and `src` in all 12 lessons and `index.html` resolves to an existing file, including the 12 lesson links, the arcade, both interview banks, `README.md`, `AUDIT.md` and `PROJECT.md`. The lesson top bar and footer links form the expected previous/next chain.
- **Module index:** `index.html` contains the required sections (Purpose, Prerequisites, Learning outcomes, Lesson table, Practice and supporting assets, Coverage notes versus the official documentation, Out of scope) and links all 12 lessons.
- **Reference URLs:** all 55 unique `https` reference URLs in the lesson References sections returned an HTTP status in the 200–399 range with redirects followed.
- **Documentation facts:** the Laravel 13.x documentation was downloaded and searched for the specific claims corrected or added during the rewrite, including request forgery protection, Sanctum abilities, queue serialization and retries, cache flexible TTL, Octane worker recycling, configuration caching, JSON:API resources, AI SDK setup and Pest architecture expectations.

The temporary verification scripts were removed after the run. No files outside the module directory were modified.

## Not verified

| Item | Why it was not verified | What would verify it |
| --- | --- | --- |
| Rendering, layout and responsive behavior in a real browser | The checks parse HTML, resolve links and validate script syntax; they do not render pages or run a browser automation driver. | Open each lesson and the index in current Chromium, Firefox and WebKit; check layout, keyboard focus, table overflow and lab interaction. |
| Execution of PHP code examples in a running Laravel 13 application | No Laravel project, database, Redis, queue worker, Reverb server or AI provider was set up; the task was a documentation rewrite. | Create a Laravel 13 project on PHP 8.3–8.6, run the snippets and tests, and record command output. |
| Browser lab behavior after the rewrite | The inline scripts are unchanged from the original and pass syntax checks; each script was not executed in a browser or DOM harness in this pass. | Run each lab control in a browser or DOM harness and compare its output with the lesson prose. |
| Content of external reference pages after 2026-12-22 | Only HTTP status was checked, not the page text at request time. | Re-read the cited sections and recheck links periodically. |
| Validity under the W3C Nu HTML Checker | The custom check does not enforce every HTML conformance rule. | Run the Nu HTML Checker against all 12 lessons and `index.html`. |
| Accessibility audit | No screen reader, contrast checker or keyboard-only test was run. | Run a WCAG audit and manual keyboard and screen reader checks. |
| Supporting practice and interview files | They were deliberately not rewritten or edited; only counts and link resolution were checked. | A separate documentation-standard pass over those files. |
| Platform build and content index | The task required `--no-build --no-report`; the platform application was not built. | Run the platform build and verify lesson discovery after the module is accepted. |
| Independent human review | A single agent performed the rewrite and checks. | A second reviewer reads each lesson against the standard and the cited documentation. |
