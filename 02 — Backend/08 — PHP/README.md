# 08 — PHP

A twelve-lesson module on modern PHP: execution models, language features through PHP 8.6, Composer and PHP-FIG standards, HTTP and sessions, PDO database access, security controls, static analysis and testing, and production operation. The lessons were rebuilt in December 2026 to the documentation standard in `_PLATFORM/CONTENT_STANDARD.md`. Coverage is scoped to the module title and to the sources listed below; it is not a claim of complete coverage of PHP or backend engineering.

## Contents

| Path | Purpose |
| --- | --- |
| `index.html` | Module overview: purpose, prerequisites, outcomes, lesson table, practice assets, coverage notes, out-of-scope topics, and document links. |
| `01 — Core Lessons/1. whatIsModernPhpExecutionModelsAndSetup.html` | PHP request lifecycle, shared-nothing PHP-FPM, FrankenPHP modes, setup, OPcache and JIT overview. |
| `01 — Core Lessons/2. strictTypesVariablesOperatorsAndControlFlow.html` | `declare(strict_types=1)`, type juggling and `==` versus `===`, null handling, union/intersection/DNF types, `match`, `clamp()`. |
| `01 — Core Lessons/3. arraysIterablesGeneratorsAndModernHelpers.html` | Ordered array maps, copy-on-write, `array_find`/`array_any`/`array_all`, `array_first`/`array_last`, generators. |
| `01 — Core Lessons/4. functionsClosuresPipeOperatorAndPartialApplication.html` | Closures, first-class callables, the PHP 8.5 pipe operator, PHP 8.6 partial function application, `#[\NoDiscard]`. |
| `01 — Core Lessons/5. modernOopPropertyHooksAsymmetricVisibilityAndCloneWith.html` | Constructor promotion, `readonly`, PHP 8.4 property hooks and asymmetric visibility, PHP 8.5 `clone($object, [...])`. |
| `01 — Core Lessons/6. enumsInterfacesTraitsAttributesAndExceptions.html` | Enums, interface properties, traits, attributes such as `#[\Override]`, exception handling. |
| `01 — Core Lessons/7. composerAutoloadingPsrStandardsAndProjectStructure.html` | Composer 2, dependency constraints and lock file limits, PSR-4 autoloading, accepted PSRs, PER Coding Style 3.1. |
| `01 — Core Lessons/8. httpSessionsCookiesUriExtensionAndRestApis.html` | HTTP methods and status codes, JSON flags, PHP 8.5 URI extension, cookies, sessions, session fixation. |
| `01 — Core Lessons/9. databasesPdoPreparedStatementsAndTransactions.html` | PDO connections and driver subclasses, native and emulated prepares, identifier allow-lists, transactions, persistent connections. |
| `01 — Core Lessons/10. securityArgon2idCsrfXssSsrfAndCryptography.html` | Password hashing with `PASSWORD_DEFAULT`, XSS escaping, CSRF synchronizer tokens, uploads, deserialization, SSRF, AEAD, production error settings. |
| `01 — Core Lessons/11. staticAnalysisPhpstanTestingPhpunitAndDebugging.html` | PHPStan levels and PHPDoc types, PHPUnit and Pest, Xdebug, `\Time\Duration`, monotonic timing, CI gates. |
| `01 — Core Lessons/12. concurrencyFibersFrankenPhpOpcacheAndProductionOps.html` | PHP-FPM pool sizing, OPcache/JIT and preloading, FrankenPHP worker state, fibers, `Io\Poll`, deployment checks. |
| `01 — Core Lessons/php-styles.css` | Shared style sheet. Unchanged during the rebuild. |
| `02 — Practice & Challenges/interactive-php-challenges.html` | 20-question quiz, 10 bug-hunt cases, and code generator. Existing material, not rewritten. |
| `03 — Interview Prep/1. PhpBasic.js` | 100 basic questions and answers. Existing material, not rewritten. |
| `03 — Interview Prep/2. PhpAdvanced.js` | 100 advanced questions and answers. Existing material, not rewritten. |
| `PROJECT.md` | Practice brief and capstone brief with observable acceptance criteria mapped to lessons. |
| `AUDIT.md` | Audit date, files changed, factual corrections, verification performed, and items not verified. |

## How to use the module

Open `index.html` in a browser. No build step, server, database, or network connection is required to read the lessons or run the browser demonstrations. Each lesson loads `php-styles.css` from the same `01 — Core Lessons` directory, so the directory layout should be preserved.

Each lesson contains a scope statement, numbered sections, a browser demonstration, failure modes, references, and review questions. Suggested sequence: read the lesson, operate the demonstration, answer the review questions without consulting the text, then implement the relevant part of a brief in `PROJECT.md`. The practice arcade and interview banks are optional revision material and use an earlier voice.

The demonstrations are simplified browser models of PHP rules; they do not execute PHP. The PHP code blocks are complete examples for a local PHP 8.6 command-line interpreter and are not executed by the browser. Running the examples requires PHP, the relevant extensions (`pdo_pgsql` or `pdo_mysql`, `sodium`, `opcache`, and so on where noted), and Composer for the package-management examples.

## Documentation-standard rebuild

The twelve lessons and `index.html` were rewritten to the structure required by `_PLATFORM/CONTENT_STANDARD.md`: one sentence-case `<h1>`, a scope statement, numbered sections, tables for comparison rules, runnable code blocks with stated output or effect, a `Failure modes and edge cases` section, authoritative `References`, and 5–8 review questions without answers. Existing file names, style sheet links, top bar and footer navigation, demonstration markup, element identifiers, and inline script behavior were preserved. Demonstration text and a few calculation outputs were corrected where they contradicted the verified rules or asserted unsupported figures; `AUDIT.md` lists the corrections.

The following supporting files were **not** rewritten and are not claimed to meet the current documentation standard:

- `01 — Core Lessons/php-styles.css`
- `02 — Practice & Challenges/interactive-php-challenges.html`
- `03 — Interview Prep/1. PhpBasic.js`
- `03 — Interview Prep/2. PhpAdvanced.js`

## Documentation checked

The sources below were checked on 2026-12-22 unless a different date is shown. The PHP manual and release notes are the authority for language and extension behavior; the linked specifications and project documentation are the authority for standards, packages, and server behavior.

| Source | Version or page checked | URL | Date checked |
| --- | --- | --- | --- |
| PHP release status | PHP 8.6.1 (released 17 December 2026); other supported branches 8.5.14, 8.4.29, 8.3.38, 8.2.37 (8.2 end of life 31 December 2026) | https://www.php.net/ | 2026-12-22 |
| PHP manual: migration guides | PHP 8.4.0 (21 November 2024), PHP 8.5.0 (20 November 2025), PHP 8.6.0 (19 November 2026) new features and deprecations | https://www.php.net/manual/en/migration84.new-features.php, https://www.php.net/manual/en/migration85.new-features.php, https://www.php.net/manual/en/migration86.new-features.php | 2026-12-22 |
| PHP manual: types and control flow | `declare(strict_types=1)`, type declarations, comparison operators, `match` | https://www.php.net/manual/en/language.types.declarations.php | 2026-12-22 |
| PHP manual: PDO and drivers | `PDO::__construct`, `PDO::connect`, `PDO::prepare`, `PDOStatement::execute`, `bindValue`, `fetch`, `rowCount`, transactions, driver subclasses | https://www.php.net/manual/en/book.pdo.php | 2026-12-22 |
| PHP manual: password hashing | `PASSWORD_DEFAULT`, `password_hash`, `password_verify`, `password_needs_rehash`, `password_get_info` | https://www.php.net/manual/en/book.password.php | 2026-12-22 |
| PHP manual: output and web security | `htmlspecialchars`, `hash_equals`, `random_bytes`, `random_int`, `unserialize` security warning, Sodium AEAD functions, error configuration | https://www.php.net/manual/en/function.htmlspecialchars.php and related pages | 2026-12-22 |
| PHP manual: Time\Duration, Fiber, I/O | `Time\Duration`, `hrtime`, `Fiber`, `Io\Poll\Context`, `Io\Poll\Watcher`, `Io\Poll\Backend`, `Io\Poll\Event`, `StreamPollHandle` | https://www.php.net/manual/en/class.time-duration.php, https://www.php.net/manual/en/language.fibers.php, https://www.php.net/manual/en/book.io.php | 2026-12-22 |
| PHP manual: PHP-FPM and OPcache | Pool configuration, process management, OPcache settings, preloading | https://www.php.net/manual/en/install.fpm.configuration.php, https://www.php.net/manual/en/opcache.configuration.php, https://www.php.net/manual/en/opcache.preloading.php | 2026-12-22 |
| PHP-FIG standards | Accepted, draft, deprecated, and abandoned PSRs; PER Coding Style 3.1 (replaces PSR-12, extends PSR-1) | https://www.php-fig.org/psr/, https://www.php-fig.org/per/coding-style/ | 2026-12-22 |
| Composer and Packagist | Composer 2.11.4; `phpstan/phpstan` 2.4.1; `phpunit/phpunit` 13.5.4 (PHP >= 8.4.1); `pestphp/pest` v5.5.0 (PHP ^8.4) | https://getcomposer.org/, https://packagist.org/packages/phpstan/phpstan, https://packagist.org/packages/phpunit/phpunit, https://packagist.org/packages/pestphp/pest | 2026-12-22 |
| PHPStan documentation | Rule levels 0–10 (0 loosest, 10 strictest), `--level=max`, baseline | https://phpstan.org/user-guide/rule-levels | 2026-12-22 |
| PHPUnit and Pest documentation | PHPUnit 13, data providers, Pest 5 | https://docs.phpunit.de/en/13.0/, https://pestphp.com/docs/ | 2026-12-22 |
| Xdebug documentation | Modes, step debugging trigger, profiler output | https://xdebug.org/docs/ | 2026-12-22 |
| FrankenPHP documentation and images | Worker mode, Docker images, configuration, performance notes; Docker Hub tags including `1.14.2-php8.6`, `1-php8.6-alpine`, and `1-php8.6.1-alpine` | https://frankenphp.dev/docs/worker/, https://frankenphp.dev/docs/docker/, https://frankenphp.dev/docs/config/, https://hub.docker.com/r/dunglas/frankenphp/tags | 2026-12-22 |
| PostgreSQL and MySQL transaction documentation | Isolation levels, transaction behavior | https://www.postgresql.org/docs/current/transaction-iso.html, https://dev.mysql.com/doc/refman/8.4/en/innodb-transaction-isolation-levels.html | 2026-12-22 |
| OWASP Cheat Sheet Series | SQL injection prevention, password storage, XSS, CSRF, SSRF, file upload | https://cheatsheetseries.owasp.org/ | 2026-12-22 |
| RFC 9106 | Argon2 memory-hard function for password hashing and proof-of-work applications | https://www.rfc-editor.org/rfc/rfc9106 | 2026-12-22 |

## Coverage matrix

| Documentation or topic area | Lesson |
| --- | --- |
| PHP request lifecycle; PHP-FPM (FastCGI Process Manager) and FastCGI; FrankenPHP classic and worker modes; OPcache and JIT (just-in-time compiler) overview; installation and environment setup | 1 |
| `declare(strict_types=1)` per-file caller rules; scalar and compound types; union, intersection, and DNF types; `==` versus `===`; null handling; `match`; PHP 8.6 `clamp()` | 2 |
| Ordered array maps; copy-on-write; `array_find`, `array_find_key`, `array_any`, `array_all` (8.4); `array_first`, `array_last` (8.5); iterables; generators and `yield` | 3 |
| Functions, named arguments, closures, first-class callables, PHP 8.5 pipe operator `\|>`, PHP 8.6 partial function application `?` / `...`, `#[\NoDiscard]` | 4 |
| Constructor promotion; `readonly` properties and defaults; PHP 8.4 property hooks, virtual properties, asymmetric visibility, lazy objects; PHP 8.5 `clone($object, $withProperties)`; `new Foo()->bar()` | 5 |
| Pure and backed enums, PHP 8.6 `SortDirection`; interfaces and interface properties; traits; attributes including `#[\Override]` and `#[\Deprecated]`; exceptions and `Throwable` | 6 |
| Composer 2 dependency constraints and lock file limits; semantic versioning; PSR-4 autoloading; accepted PSRs; PER Coding Style 3.1; Composer scripts and audit commands | 7 |
| HTTP methods, status codes, headers; superglobals and PSR-7 (PHP Standard Recommendation 7) request/response interfaces; JSON flags; PHP 8.5 `Uri\Rfc3986\Uri` and `Uri\WhatWg\Url`; cookies; session settings; session fixation and `session_regenerate_id()` | 8 |
| PDO (PHP Data Objects); DSN (Data Source Name); `PDO::connect()` and driver subclasses (8.4); error and fetch modes; `PDO::ATTR_EMULATE_PREPARES`; SQL injection; prepared statements; identifier allow-lists; ACID (atomicity, consistency, isolation, durability) transactions; rollback; persistent connections | 9 |
| `password_hash()` with `PASSWORD_DEFAULT`, `password_verify()`, `password_needs_rehash()`, bcrypt 72-byte limit, Argon2id availability; XSS output escaping with `htmlspecialchars()` and `ENT_QUOTES`; CSRF (cross-site request forgery) tokens and `hash_equals()`; `random_bytes()`; `unserialize()` risk; upload handling; SSRF (server-side request forgery); `display_errors`; Sodium AEAD (authenticated encryption with associated data); CSPRNG (cryptographically secure pseudorandom number generator) | 10 |
| PHPStan rule levels 0–10, PHPDoc generics and array shapes, baseline; PHPUnit 13 data providers; Pest 5; Xdebug step debugging and profiling; PHP 8.6 `Time\Duration`; `hrtime(true)` monotonic timing; CI (continuous integration) quality gates | 11 |
| PHP-FPM process-manager modes and `pm.max_children` planning; `pm.max_requests`; OPcache settings, preloading, and JIT caveats; FrankenPHP worker-mode state reset and container image; fibers and cooperative concurrency; AMPHP and ReactPHP context; PHP 8.6 `Io\Poll`; deployment and observability checks | 12 |

## Known gaps and decisions

| Gap | Decision |
| --- | --- |
| Live execution of PHP examples against PHP 8.6.1 and Composer | Not verified in this environment: PHP, Composer, and Docker are not installed. Examples were checked against the PHP manual and the linked documentation, and outputs were derived from the documented behavior. Cover by running each code block in a PHP 8.6.1 environment with the required extensions before using the module in a lab. |
| Database examples against live PostgreSQL, MySQL, and SQLite servers | Not executed here. Lesson 9 uses an in-memory SQLite example for the transaction sequence and labels driver-specific behavior. Cover in a lab container with the target version and record actual output. |
| FrankenPHP container and worker examples | Not started or benchmarked. Image tags were checked on Docker Hub; behavior is described from the FrankenPHP documentation. Cover with a container run and a load test before treating capacity figures as validated. |
| Browser rendering and CSS behavior | Demonstrations were checked in a JavaScript/Node harness and by static inspection, not in a real browser or layout engine. Cover with browser checks of every lesson at desktop and mobile widths. |
| Supporting practice and interview files | Deferred. They retain the earlier voice and simplified claims and are not rewritten during this rebuild. A separate standards pass over those files is required. |
| Runnable capstone starter code and automated acceptance tests | Out of scope for this module directory. `PROJECT.md` supplies a practice brief and a capstone brief with observable criteria; no starter repository or test harness is shipped. The standard's `04 — Runnable Capstone` directory is not part of this module. |
| Framework-specific conventions (Laravel, Symfony, WordPress) | Out of scope. Mentioned only where PHP-level rules depend on context; the linked framework documentation remains authoritative. |
| Web server administration, TLS certificate management, and container orchestration | Out of scope. Lessons 1 and 12 cover the PHP/application-server boundary, not platform administration. |
| Database administration, replication, backups, and query tuning | Out of scope beyond transaction and PDO boundary rules. |
| PHP 8.2 support after 31 December 2026 | Not a target of the module. PHP 8.2 is mentioned only as a supported branch at the audit date with a near-term end of life. |
| PCov and other coverage drivers | Not covered. Lesson 11 covers Xdebug and PHPUnit/Pest; alternative coverage drivers are left to project documentation. |
| Static analysis tools other than PHPStan and Psalm | Not covered. The lesson names PHPStan levels and mentions Psalm; other analyzers are out of scope. |
| Content of every external reference page at final edit time | HTTP status and spot content were checked during research; not every page was re-read in full after the final edit. Re-check version-sensitive pages before a new release. |

## Verification performed

The final checks were run after the last content edit. Details and results are also recorded in `AUDIT.md`.

- `node apply-lessons.mjs --track backend --module "08 — PHP" --no-build --no-report` from the project root reported `PASS 02 — Backend / 08 — PHP — 12 lesson(s), 0 error(s), 0 warning(s)`.
- Inline script check: 12 `<script>` blocks were extracted and each passed `node --check`; 28 `id` attributes were inspected, all `getElementById` targets exist in the same file, and no duplicate identifiers were found.
- Local link and asset resolution: 108 local `href` and `src` references across `index.html` and the twelve lessons resolve against the file system; all twelve lessons load `php-styles.css`; all twelve lessons are linked from `index.html`; and the footer navigation forms the 1 → 2 → … → 12 chain with the dashboard and practice links at the ends.
- Index check: the practice arcade, both interview banks, and `README.md`, `AUDIT.md`, and `PROJECT.md` are linked from `index.html`.
- Supporting-file counts: 20 quiz questions and 10 bug cases in the practice page; 100 question and answer entries in each interview bank.
- Reference URL status: 153 unique external `https` URLs were requested. In the batch pass 152 returned HTTP 200 and RFC 9457 returned HTTP 429; a separate request for RFC 9457 returned HTTP 200. Three PHP Manual URLs that returned HTTP 404 in the first pass were corrected to existing pages and rechecked with HTTP 200. HTTP status does not prove page content or permanence.

## Not verified

- PHP code blocks were not executed against a live PHP 8.6.1 runtime, and no output was captured from a real interpreter.
- No PHP/Composer/Docker installation or container was available for the build, package, or server examples.
- No live database server was used for the PDO, transaction, or SQL examples.
- No real browser driver was used to verify layout, focus states, responsive table overflow, or demonstration interaction in Chromium, Firefox, or WebKit.
- `Io\Poll`, fibers, OPcache/JIT, FrankenPHP worker mode, and `Time\Duration` examples were not executed; their behavior is described from the PHP 8.6 and FrankenPHP documentation.
- The practice arcade and interview banks were not rewritten or audited against the current standard beyond counting their question and bug-case entries.
- The platform content index build and platform application tests were not run, as required by the module rewrite brief.
