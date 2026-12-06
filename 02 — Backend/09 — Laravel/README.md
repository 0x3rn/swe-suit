# 09 — Laravel Learning Hub (Laravel 11 · Laravel 12 · Laravel 13 · Octane/FrankenPHP)

Welcome to the plain-English, production-grade **Laravel** learning hub. Every lesson is checked against the official Laravel documentation (`laravel.com/docs`) covering the modern streamlined Laravel 11/12/13 architecture (`bootstrap/app.php`, PHP 8.3–8.5, Laravel 13 PHP Attributes, Native JSON:API Resources, Laravel AI SDK, `Cache::touch()`, Reverb WebSockets, Horizon, and Octane with FrankenPHP).

---

## What Is Inside

- **`index.html`** — Visual dashboard linking all 12 interactive lessons, the Offline Arcade, and 200 Interview Q&As.
- **`AUDIT.md`** — Full syllabus audit mapped against official Laravel 12 & 13 documentation.
- **`01 — Core Lessons/`** — Shared Laravel stylesheet (`laravel-styles.css`) + **12 interactive plain-English lessons**:
  1. What Is Laravel? Modern `bootstrap/app.php`, Starter Kits (Inertia/Livewire) & Request Lifecycle
  2. Service Container, Dependency Injection (`bind`/`singleton`/`scoped`), Providers & Facades
  3. Routing, Route Model Binding, Middleware & Rate Limiting
  4. Form Requests, Validation, API Resources (`whenLoaded`) & Laravel 13 JSON:API Resources
  5. Eloquent ORM, Laravel 13 Attributes (`#[Fillable]`), Relationships, `preventLazyLoading()` & N+1 Mastery
  6. Migrations, Schema Constraints, `DB::transaction()`, `lockForUpdate()` & `afterCommit()`
  7. Authentication, Laravel Sanctum, Policies, Gates & Security Hardening
  8. Frontend Architecture: Blade Components vs Livewire 3 (+ Flux) vs Inertia (React/Vue + shadcn/ui)
  9. Queues, Jobs (`SerializesModels`), Batches, Laravel Horizon & Task Scheduling (`routes/console.php`)
  10. Caching (`Cache::flexible`/`touch`), Atomic Locks, Events, Laravel Reverb WebSockets & Laravel AI SDK
  11. Testing with Pest & PHPUnit, Factories, First-Party Fakes (`Queue::fake`, `Http::fake`) & `arch()` Tests
  12. Production Deployment: `artisan optimize`, Laravel Octane (FrankenPHP), Horizon/Reverb Daemons & Observability
- **`02 — Practice & Challenges/interactive-laravel-challenges.html`** — Offline Arcade with a **20-Question Mastery Quiz**, **10-Level Laravel Production Bug Hunt**, and **Live Laravel 13 Code Generator**.
- **`03 — Interview Prep/`** — 200 structured Node-loadable Q&As (`1. LaravelBasic.js` Q1–100 and `2. LaravelAdvanced.js` Q101–200).

---

## Quick Start

### 1. Study Offline in Your Browser
Open **`index.html`** directly in any browser — every lesson, live simulator, and arcade works 100% offline.

### 2. Start a Real Modern Laravel 13 Project
```bash
composer global require laravel/installer
laravel new my-saas-app
cd my-saas-app
php artisan migrate
composer run dev
```
