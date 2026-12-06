# 09 — Laravel Coverage Audit

**Reference Baseline:** Official Laravel Documentation (`laravel.com/docs`, Laravel 11, Laravel 12 Feb 2025, and Laravel 13 Mar 2026), PHP 8.3–8.5, Laravel Sanctum, Horizon, Reverb, Octane (FrankenPHP), Pest, and Laravel AI SDK.

## Curriculum Coverage Matrix

| Area | Official Laravel Doc Topics Covered | Location | Status |
| :--- | :--- | :--- | :--- |
| **Core & Lifecycle** | Streamlined `bootstrap/app.php`, Laravel 12 Starter Kits (React/Vue Inertia + Livewire + WorkOS), Laravel 13 PHP 8.3+ & lazy container boot, Artisan CLI | Lesson 1, Q1–15 | Covered |
| **Container & Facades** | IoC auto-wiring, `bind()` vs `singleton()` vs `scoped()` (Octane safety!), Service Providers (`register`/`boot`), Facades & `Facade::fake()` | Lesson 2, Q16–30 | Covered |
| **Routing & Middleware** | `routes/web.php`, `install:api` (`routes/api.php`), Implicit & Scoped Route Model Binding, Middleware in `bootstrap/app.php`, `RateLimiter::for` | Lesson 3, Q31–45 | Covered |
| **Validation & Resources** | Form Requests (`authorize`/`rules`), `$request->validated()`, `JsonResource` (`whenLoaded`), Laravel 13 Native JSON:API Resources, exception rendering | Lesson 4, Q46–60 | Covered |
| **Eloquent ORM** | Laravel 13 Attributes (`#[Fillable]`, `#[Hidden]`), `casts(): array`, Relationships, Eager Loading, `Model::shouldBeStrict()` / `preventLazyLoading()`, `chunkById`/`lazyById` | Lesson 5, Q61–80 | Covered |
| **Migrations & Tx** | Safe migrations, `foreignId()->constrained()`, `DB::transaction()` retries, `lockForUpdate()`, `DB::afterCommit()`, Query Builder vs Eloquent | Lesson 6, Q81–95 | Covered |
| **Auth & Security** | Laravel Sanctum (SPA cookies vs Personal Access Tokens), Policies & Gates (IDOR defense), Mass-Assignment, CSRF, Signed URLs, Argon2id | Lesson 7, Q96–125 | Covered |
| **Frontend Modes** | Blade auto-escaping (`{{ }}` vs `{!! !!}`), Blade Components, Livewire 3 + Flux vs Inertia.js (React/Vue + shadcn/ui) | Lesson 8, Q126–135 | Covered |
| **Queues & Scheduling** | `ShouldQueue`, `SerializesModels` (eager loading in `handle()`), `afterCommit()`, `Bus::batch`, Horizon, `routes/console.php` (`withoutOverlapping`/`onOneServer`) | Lesson 9, Q136–155 | Covered |
| **Cache, Reverb & AI** | Redis cache, `Cache::remember`/`flexible`/`touch` (L13), Atomic `Cache::lock()`, Events, Laravel Reverb WebSockets, Laravel 13 AI SDK | Lesson 10, Q156–170 | Covered |
| **Testing** | Pest vs PHPUnit, `RefreshDatabase`, Factories/States, `Queue::fake`/`Http::fake`/`Mail::fake`/`Storage::fake`, `travel()`, Pest `arch()` | Lesson 11, Q171–185 | Covered |
| **Production & Octane** | `php artisan optimize`, `env()` outside `config/` trap, `migrate --force`, Octane + FrankenPHP (`OCTANE_MAX_REQUESTS`, `octane:reload`), Supervisor/systemd, Pulse | Lesson 12, Q186–200 | Covered |

## Critical Production Traps Explicitly Covered
- Calling `env()` outside `config/*.php` returns `null` once `php artisan config:cache` runs in production!
- Calling `Model::create($request->all())` risks Mass Assignment; always use `$request->validated()`.
- Using `singleton()` for user/request-scoped services leaks User A's data into User B's request under Laravel Octane / FrankenPHP; use `scoped()`.
- Dispatching jobs inside `DB::transaction()` without `->afterCommit()` causes `ModelNotFoundException` race conditions.
