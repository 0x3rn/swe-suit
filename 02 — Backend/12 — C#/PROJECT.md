# Project briefs — 12 Modern C#

This module has no starter code or test harness. The two briefs below define work that applies the lessons. Each acceptance criterion is observable: it can be checked by reading a file, running a command, or running a test. Lesson numbers refer to the files in `01 — Core Lessons`.

## 1. Practice brief: order import console tool

### Context

A billing team receives order exports as newline-delimited JSON (NDJSON) files, one order per line. The files contain valid orders, malformed lines, duplicate order identifiers and occasional negative or zero amounts. The team needs a small .NET console tool that validates an export, computes totals in base-10 currency, writes a summary file and reports rejected lines without failing the whole run. The tool runs as a single-file script during development and can also be built as a project.

### Functional requirements

1. Accept a file path argument, read the file asynchronously line by line with a `CancellationToken`, and write a summary JSON file next to the input file.
2. Parse each line with `System.Text.Json` using a source-generated `JsonSerializerContext` and camelCase property names. A line that is not valid JSON or fails domain validation is recorded with its one-based line number and a reason; processing continues with the next line.
3. Validate that an order has a non-empty identifier, at least one line item, positive quantities and a unit price of zero or more. Represent the outcome as a C# 15 union type with cases for a valid order and each rejection category; handle every case with a `switch` expression.
4. Store money as `decimal`, compute line totals as quantity multiplied by unit price, and round the order total to two decimal places with `MidpointRounding.AwayFromZero`. All timestamps are read as `DateTimeOffset` in UTC and written back in ISO 8601 format.
5. Reject duplicate order identifiers within one run. Report the number of imported orders, rejected lines and the grand total. Sort the summary by order identifier so repeated runs on the same input produce the same file bytes.
6. Provide a `--dry-run` option that validates and reports without writing the summary file.
7. Structure the code so the validation, totals and summary logic can be called from xUnit tests without the console entry point.

### Constraints

- Target .NET 10 Long-Term Support (LTS) or .NET 11; the language version must be C# 14 or C# 15 respectively. Code that uses union types requires .NET 11.
- Use only the .NET Base Class Library (BCL) in the tool; test packages are allowed in the test project.
- No web framework, database, network access or third-party JSON library.
- No `async void`, no `.Result`, no `.Wait()`, no `Thread.Sleep`, no `throw ex;`.
- Money calculations must not use `double` or `float`.
- The source must build with warnings treated as errors, including nullable-reference warnings.

### Acceptance criteria

| ID | Observable acceptance criterion | Lessons |
| --- | --- | --- |
| P-AC-1 | `dotnet build -warnaserror` succeeds with no warnings, or `dotnet run app.cs -- orders.ndjson` runs the file-based app on .NET 10 or later. | 1, 3 |
| P-AC-2 | For a test file containing two valid orders, one duplicate identifier, one malformed JSON line and one order with a negative quantity, stdout reports 2 imported, 3 rejected and lists each rejected line with its line number. | 2, 4, 9 |
| P-AC-3 | The summary file parses as JSON with camelCase keys, contains only the two valid order identifiers in sorted order, and contains totals of `0.30` for unit prices `0.10` and `0.20` where a `double` calculation would show binary rounding noise. | 2, 10 |
| P-AC-4 | Re-running the tool on the same input produces a byte-identical summary file. | 3, 5, 6 |
| P-AC-5 | A code search finds no `async void`, no `.Result`, no `.Wait()`, no `Thread.Sleep` and no `throw ex;` in application source. | 7, 9 |
| P-AC-6 | Passing a pre-cancelled `CancellationToken` to the import method ends with an `OperationCanceledException` or a cancelled result without writing the summary file. | 7, 9 |
| P-AC-7 | xUnit tests cover a valid order, each rejection case, decimal rounding of `0.30`, duplicate detection and stable sort; `dotnet test` passes. | 2, 6, 12 |
| P-AC-8 | A test verifies that adding an order with the same identifier twice invokes the duplicate check once per order and that the accepted order collection is enumerated only once. | 5, 6 |
| P-AC-9 | The union result type has a `switch` expression with an arm for every case and a `null` arm; removing one case arm produces a compiler warning. | 4, 9 |
| P-AC-10 | A `TimeProvider`-based expiry check, if implemented, is tested with `FakeTimeProvider` and completes without sleeping. | 2, 12 |

## 2. Capstone brief: order-processing worker with PostgreSQL persistence and signed webhooks

### Context

A service team needs an order-processing worker that ingests order events from a spool directory, persists them in PostgreSQL, calls an outbound webhook to notify a partner and exposes maintenance commands. The worker is a console application: it does not host HTTP endpoints. A separate Native AOT-compatible configuration validator checks the JSON configuration before deployment. The worker is containerized and tested against a real PostgreSQL container.

### Functional requirements

1. **Ingestion.** Watch or poll a spool directory for `*.ndjson` files. Read each file asynchronously as a stream. Move a processed file to `processed/` on success and to `failed/` with an error sidecar when the file cannot be read.
2. **Validation and deduplication.** Validate each event with the rules from the practice brief. Assign each event a unique event identifier and reject duplicates using the database unique constraint rather than relying only on an in-memory check.
3. **Persistence.** Store each accepted order and its line items in PostgreSQL through a single transaction using Npgsql parameterized commands, Dapper or EF Core. Do not build SQL with interpolation or concatenation. Store money as `numeric`/`decimal` and timestamps as UTC `DateTimeOffset` (provider type `timestamptz` in PostgreSQL).
4. **Concurrency.** Read files into a bounded `Channel<T>` and process events with a configurable number of consumers. Limit concurrent outbound webhook calls with `SemaphoreSlim`. Use a private `readonly Lock` or `Interlocked` for shared in-process counters. No shared `DbContext` across consumers: use one context per unit of work or `IDbContextFactory<TContext>`.
5. **Webhook delivery.** Send one webhook per accepted order through an `HttpClient` supplied by `IHttpClientFactory` or created with a `SocketsHttpHandler` that has a finite `PooledConnectionLifetime`. Sign the raw request body with HMAC-SHA256 over `timestamp + "." + rawBody` (or document the exact signed input), include the timestamp and event identifier in headers, and set finite connect and request timeouts. Retry only transient failures, only for requests that carry an idempotency key, and stop retrying when the caller's token is cancelled.
6. **Webhook verification helper.** Provide a library method that verifies an inbound signature over the raw bytes using `CryptographicOperations.FixedTimeEquals` and rejects timestamps outside a configured window. An xUnit test must show that a valid tag passes and that a one-byte body change fails.
7. **Maintenance commands.** Provide `expire-sessions` (delete expired sessions with one server-side `DELETE`, for example EF Core `ExecuteDeleteAsync`) and `mark-paid` (update matching orders with one server-side `UPDATE`) that print the affected row count.
8. **Configuration validator.** A separate small executable or mode reads `config.json` through a source-generated `JsonSerializerContext`, validates required fields and exits with a non-zero code and a clear message on invalid input. It must publish with Native AOT for `linux-x64` and run in a container without the .NET runtime installed.
9. **Shutdown and disposal.** On `SIGINT`/`Ctrl+C`, stop accepting new files, complete the channel writer, let in-flight items finish or cancel through the linked token, flush and dispose writers, complete the database transaction or roll back, and dispose the host and `HttpClient` resources.
10. **Operations.** Write structured log lines with event identifier, outcome and elapsed time without secrets or raw webhook bodies. Document one diagnostic procedure using `dotnet-counters`, `dotnet-trace`, `dotnet-gcdump` or `dotnet-dump`, and one command to publish a chiseled container image.

### Constraints

- Target .NET 10 LTS (C# 14) or .NET 11 (C# 15) consistently. EF Core 11 requires .NET 11; on .NET 10 LTS use EF Core 10. Record the chosen versions in the repository README.
- No ASP.NET Core or other web server framework. The worker is a console application.
- PostgreSQL is the only database. EF Core's in-memory provider must not be used for relational integration tests.
- Secrets come from environment variables or a secret store, never from committed files or log output.
- Containers run as a non-root user and use a pinned, supported base image tag without `latest`.
- No claim of benchmark results, image sizes or startup gains in the repository documentation unless measured in the same repository with commands included.
- App-owned classes must not declare finalizers; unmanaged handles, if any, are wrapped in `SafeHandle` or avoided.
- Large temporary buffers use `ArrayPool<T>` or stream directly rather than allocating a new array of 85,000 bytes or more per event.

### Acceptance criteria

| ID | Observable acceptance criterion | Lessons |
| --- | --- | --- |
| C-AC-1 | `dotnet build -warnaserror` and `dotnet test` pass on the chosen SDK. The configuration validator publishes with `dotnet publish -r linux-x64 -p:PublishAot=true` without trim or AOT warnings from application code. | 1, 6, 10, 12 |
| C-AC-2 | Importing a generated fixture of 10,000 events with 50 intentionally malformed lines and 100 duplicates reports the correct counts and line numbers. The database contains exactly one row per unique valid event identifier, enforced by a unique index. | 2, 5, 6, 9, 11 |
| C-AC-3 | A forced failure between the order insert and the line-item insert rolls back the whole order; no orphan order row remains. The same test fails if the transaction is removed. | 9, 11 |
| C-AC-4 | With 4 consumers and a bounded channel, instrumentation counters show the configured maximum concurrent webhook calls is never exceeded, and the sum of processed and rejected events equals the number of input lines. | 7, 8 |
| C-AC-5 | Cancellation during a slow webhook call ends the run without `OperationCanceledException` being logged as an unhandled server error; resources are disposed in reverse order (verified by a test double or disposal log). | 7, 9 |
| C-AC-6 | The signature test passes for a valid HMAC tag and fails when one body byte changes; a test verifies the comparison uses `CryptographicOperations.FixedTimeEquals` and not `==` or `SequenceEqual`. | 10, 12 |
| C-AC-7 | A webhook that returns HTTP 503 once and then HTTP 200 is retried only when an idempotency key is present; a non-idempotent request is not retried. The HTTP handler is not created per request; a test verifies the same handler or client is reused across calls. | 10, 11 |
| C-AC-8 | `expire-sessions` deletes only rows with `expires_at` before the injected current time and prints the affected count. A test with `FakeTimeProvider` confirms the boundary: a session expiring exactly at the current instant follows the documented inclusive or exclusive rule. No tracked entity is relied on for updated state after a bulk command. | 2, 11, 12 |
| C-AC-9 | The integration test suite starts PostgreSQL with Testcontainers, applies migrations or schema creation, runs the repository and transaction tests, and disposes the container. No integration test uses an in-memory relational provider. | 11, 12 |
| C-AC-10 | Projection queries select only the columns needed for the response model, verified by a SQL log or query-count assertion showing no query per order in a 50-order read. | 6, 11 |
| C-AC-11 | `dotnet publish --os linux --arch x64 /t:PublishContainer` produces an image that starts as a non-root user (`docker inspect` shows a non-root user), has no shell in the chiseled variant, processes one fixture file against a PostgreSQL container on the same network, and exits cleanly on stop. | 12 |
| C-AC-12 | The AOT configuration validator runs from a runtime-dependencies chiseled image without a .NET runtime: valid `config.json` exits 0 and prints the normalized port and base URL; invalid JSON exits non-zero with a message. | 1, 6, 10, 12 |
| C-AC-13 | A repository check finds no `async void`, no `.Result`, no `.Wait()`, no `throw ex;`, no finalizers on application classes, and no secret values in logs or committed configuration. | 7, 9, 12 |
| C-AC-14 | The README documents one diagnostic run with `dotnet-counters` or `dotnet-trace` and one `docker` command for the published image, with the observed output or a statement that it was not run. | 1, 12 |
