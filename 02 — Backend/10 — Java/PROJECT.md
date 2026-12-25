# PROJECT — 10 Java

Status: documentation rebuild complete. The module does not ship starter code or an automated test harness; the two
briefs below define what a learner builds and how the result is checked. `AUDIT.md` records what was verified in the
module itself.

## Deliverables (module rebuild)

| Deliverable | Required state |
| --- | --- |
| `index.html` | Overview with purpose, prerequisites, learning outcomes, lesson grid and table, supporting assets, coverage notes, out of scope and links to the module documents. |
| `01 — Core Lessons/1` to `12` | Standard lesson structure: scope, numbered sections, failure modes, references, eight review questions, preserved style sheet, navigation, demonstration markup, identifiers and script logic. |
| `README.md` | Contents, usage, documentation checked, coverage matrix, gaps with decisions, verification performed, what was not verified. |
| `AUDIT.md` | Audit date, files reviewed and changed, factual corrections, verification performed, explicit not-verified section. |
| `PROJECT.md` | This file. One practice brief and one capstone brief with context, functional requirements, constraints, observable acceptance criteria and supporting lessons. |
| `01 — Core Lessons/java-styles.css` | Unchanged. |
| `02 — Practice & Challenges/interactive-java-challenges.html` | Unchanged supporting material, not rewritten to the documentation standard. |
| `03 — Interview Prep/1. JavaBasic.js`, `2. JavaAdvanced.js` | Unchanged supporting material, not rewritten to the documentation standard. |

## Module acceptance criteria

These criteria describe the rebuilt module documentation and can be checked from the module directory.

| ID | Criterion | Supporting file |
| --- | --- | --- |
| M-1 | Twelve lesson files exist with their original names and the shared style sheet link. | `01 — Core Lessons/` |
| M-2 | Every lesson has one sentence-case `<h1>` and a `Scope:` paragraph immediately after it. | Lessons 1 to 12 |
| M-3 | Every lesson has at least four numbered `<h2>` sections, a `Failure modes and edge cases` section, a `References` section with `target="_blank" rel="noopener noreferrer"`, and a `Review questions` section with five to eight questions and no answers. | Lessons 1 to 12 |
| M-4 | Every lesson preserves its top bar, footer, previous/next links, demonstration markup, element identifiers and inline script logic. | Lessons 1 to 12 |
| M-5 | `index.html` links every lesson, the practice arcade, both interview banks, `README.md`, `AUDIT.md` and `PROJECT.md`; every local link resolves. | `index.html` |
| M-6 | No exclamation marks, marketing adjectives, the contraction for "let us" or complete-coverage claims appear in lesson prose, `index.html`, `README.md` or `AUDIT.md`. | All module files |
| M-7 | `node apply-lessons.mjs --track backend --module "10 — Java" --no-build --no-report` reports `0 error(s), 0 warning(s)`. | All module files |
| M-8 | No file outside the module directory is modified. | Repository status |

## Practice brief — Price quote library

### Context

A backend team needs a small, framework-free Java library that turns a validated order into a price quote. The library
is used by other services and must produce exact decimal amounts, report rejected orders as data rather than as
unexpected exceptions, and remain safe to call from multiple threads. This brief covers the language, collection,
stream, exception and testing lessons; it does not use a database or an HTTP server.

### Functional requirements

1. A build exists with a Maven or Gradle wrapper and targets Java 25 (`maven.compiler.release` or a Java toolchain).
2. `Money` is an immutable value type backed by `BigDecimal`, with a documented scale of 2 and rounding mode
   `HALF_UP` for multiplication by rates. It rejects null, non-finite or over-precision inputs according to the
   documented rule.
3. Order lines are records with a positive quantity, a unit price and a currency. A `Catalog` resolves product codes;
   an unknown code produces `Optional.empty()` rather than `null`.
4. Discounts are modelled as a sealed interface with at least two permitted variants (for example percentage discount
   and fixed-amount discount). An exhaustive `switch` expression formats a discount without a `default` branch.
5. A quote outcome is a sealed interface with two variants: `Quoted` carrying totals by currency and applied
   discounts, and `Rejected` carrying a reason. Expected validation failures return `Rejected`; programming errors
   throw unchecked exceptions.
6. Input is read from a UTF-8 JSON file using Jackson with `JavaTimeModule` and an explicit charset; a malformed file
   produces a `Rejected` outcome with a message that identifies the problem without a stack trace in normal output.
7. Line grouping uses the stream API; a gatherer or `windowFixed` groups lines into batches of a configured size,
   including a final smaller batch, and an empty input produces no batch. No stream is reused after a terminal
   operation.
8. A formatted quote is written as JSON with ISO-8601 timestamps and can be read back into the same record types.
9. The clock is injected through `java.time.Clock` so tests use a fixed instant.

### Constraints

- JDK 25 or later; Maven 3.9+ or Gradle 8+ through the project wrapper only.
- JUnit 5 (Jupiter) and AssertJ for tests; Jackson databind and jackson-datatype-jsr310 for JSON.
- No Spring or other framework; no database, network or container required.
- Money is never represented as `double` or `float`.
- Mutable inputs are copied defensively; exposed collections are unmodifiable.
- Code is compiled with `-Xlint:all` and warnings are treated as errors or documented.

### Acceptance criteria

Each criterion is observable from a terminal by running the project build or a named test.

| ID | Observable, testable criterion | Supporting lessons |
| --- | --- | --- |
| P-1 | From a clean checkout, `./mvnw verify` or `./gradlew check` completes successfully using the committed wrapper. | 11 |
| P-2 | `new Money("19.99").percentage(10)` produces `2.00` (scale 2, `HALF_UP`) and `19.99` minus that discount produces `17.99`; the test compares with `isEqualByComparingTo` where scale may differ. | 2, 11 |
| P-3 | Constructing a `Money` from `"1.005"` follows the documented rejection or rounding rule; a test covers the chosen rule for values with more than two decimal places. | 2 |
| P-4 | A line with quantity `0` or `-1` produces `Rejected` with the documented reason and does not throw; a test asserts the result type and reason. | 3, 6 |
| P-5 | A catalog lookup for an unknown code returns `Optional.empty()`; quoting a line with that code produces `Rejected` and does not throw `NullPointerException`. | 2, 5 |
| P-6 | A mixed-currency order is rejected with a reason that names the conflicting currencies; a single-currency order is accepted. | 2, 3, 6 |
| P-7 | Adding or removing a permitted variant of the discount or quote sealed interface makes the formatter fail to compile until the exhaustive switch is updated. | 3 |
| P-8 | Quoting an empty line list produces `Quoted` with zero total and an empty immutable discount list; attempting to modify the returned list throws `UnsupportedOperationException`. | 4, 5 |
| P-9 | A test using a stream of 5 lines and batch size 2 observes batches of sizes 2, 2 and 1; an empty stream yields an empty batch list. | 5 |
| P-10 | The same `Stream` variable used by two terminal operations throws `IllegalStateException` in a test that demonstrates the single-use rule. | 5 |
| P-11 | Malformed JSON or a missing file produces `Rejected` with a non-empty message; the UTF-8 test reads a product name containing `é` without replacement characters. | 6, 9 |
| P-12 | Serializing a quote and reading it back yields equal records and ISO-8601 timestamp text in the JSON; the mapper is configured once and reused. | 2, 3, 9 |
| P-13 | The fixed `Clock` test produces the expected `2026-01-15T10:00:00Z` timestamp regardless of the machine's time zone or default locale. | 2, 11 |
| P-14 | Deleting the validation that rejects negative quantity makes at least one test fail, and restoring it makes the suite pass. | 6, 11 |

## Capstone brief — Account transfer service

### Context

A small financial backend exposes an account transfer operation to internal clients. Accounts hold balances with two
decimal places; clients retry requests when a response is lost; a downstream risk-check service may be slow or
unavailable. The service must keep balances correct under concurrent requests, use a bounded connection pool to
PostgreSQL, report its health, produce a bounded JFR recording and run as a non-root container. This brief supports
the full module; the HTTP layer may use the JDK's `com.sun.net.httpserver.HttpServer` or any lightweight HTTP library,
because lesson 9 covers the client side only.

### Functional requirements

1. The project builds with the Maven or Gradle wrapper on JDK 25 or later, uses JPMS or documents why it stays on the
   classpath, and produces an executable application artifact.
2. PostgreSQL schema: `accounts(id text primary key, balance numeric(19,2) not null check (balance >= 0),
   currency char(3) not null)` and `transfers(id text primary key, from_account text not null, to_account text not null,
   amount numeric(19,2) not null check (amount > 0), idempotency_key text not null unique, created_at timestamptz not
   null)`. Schema changes are applied by migrations on startup or by a documented command.
3. `POST /transfers` accepts JSON with `fromAccount`, `toAccount`, `amount` and requires an `Idempotency-Key` header.
   A successful transfer returns `201` with the transfer identifier and committed timestamp; replaying the same key
   and body returns the stored status and body without applying the transfer again; reusing the key with a different
   body returns `409`; a missing key returns `400`; validation failures return `422` with a consistent error body.
4. `GET /accounts/{id}` returns the account identifier, balance and currency, or `404` when absent.
5. The transfer executes debit and credit in one JDBC transaction with `PreparedStatement` parameters, a conditional
   debit that cannot drive a balance below zero, an explicit rollback on every failure path with the rollback failure
   attached as suppressed, and a bounded retry for SQLSTATE `40P01` (deadlock) and `40001` (serialization failure).
6. Before committing, the service calls the risk-check endpoint with `java.net.http.HttpClient`, a client connect
   timeout and a per-request timeout, and never holds a database connection open during that HTTP call. The chosen
   behaviour when the risk check times out or fails is documented and tested.
7. Database access uses HikariCP configured from environment variables; the pool's `maximumPoolSize`,
   `connectionTimeout` and `maxLifetime` are documented, and `leakDetectionThreshold` is enabled in the test
   profile. The number of active connections never exceeds `maximumPoolSize`.
8. Transfer requests run on virtual threads or a bounded platform-thread pool, with a `Semaphore` or pool limit that
   bounds concurrent database work. A `ScopedValue` carries the request identifier into log lines, or a
   `ThreadLocal` is used and removed in a `finally` block.
9. All JSON is configured once on a shared `ObjectMapper` with `JavaTimeModule` and no default typing; unknown
   fields and amount precision follow a documented policy. Changes to an account balance use `BigDecimal` and UTC
   timestamps.
10. An API key from an environment variable is required on `/transfers`; it is compared in constant time over a
    fixed-length digest. Secrets, authorization headers and request bodies containing account identifiers are not
    written to logs.
11. `/health/live` returns `200` while the process runs; `/health/ready` returns `200` only when the database
    connection and migration state are usable, and `503` otherwise.
12. JFR starts at process start with bounded `maxsize` and `maxage`, and a custom JFR event records each completed
    transfer with outcome and duration but no account identifier or secret. Structured logs include the request
    identifier, route, status and duration.
13. The application is packaged as a multi-stage container image with a non-root user, a read-only application
    directory where practical, `-XX:MaxRAMPercentage`, `-XX:+ExitOnOutOfMemoryError`, a heap-dump path on a restricted
    volume, and an optional ahead-of-time cache built from the same artifact. The image runs locally and answers the
    health endpoints.
14. Tests run against a real PostgreSQL instance through Testcontainers and a WireMock risk-check stub; no test relies
    on H2 for PostgreSQL behaviour. Concurrency tests use latches or barriers rather than sleeps for ordering.

### Constraints

- JDK 25 or later (JDK 27 where a feature such as JEP 517 or the preview API is demonstrated); Maven or Gradle
  wrapper committed; no Spring or other application framework.
- PostgreSQL only for the integration and acceptance tests; Docker is required for Testcontainers and the container
  criterion.
- Amounts are `BigDecimal` with scale 2, rounding `HALF_UP`; balances are stored as `numeric(19,2)`; timestamps are
  stored as `timestamptz` and handled as `OffsetDateTime` or `Instant` in UTC.
- The downstream risk check is the only outbound HTTP dependency; it is stubbed in tests.
- Secrets come from environment variables or a secret file and are never committed.
- Tests must complete offline except for downloaded build dependencies and Docker images; no public network call is
  required by the test suite.

### Acceptance criteria

Each criterion is observable from a terminal with the documented test command, an HTTP client, `psql` and `jfr`. The
learner documents the base URL, environment variables and test command in the project README.

| ID | Observable, testable criterion | Supporting lessons |
| --- | --- | --- |
| C-1 | From a clean checkout with Docker running, the documented build and test command completes with all tests passing; `mvn dependency:tree` or `gradlew dependencies` resolves one version per library and the wrapper is used. | 11 |
| C-2 | A direct SQL `INSERT` or `UPDATE` setting an account balance to `-0.01` fails with the check constraint; a transfer of `0` or a negative amount is rejected with `422`. | 2, 10 |
| C-3 | A successful transfer of `10.00` from account A to account B changes A by `-10.00` and B by `+10.00`, records one `transfers` row with a UTC timestamp, and leaves the sum of both balances unchanged. | 2, 10 |
| C-4 | When the destination account does not exist or the debit would make the balance negative, the transaction rolls back: both balances and the `transfers` row are unchanged and the response is a documented 4xx status. | 6, 10 |
| C-5 | With a balance that covers only one of two concurrent transfer requests, both requests are released together by a latch; exactly one succeeds and one fails, and the stored balance is never negative. | 8, 10, 11 |
| C-6 | Two concurrent transfers in opposite directions between A and B both either succeed or fail with a documented retryable status within the retry bound; after the test the sum of balances is unchanged and no transfer is recorded twice. | 8, 10 |
| C-7 | Sending the same `Idempotency-Key` and body twice returns the stored status and body on the second call and creates one `transfers` row and one balance change; the same key with a different amount returns `409`; omitting the key returns `400`. | 9, 10 |
| C-8 | A request body containing a SQL fragment in `fromAccount` or `toAccount` is treated as data: no additional rows are returned or modified and the response is `404` or `422`; no dynamic SQL string concatenation appears in the data-access code. | 10 |
| C-9 | A malformed JSON body, an amount with three decimal places according to the documented policy, an unknown field according to the documented policy and an invalid account identifier each produce `422` with the same error body shape. | 2, 3, 9 |
| C-10 | When WireMock delays the risk-check response beyond the configured request timeout, the transfer is not committed (or follows the documented fail-open or fail-closed rule), the response status is the documented one, and a concurrent query of HikariCP active connections while the stub is held never shows a connection held during the HTTP wait. | 8, 9, 10 |
| C-11 | A `/transfers` request without the API key or with a wrong key returns `401` and does not create a transfer; with the correct key it proceeds. Grepping the application log after the run finds neither the API key value nor the database password. | 6, 12 |
| C-12 | Stopping the PostgreSQL container makes `/health/ready` return `503` while `/health/live` still returns `200`; restarting PostgreSQL returns `/health/ready` to `200` without restarting the application. | 9, 10, 12 |
| C-13 | A test sends 200 concurrent requests through virtual threads behind a latch; every response is either a documented success or a documented bounded error, HikariCP active connections never exceed `maximumPoolSize`, and after the run active connections return to `0`. | 8, 10, 11 |
| C-14 | After a run with JFR enabled, the recording file exists, `jfr summary` succeeds, and `jfr print` shows the custom transfer event with outcome and duration and no account identifier; the recording's size does not exceed the configured `maxsize`. | 12 |
| C-15 | On JDK 27 or JDK 26, running the test JVM with `--illegal-final-field-mutation=deny` does not fail tests; if a library needs deep reflection on finals, the failure and the replacement are documented. (On JDK 25 the option is absent and this criterion is marked not applicable.) | 11 |
| C-16 | `docker build` succeeds from the documented context; `docker inspect` shows a non-root user and `docker exec` confirms the process user identifier is not `0`; the container answers `/health/live` with `200` and `/health/ready` according to database availability. | 12 |
| C-17 | Removing the ownership of the conditional debit check (`balance >= ?`) or the idempotency uniqueness constraint makes at least one integration test fail, and restoring it makes the suite pass. | 10, 11 |

## Out of scope for both briefs

- Frontend pages or mobile clients.
- Cloud deployment, Kubernetes manifests, ingress, service mesh and infrastructure as code.
- Multi-region replication, sharding, distributed consensus and cross-database transactions.
- OAuth 2.0, OpenID Connect, user registration and password login flows.
- Formal penetration testing, cryptographic protocol design and key-management service integration.
- Load testing beyond the concurrency cases named above and benchmark claims of any kind.
- A packaged starter repository or pre-written test harness.

## Change log

- 2026-12-22: Twelve lessons, `index.html`, `README.md` and `AUDIT.md` rebuilt to the documentation standard; this
  project document added with one practice brief and one capstone brief. Supporting practice, interview and style
  sheet files unchanged.
