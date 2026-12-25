# Audit — 08 PHP

Audit date: 2026-12-18
Verification date for this rebuild: 2026-12-22
Auditor: agent-led documentation rebuild; no independent human review
Scope: the twelve core lessons, `index.html`, `README.md`, `AUDIT.md`, and `PROJECT.md` in this module directory
Standard: `_PLATFORM/CONTENT_STANDARD.md`
Out of scope: `_PLATFORM/**`, the platform content-index build and application tests, `02 — Practice & Challenges`, `03 — Interview Prep`, `04 — Runnable Capstone` (not present), file names, folder names, and `01 — Core Lessons/php-styles.css`

This audit records the files reviewed and changed, the factual corrections made with the specific earlier claim and its replacement, the checks that were actually executed, and the items that remain unverified. It does not claim complete coverage of PHP or backend engineering.

## 1. Files reviewed and changed

| File | State | Notes |
| --- | --- | --- |
| `index.html` | Rewritten | Module overview with purpose, prerequisites, outcomes, a table linking all twelve lessons, practice assets, coverage notes, out-of-scope list, and links to `README.md`, `AUDIT.md`, and `PROJECT.md`. Existing inline `<style>`, top bar, hero, card, statistics, and call-to-action markup were preserved; a `PROJECT` top-bar link was added. |
| `01 — Core Lessons/1. whatIsModernPhpExecutionModelsAndSetup.html` | Rewritten | Structure and voice brought to the standard; demonstration markup, identifiers, and handler preserved; unsupported timing and throughput text in the script removed. |
| `01 — Core Lessons/2. strictTypesVariablesOperatorsAndControlFlow.html` | Rewritten | Added per-file strict-types rules, comparison and null-handling detail, DNF types, and `clamp()` specification; demonstration identifiers and case keys preserved. |
| `01 — Core Lessons/3. arraysIterablesGeneratorsAndModernHelpers.html` | Rewritten | Added copy-on-write, array helper specifications, generator behavior, and failure modes; fixed a closing-tag typo and corrected a review-question array example; demonstration preserved. |
| `01 — Core Lessons/4. functionsClosuresPipeOperatorAndPartialApplication.html` | Rewritten | Added closure and first-class callable definitions, pipe operator semantics, partial application rules, and `#[\NoDiscard]` behavior; demonstration preserved and its default input cleaned. |
| `01 — Core Lessons/5. modernOopPropertyHooksAsymmetricVisibilityAndCloneWith.html` | Rewritten | Added property hook, asymmetric visibility, readonly default, and `clone()` override rules; demonstration markup and action values preserved. |
| `01 — Core Lessons/6. enumsInterfacesTraitsAttributesAndExceptions.html` | Rewritten | Added enum, interface property, trait, attribute, and exception detail; corrected the `#[\Override]` example and cleaned demonstration output. |
| `01 — Core Lessons/7. composerAutoloadingPsrStandardsAndProjectStructure.html` | Rewritten | Added Composer constraint, lock-file, PSR-4, PSR status, and PER 3.1 detail; corrected package version examples and autoload demonstration condition. |
| `01 — Core Lessons/8. httpSessionsCookiesUriExtensionAndRestApis.html` | Rewritten | Added HTTP method and status rules, JSON flags, URI extension limits, session and cookie rules, and session fixation prevention; demonstration preserved and output text corrected. |
| `01 — Core Lessons/9. databasesPdoPreparedStatementsAndTransactions.html` | Rewritten | Added PDO options, native versus emulated prepares, placeholder rules, identifier allow-lists, transaction and rollback behavior, and persistent-connection caveats; demonstration identifiers and default input preserved. |
| `01 — Core Lessons/10. securityArgon2idCsrfXssSsrfAndCryptography.html` | Rewritten | Added password storage, output escaping, CSRF token, upload, deserialization, SSRF, error-display, and AEAD detail; demonstration selector values preserved and output text corrected. |
| `01 — Core Lessons/11. staticAnalysisPhpstanTestingPhpunitAndDebugging.html` | Rewritten | Added PHPStan level definitions, PHPDoc types, PHPUnit and Pest examples, Xdebug settings, `Time\Duration` versus monotonic timing, and CI gates; demonstration values preserved and output text corrected. |
| `01 — Core Lessons/12. concurrencyFibersFrankenPhpOpcacheAndProductionOps.html` | Rewritten | Added PHP-FPM pool planning, OPcache and preloading behavior, FrankenPHP worker-state rules, fiber semantics, `Io\Poll` API, and operational checks; removed unsupported performance numbers from demonstration output. |
| `README.md` | Rewritten | Contents table, use instructions, documentation sources and versions, coverage matrix, gaps with decisions, verification performed, and not-verified list. No coverage percentage is claimed. |
| `AUDIT.md` | Rewritten | This file. |
| `PROJECT.md` | Added | One practice brief and one capstone brief with context, functional requirements, constraints, and observable acceptance criteria mapped to lessons. |
| `01 — Core Lessons/php-styles.css` | Unchanged | Visual design preserved. |
| `02 — Practice & Challenges/interactive-php-challenges.html` | Unchanged | Existing supporting asset; counted but not rewritten or audited for claims. |
| `03 — Interview Prep/1. PhpBasic.js` | Unchanged | 100 question and answer entries; not rewritten or audited for claims. |
| `03 — Interview Prep/2. PhpAdvanced.js` | Unchanged | 100 question and answer entries; not rewritten or audited for claims. |

All write operations for this rebuild were inside `02 — Backend/08 — PHP`. No file name or folder name was changed, and no file outside the module was edited.

## 2. Claims checked and corrected

The table records the main factual correction in each lesson. A correction means the earlier text was inaccurate, imprecise, outdated, or unsupported, not merely reworded. Repeated wording and voice problems such as marketing adjectives and exclamation marks were removed throughout and are not listed individually.

| File or lesson | Specific earlier claim | Corrected claim and source basis |
| --- | --- | --- |
| 1 | "FrankenPHP Worker Mode unlocks 3x–4x higher throughput", "cutting framework boot time to ~1 ms", and demonstration values "~4–10 ms", "~0.5–1 ms overhead", and "Latency spikes 5x–15x and CPU hits 100%" | Removed as unsupported figures. Worker mode reduces per-request bootstrap work and can improve throughput for suitable workloads, but the effect depends on the application and must be measured. The demonstration now describes the order of lifecycle steps rather than invented timings. PHP release dates were also made specific to the checked releases, including PHP 8.6.1 on 17 December 2026. |
| 1 | "Each request boots cleanly ... wipes all memory at request end—zero cross-request memory leaks, zero accidental state sharing between users" | Ordinary request variables and userland objects are released at request end, but OPcache, optional APCu shared memory, and persistent database connections live outside request state and must be managed separately. The lesson now states the shared-nothing caveats. |
| 2 | "`hash_equals($a, $b)` (constant-time + strict)" | `hash_equals()` compares two strings in constant time to avoid timing leaks; it is not a type check and does not make `===` timing-safe. The lesson distinguishes strict equality, loose comparison, and timing-safe secret comparison. |
| 2 | "Always start every file with `declare(strict_types=1)`; PHP throws an immediate `TypeError` at the call site" without caller rules | Added the per-file rule from the PHP manual: the directive affects calls made from that file and return values of functions declared in it, applies to scalar type declarations, accepts an integer for a float parameter, and follows the caller's mode. |
| 3 | "process 10-million-row CSVs in constant RAM" and generator memory described as "~2 KB of RAM total" | Removed the fixed-memory figure. Generators avoid materializing the whole result in memory, while memory use still depends on the current item, stream buffers, and application code. Added the failure cases of array functions returning `false` or `null` and key preservation. |
| 3 | Review question array example and closing tag | Corrected the malformed `</code]` tag and used the intended `[0 => 'a', 2 => 'c']` example so the JSON object/array behavior is unambiguous. |
| 4 | "`?` marks the exact slot" and pipe description implied a single argument only | Added the PHP 8.6 partial application rules: `?` replaces exactly one argument, `...` forwards all remaining arguments, multiple `?` placeholders are allowed, named placeholders such as `name: ?` are supported, supplied arguments are evaluated once at closure creation, and the resulting closure inherits parameter names, types, reference mode, and return type. Named arguments must follow positional arguments. |
| 4 | "`#[\NoDiscard]` ... Explicitly discard with `(void) fn();`" | Clarified that `#[\NoDiscard]` emits a warning when a non-void return value is discarded and that the `(void)` cast is the explicit discard marker. The pipe operator was defined as passing the left-hand value to the right-hand callable, with first-class callable syntax shown separately. |
| 5 | "Original stays 100% immutable" and "PHP 8.6 allows default values on readonly properties" without the initialization rule | Removed the percentage claim. A readonly property default counts as initialization and the property cannot be reassigned even from the constructor. `clone($object, $withProperties)` applies the override array after `__clone()`, honours property visibility, and allows readonly properties to be updated on the copy. No claim was added about hook behavior that the checked manual text did not state. |
| 6 | `#[\Override]` applied to `OrderController::index()` with no parent or interface method to override | The example now includes an interface or parent declaration that `index()` implements or overrides, because `#[\Override]` is a compile-time check against an inherited method. The lesson also separates enum, interface, trait, attribute, and exception rules. |
| 7 | "PER Coding Style 2.0" | PER Coding Style current version checked on 2026-12-22 is 3.1, which replaces PSR-12 and extends PSR-1. The table and references were updated. |
| 7 | Example dependencies `phpunit/phpunit: ^12.0` and `phpstan/phpstan: ^2.1`; "PSR-12 successor" wording | Updated examples to current Packagist releases checked on 2026-12-22: `phpstan/phpstan` 2.4.1 and `phpunit/phpunit` 13.5.4, with PHPUnit 13 requiring PHP 8.4.1 or later. The text no longer treats a lock file as a bit-for-bit reproducibility guarantee; it records resolved versions and metadata and is bounded by platform, PHP version, and extension differences. The PSR-4 demonstration was corrected to reject a prefix-only or empty relative class name. |
| 8 | "PHP 8.5 core URI extension replaces fragile `parse_url()`" and implied URI parsing prevents SSRF or open redirects | The URI extension provides RFC 3986 (`Uri\Rfc3986\Uri`) and WHATWG (`Uri\WhatWg\Url`) parser objects. It does not authorize a host, classify private or loopback addresses, or replace network-level SSRF controls. `parse_url()` was not described as removed. The lesson adds that URI syntax checks are only one step and the browser demonstration now states it models browser URL parsing, not the PHP extension or network classification. |
| 8 | `'samesite' => 'Lax', // Strong CSRF defense!` | Corrected to state that `SameSite=Lax` reduces CSRF exposure but is not a complete CSRF defense; state-changing requests require a synchronizer token or equivalent validation. The lesson adds strict session mode, cookie flags, and `session_regenerate_id()` rules. |
| 9 | "SQL injection is structurally impossible!" after a prepared statement | Replaced with the scope of prepared statements: values are sent separately from SQL text, but identifiers such as table names, column names, and `ASC`/`DESC` cannot be bound and require an allow-list. The lesson also documents emulation settings, driver differences, repeated named placeholders with native prepares, `rowCount()` limits, and persistent-connection state leakage. |
| 9 | "Three mandatory production PDO options" and the transaction example reused `:amt` twice in one statement | `PDO::ERRMODE_EXCEPTION` is the default since PHP 8.0 and the options are recommended explicit configuration, not universal requirements; `ATTR_EMULATE_PREPARES => false` applies where the driver supports native prepares. The transfer example now uses distinct placeholder names (`:debit_amount`, `:minimum_balance`, `:amount`), adds a destination-row check, and documents MySQL implicit commits for DDL, deadlock retry boundaries, and `rowCount()` caveats. |
| 10 | "Always use `password_hash($pw, PASSWORD_ARGON2ID)`" as the single recommendation | Corrected to recommend `password_hash($password, PASSWORD_DEFAULT)` for new passwords, storing at least 255 bytes because the default algorithm and output length can change. `PASSWORD_DEFAULT` is currently an alias for `PASSWORD_BCRYPT`; bcrypt truncates passwords after 72 bytes. Argon2id is presented as an option when the build and memory-hard tuning suit the host. Verification uses `password_verify()` and `password_needs_rehash()` only after successful verification. |
| 10 | "MD5 ... crackable at billions of hashes/sec on GPUs", "Loose `==` allows magic-hash bypass AND leaks timing differences", `hash_equals($_SESSION['csrf'], (string) ($_POST['csrf'] ?? ''))`, and "`uniqid()` is just the current microsecond timestamp" | Removed the unsupported hash-rate figure. MD5 and plain SHA-256 are fast general-purpose hashes unsuitable for password storage. Loose `==` enables type juggling; `hash_equals()` prevents timing leaks for string comparison. The CSRF example rejects missing or non-string tokens before comparison. `uniqid()` is based on the current time and is not a CSPRNG, so tokens use `random_bytes()`. |
| 10 | MD5/SHA-256 and AEAD coverage omitted `display_errors`, `unserialize()`, file upload detail, and SSRF network checks | Added production error settings (`display_errors = Off`, `log_errors = On`), untrusted `unserialize()` object-injection risk, content-based upload validation and storage outside the webroot, resolved-address SSRF checks including redirects, and AEAD nonce uniqueness and failure handling. |
| 11 | "Level 8 (Industry Production Standard!)" and "Level 9–10 rejects unsafe mixed operations completely" plus "TypeScript-strict-level guarantees" | Removed the opinion and cross-language guarantee. PHPStan has 11 cumulative levels, 0 (loosest) through 10 (strictest); level 8 checks nullable calls and property access, level 9 is strict about explicit `mixed`, and level 10 is strict about implicit and explicit `mixed`. Level 0 is the default, and `--level=max` is an alias for the highest level. The lesson also explains baseline risk. |
| 11 | "PHPUnit 12" and "PHP 8.6 monotonic `\Time\Duration` ... ideal for measuring latencies" | Updated to PHPUnit 13 (13.5.4 checked on 2026-12-22, PHP >= 8.4.1) and Pest 5 (5.5.0 checked, PHP ^8.4). `\Time\Duration` is an immutable fixed-length value with nanosecond precision and no calendar units; it is not a monotonic clock. Elapsed measurement uses two `hrtime(true)` readings; `microtime(true)` follows the wall clock and can move. |
| 11 | Level 5 described as "argument types & dead code" and Xdebug coverage implied production use | Level 5 checks argument types passed to functions and methods; dead-code checks are not assigned to level 5 in the official rule-level list. Xdebug is configured as a development tool only, with the production risks of debug connections, profiler files, and overhead stated. |
| 12 | "3–4x faster than FPM", "Expected Boot Overhead ~0.5–1 ms", "Recommended FrankenPHP Worker Threads ... typically 2× vCPUs", "zero OOMKills!", and "removing legacy 1024-FD `stream_select()` limits" | Removed the unsupported throughput, boot-overhead, and worker-multiplier claims. The sizing lab is labeled a planning estimate and now subtracts shared OPcache memory from the memory budget; actual `pm.max_children` and worker counts require measured RSS and load tests. FrankenPHP's documented default worker count is stated as a default to tune, not a rule. `Io\Poll` is described as a low-level readiness polling API, not a complete async framework or a guarantee against descriptor limits. |
| 12 | "Exact PHP-FPM worker limits" and `opcache.jit = tracing` presented as "best" with "100M" buffer in the Docker example | Replaced with explicit planning caveats, measurement requirements for JIT buffer size and mode, and `64M` in the illustrative configuration. Preloading rules, OPcache timestamp validation deployment consequences, worker-mode state isolation, and fiber limits were added. The container base was updated from an unverified `1-php8.5-alpine` example to the checked `dunglas/frankenphp:1-php8.6-alpine` tag, with required extensions installed rather than assumed. |
| `index.html` | "30+ Quizzes, Bug Traps & Generators", "PHP 8.4 · 8.5 · 8.6" badge, marketing hero copy, "PER Coding Style 2.0", fixed Argon2id framing, and no purpose/prerequisites/outcomes/coverage/out-of-scope links to `PROJECT.md` | Replaced with factual counts (12 lessons, 20 quiz questions plus 10 bug-hunt cases, 200 interview question entries), PHP 8.6.1 as the checked current release, neutral descriptive copy, PER Coding Style 3.1, `PASSWORD_DEFAULT` framing, the required overview sections, a complete twelve-lesson table, and links to `README.md`, `AUDIT.md`, and `PROJECT.md`. Existing style, top bar, hero, card, statistics, and call-to-action structures were preserved. |
| `README.md` | "Welcome to the plain-English, production-grade ...", "Every lesson is checked ...", "works 100% offline", fixed `PASSWORD_ARGON2ID`, PER 2.0, PHPUnit 12/PHPStan 2.1, and coverage presented without version dates or a gaps table | Rewritten with neutral scope, contents table, use instructions, a dated source table (PHP 8.6.1 and branches, PHP manual pages, PHP-FIG, Composer/Packagist, PHPStan, PHPUnit/Pest, Xdebug, FrankenPHP, PostgreSQL/MySQL, OWASP, RFC 9106), a coverage matrix, gaps with decisions, verification summary, and explicit not-verified items. The supporting assets are recorded as unchanged and not written to the standard. No percentage coverage is claimed. |
| `AUDIT.md` | Original audit marked every area "Covered" and listed a short legacy-trap list without evidence of verification or unverified items | Replaced with this audit: changed files, specific wrong-claim to corrected-claim entries, executed verification, limitations, and an explicit `Not verified` section. |

Additional corrections in supporting demo text and page structure:

- Removed exclamation marks, emoji markers, and marketing claims from demonstration output strings while preserving element identifiers, event handlers, and calculation logic where the output was a model rather than a fabricated measurement.
- Added missing `Failure modes and edge cases`, numbered `References` with `target="_blank" rel="noopener noreferrer"`, and `Review questions` sections to every lesson, and verified 5–8 questions per lesson without answers.
- Added term definitions and acronym expansions at first use, including PHP, FPM, CLI, SAPI, PSR, autoloading, Composer, dependency injection, ORM, PDO, DSN, SQL injection, XSS, CSRF, SSRF, JWT, JWE, CSPRNG, AEAD, OPCache, JIT, closure, first-class callable, PFA, enum, attribute, trait, interface, and database terms where they occur.
- Corrected the lesson 5 script text from "100% immutable" to a statement about the cloned copy, the lesson 6 script text from "return 422!" to neutral wording, and the lesson 10/11/12 script output strings to remove unsupported rates and opinions.

## 3. Verification performed

Verification commands were run from the project root or the module directory after the final content edit. Temporary verification scripts were removed after use. The final results of this pass are recorded below.

### 3.1 Module validator

Command:

```text
node apply-lessons.mjs --track backend --module "08 — PHP" --no-build --no-report
```

Result: `PASS 02 — Backend / 08 — PHP — 12 lesson(s), 0 error(s), 0 warning(s)`.

### 3.2 Structural and voice checks

The validator checks every lesson for a doctype, closing `</html>`, `<html lang=...>`, exactly one `<h1>`, at least four `<h2>` headings with at least two numbered, a `References` heading, and a `Review questions` heading with 5–8 list items; it strips `<script>`, `<style>`, `<pre>`, and `<code>` before scanning prose for "let's", "100%" claims, corrupted tokens, marketing adjectives, and exclamation marks. It also requires `README.md`, `AUDIT.md`, and `PROJECT.md` and rejects percentage claims in the module docs. Manual structural review additionally checked each lesson's scope paragraph, failure-modes heading, term definitions, and reference attributes.

### 3.3 Inline script and identifier checks

Each inline `<script>` block was extracted and parsed with `node --check`. For every `getElementById` call, the target identifier was confirmed to exist in the same HTML file. The browser models use plain browser APIs and were also inspected for HTML entities inside JavaScript strings. The exact final results are recorded in section 3.7.

### 3.4 Local links, style sheets, and navigation

Every local `href` and `src` attribute in `index.html` and the twelve lesson files was resolved against the module directory. This includes checking that every lesson loads `php-styles.css`, that all twelve lesson files are linked from `index.html`, that the practice arcade and both interview banks resolve, and that previous/next navigation forms the expected chain 1 → 2 → ... → 12 and returns to the dashboard. The results are recorded in section 3.7.

### 3.5 Supporting assets

Counted directly from unchanged files:

- `02 — Practice & Challenges/interactive-php-challenges.html`: 20 quiz questions and 10 bug-hunt cases, plus the code generator. Not rewritten.
- `03 — Interview Prep/1. PhpBasic.js`: 100 question and 100 answer entries.
- `03 — Interview Prep/2. PhpAdvanced.js`: 100 question and 100 answer entries.

### 3.6 Documentation reviewed

`README.md`, `AUDIT.md`, `PROJECT.md`, and `index.html` were reviewed against the brief's module-document requirements: dated sources and URLs, coverage matrix, gaps with decisions, verification and not-verified sections, one practice brief and one capstone brief with observable criteria mapped to lessons, and links between the documents. No document claims complete coverage or a coverage percentage.

### 3.7 Final run results

All checks below were run after the final content edit.

- **Validator:** `node apply-lessons.mjs --track backend --module "08 — PHP" --no-build --no-report` reported `PASS 02 — Backend / 08 — PHP — 12 lesson(s), 0 error(s), 0 warning(s)`.
- **Inline scripts and identifiers:** 12 inline `<script>` blocks passed `node --check`; 28 `id` attributes were inspected with no duplicate identifiers; every `getElementById` target exists in the same HTML file.
- **Local links and assets:** 108 local `href` and `src` references resolved against the module directory; all 12 lessons load `php-styles.css`; all 12 lessons are linked from `index.html`; `index.html` links the practice arcade, both interview banks, `README.md`, `AUDIT.md`, and `PROJECT.md`; footer navigation links form the chain from lesson 1 through lesson 12 and return to the dashboard on the first lesson and the practice page on the last lesson.
- **Supporting assets:** the unchanged practice page contains 20 quiz questions and 10 bug-hunt cases; `1. PhpBasic.js` exports 100 entries; `2. PhpAdvanced.js` exports 100 entries.
- **Lessons structure:** every lesson contains a scope paragraph, the three required closing headings after the leading section number (`Failure modes and edge cases`, `References`, `Review questions`), reference links with `target="_blank"` and `rel="noopener noreferrer"`, and 5–8 review question list items with no later headings.
- **External reference URLs:** 153 unique external `https` URLs were requested in a batch pass. 152 returned HTTP 200 and RFC 9457 returned HTTP 429 (rate limited); a separate request for RFC 9457 returned HTTP 200. Three PHP Manual URLs that returned HTTP 404 in the first pass (`functions.first-class-callable-syntax.php`, `language.exceptions.php`, and `language.errors.php`) were replaced with existing manual pages (`functions.first_class_callable_syntax.php`, `class.exception.php`, and `class.error.php`) and rechecked with HTTP 200. HTTP status does not prove page content or permanence.
- **Working tree scope:** `git status --short -- "02 — Backend/08 — PHP"` listed only the twelve lesson files, `index.html`, `README.md`, and `AUDIT.md` as modified and `PROJECT.md` as added. `php-styles.css`, the practice page, and both interview banks were unchanged. Unrelated modifications elsewhere in the repository existed before this rebuild and were not edited.

## 4. Not verified

The following items are explicitly unverified. They must not be inferred from the checks above.

| Item | Why it is unverified | What would verify it |
| --- | --- | --- |
| PHP code blocks and expected outputs against a live PHP 8.6.1 runtime | PHP is not installed in the environment, and the task was scoped to documentation rewriting. Code was reviewed against the PHP manual and linked documentation; outputs were derived from documented behavior, not captured from an interpreter. | Install PHP 8.6.1 with the required extensions (`pdo_pgsql`/`pdo_mysql`/`pdo_sqlite`, `sodium`, `opcache`) and run every code block; compare output and error behavior. |
| Composer install, dependency resolution, and lock-file behavior | Composer and network package installation were not run. Package versions were checked through Packagist and the project sites on 2026-12-22. | Run `composer validate`, `composer install`, `composer audit`, and a dependency-resolution check in a clean PHP 8.6.1 environment. |
| PDO and transaction examples against live database servers | No PostgreSQL, MySQL, or SQLite server or extension was started. SQLite output for the transaction example is derived from the code and SQLite semantics, not captured from execution. | Run the examples against SQLite in memory, PostgreSQL, and MySQL; record actual output, SQLSTATE values, and isolation or deadlock behavior. |
| FrankenPHP container, worker mode, OPcache, JIT, and preloading | Docker and FrankenPHP are not installed. Container tags and documentation were checked; no image was built or started and no benchmark was run. | Build the Dockerfile, start a container with `FRANKENPHP_CONFIG="worker ./public/index.php"`, send requests, inspect OPcache status, and measure memory and latency under load. |
| `Io\Poll`, `Fiber`, and `Time\Duration` examples | PHP 8.6 is not installed, so the new APIs could not be executed. The example structure and method names were checked against the PHP 8.6 manual pages. | Run the examples on PHP 8.6.1 on a platform supporting `stream_socket_pair` and `Io\Poll`; confirm output and exceptions. |
| Rendering, layout, and interactive behavior in a real browser | No browser driver was installed. Inline scripts were syntax-checked and inspected, and identifiers were verified statically; CSS layout and actual browser events were not exercised. | Open each lesson in Chromium, Firefox, and WebKit at desktop and mobile widths; operate every control and check focus states, responsive tables, and console errors. |
| Full content of every external reference page at final edit time | Reference URLs were fetched during research for the core pages and their status was checked in the verification pass, but HTTP status does not prove page content or permanence. | Re-read every linked page before publication and repeat the URL status check; update links that have moved. |
| Practice arcade and interview banks against the current standard | These files were deliberately left unchanged and outside the audit scope; only their question and bug-case counts were verified. They retain earlier wording and simplified claims. | Run a separate documentation-standard rewrite and content audit over `02 — Practice & Challenges` and `03 — Interview Prep`. |
| Platform content index and application rendering | `build-content-index.mjs`, platform builds, and platform tests were prohibited by the module rewrite brief. | Run the platform index build and application verification after the module is accepted, then confirm lesson discovery, titles, and navigation in the platform UI. |
| Independent review or formal accessibility audit | A single agent performed the rewrite and verification. No human reviewer, screen reader, or accessibility checker reviewed the pages. | Independent technical review against the cited sources and an accessibility audit of the rendered pages. |

## 5. Known limitations and decisions

- **Supporting assets are outside the rebuild.** The practice arcade and interview banks remain as existing material and are not claimed to meet the current documentation standard. `index.html` and `README.md` state this.
- **No runnable capstone directory.** The module ships no `04 — Runnable Capstone` directory, starter repository, or test harness. `PROJECT.md` contains two briefs with observable acceptance criteria instead; the standard's capstone directory is out of scope for this module directory.
- **Browser models are not PHP runtimes.** Each demonstration illustrates one rule or comparison in JavaScript. They do not execute PHP, open database connections, or make network requests, and each lesson states the simplification beside the demonstration.
- **Coverage is scoped and versioned.** The sources were checked on 2026-12-22, with PHP 8.6.1 as the current release and PHP 8.2 approaching end of life on 31 December 2026. Framework-specific conventions, database administration, platform security testing, and non-PHP static analyzers are outside the module's scope.
- **Version-specific features are labeled.** PHP 8.4, 8.5, and 8.6 features are identified by version in the lessons, and examples target PHP 8.6.1 unless a paragraph states otherwise.

## 6. Sign-off

The twelve lessons and module documents were rebuilt to the structural and voice requirements of `_PLATFORM/CONTENT_STANDARD.md` as measured by the validator and the hand checks recorded in section 3. The factual corrections in section 2 are supported by the sources listed in `README.md`. The unverified items in section 4 remain open, and the supporting assets named in section 5 were not brought to the standard.
