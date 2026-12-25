# 14 — Go module guide

This directory is a twelve-lesson Go module covering the toolchain and runtime, language mechanics, concurrency,
HTTP servers and clients, PostgreSQL access, testing, observability, security, garbage-collection tuning, and
container deployment. The lessons and `index.html` were rewritten to the project documentation standard
(`_PLATFORM/CONTENT_STANDARD.md`). The practice arcade and interview question banks were left unchanged and are
described as supporting material.

Audit date: 2026-12-18. Release and reference facts were re-checked on 2026-12-24. See
[AUDIT.md](AUDIT.md) for the correction log and [PROJECT.md](PROJECT.md) for the practice and capstone briefs.

## Contents

| Path | What it is | Status in this rewrite |
| --- | --- | --- |
| [index.html](index.html) | Module overview, lesson cards and table, coverage notes, scope, project links | Rewritten to the documentation standard |
| [01 — Core Lessons/](01%20%E2%80%94%20Core%20Lessons/) | Twelve numbered HTML lessons with inline browser exercises | All twelve lessons rewritten |
| `01 — Core Lessons/go-styles.css` | Shared stylesheet loaded by `index.html` and every lesson | Unchanged |
| `02 — Practice & Challenges/interactive-go-challenges.html` | Offline 20-question quiz, 10-case bug review, and one code generator | Unchanged; retains older wording and simplifications |
| `03 — Interview Prep/1. GoBasic.js` | CommonJS bank with 100 questions and answers, identifiers 1–100 | Unchanged; question accuracy not audited |
| `03 — Interview Prep/2. GoAdvanced.js` | CommonJS bank with 100 questions and answers, identifiers 101–200 | Unchanged; question accuracy not audited |
| [PROJECT.md](PROJECT.md) | One practice brief and one capstone brief with testable acceptance criteria mapped to lessons | Created in this rewrite |
| [AUDIT.md](AUDIT.md) | Audit date, files changed, specific corrections, verification performed, unverified items | Rewritten |
| `README.md` | This guide | Rewritten |

### Lesson files

| Lesson | File | Main topics |
| --- | --- | --- |
| 1 | [Compilation, runtime, scheduler and releases](01%20%E2%80%94%20Core%20Lessons/1.%20whatIsModernGoCompilationRuntimeSchedulerAndReleaseMap.html) | Compilation, static binaries, runtime, G-M-P scheduler, `GOMAXPROCS`, release map 1.22–1.27 |
| 2 | [Zero values, slices, strings and maps](01%20%E2%80%94%20Core%20Lessons/2.%20typesZeroValuesPointersNewExprSlicesMapsAndSwissTables.html) | Pointers, `new(expr)`, slice headers and aliasing, UTF-8, nil maps, Swiss Table maps |
| 3 | [Structs, interfaces, generics and iterators](01%20%E2%80%94%20Core%20Lessons/3.%20structsMethodsImplicitInterfacesEmbeddingAndGenerics.html) | Receivers, method sets, implicit interfaces, typed nil, type switches, generic methods, `iter.Seq` |
| 4 | [Errors, defer, panic and recover](01%20%E2%80%94%20Core%20Lessons/4.%20errorsWrappingErrorsIsAsJoinDeferPanicAndRecover.html) | Error values, `%w`, `errors.Is`/`As`/`Join`, `defer` evaluation and order, `panic`/`recover` limits |
| 5 | [Goroutines, channels, select and context](01%20%E2%80%94%20Core%20Lessons/5.%20goroutinesChannelsSelectContextAndConcurrencyPatterns.html) | Goroutine lifecycle, channel state rules, close ownership, `select`, context, worker pools, `errgroup` |
| 6 | [Data races, sync primitives and the race detector](01%20%E2%80%94%20Core%20Lessons/6.%20syncMutexRWMutexAtomicOncePoolAndRaceDetector.html) | Memory model, happens-before, `Mutex`/`RWMutex`, atomics, `Once`, `Pool`, `Map`, `WaitGroup`, `-race` |
| 7 | [HTTP servers, routing, timeouts and JSON](01%20%E2%80%94%20Core%20Lessons/7.%20netHttpServeMuxMiddlewareTimeoutsJsonV2AndGracefulShutdown.html) | `http.Server`, Go 1.22 `ServeMux` patterns, middleware, timeouts, body limits, `json/v2`, shutdown |
| 8 | [HTTP clients, pooling, retries and gRPC](01%20%E2%80%94%20Core%20Lessons/8.%20httpClientConnectionPoolingContextRetriesAndGrpc.html) | Client reuse, transport limits, body draining, timeouts, retry safety, SSRF controls, gRPC overview |
| 9 | [database/sql, pgx, transactions and pool tuning](01%20%E2%80%94%20Core%20Lessons/9.%20databasesDatabaseSqlPgxSqlcTransactionsAndPoolTuning.html) | `sql.DB` pool, context queries, row handling, transactions and isolation, `pgxpool`, sqlc, connection budgets |
| 10 | [Testing, synctest, fuzzing and benchmarks](01%20%E2%80%94%20Core%20Lessons/10.%20testingTableDrivenSubtestsSynctestFuzzingAndBenchmarks.html) | Table-driven tests, subtests, helpers, cleanup, fuzzing, `b.Loop`, `httptest`, `testing/synctest` |
| 11 | [Observability: logs, metrics, profiles and traces](01%20%E2%80%94%20Core%20Lessons/11.%20observabilitySlogPprofLeakProfilesMetricsAndOpenTelemetry.html) | `log/slog`, metrics and cardinality, pprof profiles, `goroutineleak`, execution traces, OpenTelemetry |
| 12 | [Security, GC tuning and container deployment](01%20%E2%80%94%20Core%20Lessons/12.%20securityCryptoModulesEscapeAnalysisGcTuningAndDistrolessOps.html) | `os.Root`, `crypto/rand`, `crypto/subtle`, `uuid`, escape analysis, `GOGC`/`GOMEMLIMIT`, Green Tea, distroless |

## How to use the module

1. Open [index.html](index.html) directly in a browser. Reading the lessons and running the browser exercises
   requires no build step, server, or network connection. The reference links at the end of each lesson are
   external and do require network access to open.
2. Read lessons 1 to 12 in order. Each lesson starts with a scope statement, uses numbered sections, and ends with
   failure modes and edge cases, references, and eight review questions without answers.
3. Use the inline exercise on each page to model the rules described in that lesson. The exercises are browser
   simulations; they do not compile or execute Go code.
4. To compile and run the Go examples, use Go 1.27.x, because examples use features introduced through Go 1.27.
   Every feature introduced after Go 1.22 is labelled with its release. Lesson 9 assumes basic SQL and a
   PostgreSQL server. Lessons 8 to 12 refer to third-party modules, tools, or infrastructure needed only to run
   the corresponding examples.
5. Attempt the review questions before opening the references. The arcade in `02 — Practice & Challenges/` is
   optional revision; its wording predates this rewrite, so check its claims against the lessons.
6. The interview banks in `03 — Interview Prep/` are CommonJS modules intended to be loaded with Node; they were
   verified for identifier ranges and counts only, not audited for factual accuracy.
7. Use [PROJECT.md](PROJECT.md) for practice briefs. No starter repository, test harness, or runnable capstone is
   included in this module; the acceptance criteria are specifications to verify with a Go toolchain.
8. Keep the folder structure intact. `index.html` and every lesson load `01 — Core Lessons/go-styles.css` by
   relative URL.

## Documentation checked

The table records the sources used to check claims, the version or release line checked, the URL, and the check
date. Release dates and patch versions were re-checked on 2026-12-24 from the Go release history page, which
listed go1.27.5 and go1.26.12 as the latest patches, both released 2026-12-08, and no go1.28 release.

| Source | Version checked | URL | Checked |
| --- | --- | --- | --- |
| Go release history | Releases and patches through 2026-12-08; no go1.28 listed | https://go.dev/doc/devel/release | 2026-12-24 |
| Go 1.22 release notes | go1.22.0, released 2024-02-06 | https://go.dev/doc/go1.22 | 2026-12-24 |
| Go 1.23 release notes | go1.23.0, released 2024-08-13 | https://go.dev/doc/go1.23 | 2026-12-24 |
| Go 1.24 release notes | go1.24.0, released 2025-02-11 | https://go.dev/doc/go1.24 | 2026-12-24 |
| Go 1.25 release notes | go1.25.0, released 2025-08-12 | https://go.dev/doc/go1.25 | 2026-12-24 |
| Go 1.26 release notes | go1.26.0, released 2026-02-10 | https://go.dev/doc/go1.26 | 2026-12-24 |
| Go 1.27 release notes | go1.27.0, released 2026-08-19; patch go1.27.1 released 2026-09-01 | https://go.dev/doc/go1.27 | 2026-12-24 |
| Go Language Specification | Current specification as served on the check date (Go 1.27) | https://go.dev/ref/spec | 2026-12-24 |
| Go Memory Model | Current document as served on the check date | https://go.dev/ref/mem | 2026-12-24 |
| Go standard library package documentation | Package pages as served on pkg.go.dev for the packages cited in lessons 1–12 (including `runtime`, `runtime/debug`, `runtime/pprof`, `runtime/trace`, `net/http`, `net/http/pprof`, `net/http/httptest`, `net`, `net/netip`, `sync`, `sync/atomic`, `testing`, `testing/synctest`, `log/slog`, `encoding/json`, `encoding/json/v2`, `encoding/json/jsontext`, `database/sql`, `os`, `crypto/rand`, `crypto/subtle`, `uuid`, `errors`, `fmt`, `iter`, `slices`, `maps`, `strings`, `unicode/utf8`, `context`, `os/signal`, `cmd/compile`, `cmd/go`) | https://pkg.go.dev/ (package pages linked from each lesson's References section) | 2026-12-24 |
| Go blog articles and guides | Errors, defer/panic/recover, race detector, share memory by communicating, maps, strings, slices, pipelines, context, routing enhancements, range over funcs, JSON, garbage collector guide, diagnostics, fuzzing, security policy | URLs listed in the lesson References sections (all returned HTTP 200) | 2026-12-24 |
| pgx v5 pool and stdlib documentation | pgx v5 `pgxpool` and `stdlib` pages as served on pkg.go.dev; default `MaxConns`, `MinConns`, lifetime, idle time, and health-check fields spot-checked | https://pkg.go.dev/github.com/jackc/pgx/v5/pgxpool | 2026-12-24 |
| PostgreSQL documentation | Current manual pages for `BEGIN`, `SELECT`, and connection settings (`max_connections`, `superuser_reserved_connections`) | https://www.postgresql.org/docs/current/sql-begin.html | 2026-12-24 |
| PgBouncer documentation | Features page describing session and transaction pooling modes | https://www.pgbouncer.org/features.html | 2026-12-24 |
| sqlc documentation | Landing page of the stable documentation; the page is script-rendered, so only link reachability was checked | https://docs.sqlc.dev/en/stable/ | 2026-12-24 |
| gRPC Go documentation | Go language documentation landing page | https://grpc.io/docs/languages/go/ | 2026-12-24 |
| OpenTelemetry Go documentation | Go language documentation landing page | https://opentelemetry.io/docs/languages/go/ | 2026-12-24 |
| W3C Trace Context | W3C Recommendation, 23 November 2021 | https://www.w3.org/TR/trace-context/ | 2026-12-24 |
| HTTP semantics (retry safety) | RFC 9110, section 9.2.2 | https://www.rfc-editor.org/rfc/rfc9110#section-9.2.2 | 2026-12-24 |
| Distroless images | Repository README as served on the check date; listed `static-debian13` variants, not `static-debian12` | https://github.com/GoogleContainerTools/distroless | 2026-12-24 |

All 112 unique external URLs cited by `index.html` and the lessons were requested with a Node fetch on
2026-12-24 and returned HTTP status 200. That check confirms availability only, not the correctness or stability
of page content. Third-party pages were spot-checked for the facts named above; they were not archived.

## Coverage matrix

| Documentation area | Lessons | Notes |
| --- | --- | --- |
| Toolchain, compilation, runtime, G-M-P scheduler, container-aware `GOMAXPROCS` (Go 1.25), release map 1.22–1.27 | 1 | Release expectations such as the Green Tea collector's expected CPU reduction are labelled as release-note expectations |
| Types, zero values, pointers, `new(expr)` (Go 1.26), slices and backing arrays, strings and runes, nil maps, Swiss Table maps (Go 1.24) | 2, 12 | Includes slice aliasing, clone and capacity rules, and nil map operations |
| Structs, methods, method sets, embedding, implicit interface satisfaction, type assertions, type switches, generics, generic methods (Go 1.27), `iter.Seq` (Go 1.23) | 3 | Includes the typed-nil interface value and method-set mismatch |
| Error values, `%w`, `errors.Is`, `errors.As`, `errors.Join`, `defer`, `panic`, `recover` | 4 | Includes deferred argument evaluation, LIFO order, and loop-scope defer defects |
| Goroutines, channels, buffered and unbuffered rules, close ownership, `select`, `context`, worker pools, `errgroup` | 5 | Includes goroutine leaks, close from the receiver, send on closed channel |
| Go Memory Model, happens-before, `sync.Mutex`, `sync.RWMutex`, `sync/atomic`, `sync.Once`, `sync.Pool`, `sync.Map`, `sync.WaitGroup`, `singleflight`, race detector | 6 | Covers non-reentrant mutexes, non-copying rules, Pool semantics, and `-race` use |
| `net/http` server, Go 1.22 `ServeMux` patterns, middleware, server timeouts, `MaxBytesReader`, `encoding/json` and `encoding/json/v2` (Go 1.27), `omitzero` (Go 1.24), graceful shutdown | 7 | Covers v2 default changes and decode/encode streaming helpers |
| `net/http` client, `Transport` pooling, body draining and closing, timeouts, redirects, retries, `Dialer.Control` and `netip` SSRF checks, gRPC overview | 8 | Distinguishes an overall client timeout from transport-level timeouts |
| `database/sql` pool and queries, pgx v5 driver, `pgxpool`, sqlc, transactions, isolation, SQLSTATE 40001 retry, connection budget across replicas, PgBouncer transaction-mode caveats | 9 | Pool values are presented as starting estimates, not formulas |
| Table-driven tests, subtests, helpers, cleanup, `T.TempDir`, `T.Setenv`, fuzzing, `b.Loop` (Go 1.24), `httptest`, `testing/synctest` (Go 1.25) | 10 | Covers race detector limits and synctest requirements |
| `log/slog`, structured logging and redaction, metrics and label cardinality, pprof profiles, `goroutineleak` profile (Go 1.27), execution traces and flight recorder (Go 1.25), OpenTelemetry, W3C Trace Context | 11 | Contains a table of goroutineleak profile scope and limits |
| `os.Root` (Go 1.24), `crypto/rand`, `crypto/subtle`, `uuid` (Go 1.27), `govulncheck`, escape analysis, `GOGC`, `GOMEMLIMIT` (Go 1.19), Green Tea collector, non-root distroless container deployment | 12 | Tuning examples are labelled heuristics; FIPS mode is mentioned as a pointer only |

## Known gaps and decisions

| Gap or topic | Decision | Where reflected |
| --- | --- | --- |
| Full language specification coverage: grammar, every type-rule corner case, assembly, cgo, compiler and runtime source internals | Out of scope; only the mechanisms used in lessons are explained | `index.html` Out of scope; lessons state their scope |
| Advanced generic type inference and type-parameter corner cases | Deferred; lesson 3 covers the generic functions, types, constraints, generic methods, and iterator patterns needed by the rest of the module | Lesson 3; `index.html` Out of scope |
| Database server administration: installation, replication, failover, backup, vacuum tuning, sharding | Out of scope; lesson 9 covers the client and pool side and the server settings that constrain it | Lesson 9; `index.html` Out of scope |
| ORMs and query builders beyond the contrast noted in lesson 9 | Deferred; sqlc generation is covered, frameworks such as GORM and Ent are not taught | Lesson 9; `index.html` Out of scope |
| Kubernetes, service mesh, cloud infrastructure, CI pipeline products | Out of scope; deployment lesson covers the container image and runtime knobs only | Lesson 12; `index.html` Out of scope |
| OAuth 2.0, OpenID Connect, WebAuthn, identity-provider integration, and FIPS 140-3 validation or compliance | Out of scope; FIPS environment variables are mentioned as a pointer only | Lesson 12; `index.html` Out of scope |
| Operation of metrics and tracing backends (Prometheus, OpenTelemetry Collector, Jaeger and similar) | Out of scope; lessons cover instrumentation and signal semantics | Lesson 11; `index.html` Out of scope |
| Web frameworks, UI development, WebAssembly, mobile packages | Out of scope | `index.html` Out of scope |
| Performance guarantees and fixed benchmark numbers | Not claimed; vendor expectations are labelled as expectations and require measurements on the target workload | Lessons 1, 6, 9, 10, 11, 12 |
| Compiling and executing Go examples, PostgreSQL examples, SQL, Docker builds, fuzzing, and `govulncheck` | Not performed on the authoring host; the Go command-line tool is not installed (`GO_NOT_INSTALLED`) | This file; [AUDIT.md](AUDIT.md) |
| Practice arcade and interview banks | Left unchanged as instructed; they predate the documentation standard and retain older wording and simplifications | This file; `index.html` |
| Runnable capstone or starter repository | Not shipped; [PROJECT.md](PROJECT.md) provides two specification briefs instead | [PROJECT.md](PROJECT.md) |
| Browser rendering and interactive exercise behavior | Checked programmatically (markup, scripts, identifiers, links); not clicked through in a real browser during this pass | [AUDIT.md](AUDIT.md) |
| Platform app build and generated report | Not run; validation used `--no-build --no-report` | [AUDIT.md](AUDIT.md) |

## Verification performed

- `node apply-lessons.mjs --track backend --module "14 — Go" --no-build --no-report` reported
  `PASS 02 — Backend / 14 — Go — 12 lesson(s), 0 error(s), 0 warning(s)`.
- Each lesson was checked for one `<h1>`, a `Scope:` paragraph immediately after it, numbered `<h2>` sections,
  an `h2` titled `Failure modes and edge cases`, a numbered `References` section whose anchors use
  `target="_blank" rel="noopener noreferrer"`, and a numbered `Review questions` section with eight `<li>`
  questions. See [AUDIT.md](AUDIT.md) for the counts.
- The twelve inline exercise scripts were extracted and checked with `node --check`; all parsed without syntax
  errors. The 59 `getElementById` references were resolved against identifiers present in the same file; none
  were missing or duplicated.
- Every local `href` and `src` in the lessons, `index.html`, and internal Markdown links in `README.md`,
  `AUDIT.md`, and `PROJECT.md` was resolved against the file system. The stylesheet link `go-styles.css` exists
  and is loaded by `index.html` and all twelve lessons.
- Top bar and footer navigation in the lessons was compared with the original files in Git and left unchanged:
  lessons 1 to 12 chain forward and backward in order, lesson 1 links back to the hub, and lesson 12 links
  forward to the arcade as in the original module.
- The original and rewritten lessons were compared for interactive controls and identifiers: all original
  `<select>`, `<option>`, `<button>`, `<input>`, exercise identifiers, stylesheet links, and top bar and footer
  links remain. Inline script logic changes were limited to output and result text.
- All 112 unique external URLs cited by `index.html` and the lessons returned HTTP 200 on 2026-12-24.
- Supporting asset counts were read from the files: the arcade has 20 quiz items in `quizData`, 10 cases in
  `bugData`, and one generator; `1. GoBasic.js` has 100 entries with identifiers 1–100, and
  `2. GoAdvanced.js` has 100 entries with identifiers 101–200. These files were not modified.
- Go references were downloaded from `go.dev` and `pkg.go.dev` during the rewrite; release dates, patch
  releases, and feature introductions in the release map were checked against the release notes and release
  history page.
- `git status` confirmed that only files inside `02 — Backend/14 — Go/` were changed or added by this rewrite.

## Not verified

- No Go code example in the lessons was compiled, run, vetted, benchmarked, or race-tested, and no fuzz target
  was executed. The host has no `go` command installed (`GO_NOT_INSTALLED`), so `go build`, `go test`,
  `go test -race`, `go vet`, `go fix`, `go tool pprof`, `go tool trace`, and `govulncheck` were not run. Go code
  blocks were written and reviewed against documentation only; some examples use types and helpers defined in
  surrounding prose, and compile errors may remain.
- The PostgreSQL schema, SQL statements, pgx and sqlc examples, PgBouncer deployment notes, gRPC examples,
  OpenTelemetry instrumentation, and the Dockerfile were not executed. No database server, Docker daemon, sqlc
  binary, protobuf toolchain, or OpenTelemetry collector was used.
- Browser rendering, responsive layout, contrast, and interactive exercise behavior were not tested in a real
  browser or headless browser during this pass. Only markup, JavaScript syntax, identifier resolution, and link
  targets were checked programmatically.
- Third-party documentation content was not exhaustively archived or line-by-line audited. The sqlc landing page
  did not expose text without JavaScript, so only its HTTP status was checked. Third-party versions served
  "current" pages may change over time.
- The practice arcade and interview question banks were not rewritten and their factual accuracy was not
  audited. They may repeat older simplifications or claims that the rewritten lessons correct.
- `node apply-lessons.mjs` was run with `--no-build --no-report`; the platform app build and generated reports
  were not produced or checked.
- No independent human review or learner testing of the rewritten copy was performed.
- Coverage is described by topic area and is not expressed as a percentage.
