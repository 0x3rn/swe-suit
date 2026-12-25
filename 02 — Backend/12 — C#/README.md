# 12 — Modern C#

A twelve-lesson module on modern C# as a backend language and on the parts of the .NET runtime and Base Class Library (BCL) that backend services use. The lessons were rebuilt in December 2026 to the documentation standard in `_PLATFORM/CONTENT_STANDARD.md`. Coverage is scoped to the module title and to the sources listed below; it is not a claim of complete coverage of C# or .NET.

## Contents

| Path | Purpose |
| --- | --- |
| `index.html` | Module overview: purpose, prerequisites, learning outcomes, lesson table, supporting assets, coverage notes and out-of-scope list. |
| `01 — Core Lessons/1. whatIsModernCsharpDotnetClrJitNativeAotAndFileApps.html` | .NET platform and releases, Common Language Runtime (CLR), Intermediate Language (IL), Just-In-Time (JIT) compilation, garbage collection (GC) generations, Native Ahead-Of-Time (AOT) compilation, file-based apps. |
| `01 — Core Lessons/2. typesValueVsReferenceNullableRefsDecimalAndTimeProvider.html` | Value and reference types, struct copies, boxing, `string` immutability, nullable reference types, `decimal` versus `double`, `DateTimeOffset` and `TimeProvider`. |
| `01 — Core Lessons/3. recordsPrimaryConstructorsFieldKeywordAndNullAssignment.html` | Record and record struct equality, `with` copies, primary constructors, the C# 14 `field` keyword and null-conditional assignment. |
| `01 — Core Lessons/4. unionTypesClosedHierarchiesPatternMatchingAndExtensions.html` | C# 15 union types, closed hierarchies, pattern matching, labeled `break`/`continue`, extension members and extension indexers. |
| `01 — Core Lessons/5. collectionsCollectionExpressionsSpanMemoryAndZeroAlloc.html` | Collection selection, `FrozenDictionary`, collection expressions, `Span<T>` and `Memory<T>` lifetime rules, `stackalloc`, `ArrayPool<T>`. |
| `01 — Core Lessons/6. linqDeferredExecutionDelegatesEventsAndSourceGenerators.html` | Language-Integrated Query (LINQ) deferred execution and multiple enumeration, `IQueryable<T>` versus `IEnumerable<T>`, delegates and events, closures, source generators. |
| `01 — Core Lessons/7. asyncAwaitTaskValueTaskRuntimeAsyncAndCancellation.html` | `async`/`await` execution model, `Task` versus `ValueTask<T>`, `IAsyncEnumerable<T>`, cancellation, `Task.WhenAll` and `Task.WhenEach`, .NET 11 Runtime Async. |
| `01 — Core Lessons/8. concurrencyLockTypeChannelsConcurrentCollectionsAndThreads.html` | Threads, race conditions, `System.Threading.Lock`, `Interlocked`, `SemaphoreSlim`, `ConcurrentDictionary`, `Channel<T>`, `PeriodicTimer`. |
| `01 — Core Lessons/9. exceptionsResultPatternsIDisposableAndResourceSafety.html` | Exceptions, filters, `throw;` versus `throw ex;`, `ExceptionDispatchInfo`, `IDisposable`, `IAsyncDisposable`, `using` and `await using`, finalizers, result types with C# 15 unions. |
| `01 — Core Lessons/10. ioStreamsSystemTextJsonSourceGenAndHttpClientFactory.html` | Streams and asynchronous file input/output, path traversal defense, `System.Text.Json` source generation, `HttpClient` lifetime and `IHttpClientFactory`. |
| `01 — Core Lessons/11. databaseAccessAdoNetDapperEfCoreAndTransactions.html` | ADO.NET, Dapper, Entity Framework Core (EF Core), parameterized SQL, change tracking, N+1 queries, bulk operations, transactions and isolation. |
| `01 — Core Lessons/12. testingXunitNSubstituteSecurityCryptoAndDotnetOps.html` | xUnit, `FakeTimeProvider`, Testcontainers, cryptography primitives, GC generations and finalizers, DATAS, diagnostic tools, container publishing and Native AOT images. |
| `01 — Core Lessons/csharp-styles.css` | Shared style sheet. Unchanged during the rewrite. |
| `02 — Practice & Challenges/interactive-csharp-challenges.html` | Existing browser quiz, bug hunt and code generator. Not rewritten. |
| `03 — Interview Prep/1. CSharpBasic.js` | Existing 100 interview questions and answers (Q1–Q100). Not rewritten. |
| `03 — Interview Prep/2. CSharpAdvanced.js` | Existing 100 interview questions and answers (Q101–Q200). Not rewritten. |
| `PROJECT.md` | Practice brief and capstone brief with observable acceptance criteria mapped to lessons. |
| `AUDIT.md` | Audit record, corrections, verification performed, unverified items and known limitations. |

## How to use the module

Open `index.html` in a browser. No build step, server, database or network connection is required to read the lessons. Each lesson loads the shared style sheet from `01 — Core Lessons/csharp-styles.css`, so files should remain in their module-relative locations. The interactive panels are illustrative browser models; they do not execute .NET code, connect to a database or measure performance.

A workable sequence is to read a lesson, run its panel, answer the review questions without notes, then compile and run the code samples with the .NET 10 Long-Term Support (LTS) or .NET 11 Software Development Kit (SDK). Compiling is necessary to see the stated outputs on a particular operating system and SDK patch; the authoring host had no .NET SDK. The interview banks are revision material, and `PROJECT.md` contains two exercises for applying the module.

## Documentation-standard rebuild

All twelve lessons and `index.html` were rewritten to the structure required by `_PLATFORM/CONTENT_STANDARD.md`: one sentence-case `<h1>`, a `Scope:` paragraph, numbered `<h2>` sections with `1.1`-style subsections, definitions before details, tables, complete code samples with stated output or effect, a `Failure modes and edge cases` section, references and 8 review questions. Lesson bodies use neutral third-person prose; the reader is addressed only in review questions.

The style sheet link, `<head>` metadata, top-bar and hero structure, demonstration markup, element identifiers, option values, inline scripts, footer navigation and file names were preserved. Only copy, headings, tables, code samples and reference entries were rewritten. The inline scripts were not edited, so their output strings still use the earlier informal voice and contain simplified claims; the prose around each panel states that the panel is a static illustrative model and that any figures in it are assumptions, not measurements.

The following files were **not** rewritten and are not claimed to meet the documentation standard:

- `02 — Practice & Challenges/interactive-csharp-challenges.html`
- `03 — Interview Prep/1. CSharpBasic.js`
- `03 — Interview Prep/2. CSharpAdvanced.js`
- `01 — Core Lessons/csharp-styles.css`

The supporting practice and interview files use the earlier voice and contain simplified or unmeasured claims (for example, fixed allocation estimates in the practice material and informal "gold standard" phrasing in answers). `AUDIT.md` records this as a known gap.

## Documentation checked

Sources were checked on 2026-12-23. Release and support facts refer to the state of the official release and support pages on that date. Versions named in the lessons are C# 12 (.NET 8), C# 13 (.NET 9), C# 14 (.NET 10 LTS) and C# 15 (.NET 11). .NET 8 and .NET 9 reached end of support on 2026-11-10; .NET 10 LTS is supported until 2028-11-14 and .NET 11 (Standard Term Support) until 2028-11-14.

| Source | Version or scope | URL | Checked |
| --- | --- | --- | --- |
| .NET support policy | .NET 8, 9, 10, 11 release and end-of-support dates | https://dotnet.microsoft.com/en-us/platform/support/policy/dotnet-core | 2026-12-23 |
| .NET documentation hub | Platform overview, runtime, libraries | https://learn.microsoft.com/en-us/dotnet/ | 2026-12-23 |
| C# documentation hub | Language reference and guides | https://learn.microsoft.com/en-us/dotnet/csharp/ | 2026-12-23 |
| Managed execution process | Compilation, IL, JIT, assemblies | https://learn.microsoft.com/en-us/dotnet/standard/managed-execution-process | 2026-12-23 |
| Native AOT deployment | Limitations, publishing, reflection and trimming | https://learn.microsoft.com/en-us/dotnet/core/deploying/native-aot/ | 2026-12-23 |
| File-based apps | `dotnet run app.cs`, directives, Native AOT default | https://learn.microsoft.com/en-us/dotnet/core/sdk/file-based-apps | 2026-12-23 |
| What's new in C# 12, 14, 15 | Feature sets per language version | https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-15 | 2026-12-23 |
| C# 14 feature notes | Extension members, `field` keyword, null-conditional assignment | https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-14 | 2026-12-23 |
| C# 15 feature notes | Union types, closed hierarchies, extension indexers, collection-expression arguments, labeled jump statements | https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-15 | 2026-12-23 |
| .NET 10 overview | LTS release scope | https://learn.microsoft.com/en-us/dotnet/core/whats-new/dotnet-10/overview | 2026-12-23 |
| .NET 11 overview and libraries | Current release scope, library additions | https://learn.microsoft.com/en-us/dotnet/core/whats-new/dotnet-11/overview | 2026-12-23 |
| .NET 11 runtime release notes | Runtime Async opt-in, runtime changes | https://learn.microsoft.com/en-us/dotnet/core/whats-new/dotnet-11/runtime | 2026-12-23 |
| .NET 11 libraries release notes | JSON, collections and runtime library changes | https://learn.microsoft.com/en-us/dotnet/core/whats-new/dotnet-11/libraries | 2026-12-23 |
| C# type system and built-in types | Value and reference types, structs, records, unions | https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/builtin-types/value-types | 2026-12-23 |
| Nullable reference types | Compiler annotations and warnings | https://learn.microsoft.com/en-us/dotnet/csharp/nullable-references | 2026-12-23 |
| Records, structs, union types, `closed`, `extension` | Language reference pages | https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/builtin-types/record | 2026-12-23 |
| Collection expressions and patterns | Collection expression syntax, pattern matching, switch expressions | https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/operators/collection-expressions | 2026-12-23 |
| Memory and spans | `Span<T>`, `Memory<T>` usage guidelines | https://learn.microsoft.com/en-us/dotnet/standard/memory-and-spans/memory-t-usage-guidelines | 2026-12-23 |
| Collections | `FrozenDictionary<TKey, TValue>` and collection guidance | https://learn.microsoft.com/en-us/dotnet/standard/collections/ | 2026-12-23 |
| LINQ and expression trees | Query execution, deferred execution, expression trees | https://learn.microsoft.com/en-us/dotnet/csharp/linq/ | 2026-12-23 |
| Asynchronous programming | `async`/`await`, `Task`, `ValueTask<T>`, `IAsyncEnumerable<T>`, cancellation | https://learn.microsoft.com/en-us/dotnet/csharp/asynchronous-programming/ | 2026-12-23 |
| Runtime async details | `Features` property, opt-out, environment variable removal | https://learn.microsoft.com/en-us/dotnet/core/whats-new/dotnet-11/runtime#runtime-async | 2026-12-23 |
| Threading and synchronization | `Lock`, `Interlocked`, `SemaphoreSlim`, `PeriodicTimer`, channels | https://learn.microsoft.com/en-us/dotnet/standard/threading/ | 2026-12-23 |
| Exception handling and disposal | Exception filters, rethrow, `IDisposable`, `IAsyncDisposable`, finalizers | https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/exceptions/ | 2026-12-23 |
| File and stream I/O | `Stream`, `File.ReadLinesAsync`, disposal | https://learn.microsoft.com/en-us/dotnet/standard/io/ | 2026-12-23 |
| System.Text.Json | Overview, source generation, options | https://learn.microsoft.com/en-us/dotnet/standard/serialization/system-text-json/source-generation | 2026-12-23 |
| HttpClient guidance | `IHttpClientFactory`, `SocketsHttpHandler`, lifetime and pooling | https://learn.microsoft.com/en-us/dotnet/fundamentals/networking/http/httpclient-guidelines | 2026-12-23 |
| ADO.NET, Dapper, Npgsql | Provider API, micro-ORM mapping, data source pooling | https://learn.microsoft.com/en-us/dotnet/framework/data/adonet/ | 2026-12-23 |
| EF Core 11 and EF Core docs | Querying, tracking, related data, bulk operations, transactions, concurrency | https://learn.microsoft.com/en-us/ef/core/what-is-new/ef-core-11.0/whatsnew | 2026-12-23 |
| Garbage collection | Generations, LOH, finalizers, DATAS, dispose patterns | https://learn.microsoft.com/en-us/dotnet/standard/garbage-collection/ | 2026-12-23 |
| .NET diagnostics and container publishing | Diagnostic tools, SDK container publish, container images | https://learn.microsoft.com/en-us/dotnet/core/diagnostics/ | 2026-12-23 |
| xUnit and Testcontainers | Test framework and disposable container fixtures | https://xunit.net/ | 2026-12-23 |
| Cryptography and password storage | `RandomNumberGenerator`, `FixedTimeEquals`, AES-GCM, password hashing | https://learn.microsoft.com/en-us/dotnet/api/system.security.cryptography.aesgcm | 2026-12-23 |
| OWASP Password Storage Cheat Sheet | Password hashing algorithm guidance | https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html | 2026-12-23 |

Individual lessons cite the specific page for each claim in their References section. The lesson references were checked for HTTP status on 2026-12-23; see `AUDIT.md` for the result and for the links corrected during that check. Status checks verify reachability, not page content.

## Coverage matrix

| Documentation area | Lesson |
| --- | --- |
| .NET releases and support windows, CLR, IL, JIT and tiered compilation, ReadyToRun, Native AOT and its limits, GC generations, file-based apps | 1 |
| Value versus reference types, heap and stack allocation for locals, struct copy and `readonly`, boxing and unboxing, `string` immutability and `StringBuilder`, nullable reference type annotations, `decimal` versus `double`, `DateTimeOffset` and `DateOnly`, `TimeProvider` | 2 |
| Records, record structs, value equality, `with` expressions and shallow copies, primary constructors, `required` and `init`, C# 14 `field` keyword, null-conditional assignment (`?.=` and `?[]=`) | 3 |
| C# 15 union types, boxing of value cases, `Value` and default values, closed hierarchies, pattern matching forms, exhaustive switch expressions, labeled `break`/`continue`, extension members, properties, operators and C# 15 extension indexers | 4 |
| Collection selection, `FrozenDictionary`, collection expressions including C# 15 capacity arguments, `Span<T>`, `ReadOnlySpan<T>`, `Memory<T>`, `stackalloc`, reference struct rules, `ArrayPool<T>`, `List<T>` enumeration modification | 5 |
| LINQ deferred and immediate operators, multiple enumeration, `IQueryable<T>` and expression trees versus `IEnumerable<T>`, `AsEnumerable` defect, aggregate operators such as `CountBy`, `AggregateBy`, delegates and multicast delegates, events and subscriber leaks, closures and loop-variable capture, source generators and `[GeneratedRegex]` | 6 |
| `async`/`await` suspension and continuation, thread pool, `.Result` and `.Wait()` deadlocks with a synchronization context, thread-pool starvation, `async void`, unobserved tasks, `Task` versus `ValueTask<T>` single-await rule, `IAsyncEnumerable<T>`, `CancellationToken`, `Task.WhenAll` and `Task.WhenEach`, `ConfigureAwait(false)`, .NET 11 Runtime Async opt-in | 7 |
| Threads, thread pool, race conditions, critical sections, `System.Threading.Lock` (C# 13), `Interlocked`, `SemaphoreSlim`, `ConcurrentDictionary.GetOrAdd` factory behavior, `Channel<T>` bounded backpressure, `PeriodicTimer`, dedicated threads | 8 |
| Exception propagation, stack traces, `when` filters, `throw;` versus `throw ex;`, `ExceptionDispatchInfo`, `finally` rules, `IDisposable`, `IAsyncDisposable`, `using` and `await using` disposal order, finalizers, `GC.SuppressFinalize`, `SafeHandle`, cancellation exceptions, result types and C# 15 union results | 9 |
| Streams, asynchronous file input/output, buffering and flushing, path traversal and canonicalization limits, `System.Text.Json` source generation and `JsonSerializerContext`, `JsonSerializerOptions` reuse, `HttpClient` reuse and socket exhaustion, `SocketsHttpHandler.PooledConnectionLifetime`, `IHttpClientFactory` typed clients, `ResponseHeadersRead`, server-side request forgery and redirects | 10 |
| ADO.NET providers, Dapper, EF Core 11 and .NET 11 requirement, parameterized SQL and SQL injection, `DbContext` lifetime and thread safety, `AsNoTracking`, projections, N+1 queries, `Include` and `AsSplitQuery`, `ExecuteUpdateAsync` and `ExecuteDeleteAsync`, transactions, ACID, isolation and concurrency tokens, connection pooling | 11 |
| Unit versus integration tests, xUnit, `FakeTimeProvider`, Testcontainers and limits of the EF Core in-memory provider, `RandomNumberGenerator`, HMAC and `FixedTimeEquals`, password hashing, AES-GCM nonces, GC generations, 85,000-byte LOH threshold, pinned object heap, finalizers, DATAS, diagnostic tools, chiseled containers, `dotnet publish /t:PublishContainer`, Native AOT images | 12 |

## Known gaps and decisions

| Gap | Decision |
| --- | --- |
| ASP.NET Core web frameworks, middleware, minimal APIs, controllers, authentication handlers, model binding and SignalR | Out of scope. The module covers C# and the runtime; web application structure belongs to a separate module. |
| User-interface frameworks: WPF, Windows Forms, .NET MAUI, Blazor and WinUI | Out of scope. |
| Compiler, runtime and garbage-collector source internals | Out of scope beyond the behavior stated in lessons 1, 12 and the cited documentation. |
| C# 13 features beyond `System.Threading.Lock`, `params ReadOnlySpan<T>` and related runtime changes | Deferred. C# 13 is mentioned only where it affects a lesson topic; the module does not enumerate every language version feature. |
| .NET 8 and .NET 9 lifetime | Out of scope for new projects. Both reached end of support on 2026-11-10; the lessons mention them only for legacy code and version context. |
| EF Core 11 on .NET 10 LTS | Not covered as a combination. EF Core 11 requires .NET 11; applications on .NET 10 LTS use EF Core 10. Lesson 11 states the version requirement. |
| Provider-specific behavior of Npgsql, SQL Server, SQLite and Dapper | Examples only. Lessons state the provider and do not generalize provider error codes, parameter inference or plan behavior to every database. |
| Benchmarks, image sizes, startup times and allocations | Not measured. Figures preserved in demonstration panels are illustrative assumptions, not benchmarks; the prose labels them as such. |
| Compiling and running the code samples | Not performed. No .NET SDK was available on the authoring host; see `AUDIT.md` for the verification gap. |
| Practice arcade and interview question banks written to the documentation standard | Deferred. They are retained as existing supporting material and recorded as not standards-compliant. |
| A runnable capstone project | Not present. `PROJECT.md` defines a practice brief and a capstone brief with acceptance criteria; no starter code or test harness is included. |
| Real database, container runtime and network integration tests | Not performed. The lessons describe the tests and commands; no database, Docker daemon or outbound service was used to execute them during the rewrite. |

## Verification performed

The following checks were run from the module directory and project root on 2026-12-23:

- the project validator: `node apply-lessons.mjs --track backend --module "12 — C#" --no-build --no-report`;
- structural check of all twelve lessons: one `<h1>`, a `Scope:` paragraph after it, numbered `<h2>` sections, `Failure modes and edge cases`, `References` with `target="_blank"` and `rel="noopener noreferrer"`, and 8 review questions in an `<ol>`;
- inline-script syntax check with `node --check` on each extracted script;
- existence check for every `getElementById` target referenced by a lesson script and for duplicate identifiers;
- local `href` and `src` resolution for `index.html`, every lesson and the module documents;
- previous/next navigation chain and style-sheet link check;
- demonstration smoke test in a minimal document stub, confirming each script registers its controls and renders initial output without throwing;
- external reference status check on the 114 unique `https` links in lesson References (reachability only).

Exact results and commands are recorded in `AUDIT.md`. No coverage percentage is claimed.

## Not verified

- C# code samples were not compiled or executed against the .NET 10 LTS or .NET 11 SDK; stated outputs and effects are derived from the language and library documentation.
- SQL, Dapper, EF Core, Npgsql, Testcontainers, container publishing, Native AOT publishing and diagnostic tool commands were not run against real services or a Docker daemon.
- Browser rendering, layout, focus states and responsive table behavior were not tested in a real browser engine; the script check uses a minimal stub and does not render pages.
- External reference pages were checked for HTTP status on 2026-12-23, not re-read in full at audit time; links can change after that date.
- The W3C Nu HTML Checker was not run; structure and identifier checks are custom checks.
- The platform content index build and application tests were not run, as the task scoped changes to the module directory.
- Independent human review of the rewritten content was not performed.
