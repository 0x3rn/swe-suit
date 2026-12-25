# PROJECT — 08 PHP

This document defines two learner briefs for the module: a practice brief that applies the core language, database, security, and testing lessons to a small application, and a capstone brief that adds authentication, file handling, worker-mode deployment, and operational checks. No starter repository, test harness, or runnable capstone directory is shipped with the module. The acceptance criteria are specifications for learner implementations; they are not satisfied by the lesson pages or browser demonstrations.

Both briefs assume a local PHP 8.6.1 command-line interpreter, Composer 2, and the extensions noted in the brief. The learner documents the base URL, database version, environment variables, and test command. Criteria use HTTP behaviour, command exit status, database state, and file inspection so that they can be checked from a terminal.

## Practice brief: Library loan API

### Context

A small library lends books to members and records returns through an administrative page. The application must demonstrate strict typing, a small domain model, PDO persistence, safe dynamic sorting, transactional return processing, session-protected administration, CSRF protection, output escaping, and an automated quality gate. SQLite is acceptable for this brief so that the exercise runs without a database server.

### Functional requirements

1. Provide a JSON API with `POST /loans`, `GET /loans/{id}`, and `GET /loans`.
   - `POST /loans` accepts a JSON object with `member_name`, `book_title`, and `due_date` in `YYYY-MM-DD` format. It validates required fields and the date, stores the loan with status `active`, and returns `201` with a `Location` header and the created representation.
   - `GET /loans/{id}` returns the loan with its computed fine in integer cents.
   - `GET /loans` returns a list supporting `sort` in `id`, `due_date`, or `member_name`, `dir` in `asc` or `desc`, and `limit` from 1 to 100. Unrecognized sort values fall back to `id`; directions other than `desc` become `asc`.
2. Provide a session-protected administrative page at `GET /admin/loans/{id}` that shows the loan details and a return form. The form submits to `POST /admin/loans/{id}/return`.
3. A return changes an `active` loan to `returned` inside a database transaction. An overdue return records a fine of 25 cents per day past the due date in integer cents; an on-time return records zero fine. Returning an already-returned loan returns `409` and changes nothing. A failure while recording the fine rolls back the status change.
4. Provide login and logout routes for administrators. `POST /admin/login` verifies the submitted password against a stored hash. A successful login regenerates the session identifier and clears the old session; logout is a CSRF-protected `POST` request.
5. Provide `bin/create-admin.php`, which reads a username and password from standard input, hashes the password with `password_hash(..., PASSWORD_DEFAULT)`, and stores the administrator record with a hash field of at least 255 bytes.
6. Provide `bin/overdue-report.php --as-of=YYYY-MM-DD`, which writes a CSV report of active loans that are overdue on the given date. The report streams rows through a generator and writes only CSV data to standard output; invalid arguments exit non-zero with an error on standard error.
7. Implement the domain with a `LoanStatus` backed enum, a readonly `Money` value object holding integer cents, a `LoanRepository` interface, a PDO implementation, and constructor injection into the service that coordinates loans. Composer PSR-4 autoloading maps the `App\` namespace to `src/`.
8. Provide a production configuration profile that disables error display and enables error logging, and configure session cookie attributes for HTTPS use.

### Constraints

- Use PHP 8.6.1 syntax and declare `strict_types=1` in every PHP file. Use PDO with exception error mode, associative fetches, and native prepares where the SQLite driver supports them.
- Do not use a framework requirement as a reason to omit the HTTP checks. A framework may be used, but all behaviour below must remain observable.
- Do not concatenate request values into SQL text. Only allow-listed identifiers and directions may be placed in `ORDER BY`; all values use bound parameters.
- Generate CSRF tokens with `random_bytes()` and compare them with `hash_equals()`. Set `session.use_strict_mode=1`, and use `session_regenerate_id(true)` on login.
- Escape HTML output with `htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8')`. Store raw values and escape at output.
- Keep money and fines in integer cents. Do not store monetary amounts as floating-point numbers.
- Configure PHPStan at level 8 or higher with no baseline entries for this project, and keep the test suite runnable from one documented command.
- Do not commit secrets, database files containing real data, or generated vendor directories. The production profile must set `display_errors = Off` and `log_errors = On`.

### Observable acceptance criteria

| ID | Given and action | Expected observable result | Supporting lessons |
| --- | --- | --- | --- |
| PR-1 | Run `composer validate --strict`, install dependencies, and inspect all PHP files under `src/`, `bin/`, and `tests/`. | Composer validation passes, PSR-4 resolves an `App\` class from `src/`, and every PHP file declares `strict_types=1`. | 2, 7 |
| PR-2 | Run the documented static-analysis command over `src` and `tests`. | PHPStan analyses at level 8 or higher, reports zero errors, and uses no baseline file. | 11 |
| PR-3 | Run the documented test command. | The suite exits 0. The fine calculation is covered by a data provider with at least due-date (0 cents), one day late (25 cents), three days late (75 cents), and on-time return cases. | 2, 11 |
| PR-4 | Send a valid `POST /loans` request, then send requests with a missing field and an invalid calendar date. | The valid request returns `201` with `Location: /loans/{id}` and status `active`. The invalid requests return `422` and the stored loan count is unchanged. | 6, 8 |
| PR-5 | Create several loans, then request `GET /loans?sort=id;DROP TABLE loans&dir=descending&limit=2`, followed by each allowed sort field and direction. | The schema and row count remain intact, the injection string does not become SQL syntax, an unknown sort maps to `id`, an unknown direction becomes `ASC`, `limit` is bounded to 1–100, and returned order matches the allow-list. | 9 |
| PR-6 | Return an active overdue loan, then submit a second return for the same loan. Repeat with a forced failure injected before the fine insert. | The first return sets status `returned` and creates one fine record. The second returns `409` with no second fine. With the injected failure, status remains `active` and no fine row exists. | 9, 11 |
| PR-7 | Request the admin page without a session, then log in with a correct password and with a wrong password. | An unauthenticated request receives a login redirect or `401`/`403` without loan details. Successful login issues a different session ID from the pre-login session. A wrong password returns `401` with the same generic message as an unknown user. | 8, 10 |
| PR-8 | Inspect the session cookie attributes and production profile. | The session cookie is `HttpOnly` and `SameSite=Lax`; the production profile sets `Secure` and `session.use_strict_mode=1`. | 8, 10 |
| PR-9 | Submit the return form without a CSRF token, with a wrong token, and with the session token. | The first two requests return `403` and leave the loan `active`; the third succeeds and returns `200` or a redirect to the updated loan. | 8, 10 |
| PR-10 | Run `bin/create-admin.php` with a test password and inspect the stored administrator row. | The stored value is not the plaintext password, its length fits the 255-byte hash column, and `password_verify()` succeeds for the original password. | 10 |
| PR-11 | Submit a loan with `member_name` set to `<script>alert(1)</script>` and open the admin loan page. | The response contains the escaped text and does not contain the raw `<script>alert(1)</script>` sequence. The JSON endpoint remains valid JSON with the original value. | 10 |
| PR-12 | Force an exception while `display_errors=Off` is active and request the affected route. | The client response has status `500`, contains a correlation identifier and no file path or stack trace, and the server error log contains the exception and correlation identifier. | 10, 11 |
| PR-13 | Run `bin/overdue-report.php --as-of=2026-12-18` against a fixture of 1,000 loans, then run it with an invalid date. | The valid run exits 0 and emits one CSV row per overdue loan with matching values. The invalid run exits non-zero, writes an error to standard error, and emits no CSV data on standard output. | 3, 11 |
| PR-14 | Replace the sort allow-list with string interpolation, or remove `htmlspecialchars()` from the admin template, and run the tests. | At least one test fails for each change: PR-5 for the sort change and PR-11 for the escaping change. Splitting the return status update and fine insert into separate transactions also makes PR-6 fail. | 9, 10, 11 |

## Capstone brief: Expense claim portal

### Context

An organisation records employee expense claims, approves or rejects them, stores receipts, and exports approved claims for finance. The application runs as a containerised FrankenPHP worker process behind HTTPS termination, uses PostgreSQL for persistence, and must keep request state isolated across requests handled by the same worker. The portal demonstrates modern PHP language features, Composer packaging, hardened HTTP sessions, PDO transactions, upload and output security, authenticated encryption, static analysis and tests, and worker-mode operations.

### Functional requirements

1. **Accounts and sessions.** Provide login and logout for employees, approvers, and administrators. Create accounts with `bin/create-user.php`, hashing passwords with `password_hash(..., PASSWORD_DEFAULT)`. Use session cookies with `HttpOnly`, `SameSite=Lax`, and `Secure` in production, strict session mode, and `session_regenerate_id(true)` at login.
2. **Claims.** An employee can create a draft claim with a category enum, description, amount in integer cents, and optional receipt. A draft can be submitted once. An approver can approve or reject a submitted claim; a rejected or approved claim cannot be changed. Employees can view only their own claims. Approvers can view claims assigned to their department. Administrators can export approved claims.
3. **Approval transaction.** Approval updates the claim status and inserts an audit record in one transaction. Two concurrent approval requests for the same submitted claim must result in one success and one `409` or `422` conflict response, with exactly one audit record. A failure before commit rolls back both writes.
4. **Receipts.** An authenticated employee can upload a PDF, PNG, or JPEG receipt up to a configured byte limit. The application validates the upload status and inspects the file content, stores it outside the public webroot under a generated random name, and serves it only through an authorised download endpoint. The original filename is retained only as metadata.
5. **Query and listing.** The claims list supports an allow-listed `sort` (`id`, `submitted_at`, `amount_cents`), an allow-listed `dir`, and a bounded `limit`. All values use bound PDO parameters. A JSON status endpoint returns the claim state as JSON with safe encoding.
6. **Payout reference protection.** Store each employee's payout reference encrypted with `sodium_crypto_aead_xchacha20poly1305_ietf_encrypt()` using a 32-byte key from the environment, a fresh random 24-byte nonce per encryption, and associated data containing the claim or employee identifier and tenant identifier. Decryption failure must be treated as an error, not as empty data.
7. **Outbound URL validation.** Administrators can configure a notification webhook URL. Before saving or calling it, validate the scheme and host and reject loopback, private, link-local, multicast, and reserved destinations after DNS resolution; revalidate redirects and apply a finite timeout. Validation must be unit-testable with an injected resolver.
8. **Export and operations.** Provide `bin/export-claims.php --month=YYYY-MM`, which streams approved claims through a generator as CSV and prints elapsed time measured with `hrtime(true)` converted to `\Time\Duration`. Provide `GET /health/live` for process liveness and `GET /health/ready` that checks database connectivity. Run the application under FrankenPHP worker mode, with a documented worker count derived from measured worker RSS and container memory, and a bounded `MAX_REQUESTS` recycling value.
9. **Error handling.** In production, disable error display, log exceptions with a correlation identifier, and return a generic error response. Logs must not contain passwords, session identifiers, encryption keys, or full payout references.

### Constraints

- Target PHP 8.6.1 and Composer 2. The FrankenPHP container may start from the verified `dunglas/frankenphp:1-php8.6-alpine` image and install required extensions. PostgreSQL is the only supported production database; tests may use a separate database or an isolated schema, but integration criteria run against PostgreSQL.
- Declare `strict_types=1` in every PHP file, use PSR-4 autoloading, and prepare the production container with Composer's optimised class map. Do not commit `vendor/`, secrets, encryption keys, or uploaded receipts.
- Use PDO with exception error mode and native prepares where supported. Do not place request values in identifiers or SQL fragments. Keep transactions short and perform no network calls while a database transaction is open.
- Store amounts as integer cents and timestamps in UTC. Generate identifiers and tokens with `random_bytes()`; compare CSRF tokens with `hash_equals()`. Escape all HTML output with `htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8')`; use `json_encode()` with JSON exception handling for JSON responses.
- In worker mode, reset request-scoped authentication state, service state, and error handlers after every request; do not retain per-user data in static properties, globals, or singleton services. Catch `Throwable` in the request handler and return a generic `500` response.
- Configure OPcache with `validate_timestamps = 0` for the immutable container and replace the container on each deployment. JIT and preloading choices must be documented with measurement; preload only immutable declarations.
- Configure PHPStan at level 8 or higher with no baseline entries, maintain unit and integration tests, and provide one documented command that runs Composer validation, static analysis, and the test suite. Do not claim behaviour that the tests do not exercise.
- No framework is required. If a framework is used, the acceptance criteria still apply and the worker-mode state reset must be demonstrated explicitly.

### Observable acceptance criteria

| ID | Given and action | Expected observable result | Supporting lessons |
| --- | --- | --- | --- |
| CB-1 | Run `composer validate --strict` and inspect the source tree. | Validation passes, PSR-4 resolves application classes, every PHP file declares `strict_types=1`, and no secret or vendor directory is committed. | 2, 7 |
| CB-2 | Run the documented quality-gate command in a clean checkout. | Composer validation, PHPStan at level 8 or higher with no baseline, and the test suite all exit 0. Composer's lock file is present and used by the documented install command. | 7, 11 |
| CB-3 | Log in as a seeded employee, then log out and submit a wrong password. | A successful login sends a session cookie with `HttpOnly`, `SameSite=Lax`, and `Secure` under HTTPS, and the session identifier differs from the pre-login identifier. Wrong passwords return `401` with a generic message; logout requires a valid CSRF token. | 8, 10 |
| CB-4 | Submit a claim creation or approval request without a CSRF token, with a wrong token, and with the session token. | The first two return `403` and leave the database unchanged; the valid request performs the transition. | 8, 10 |
| CB-5 | Inspect the stored password hash for a seeded account, then log in after changing the configured cost so `password_needs_rehash()` becomes true. | The stored value is a `password_hash()` result, not plaintext, and the column holds at least 255 bytes. Successful login rewrites the hash with the current algorithm and cost while preserving access. | 10 |
| CB-6 | Employee A requests Employee B's claim and receipt download; Employee B requests their own claim. | Cross-user requests return `403` or `404` according to the documented policy and reveal no claim data. The owner receives `200` with the expected content. | 8, 10 |
| CB-7 | Submit a claim with a negative amount, an unknown category, and an invalid date; then submit a valid draft and a second submission for the same draft. | Invalid requests return `422` and insert no rows. Valid draft creation returns `201`; the second submission returns `409` and does not create duplicate state. | 2, 6, 8 |
| CB-8 | Request `GET /claims?sort=amount_cents;DROP TABLE expenses&dir=sideways&limit=5000`, then request each allowed sort and direction. | No SQL error or schema change occurs, the injection text is not executed, unknown sort maps to `id`, unknown direction maps to `ASC`, and the effective limit is capped at the documented maximum. Ordering matches the allow-list. | 9 |
| CB-9 | Send two approval requests for one submitted claim concurrently, and run a separate test that throws before commit during approval. | Exactly one concurrent request succeeds and the other returns `409` or `422`; exactly one audit row exists and the claim is approved once. In the injected-failure test, status and audit rows remain unchanged. | 9, 11 |
| CB-10 | Upload a valid PNG receipt, a PHP file renamed with a `.png` extension, an oversized file, and a file whose original filename contains `../`. Then request the receipt as an unauthorised user and as the owner. | The valid file is stored outside the webroot under a random generated name. The PHP payload, oversized upload, and traversal name are rejected without writing outside the storage directory. Unauthorised download is refused; the owner download sets the validated content type and `X-Content-Type-Options: nosniff`. | 10 |
| CB-11 | Create a claim whose description contains `<script>alert(1)</script>` and view the HTML page and JSON status endpoint. | The HTML response escapes the value and contains no raw script element. The JSON response parses as valid JSON and preserves the original text. | 8, 10 |
| CB-12 | Inspect stored payout references, decrypt one through the application, then tamper with one ciphertext byte in a database copy. | The database value is not plaintext, nonces differ across records, associated data binds the record to its tenant, and the tampered record causes a controlled decryption error with no payout data displayed. | 10 |
| CB-13 | Configure a webhook URL resolving to `127.0.0.1`, `169.254.169.254`, and a private address, then a public address and a public URL that redirects inward. | The loopback, link-local, private, and redirect-to-internal cases are rejected before outbound delivery. The public case is accepted by the validator under a controlled resolver. | 10 |
| CB-14 | Force an uncaught exception with the production configuration and inspect the HTTP response and logs. | The response has status `500`, includes a correlation identifier, and contains no file path, SQL, stack trace, password, session identifier, key, or full payout reference. The server log contains the exception and correlation identifier. | 10, 11, 12 |
| CB-15 | Run the production container under FrankenPHP worker mode with one worker, issue authenticated requests for Employee A and then requests for Employee B and an anonymous client, and check the response bodies. | No response to Employee B or the anonymous client contains Employee A's identity or claims. Resetting request context between requests is visible in the worker test, and an uncaught handler exception does not terminate the worker loop. | 1, 12 |
| CB-16 | Stop PostgreSQL while the application is running and request `/health/live` and `/health/ready`; restart PostgreSQL and repeat. | Liveness returns `200` in both states. Readiness returns non-`200` while the database is unavailable and `200` after recovery. | 9, 12 |
| CB-17 | Run `bin/export-claims.php --month=2026-12` against a fixture of 1,000 approved claims and inspect the response headers, body, and elapsed-time line. | The command writes one CSV header and 1,000 data rows, exits 0, and prints elapsed time derived from `hrtime(true)` without using wall-clock time for the measurement. An invalid month exits non-zero with no CSV on standard output. | 3, 10, 11 |
| CB-18 | Inject three regressions separately: remove the owner predicate from the claim query, remove HTML escaping from the claim page, and split the approval update and audit insert into separate transactions. Run the tests after each change. | Each regression causes the corresponding test to fail: CB-6 for ownership, CB-11 for escaping, and CB-9 for transactional atomicity. | 9, 10, 11 |
| CB-19 | Inspect the container configuration and deployment notes: OPcache settings, preload script, worker count calculation, and `MAX_REQUESTS` value. | The production configuration sets `display_errors=Off`, `log_errors=On`, `opcache.enable=1`, and `validate_timestamps=0`; the worker count is derived from measured RSS and container memory; preloading includes only immutable declarations; the deployment step replaces the container or restarts workers. | 1, 12 |

## Out of scope for both briefs

- Front-end build tooling, single-page application frameworks, and visual design beyond usable HTML forms and pages.
- Multi-region deployment, database replication, failover, sharding, and backup administration.
- OAuth 2.0, OpenID Connect, single sign-on, WebAuthn, and password reset email delivery.
- Payment processing, bank integrations, tax calculation, and accounting rules beyond the stated integer-cent amounts and payout-reference protection.
- Load testing beyond the concurrency and memory-measurement checks named above.
- A starter repository, container compose file, or automated grading harness. The learner creates the environment and documents the commands.
