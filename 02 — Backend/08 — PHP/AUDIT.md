# 08 — PHP Coverage Audit

**Reference Baseline:** Official PHP Documentation (`php.net`) through **PHP 8.4** (Nov 2024), **PHP 8.5** (Nov 2025), and **PHP 8.6** (Nov 2026), Composer 2, PHP-FIG PSRs, PDO, PHPStan, PHPUnit/Pest, and FrankenPHP.

## Curriculum Coverage Matrix

| Area | Official PHP Doc Topics Covered | Location | Status |
| :--- | :--- | :--- | :--- |
| **Runtime & Setup** | PHP 8.4/8.5/8.6 overview, Shared-Nothing PHP-FPM vs FrankenPHP Worker Mode, OPcache & Tracing JIT | Lesson 1 & 12, Q1–15, Q181–200 | Covered |
| **Types & Flow** | `declare(strict_types=1)`, `===` vs `==`, Union/Intersection/DNF types, `match`, `?->`, `??`, `clamp()` (8.6) | Lesson 2, Q16–30 | Covered |
| **Arrays & Memory** | Ordered hash maps, copy-on-write, `array_find`/`find_key`/`any`/`all` (8.4), `array_first`/`last` (8.5), Generators (`yield`) | Lesson 3, Q31–45 | Covered |
| **Functional PHP** | First-class callables (`trim(...)`), arrow functions, Pipe Operator `|>` (8.5), Partial Function Application `?` (8.6), `#[\NoDiscard]` (8.5) | Lesson 4, Q46–60 | Covered |
| **Modern OOP** | Constructor promotion, `readonly` classes & defaults (8.6), Property Hooks `get`/`set` (8.4), Asymmetric Visibility `public private(set)` (8.4), `new Foo()->bar()` (8.4), `clone($obj, [...])` (8.5) | Lesson 5, Q61–75 | Covered |
| **Enums & Attributes** | Backed Enums, `SortDirection` (8.6), Interfaces with hooks, Traits vs Composition, Attributes (`#[\Override]`, `#[\Deprecated]`), `Throwable` | Lesson 6, Q76–90 | Covered |
| **Composer & PSRs** | Composer 2 (`composer.json`/`lock`), PSR-4 autoloading, PSR-3/7/11/15, PER Coding Style 2.0 | Lesson 7, Q91–105 | Covered |
| **HTTP & URI** | Superglobals vs PSR-7, `JSON_THROW_ON_ERROR`, core `Uri\Rfc3986\Uri` & `Uri\WhatWg\Url` (8.5), hardened cookies & sessions | Lesson 8, Q106–120 | Covered |
| **PDO & SQL** | `ERRMODE_EXCEPTION`, `FETCH_ASSOC`, `ATTR_EMULATE_PREPARES => false`, PHP 8.4 `Pdo\Pgsql`/`Pdo\Mysql`, native prepared statements, transactions | Lesson 9, Q121–135 | Covered |
| **Security & Crypto** | `password_hash(..., PASSWORD_ARGON2ID)`, `password_needs_rehash()`, `hash_equals()`, `random_bytes()`, XSS escaping, CSRF, SSRF, `libsodium` AEAD | Lesson 10, Q136–160 | Covered |
| **Quality & Testing** | PHPStan (Levels 0–10), PHPDoc generics, PHPUnit / Pest, Xdebug / PCov, `\Time\Duration` (8.6) | Lesson 11, Q161–180 | Covered |
| **Concurrency & Ops** | PHP-FPM `pm.max_children` math, OPcache `validate_timestamps=0` & preloading, FrankenPHP Worker Mode state safety, Fibers, AMPHP/ReactPHP, `Io\Poll` (8.6) | Lesson 12, Q181–200 | Covered |

## Deprecated / Legacy Traps Explicitly Warned Against
- `mysql_*` extensions (removed in PHP 7.0) and string-interpolated SQL queries → always use PDO with `ATTR_EMULATE_PREPARES => false`.
- `md5()` / `sha1()` / unsalted `hash('sha256', ...)` for passwords → always use `password_hash($pw, PASSWORD_ARGON2ID)`.
- Loose equality `==` for tokens/auth → always use `===` or `hash_equals()` for secrets.
- Legacy `parse_url()` for security checks → prefer PHP 8.5's RFC 3986 / WHATWG `Uri` extension.
- Static mutable singletons in FrankenPHP / Swoole Worker Mode → leak user state across requests!
