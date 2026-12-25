# Audit — 09 Laravel

Audit date: 2026-12-18
Documentation and verification run date: 2026-12-22
Auditor: single-agent documentation rebuild; no independent human review
Scope: the twelve core lessons, `index.html`, `README.md`, `AUDIT.md` and `PROJECT.md` in this module directory
Standard: `_PLATFORM/CONTENT_STANDARD.md`
Out of scope: `_PLATFORM/**`, the platform build and content index, `02 — Practice & Challenges`, `03 — Interview Prep`, `01 — Core Lessons/laravel-styles.css`

This audit records the files changed, the corrections made from the previous version, the checks that were run, and what remains unverified. It does not claim complete coverage of Laravel or of backend development.

## 1. Files reviewed and changed

| File | State | Notes |
| --- | --- | --- |
| `index.html` | Rewritten | Kept the head, style block and top bar structure; updated title and badge to Laravel 13 / PHP 8.3–8.6; replaced unverified marketing and statistics; added Purpose, Prerequisites, Learning outcomes, Lesson table, Practice and supporting assets, Coverage notes versus the official documentation, Out of scope and links to `README.md`, `AUDIT.md` and `PROJECT.md`. |
| `01 — Core Lessons/1. whatIsLaravelArchitectureBootstrapAndLifecycle.html` | Rewritten | Structure, release table, lifecycle, health route and starter kits checked against Laravel 13.x documentation. Title, style sheet, top bar, lab identifiers, script and navigation preserved. |
| `01 — Core Lessons/2. serviceContainerDependencyInjectionProvidersAndFacades.html` | Rewritten | Container binding lifetimes, auto-wiring, providers, facades, testing and Octane scopes. Preserved markup, identifiers and script. |
| `01 — Core Lessons/3. routingControllersMiddlewareAndRouteModelBinding.html` | Rewritten | Route binding and 404 behavior, scoped binding, middleware groups and priority, rate limits and route caching. Corrected the Closure route caching claim (section 2). One lab option label was edited to remove an exclamation mark; its value, ID and handler are unchanged. |
| `01 — Core Lessons/4. formRequestsValidationApiResourcesAndJsonApi.html` | Rewritten | Form request authorization and validation, `validated()` versus `all()`/`safe()`, API resources, Laravel 13 JSON:API resources. Preserved markup, identifiers and script. |
| `01 — Core Lessons/5. eloquentOrmRelationshipsStrictModeAndPerformance.html` | Rewritten | Models, casts, attributes, `$fillable`/`$guarded`, relationships, eager loading, N+1, strict mode and chunking. Removed an invented row-count and memory claim. Preserved markup, identifiers and script. |
| `01 — Core Lessons/6. migrationsSchemaDesignTransactionsAndQueryBuilder.html` | Rewritten | Migrations and rollback safety, `migrate` versus `migrate:fresh`, constraints, transactions, locks, `afterCommit()` and Query Builder. Preserved markup, identifiers and script. |
| `01 — Core Lessons/7. authenticationSanctumPoliciesGatesAndSecurity.html` | Rewritten | Authentication, hashing, Sanctum tokens and SPA cookies, abilities, CSRF behavior, Sanctum versus Passport, policies, gates and signed URLs. Preserved markup, identifiers and script. |
| `01 — Core Lessons/8. bladeComponentsLivewireInertiaAndModernFrontend.html` | Rewritten | Blade escaping, components, Livewire, Inertia, Laravel 13 starter kit table, headless APIs and selection criteria. Removed the pinned Livewire version from prose and unverified dependency claims. Title, markup, identifiers and script preserved. |
| `01 — Core Lessons/9. queuesJobsBatchesHorizonAndTaskScheduling.html` | Rewritten | Job serialization, retries, backoff, timeouts, idempotency, unique jobs, batches, Horizon, scheduling and locks. Corrected the relation serialization and missing-model claims (section 2). Preserved markup, identifiers and script. |
| `01 — Core Lessons/10. cachingEventsBroadcastingReverbAndLaravelAiSdk.html` | Rewritten | Cache stores, TTL, `Cache::flexible()`, atomic locks, events, observers, broadcasting, Reverb, AI SDK installation, agents and fakes. Preserved markup, identifiers and script. |
| `01 — Core Lessons/11. testingWithPestPhpunitFactoriesFakesAndArchitectureTests.html` | Rewritten | Pest/PHPUnit, database reset traits, factories, HTTP tests, fakes, time manipulation, mocks and architecture tests. Removed marketing and benchmark-style wording. Preserved markup, identifiers and script. |
| `01 — Core Lessons/12. productionDeploymentOctaneFrankenPhpOptimizationAndOps.html` | Rewritten | Production configuration, configuration caching and `env()`, release sequence, migration safety, Octane and FrankenPHP, supervision, health checks and monitoring. Corrected the `OCTANE_MAX_REQUESTS` and benchmark claims (section 2). Two lab option labels were edited to remove exclamation marks; values, IDs and handler are unchanged. |
| `README.md` | Rewritten | Contents, usage, sources checked with versions and date, coverage matrix, known gaps with decisions, verification performed and not verified. |
| `AUDIT.md` | Rewritten | This file. |
| `PROJECT.md` | Added | Practice brief and capstone brief with context, functional requirements, constraints, observable acceptance criteria mapped to lessons, definition of done and out-of-scope items. |
| `01 — Core Lessons/laravel-styles.css` | Unchanged | Visual design preserved. |
| `02 — Practice & Challenges/interactive-laravel-challenges.html` | Unchanged | Existing supporting arcade; not rewritten or audited for claims. |
| `03 — Interview Prep/1. LaravelBasic.js` | Unchanged | 100 questions; not rewritten or audited for claims. |
| `03 — Interview Prep/2. LaravelAdvanced.js` | Unchanged | 100 questions; not rewritten or audited for claims. |

No write operation was issued inside `_PLATFORM`, another module, the practice or interview folders, or the style sheet. Temporary verification scripts were written outside the project and deleted after the run.

## 2. Claims checked and corrected

The table names the specific wrong, unverified or overclaimed statement from the previous version and the correction made in the rewrite. Corrections are based on the Laravel 13.x documentation, the framework source where a class detail was needed, Pest architecture documentation and FrankenPHP documentation, checked on 2026-12-22.

| File or lesson | Previous claim | Correction made |
| --- | --- | --- |
| Lesson 1, index, README, AUDIT | "Laravel 13 (Mar 2026) PHP 8.3 – 8.5 (Security until Q1 2028)"; badge said "Laravel 12 & 13 · PHP 8.3–8.5". | Laravel 13 was released on 2026-03-17, supports PHP 8.3–8.6, receives bug fixes through Q3 2027 and security fixes through 2028-03-17. The module baseline is Laravel 13. Laravel 12 supports PHP 8.2–8.5, its bug-fix window ended on 2026-08-13 and security fixes end on 2027-02-24. |
| Lesson 1 and index | "gold standard for full-stack PHP velocity", "Modern Laravel Complete Production Curriculum", "Up-to-Date", "100% offline", "Master modern Laravel". | Marketing adjectives and absolute claims removed. The index states the module scope, targets Laravel 13, and notes that supporting assets were not rewritten. |
| Lesson 1 | Starter kit release table used Laravel 12 release data with "Livewire 3 (+ Flux)" as the version. | Starter kits and frontend options are described from the Laravel 13 documentation: React, Svelte, Vue and Livewire starter kits, the Agent Kit, Fortify-based authentication options and the documented recommendation of Livewire for PHP/Blade teams and Inertia for React/Svelte/Vue teams. No Livewire version number is pinned in prose. |
| Lesson 2 | "Facades are actually 100% testable proxies", "life-saving difference", "gold standard for per-request state". | Replaced with neutral descriptions: facades resolve the underlying binding from the service container and can be replaced in tests; `scoped()` is shared within one request or job and flushed between requests under Octane; `singleton()` is reused across requests and must not hold user or request state. |
| Lesson 2 | Binding table implied `bind()` is "always safe in Octane" and described only three lifetimes. | Added `instance()` and clarified that all bindings are safe only when they do not retain request-specific state; `scoped()` binds are flushed at request end in Octane. Added provider `register()`/`boot()` order, deferred providers and facade testing details. |
| Lesson 3 | "Laravel cannot serialize Closure routes into the production route cache." | False for Laravel 13: `Route::prepareForSerialization()` wraps Closure route actions in a `SerializableClosure`. The lesson now states that controller routes remain the convention, that serializability requirements still apply, and that Closure route caching is supported rather than impossible. |
| Lesson 3 | Rate limiting and route binding were described without middleware ordering or failure responses. | Added implicit binding failure as HTTP 404, scoped bindings and IDOR prevention, middleware groups (`web` includes cookie encryption, session, CSRF protection and `SubstituteBindings`; `api` includes `SubstituteBindings`), middleware priority, route caching, and rate limits returning HTTP 429 with `Retry-After`. |
| Lesson 4 | "Use `$this->whenLoaded('items')` ... (never triggering N+1)" and "NEW in Laravel 13" JSON:API wording. | `whenLoaded()` includes a relationship only when it has already been loaded and does not trigger a query for that relation, but N+1 can still occur elsewhere unless relations are eager-loaded explicitly. JSON:API resources are described as introduced in Laravel 13, with content type `application/vnd.api+json`, `include` relationships and sparse `fields`; `validated()` and `safe()` are distinguished from `all()`. |
| Lesson 5 | "Streaming 500,000 rows in O(1) RAM (NEVER use `Order::all()` on big tables!)"; "Eloquent is one of the most ergonomic Active Record ORMs ever created". | Removed the invented row count, memory claim and marketing framing. `chunkById()` processes rows in chunks and avoids skipped rows when updating, `lazyById()` and `cursorPaginate()` are described with their limits, and strict mode (`shouldBeStrict()`, `preventLazyLoading()`, `preventSilentlyDiscardingAttributes()`, `preventAccessingMissingAttributes()`) is defined. Eloquent defaults `$guarded = ['*']` and `$fillable = []`; PHP attributes `#[Fillable]`, `#[Hidden]`, `#[Guarded]` and `#[Unguarded]` exist in Laravel 13. |
| Lesson 6 | "`DB::transaction(..., attempts: 3)` automatically retries up to 3 times on transient DB deadlock." | The second argument is the total number of attempts, not additional retries after the first. Deadlock retries occur when the database reports a deadlock; transactions, row locks (`lockForUpdate()`), `afterCommit()` and the lock-ordering recommendation are explained. Added `migrate` versus `migrate:fresh`, production danger of destructive migration commands, transaction behavior for DDL, and Query Builder versus Eloquent event behavior. |
| Lesson 7 | Sanctum SPA cookie mode described as "zero tokens in localStorage vulnerable to XSS" and token mode as "instant revocation"; Passport was not distinguished from Sanctum. | Clarified that Sanctum first-party SPA authentication uses HttpOnly session cookies and CSRF protection; API tokens are hashed with SHA-256 and support abilities. Sanctum does not implement OAuth 2.0. Passport is a full OAuth 2.0 server built on League OAuth 2.0 Server and is recommended only when OAuth 2.0 is required; Passport access tokens are signed and encrypted, expire after one year by default with configurable lifetimes, and `expires_at` columns are display-only. JWT is defined and distinguished from session cookies and opaque tokens. |
| Lesson 7 | CSRF protection and authorization were listed only as labels; "tamper-proof" signed URLs. | Added the actual CSRF behavior: `PreventRequestForgery` checks `Sec-Fetch-Site` first, allows same-origin requests without a token check, falls back to token validation when the header is absent, on older browsers or on insecure connections, returns HTTP 419 on token mismatch, and `Sec-Fetch-Site` is sent only over HTTPS. Added `@csrf`, `X-CSRF-TOKEN`, `X-XSRF-TOKEN`, `/sanctum/csrf-cookie`, `originOnly`, `allowSameSite`, `except`, Sanctum `abilities:` versus `ability:` and `tokenCan()` behavior for first-party SPA requests. Signed URLs verify a signature and expiry but remain bearer links and must not contain secrets. |
| Lesson 8 | "Livewire 3 + Flux UI", "Laravel uniquely supports three first-class frontend architectures", "zero JS framework overhead", "zero API boilerplate", "zero tokens in localStorage". | Removed pinned Livewire version and absolute zero claims from prose. Starter kits are described from the Laravel 13 docs (React 19, TypeScript, Tailwind CSS, shadcn/ui, Inertia 3; Svelte 5, TypeScript, Tailwind, shadcn-svelte, Inertia; Vue Composition API, TypeScript, Tailwind, shadcn-vue, Inertia; Livewire, Tailwind, Flux UI; Agent Kit without a web frontend or authentication), with Fortify, the WorkOS AuthKit option, two-factor authentication, passkeys, teams and Inertia SSR where documented. Removed an unverified `--react` installer flag from prose and used the interactive `laravel new my-app` command. Blade `{{ }}` uses `htmlspecialchars`, `{!! !!}` renders raw output, `HtmlString` bypasses escaping and `Blade::withoutDoubleEncoding()` exists. Livewire components use public properties and `wire:click`/`wire:model`; authorization still belongs in policies. |
| Lesson 9 | "`SerializesModels` re-fetches ONLY the Order row by PK (without eager relations)!" and "Explicitly load relations inside `handle()`". | Laravel 13 documentation states that loaded Eloquent relationships are serialized and re-retrieved in full when the job runs; query constraints applied before loading are not preserved, and relations can be excluded with `withoutRelations()`, `withoutRelation()` or `#[WithoutRelations]`. Collections or arrays of models do not have their relationships restored. The prose now states the documented behavior and the failure mode of relying on stale relationship state. |
| Lesson 9 | A missing model after deserialization was implied to fail or be skipped without stating the default; retry and scheduling controls were described in general terms. | Added that a deleted model causes `ModelNotFoundException` by default and `#[DeleteWhenMissingModels]` discards such jobs quietly. Added default one attempt, `--tries=3`, `#[Tries]`, `#[Backoff]`, `#[MaxExceptions]`, `#[Timeout]`, `retryUntil()` precedence, `retry_after`, unique and debounced jobs, `Bus::batch()` callbacks and `job_batches`, `queue:failed`/`queue:retry`/`queue:forget`/`queue:flush`/`queue:restart`, `failed(?Throwable $e)`, schedule overlap lock defaults and the shared-cache requirement for `onOneServer()`. |
| Lesson 9 | Horizon described as "auto-scaling Redis queue supervisors" without caveats; "Uses Redis lock so 4 web nodes don't all run the job 4 times". | Horizon requires Redis and does not support Redis Cluster, per the Horizon documentation. `onOneServer()` requires a shared cache driver (database, memcached, dynamodb or redis) and unnamed closure schedules are excluded unless named. |
| Lesson 10 | Reverb "blazing-fast", "zero paid Pusher bills"; AI SDK "graduated to stable in Laravel 13"; `Cache::flexible()` described as serving stale "instantly" and "prevents thundering-herd spikes". | Replaced marketing and absolute claims with documented behavior: `Cache::flexible($key, [$fresh, $staleUntil], $callback)` serves fresh within the first value, serves stale with a deferred refresh between the values, and recalculates synchronously after the second value. Added atomic locks, callback release and `LockTimeoutException`; Reverb installation, private channel authorization, default guard and guard options, `channel:list`, `reverb:restart`, `REVERB_SCALING_ENABLED=true` with central Redis, open-file limits and `ext-uv`. AI SDK described as a first-party package introduced in Laravel 13 with documented installation, migrations, agents, tools, queued prompts and fakes. |
| Lesson 10 | Events and observers were absent from the previous lesson despite the topic list; broadcasting channel authorization was shown without explaining its authorization boundary. | Added events, listeners, `ShouldQueueAfterCommit`, `ShouldDispatchAfterCommit`, observers, `#[ObservedBy]`, cache invalidation, `Event::fake()`, broadcast channel callbacks as authorization boundaries, and the exposure risk of broadcasting whole models. |
| Lesson 11 | "Laravel has arguably the best testing ergonomics of any web framework"; `Http::preventStrayRequests()` "fails loudly in 1 millisecond instead of hanging or burning real money". | Removed the unverifiable comparison and timing/cost claim. Kept the documented behavior: `preventStrayRequests()` throws when an unmocked request is attempted. Added `RefreshDatabase` transaction behavior, `DatabaseMigrations` and `DatabaseTruncation` as slower alternatives, factory states, HTTP assertions, queue/mail/notification/storage/event fakes, `Http::assertSentCount()`, time travel, Mockery mocks, architecture expectations from the Pest documentation, and the fact that CSRF checks are disabled during tests. |
| Lesson 12 | "accelerate throughput 3x–4x with Laravel Octane + FrankenPHP", "sub-millisecond boot", "Automatic HTTPS + HTTP/3", "bulletproof", "zero-downtime migrations" and "zero-downtime reload". | Removed the unbenchmarked throughput and boot-time figures and the automatic HTTPS claim. Stated only that FrankenPHP can serve HTTPS directly and supports HTTP/2 and HTTP/3, and that a zero-downtime rollout requires backward-compatible schema and shared state. Added expand-and-contract constraints and rollout risks. |
| Lesson 12 | `OCTANE_MAX_REQUESTS=500` presented as the documented way to control worker recycling. | Laravel 13 Octane documentation documents that workers restart after 500 requests by default and that the `--max-requests` option changes that threshold (`php artisan octane:start --max-requests=250`). `max_execution_time` defaults to 30 seconds in `config/octane.php`. No `OCTANE_MAX_REQUESTS` environment variable is asserted as documented configuration; the lab script still mentions it and is noted below. |
| Lesson 12 | Release sequence used `horizon:terminate` and `octane:reload` without documenting other long-running processes or Laravel 13's single reload command. | Added Laravel 13's documented `php artisan reload` command and the individual commands `queue:restart`, `horizon:terminate`, `reverb:restart`, `octane:reload` and `pulse:restart` where each service's documentation defines them. Added supervision, migration safety, `migrate --force` versus destructive commands, health route `/up` and `DiagnosingHealth`, Pulse storage and daemon commands. |
| Index | Stats claimed "30+ Quizzes, Bug Traps & Builders" and "L13 Up-to-Date Laravel 12 & 13 Docs"; badge and title covered Laravel 11–13 and PHP 8.3–8.5; index had no Purpose, Prerequisites, Outcomes, lesson table, Coverage or Out-of-scope sections. | Stats now state 12 core lessons, Laravel 13.x documentation baseline, 12 browser labs and 200 questions in the two interview banks. Title and badge say Laravel 13 / PHP 8.3–8.6. Added all required sections, a lesson table linking all 12 lesson files, verified links to the arcade and both interview banks, and links to `README.md`, `AUDIT.md` and `PROJECT.md`. |
| README and AUDIT | README claimed "production-grade", "checked against official documentation" for Laravel 11/12/13, "100% offline", and listed only contents and quick start. AUDIT listed all areas as "Covered" and contained no verification evidence or unverified section. | README now records contents, usage, sources with versions and URLs, a coverage matrix, known gaps with decisions, verification performed and not verified. AUDIT records files changed, corrections, checks run, commands, limitations and an explicit Not verified section. Neither document claims complete coverage. |

## 3. Verification performed

All checks were run on 2026-12-22 after the final content edits.

### 3.1 Project validator

Command from the project root:

```text
node apply-lessons.mjs --track backend --module "09 — Laravel" --no-build --no-report
```

Result for the module: 0 error(s), 0 warning(s). `--force` was not used. The validator checks lesson structure, presence of References and Review questions with 5–8 items, prohibited wording, corrupted tokens, marketing terms and exclamation marks in stripped prose, and module documentation existence and coverage claims.

### 3.2 Temporary module verification script

A temporary Node.js script outside the project inspected all 12 lesson files and `index.html`. It reported:

- 12 lesson files in numeric order; every lesson has a doctype, `lang="en"`, one `<h1>`, a `Scope:` paragraph immediately after the `<h1>`, at least 8 `<h2>` headings, numbered sections, a `Failure modes and edge cases` section, a `References` section whose links use `target="_blank"` and `rel="noopener noreferrer"`, and a `Review questions` section with 7 or 8 list items (7 in lessons 1–5; 8 in lessons 6–12).
- Every lesson keeps its original title, style sheet link, top bar, all original element identifiers, original option values and original event handlers. The two lab option copy edits in lessons 3 and 12 changed only visible option text; values, IDs and handlers remain.
- The original lesson footer links and top bar previous/next links are preserved and form the expected chain from lesson 1 through lesson 12, ending at the practice arcade.
- All 12 inline `<script>` blocks are byte-for-byte identical to the original files from `git show HEAD:`.
- Each of the 12 extracted scripts passes `node --check`.
- Every `getElementById` target referenced by each script exists in its lesson HTML.
- Every local `href` and `src` in the 12 lessons and `index.html` resolves to an existing file, including all 12 lesson links, the arcade, both interview banks, `README.md`, `AUDIT.md` and `PROJECT.md`.
- `index.html` contains the required sections and links every lesson by its existing file name.

Result: no problems found.

### 3.3 Reference URL status

The 55 unique `https` URLs in the lesson References sections were requested with redirects followed. Result: 55 of 55 returned an HTTP status in the 200–399 range. This checks link status, not the page content at the time of the request.

### 3.4 Documentation fact checks

The Laravel 13.x documentation was downloaded locally and searched for the specific claims corrected or added in the rewrite. The checks covered:

- Laravel release dates, PHP versions and support windows;
- service container binding scopes and Octane behavior;
- routing, route model binding, middleware groups and route serialization source (`Route::prepareForSerialization()`);
- validation, form requests and API resources, including JSON:API resources;
- Eloquent model defaults, `$fillable`/`$guarded`, attributes, strict mode and relation behavior;
- migrations, transactions, row locks, `afterCommit()` and destructive migration commands;
- Sanctum modes, token hashing, abilities, CSRF middleware behavior, Passport token handling, policies and signed URLs;
- Blade escaping, starter kits, Livewire and Inertia descriptions, and frontend selection guidance;
- queue serialization, retries, backoff, timeouts, unique jobs, batches, Horizon and scheduling constraints;
- cache TTL, `Cache::flexible()`, atomic locks and exceptions, events, observers, broadcasting channel authorization, Reverb production notes and AI SDK commands;
- testing environment, `RefreshDatabase`, database reset traits, fakes, time helpers, mocking and Pest architecture expectations;
- deployment optimization, configuration caching, `env()` behavior, Octane worker recycling, `max_execution_time`, `reload` and health route behavior;
- Pulse commands and storage requirements, and FrankenPHP documentation links.

The documentation copies were temporary and are not part of the module.

### 3.5 Preservation and scope checks

`git status` and the file comparison against `git show HEAD:` confirmed that edits were confined to the module directory files listed in section 1. The practice arcade, interview banks and style sheet are unchanged. Temporary scripts were removed.

## Not verified

The following items were not verified and should not be inferred from the checks above.

| Item | Why it is unverified | What would verify it |
| --- | --- | --- |
| Rendering and layout in a real browser | No browser automation or rendering engine was used in this pass. The checks parse HTML, resolve links and validate script syntax only. | Open each lesson and `index.html` in current Chromium, Firefox and WebKit; check layout, responsive tables, focus states and interactive controls. |
| Browser lab behavior after the rewrite | The scripts are byte-for-byte unchanged from the original and pass `node --check`, and their element targets exist, but the labs were not executed in a browser or DOM harness in this pass. | Run each lab control in a browser or DOM harness and compare the output with the lesson prose. |
| Execution of PHP code examples in a running Laravel 13 application | No Laravel project, database, Redis, queue worker, Reverb server, Octane server or AI provider was installed or run. The task was a documentation rewrite. | Create a Laravel 13 project on PHP 8.3–8.6, run each example and the test suite, and record command output. |
| Freshness of external reference content after 2026-12-22 | Only HTTP status was checked for the 55 reference URLs, not the current page text at retrieval time. | Re-read the cited sections periodically and recheck links. |
| HTML conformance under the W3C Nu HTML Checker | The custom structural check is not a full HTML conformance validator. | Run the Nu HTML Checker against all 12 lessons and `index.html`. |
| Accessibility | No screen reader, contrast checker or keyboard-only test was run. | Run a WCAG audit and manual keyboard and screen reader checks. |
| Claims and code in the practice arcade and interview banks | These files were deliberately not rewritten or audited for claims; only the existence and question counts (20 quiz questions shown by the arcade heading, 100 `question` fields per interview file) were checked. | A separate documentation-standard pass over those files. |
| Platform build and content index | The task specified `--no-build --no-report`; the platform application and content index were not built or tested. | Run the platform build and confirm lesson discovery and titles. |
| Independent human review | One agent performed the rewrite and the checks. | A second reviewer should read each lesson against the standard and the cited documentation. |

## 4. Known limitations and decisions

- **Supporting assets are not standards-compliant.** The arcade and interview banks remain from the earlier version. They are linked clearly as existing supporting material; the index and README state that they were not rewritten and may contain simplified claims.
- **Interactive script text is preserved verbatim.** The rewrite constraint required preserving inline scripts. Several scripts contain earlier informal or simplified output that conflicts with the corrected prose:
  - Lesson 3 script output includes an exclamation mark and says scoped binding blocks access "automatically"; the prose explains the scoped query and 404 behavior.
  - Lesson 4 script uses emoji labels and the phrase "Laravel 13 JSON:API Resource Format"; the prose states the media type and relationship serialization rules.
  - Lesson 8 script says "Laravel 12/13 Livewire 3 + Flux UI Starter Kit", "Stay 100% in PHP + Blade", "zero REST boilerplate" and "JWT token refresh flow"; the prose avoids pinning the Livewire version and states the documented starter kit contents and guidance. The preserved page `<title>` also contains "Livewire 3 (+ Flux)" from the original metadata.
  - Lesson 9 script states that `SerializesModels` serializes only the primary key and not the loaded relation; the prose states the documented Laravel 13 behavior: loaded relations are serialized and re-retrieved, constraints are lost and relations can be excluded with `withoutRelations()`.
  - Lesson 10 script mentions "~1 ms", "Zero DB queries", "zero tail latency spike" and background refresh; the prose describes the fresh, stale and expired outcomes without repeating the timing claim.
  - Lesson 11 script mentions "zero sleep()" in a comment; the prose describes `travel()` and does not measure timing.
  - Lesson 12 script mentions `OCTANE_MAX_REQUESTS=500` and exclamation marks; the prose documents the `--max-requests` option and `max_execution_time` and notes that the environment variable is not asserted as documented configuration.
- **Lab labels with exclamation marks.** Visible lab option text in lessons 3 and 12 was edited to remove exclamation marks so the stripped prose passes the voice check. Option values, element IDs, handlers and scripts were not edited.
- **No runnable capstone starter.** `PROJECT.md` provides one practice brief and one capstone brief with observable acceptance criteria but does not ship a Laravel project or test harness.
- **No version benchmarks.** The lessons explain costs and measurement points but do not include invented throughput, latency, row-count or memory numbers. Lab output timings are model text, not measurements.
- **Documentation date versus audit date.** The audit record uses the required audit date of 2026-12-18; the documentation and link checks recorded here were run and dated 2026-12-22 as stated in `README.md` and the lesson documentation check.

## 5. Sign-off

The twelve lessons, `index.html`, `README.md`, `AUDIT.md` and `PROJECT.md` meet the structural and voice requirements measured by the project validator and the temporary verification script. The inline scripts parse and their targets exist. Reference URLs returned successful HTTP status on the check date. The items in Not verified remain open, and the supporting assets in section 4 were not brought to the documentation standard.
