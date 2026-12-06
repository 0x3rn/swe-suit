# 08 — Modern PHP Learning Hub (PHP 8.4 · PHP 8.5 · PHP 8.6 · FrankenPHP)

Welcome to the plain-English, production-grade **Modern PHP** learning hub. Every lesson is checked against the official PHP manual (`php.net`) and covers the dramatic evolution of modern PHP through **PHP 8.4, PHP 8.5, and PHP 8.6**—completely leaving behind legacy PHP 5/7 habits.

---

## What Is Inside

- **`index.html`** — Visual dashboard linking all 12 interactive lessons, the Offline Arcade, and 200 Interview Q&As.
- **`AUDIT.md`** — Official documentation coverage matrix mapped across PHP 8.4, 8.5, 8.6, Composer/PSR standards, PDO, security, PHPStan/PHPUnit, and FrankenPHP.
- **`01 — Core Lessons/`** — 12 zero-setup interactive HTML lessons with live browser simulators:
  1. What Is Modern PHP? PHP 8.4–8.6, Shared-Nothing PHP-FPM vs FrankenPHP Worker Mode & OPcache
  2. Strict Types (`declare(strict_types=1)`), Type System (Union/Intersection/DNF), `match` & `clamp()` (8.6)
  3. Arrays, Copy-on-Write Memory, Generators & Modern Array Helpers (`array_find`, `array_first`, `array_last`)
  4. Functions, Closures, PHP 8.5 Pipe Operator (`|>`) & PHP 8.6 Partial Function Application (`?`)
  5. Modern OOP: Property Hooks (8.4), Asymmetric Visibility (8.4), `readonly` Defaults (8.6) & `clone with` (8.5)
  6. Backed Enums, Interfaces, Traits, Attributes (`#[\NoDiscard]`, `#[\Override]`, `#[\Deprecated]`) & Exceptions
  7. Composer 2, PSR-4 Autoloading, PSR-3/7/11/15 & PER Coding Style 2.0
  8. HTTP, JSON (`JSON_THROW_ON_ERROR`), PHP 8.5 Core URI Extension (`Uri\Rfc3986\Uri`) & Hardened Sessions
  9. Databases with PDO (`ATTR_EMULATE_PREPARES => false`), PHP 8.4 Driver Subclasses & ACID Transactions
  10. Production Security: `PASSWORD_ARGON2ID`, `hash_equals()`, XSS, CSRF, SSRF & `libsodium` AEAD
  11. Static Analysis (PHPStan Levels 0–10), Testing (PHPUnit / Pest), Xdebug & `\Time\Duration` (8.6)
  12. Concurrency & Ops: PHP-FPM Tuning, OPcache/JIT, FrankenPHP Worker Mode, Fibers & PHP 8.6 `Io\Poll`
- **`02 — Practice & Challenges/interactive-php-challenges.html`** — Offline Arcade with a 20-Question Mastery Quiz, 10-Level Production Bug Hunt, and Live PHP 8.5/8.6 Code Generator.
- **`03 — Interview Prep/`** — 200 structured Q&As (`1. PhpBasic.js` Q1–100 and `2. PhpAdvanced.js` Q101–200).

---

## Quick Start

### 1. Study in Your Browser (Zero Setup)
Open `index.html` directly in any modern browser. Every lesson, simulator, and arcade works 100% offline.

### 2. Run Modern PHP Locally (Docker / FrankenPHP or Local CLI)
```bash
# Instant modern PHP 8.5/8.6 + FrankenPHP server with zero local PHP install required:
docker run -v "$PWD":/app/public -p 8080:80 dunglas/frankenphp

# Or with local PHP CLI + Composer:
php -v
composer init
composer require --dev phpstan/phpstan phpunit/phpunit
```
