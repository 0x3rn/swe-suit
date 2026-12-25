# Audit — 12 Modern C#

Audit date: 2026-12-18
Final documentation checks and validation: 2026-12-23
Auditor: agent-led documentation rebuild; no independent human review
Scope: the twelve core lessons, `index.html`, `README.md`, `AUDIT.md` and `PROJECT.md` in this module directory
Standard: `_PLATFORM/CONTENT_STANDARD.md`
Out of scope: `_PLATFORM`, `_PLATFORM/app`, the platform content index build and application tests, `02 — Practice & Challenges`, `03 — Interview Prep`, `01 — Core Lessons/csharp-styles.css`, and every other module

This audit records what changed, which claims were checked against official documentation, what was verified by running checks, and what remains unverified. It does not claim complete coverage of C# or .NET.

## 1. Files reviewed and changed

| File | State | Notes |
| --- | --- | --- |
| `index.html` | Rewritten | Existing head, inline styles, style-sheet link, top-bar links and lesson URLs preserved. Added purpose, prerequisites, outcomes, lesson table, supporting assets, coverage notes, out-of-scope list and links to `README.md`, `AUDIT.md` and `PROJECT.md`. Corrected release framing and removed unmeasured claims. |
| `01 — Core Lessons/1. whatIsModernCsharpDotnetClrJitNativeAotAndFileApps.html` | Rewritten | Head, top bar, hero shell, demonstration markup, IDs, script and footer preserved. |
| `01 — Core Lessons/2. typesValueVsReferenceNullableRefsDecimalAndTimeProvider.html` | Rewritten | Demonstration markup, IDs, script and footer preserved; demonstration explanation corrected to describe the integer-cents model and its two-digit limit. |
| `01 — Core Lessons/3. recordsPrimaryConstructorsFieldKeywordAndNullAssignment.html` | Rewritten | Demonstration markup, IDs, script and footer preserved. |
| `01 — Core Lessons/4. unionTypesClosedHierarchiesPatternMatchingAndExtensions.html` | Rewritten | Demonstration markup, IDs, script and footer preserved. |
| `01 — Core Lessons/5. collectionsCollectionExpressionsSpanMemoryAndZeroAlloc.html` | Rewritten | Demonstration markup, IDs, script and footer preserved; the fixed per-substring figure in the prose is labelled as an illustrative assumption. |
| `01 — Core Lessons/6. linqDeferredExecutionDelegatesEventsAndSourceGenerators.html` | Rewritten | Demonstration markup, IDs, script and footer preserved; added the loop-variable closure demonstration. |
| `01 — Core Lessons/7. asyncAwaitTaskValueTaskRuntimeAsyncAndCancellation.html` | Rewritten | Demonstration markup, IDs, script and footer preserved; corrected Runtime Async to opt-in. |
| `01 — Core Lessons/8. concurrencyLockTypeChannelsConcurrentCollectionsAndThreads.html` | Rewritten | Demonstration markup, IDs, script and footer preserved. |
| `01 — Core Lessons/9. exceptionsResultPatternsIDisposableAndResourceSafety.html` | Rewritten | Demonstration markup, IDs, script and footer preserved. |
| `01 — Core Lessons/10. ioStreamsSystemTextJsonSourceGenAndHttpClientFactory.html` | Rewritten | Demonstration markup, IDs, script and footer preserved; corrected AOT and performance claims in prose. |
| `01 — Core Lessons/11. databaseAccessAdoNetDapperEfCoreAndTransactions.html` | Rewritten | Demonstration markup, IDs, script and footer preserved; added EF Core 11 version requirement and removed unmeasured latency claims from prose. |
| `01 — Core Lessons/12. testingXunitNSubstituteSecurityCryptoAndDotnetOps.html` | Rewritten | Demonstration markup, IDs, script and footer preserved; corrected GC, container and image claims in prose. |
| `README.md` | Rewritten | Contents, usage, documentation sources with versions, URLs and dates, coverage matrix, known gaps with decisions, verification and not-verified sections. |
| `AUDIT.md` | Rewritten | This file. |
| `PROJECT.md` | Added | Practice brief and capstone brief with context, functional requirements, constraints and observable acceptance criteria mapped to lessons. |
| `01 — Core Lessons/csharp-styles.css` | Unchanged | Shared style sheet. |
| `02 — Practice & Challenges/interactive-csharp-challenges.html` | Unchanged | Existing supporting material; not standards-compliant and not verified for claims. |
| `03 — Interview Prep/1. CSharpBasic.js` | Unchanged | Existing 100 questions and answers; not standards-compliant. |
| `03 — Interview Prep/2. CSharpAdvanced.js` | Unchanged | Existing 100 questions and answers; not standards-compliant. |

No write operation was issued outside the module directory. Temporary verification files were created under the operating system temporary directory and removed after the checks.

## 2. Claims checked and corrected

The table names the inaccurate, imprecise or unverified statement from the earlier material and the correction now in place. Scripts were preserved without edits, so a few informal strings remain inside script output; each surrounding lesson paragraph now states that the panel is an illustrative model and that its figures are assumptions, not measurements.

| Lesson | Verified area | Correction |
| --- | --- | --- |
| 1 | Runtime, releases and compilation | The earlier framing listed .NET 8 as a current LTS release alongside .NET 10 and .NET 11. .NET 8 and .NET 9 reached end of support on 2026-11-10; .NET 10 LTS ends 2028-11-14 and .NET 11 is a Standard Term Support release ending 2028-11-14. Removed unmeasured claims such as "faster than Go/Java", "~15 ms startup", "~10 MB", "100% deterministic" and "100% Native AOT" from the prose and module documents; replaced them with the documented behavior and limits of Native AOT. Corrected .NET 11 Runtime Async from an assumed default to an opt-in project property. Clarified that file-based apps publish with Native AOT by default unless disabled and that `dotnet project convert` creates a project. |
| 2 | Type system, money and time | Corrected the implication that nullable reference types provide runtime null protection: they are compiler annotations and warnings only. Stated that boxing copies a value into an object and requires an explicit unboxing cast; that `string` is immutable and concatenation in a loop allocates; that `decimal` is base-10 with a 28–29 digit range but still rounds to two places for currency; and that `DateTime` carries no offset while `DateTimeOffset` does. Explained the demonstration as an integer-cents model that truncates beyond two decimal places, not a model of `decimal` generally. |
| 3 | Records and C# 14 features | Corrected the description of `record` equality: generated value equality compares the runtime type and members, `with` copies all fields and is shallow, and reference-type members remain shared. Clarified that a positional `record struct` is a value type, that primary constructor parameters are captured only when used, that the `field` keyword emits a backing field and still allows custom validation, and that null-conditional assignment evaluates the right-hand side only when the receiver is non-null and does not support `++` or `--`. |
| 4 | Unions, closed hierarchies and extensions | Corrected the uncritical union claim: the generated `public union` is a struct over `object?` that boxes value-type cases, its `default` value has a null `Value`, and exhaustive switches need a `null` arm; a custom union can avoid boxing. Stated that a `closed` type is implicitly abstract with direct descendants only in the same assembly, and that the restriction is not transitive. Corrected extension indexer scope: C# 15 extension indexers apply to extension member receivers and are not used for arrays or strings and are not allowed in expression trees. Added labeled `break`/`continue` and C# 15 collection-expression arguments. |
| 5 | Collections, spans and pooling | The earlier prose treated `Span<T>` as a general heap-free replacement and repeated a fixed "48 bytes per substring" figure without a source. Clarified that `Span<T>` and `ReadOnlySpan<T>` are reference structs limited to the stack, cannot be boxed, stored in heap fields, used across `await`, or returned from an iterator; that `stackalloc` is bounded and should use a threshold; that `ArrayPool<T>.Rent` must be returned in `finally` and may return a larger array; and that `FrozenDictionary` optimizes read-heavy lookup rather than every dictionary workload. Labeled the 48-byte figure as an illustrative panel assumption. Added the `List<T>` modification-during-enumeration failure mode. |
| 6 | LINQ, closures and source generators | Corrected the view that LINQ chains execute where they are written: sequence operators are deferred and each enumeration runs the chain again, so a query with side effects or a database source runs twice unless materialized. Corrected `IQueryable<T>` versus `IEnumerable<T>`: casting to `IEnumerable<T>` before filtering moves the filter into application memory after the full result is loaded. Added a closure demonstration showing a `for` loop variable captured as one shared variable (output `3,3,3`) and the per-iteration local copy (output `0,1,2`). Clarified that source generators run at compile time, that `[GeneratedRegex]` methods must be `partial`, and that reflection remains necessary for some runtime-discovered scenarios with trimming costs. |
| 7 | Asynchronous programming | Corrected the implication that `async`/`await` creates a thread: an async method runs on the caller's thread until an incomplete await and then schedules a continuation; threads are not created by the keyword pair. Explained that `.Result`/`.Wait()` deadlocks only when a synchronization context is present, while in ASP.NET Core the same blocking causes thread-pool starvation. Stated that `Task.WhenAll` throws only the first exception on await, that `async void` exceptions crash the process, that an unobserved task can fault silently, and that `ValueTask<T>` must be consumed once because a pooled `IValueTaskSource<T>` can be recycled after the first await (use `AsTask()` for multiple consumers). Corrected .NET 11 Runtime Async to opt-in via `<Features>runtime-async=on</Features>` for `net11.0` projects, with `<UseRuntimeAsync>false</UseRuntimeAsync>` as opt-out and the old environment variables removed. |
| 8 | Concurrency primitives | Corrected the claim that `ConcurrentDictionary.GetOrAdd` runs its value factory once: concurrent callers can execute the factory more than once and discard a result, so `Lazy<T>` is needed when construction must happen once. Stated that `System.Threading.Lock` (C# 13) is synchronous and the compiler rejects `await` inside its `lock` statement, that `SemaphoreSlim.Release` must run in `finally`, that a bounded `Channel<T>` applies backpressure and its writer must be completed, and that `PeriodicTimer` does not overlap iterations but a slow body delays the next tick. Noted that `Interlocked` only makes single-location operations atomic. |
| 9 | Exceptions and disposal | Corrected the description of exception filters: `when` runs during the search for a handler before that frame unwinds, and a filter that throws is treated as false while its exception is discarded. Stated that `throw;` preserves the stack trace while `throw ex;` replaces it, that `finally` throwing replaces the exception in flight, that `using` declarations dispose in reverse order, and that `IAsyncDisposable` uses `DisposeAsync` returning `ValueTask`. Corrected the result-type claim: expected domain outcomes can be modeled with a C# 15 union, but every generated-union switch still needs a `null` arm and validation guards for programmer errors remain exceptions. |
| 10 | I/O, JSON and HttpClient | Removed the prose claim that source-generated JSON is unconditionally AOT-compatible: it is AOT-compatible for types declared to the generated `JsonSerializerContext`, while runtime-discovered or unsupported polymorphism needs configuration or a documented fallback. Explained that creating and disposing `HttpClient` per request can leave sockets in `TIME_WAIT` and exhaust ephemeral ports; that a static client with the default handler does not rotate connections on DNS changes; that `SocketsHttpHandler.PooledConnectionLifetime` or `IHttpClientFactory` addresses this; that the default `HttpClient.Timeout` is 100 seconds; that HTTP error statuses do not throw unless `EnsureSuccessStatusCode` is called; and that path canonicalization does not by itself stop symbolic links or time-of-check races. |
| 11 | ADO.NET, Dapper, EF Core | Corrected the implication that EF Core's compiled queries or `AsNoTracking` solve all query overhead and added the EF Core 11 requirement: EF Core 11 requires .NET 11, while .NET 10 LTS uses EF Core 10. Stated that `DbContext` is not thread-safe and must not be shared across parallel tasks, that `AsNoTracking` entities do not persist changes, that `ExecuteUpdateAsync`/`ExecuteDeleteAsync` bypass the change tracker, that `AsEnumerable` can defeat server-side filtering, and that Dapper commands must receive the same connection and transaction to participate in a transaction. Removed the unmeasured "~20 ms Native AOT startup" claim from prose and labelled the panel text as illustrative. |
| 12 | Testing, cryptography, GC and operations | Corrected GC statements: DATAS was opt-in in .NET 8 and is enabled by default from .NET 9; objects of 85,000 bytes or more go to the Large Object Heap and are collected with generation 2; finalizable objects survive an extra collection, are promoted, and run on a single finalizer thread; `GC.SuppressFinalize` is required after deterministic disposal. Corrected the container description: chiseled images are small Ubuntu-based images without a package manager or shell and run as non-root, not a synonym for every distroless image; a Native AOT image needs runtime-dependencies base images and a matching runtime identifier. Stated that Testcontainers with the real database engine is required for relational tests instead of EF Core's in-memory provider, that `FixedTimeEquals` is needed for tag verification, and that AES-GCM nonces must never be reused with the same key. Removed the unmeasured "~20 ms" startup and image-size implications from prose; the preserved panel text is labelled illustrative. |

## 3. Verification performed

### 3.1 Validator

Command run from the project root:

```text
node apply-lessons.mjs --track backend --module "12 — C#" --no-build --no-report
```

Result:

```text
PASS 02 — Backend / 12 — C# — 12 lesson(s), 0 error(s), 0 warning(s)
```

The validator was not run with `--force`.

### 3.2 Structural and content checks

A temporary Node.js check, run from the module directory and removed afterwards, verified:

- 12 lesson files, each with exactly one `<h1>`, a `Scope:` paragraph immediately after it, at least four numbered `<h2>` sections, 8 review questions in an `<ol>`, and the exact bare headings `Failure modes and edge cases`, `References` and `Review questions`;
- 9 `<h2>` sections in lessons 1, 2 and 6, and 8 in the remaining lessons, all numbered;
- 123 reference anchors across the twelve lessons, 114 unique `https` URLs, each anchor with `target="_blank"` and `rel="noopener noreferrer"`;
- no duplicate element identifiers in any lesson;
- every `getElementById` target referenced by an inline script exists;
- every local `href` and `src` in the lessons and in `index.html` resolves to an existing file, including `README.md`, `AUDIT.md` and `PROJECT.md`;
- all in-page `#` links in `index.html` resolve to an existing identifier;
- every lesson keeps `<link rel="stylesheet" href="csharp-styles.css" />`; `index.html` keeps its existing style-sheet link;
- the lesson footers chain previous and next links through lessons 1 to 12, with lesson 12 pointing to the practice arcade;
- `index.html` links every lesson file and the supporting assets.

Prohibited-language scan over visible lesson prose (markup, `<pre>`, `<code>`, `<script>` and `<style>` stripped): 0 exclamation marks, 0 "let's" occurrences, 0 marketing terms from the validator list, 0 second-person pronouns outside review questions, and no coverage-completeness claim.

### 3.3 Inline scripts and demonstration smoke test

- All 12 inline lesson scripts were extracted and checked with `node --check`: 12 of 12 parse.
- Each script was executed in a minimal Node.js document stub that supplies the IDs found in its HTML, reads each `<select>` default option and each `<input>` default value, records registered listeners and triggers button click handlers. All 12 scripts executed without throwing and each output element received non-empty text.
- This is a logic smoke test only; it does not exercise browser layout, CSS, keyboard focus or real user interaction.

### 3.4 External reference links

All 114 unique `https` URLs in the lesson reference sections were requested with Node.js `fetch` following redirects, using a browser user agent. Microsoft Learn throttled some concurrent requests; those URLs were retried sequentially with a longer timeout and returned HTTP 200. Six URLs returned HTTP 404 and were replaced:

| Dead URL | Replacement | Status after fix |
| --- | --- | --- |
| `https://learn.microsoft.com/en-us/dotnet/framework/data/adonet/ado-net-technologies` | `https://learn.microsoft.com/en-us/dotnet/framework/data/adonet/` | 200 |
| `https://learn.microsoft.com/en-us/ef/core/querying/related-data/exploring` | `https://learn.microsoft.com/en-us/ef/core/querying/related-data/` | 200 |
| `https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/statements/stackalloc` | `https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/operators/stackalloc` | 200 |
| `https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/functional/delegates-and-lambdas` | `https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/operators/lambda-expressions` | 200 |
| `https://learn.microsoft.com/en-us/dotnet/standard/garbage-collection/finalizers` | `https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/finalizers` | 200 |
| `https://learn.microsoft.com/en-us/dotnet/csharp/asynchronous-programming/avoid-mixed-async-blocking` | `https://learn.microsoft.com/en-us/archive/msdn-magazine/2013/march/async-await-best-practices-in-asynchronous-programming` | 200 |

Result after replacement: all 114 unique URLs returned HTTP 200 on 2026-12-23. The check verifies reachability only, not the current text of each page.

### 3.5 Supporting material

Counted directly from the files, which were not modified:

- `02 — Practice & Challenges/interactive-csharp-challenges.html`: 26,357 bytes, existing quiz and generator content; not rewritten or standards-checked.
- `03 — Interview Prep/1. CSharpBasic.js`: 100 `question` fields.
- `03 — Interview Prep/2. CSharpAdvanced.js`: 100 `question` fields.

### 3.6 Documentation check

- `README.md` lists sources with versions or scope, URLs and the check date, a coverage matrix from documentation areas to lessons, known gaps with decisions, verification performed and not-verified items.
- `AUDIT.md` is this file.
- `PROJECT.md` contains one practice brief and one capstone brief, each with context, functional requirements, constraints and observable acceptance criteria mapped to lessons.
- No module document claims coverage completeness or uses a coverage percentage.

## 4. Commands used

The verification scripts were inline Node.js scripts run from the module directory and removed after execution. No harness file was left in the project or module. The essential commands were:

```text
node apply-lessons.mjs --track backend --module "12 — C#" --no-build --no-report
node --check <extracted-script.js>
node -e "<structural, link, identifier, script and DOM-stub checks>"
node -e "<fetch each unique reference URL>"
```

The link check was run on 2026-12-23. Structural, script and documentation checks were run after the final content edits, followed by a final validator run. The validator result above is from that final run.

## 5. Not verified

The following items are explicitly unverified and should not be inferred from the checks above.

| Item | Why it is unverified | What would verify it |
| --- | --- | --- |
| Compilation and execution of the C# code samples | No .NET SDK was installed on the authoring host, so `dotnet build`, `dotnet run`, `dotnet test`, `dotnet publish` and the sample programs were not run. | Install the .NET 10 LTS and .NET 11 SDKs, compile each complete sample and compare actual output with the stated output or effect. |
| C# 15 union types, closed hierarchies and extension indexers on a live compiler | These features require a .NET 11 SDK with C# 15 support; the syntax and semantics were checked against Microsoft Learn documentation only. | Compile the lesson 4, 7 and 9 union and extension samples with the current .NET 11 SDK and confirm diagnostics, boxing behavior and exhaustiveness warnings. |
| Runtime Async behavior and project property behavior | The opt-in property, opt-out property and environment-variable removal were checked against the .NET 11 runtime release notes, not by building a `net11.0` project. | Create a `net11.0` project with and without `<Features>runtime-async=on</Features>` and inspect stack traces and build output. |
| SQL, Dapper, EF Core, Npgsql and transaction samples | No PostgreSQL server or container runtime was started. The SQL and C# database samples were checked against documentation, not executed. | Run the samples and the Testcontainers integration tests against PostgreSQL and record actual plans, affected row counts and rollback behavior. |
| Testcontainers, Docker publishing, chiseled images and Native AOT image commands | No Docker daemon or container runtime was used and no image was built. Base-image tags and commands were checked against Microsoft Learn documentation. | Run `dotnet publish /t:PublishContainer` and the Native AOT publish command on Linux, inspect the resulting images and run them against a PostgreSQL container. |
| Diagnostic tool commands (`dotnet-counters`, `dotnet-trace`, `dotnet-dump`, `dotnet-gcdump`) | The tools were not installed or run against a live process. | Install the global tools, run them against a sample service and record counter, trace or dump output. |
| Browser rendering and interaction | No browser automation driver was available. The script smoke test uses a minimal document stub and does not render HTML or CSS. | Open `index.html` and every lesson in current Chromium, Firefox and WebKit; check layout, responsive tables, focus states and each interactive panel. |
| W3C HTML conformance | The checks use custom regular expressions and identifier/link checks, not the Nu HTML Checker. | Run the Nu HTML Checker against `index.html` and all twelve lessons. |
| Reference page content at audit time | Only HTTP status was checked; pages were not re-read in full on the audit date. | Re-read each cited section; Microsoft Learn pages and API views change over time. |
| Numbers and claims inside preserved script output | Scripts were intentionally left unchanged, so strings such as latency examples, the per-substring figure and "gold standard" wording remain in panel output. The surrounding prose labels panels as illustrative models. | Editing the script strings in a separate change, followed by re-running the demonstration smoke test. |
| Practice arcade and interview banks | These files were deliberately not rewritten and were not checked for factual accuracy or voice. | A separate documentation-standard pass over those files. |
| Platform content index build and application checks | The task used `--no-build` and prohibited reading or running `_PLATFORM/app`. | Run the platform build and verification after the module is accepted, and confirm lesson discovery and titles. |
| Independent human review | A single agent performed the rewrite and checks. | A second reviewer reads each lesson against the standard and the cited sources. |

## 6. Known limitations and decisions

- **Preserved demonstrations.** The inline scripts and demonstration text remain unchanged. They are static models or formula-based estimators; none executes .NET code, connects to a database, sends network requests or measures performance. The prose around each panel states this limitation and labels any figures as illustrative assumptions.
- **Practice and interview assets are not standards-compliant.** They retain the earlier informal voice and simplified claims. The index and README state this explicitly and the audit records it as a known gap.
- **No runnable capstone.** No `04 — Runnable Capstone` directory exists in this module. `PROJECT.md` supplies practice and capstone briefs with acceptance criteria; a starter project and automated test harness are not included.
- **C# 13 coverage is selective.** C# 13 is represented mainly by `System.Threading.Lock` and related runtime behavior. The module does not enumerate every language feature of C# 12 through C# 15; it covers the features named in each lesson scope and the coverage matrix.
- **Version baseline.** .NET 10 LTS (C# 14) is the supported LTS baseline and .NET 11 (C# 15) is the current Standard Term Support release on the check date. .NET 8 and .NET 9 are out of support since 2026-11-10 and are referenced only for legacy context.
- **No benchmarks.** No performance, startup-time, allocation, image-size or throughput measurement was performed. Claims in the prose are limited to documented behavior and algorithmic properties; vendor documentation remains the authority for provider-specific performance.
- **Provider examples are not universal.** Npgsql, SQL Server, SQLite, Dapper and EF Core behavior is attributed to the named provider or library; the lessons do not generalize provider error codes or configuration defaults to all databases.

## 7. Sign-off

The twelve lessons, `index.html`, `README.md`, `AUDIT.md` and `PROJECT.md` meet the structural and voice requirements of `_PLATFORM/CONTENT_STANDARD.md` as measured by the validator and the checks in sections 3.1 to 3.4. The validator reports 0 errors and 0 warnings for this module. Code compilation, live services, containers, browser rendering and reference page content remain unverified as listed in section 5. The supporting practice and interview assets were not brought to the standard.
