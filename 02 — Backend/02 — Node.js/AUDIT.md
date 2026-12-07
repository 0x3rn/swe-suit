# Audit — 02 — Node.js

Audit date: 2026-12-07. Runtime used for execution: Node.js 26.13.1 (V8 14.6.202.34-node.40, libuv 1.52.1, OpenSSL 3.5.9) on Windows. Documentation read for claims: Node.js 26.x API documentation and Learn guides, libuv documentation, V8 documentation, SQLite documentation, OWASP and NIST references, and RFC 9112.

## Scope

Audited and rewritten in this pass: `index.html`, the ten lessons in `01 — Core Lessons/`, `README.md`, and this file. Created in this pass: `PROJECT.md`. One additive `.skip-link` rule was appended to `01 — Core Lessons/node-styles.css`; no existing rule was changed. A temporary Node.js verifier was used for the structural, voice, demonstration, and link checks and was removed after the pass; the checks and results are recorded below.

Not audited or rewritten: `02 — Practice & Challenges/interactive-node-challenges.html`, `03 — Interview Prep/1. NodeInterviewBasic.js`, `03 — Interview Prep/2. NodeInterviewAdvanced.js`, and `04 — Runnable Node Labs/node-labs.test.mjs`. The lab was executed as verification of the APIs the lessons teach; its source was not modified.

## Structure audit

| File | Numbered sections | Subsections | Code listings | References | Review questions | Failure items |
|---|---:|---:|---:|---:|---:|---:|
| 1. runtime, V8, libuv, event loop | 7 | 8 | 1 | 8 | 8 | 8 |
| 2. CommonJS, ESM, TypeScript | 9 | 4 | 4 | 7 | 8 | 8 |
| 3. files, paths, OS | 7 | 7 | 2 | 7 | 8 | 10 |
| 4. buffers, streams, backpressure | 6 | 6 | 4 | 7 | 8 | 9 |
| 5. events, cancellation, context | 7 | 3 | 4 | 7 | 8 | 9 |
| 6. HTTP, fetch, WebSocket, shutdown | 8 | 3 | 4 | 7 | 8 | 9 |
| 7. crypto, permission model | 9 | 2 | 5 | 7 | 8 | 9 |
| 8. workers, child processes, cluster | 8 | 4 | 3 | 7 | 8 | 10 |
| 9. SQLite, test runner, tooling | 7 | 7 | 4 | 8 | 8 | 9 |
| 10. memory, leaks, diagnostics | 9 | 5 | 4 | 8 | 8 | 9 |

Every lesson has a title, a scope paragraph, numbered `1.`/`N.N` headings, a failure-modes section, a references section with at least five external links that open in a new tab with `rel="noopener noreferrer"`, and eight review questions. The temporary verifier enforced the counts, the numbering sequence, and the link attributes.

`index.html` links to all ten lessons, the practice page, both interview banks, and the runnable lab. It contains purpose, prerequisites, outcomes, a lesson table, practice notes, a consolidation exercise with acceptance criteria, a coverage table, out-of-scope notes, and notes on the demonstrations.

## Voice audit

A temporary Node.js verifier extracted prose with `script`, `style`, and `pre` blocks removed, then checked for exclamation marks, the contraction "let's", first-person "we", second-person "you", and the banned marketing list in `CONTENT_STANDARD.md` plus "mastery" and "supercharge". Result: zero violations across the overview and the ten lessons. The verifier was removed after the pass; the result is recorded here.

Manual review found two stylistic issues that the automated check could not see:

- A metaphor ("seat belt") borrowed from the Permission Model documentation was replaced with a plain statement of what the model does and does not protect.
- "Catastrophic" was replaced with a direct description of the GCM failure.

The lessons address the reader directly only in review questions and in procedural instructions such as "Run from this directory". No exclamation marks, rhetorical questions, or marketing adjectives remain. Code listings are excluded from the voice check because they are code, but their comments were reviewed manually.

## Claim audit

"Docs" means the claim was checked against the documentation named in the lesson's references on the audit date. "Probe" means the behaviour was executed on Node.js 26.13.1. "Lab" means the claim is exercised by `04 — Runnable Node Labs/node-labs.test.mjs`.

| Claim | Lesson | Evidence |
|---|---|---|
| Node.js combines V8, libuv, internal bindings, and built-in modules; all application callbacks for one isolate run on one thread while GC, compilation, and the libuv pool use other threads. | 1 | Docs (Node.js Learn, libuv design) |
| Event-loop phases are timers, pending callbacks, idle/prepare, poll, check, and close; since libuv 1.45 (Node.js 20) due timers run after poll, with one timer pass before the loop. | 1 | Docs (Node.js Learn event loop; libuv design) |
| The libuv pool defaults to 4 threads, has an absolute maximum of 1024, is global, and serves file system, `getaddrinfo`/`getnameinfo`, and queued user work; Node.js queues some zlib and crypto work there. | 1 | Docs (libuv thread pool, `UV_THREADPOOL_SIZE`) |
| `setImmediate` and `setTimeout(fn, 0)` are not ordered at the top level and are ordered (immediate first) inside an I/O callback. | 1 | Docs; probe observed immediate before timeout at top level on one run |
| `process.nextTick` callbacks run before promise reactions inside an I/O callback and in a CommonJS entry module; promise reactions ran before `nextTick` in an ES module entry module on Node.js 26. | 1, 5 | Probe (three cases recorded) |
| CommonJS is synchronous and returns `module.exports`; ESM is parsed and linked first, exposes live bindings, and supports top-level `await`; ESM relative specifiers need extensions; `import.meta.dirname`/`filename` were added in Node.js 20.11 and 21.2. | 2 | Docs (modules, packages); probe (`import.meta.dirname`) |
| Module syntax detection is enabled by default since Node.js 22.7; `require(esm)` is enabled by default since Node.js 22.12, returns the namespace object, and throws `ERR_REQUIRE_ASYNC_MODULE` when the graph contains top-level await. | 2 | Docs; release notes; probe (`__esModule` + `default` keys; TLA error) |
| Type stripping is enabled by default since Node.js 22.18 and 23.6 and stable since 24.12 and 25.2; it rejects enums, runtime namespaces, parameter properties, and import aliases; it ignores `tsconfig.json`, does not type-check, does not support `.tsx`, and refuses TypeScript inside `node_modules`. | 2 | Docs; probe (`enum` produced `ERR_UNSUPPORTED_TYPESCRIPT_SYNTAX`) |
| `fs` promise and callback forms perform work on the thread pool; the `Sync` forms block; `readFile` allocates the whole file. | 3 | Docs; lab (streams and file operations) |
| `path.resolve` discards earlier segments when a later segment is absolute; a separator-aware relative or prefix check blocks sibling-prefix traversal; `realpath` is required for symbolic links. | 3 | Docs; lab (traversal and sibling-prefix cases) |
| `os.availableParallelism()` reflects the parallelism available to the process better than `os.cpus().length`. | 3 | Docs; probe (both returned 12 on the audit host) |
| `Buffer` is a `Uint8Array` subclass; `allocUnsafe` returns uninitialised memory; the maximum length is exposed as `buffer.constants.MAX_LENGTH`. | 4 | Docs; probe (subclass, length, Base64) |
| Byte-stream high-water marks default to 16,384 bytes on `Readable`, `Writable`, and transform streams and on `fs.createWriteStream`, and to 65,536 bytes on `fs.createReadStream`; `write()` returns `false` at the mark and `drain` follows. | 4 | Probe (16,384 for `Readable` and `createWriteStream`, 65,536 for `createReadStream`; `false` followed by `drain`); docs |
| `pipe()` does not forward errors or destroy the graph; `pipeline()` does, accepts async iterables, and accepts a signal. | 4 | Docs; lab (gzip pipeline) |
| `EventEmitter` throws when `'error'` is emitted without a listener; the default listener warning threshold is 10; listeners added or removed during an emit do not affect that emit; async listener rejections need `captureRejections` or become unhandled rejections. | 5 | Docs; lab (ALS) |
| `AbortSignal.timeout()` aborts with a `TimeoutError`; `AbortSignal.any()` combines signals; support is per API and must be documented by that API. | 5 | Docs; probe (globals present) |
| `AsyncLocalStorage` propagates a store through asynchronous resources created inside `run()`; `enterWith()` mutates the current context; the store remains reachable while an asynchronous resource holds it. | 5 | Docs; lab (overlapping requests) |
| HTTP defaults are `requestTimeout` 300,000 ms, `headersTimeout` 60,000 ms or `requestTimeout` if lower, `keepAliveTimeout` 5,000 ms, and `server.timeout` 0; request timeout responds 408 and closes; `server.close()` has closed idle connections since Node.js 19. | 6 | Probe (defaults); docs; release notes |
| A `fetch()` body must be consumed or cancelled to return the connection to the pool; `fetch()` rejects on network failure and resolves for HTTP error statuses; the WebSocket client is stable since Node.js 22.4 and there is no built-in server. | 6 | Docs (Undici, WebSocket); lab (live server and `fetch()`) |
| `scrypt` defaults are cost 16384, block size 8, parallelization 1, `maxmem` 32 MiB; `timingSafeEqual` throws `RangeError` on unequal lengths; AES-GCM uses a 32-byte key and a recommended 12-byte IV and fails on a tampered tag. | 7 | Docs; probe (length error); lab (decrypt and tamper rejection) |
| The Permission Model is stable since Node.js 22.13 and 23.5; `--permission` denies scopes by default; `--allow-*` grants are per scope; `process.permission` exists only when enabled; `--permission-audit` reports without denying; the model is not a sandbox for malicious code. | 7 | Docs; probes (`ERR_ACCESS_DENIED` for fs read, child process, and network) |
| Symbolic links are followed outside granted paths, `node:sqlite` file access is not restricted, and watch mode with `--permission` requires `--allow-child-process`. | 7, 9 | Docs (limitations); probe (watch failure without the grant) |
| A worker has its own isolate and event loop; messages are structured-cloned; `SharedArrayBuffer` is shared; `exec` and `execFile` default `maxBuffer` to 1 MiB and `spawn` streams output; cluster uses round-robin except on Windows. | 8 | Docs; `node --help`; lab (worker/child not exercised) |
| `node:sqlite` is a release candidate (stability 1.2) in Node.js 26; the class is `Database`, `DatabaseSync` is a deprecated alias; all methods are synchronous; numbers bind as `REAL`. | 9 | Docs; lab (`DatabaseSync` still works) |
| The test runner supports `--test`, name patterns, concurrency, watch, and coverage; coverage is still named experimental in Node.js 26; `t.mock` mocks are restored with the test. | 9 | Docs; `node --help` |
| `process.memoryUsage()` reports `rss`, `heapTotal`, `heapUsed`, `external`, and `arrayBuffers`; `Buffer` storage appears in `arrayBuffers`; `monitorEventLoopDelay()` records nanoseconds; heap snapshots and diagnostic reports contain sensitive data. | 10 | Docs; probe (keys, nanosecond percentile) |
| Since Node.js 15 an unhandled rejection is thrown by default; resuming after `uncaughtException` is unsafe; the correct policy is to log, shut down, and let a supervisor restart. | 10 | Docs (process, CLI) |

## Runtime probe record

The following outputs were produced directly on the audit host and are the basis for the probe entries above.

```
$ node --version
v26.13.1
$ node -p "process.versions.v8 + ' | ' + process.versions.uv + ' | ' + process.versions.openssl"
14.6.202.34-node.40 | 1.52.1 | 3.5.9
Readable highWaterMark: 16384
createReadStream highWaterMark: 65536
createWriteStream highWaterMark: 16384
timingSafeEqual unequal lengths: RangeError ERR_CRYPTO_TIMING_SAFE_EQUAL_LENGTH
requestTimeout 300000 headersTimeout 60000 keepAliveTimeout 5000 timeout 0
monitorEventLoopDelay percentile: nanoseconds
process.memoryUsage keys: rss,heapTotal,heapUsed,external,arrayBuffers
CommonJS top level: nextTick before promise
ES module top level: promise before nextTick
Inside a timer callback: nextTick before promise
require(esm) namespace keys: __esModule,default
require(esm) with top-level await: ERR_REQUIRE_ASYNC_MODULE
type stripping: "ts ok ada"; enum: ERR_UNSUPPORTED_TYPESCRIPT_SYNTAX
--watch --permission without --allow-child-process: ERR_ACCESS_DENIED
--permission denied scopes: FileSystemRead, ChildProcess, network (ERR_ACCESS_DENIED)
writable.write() above highWaterMark: false; drain event fired
```

The `setTimeout` versus `setImmediate` observation is recorded as an observation, not a guarantee, because the Node.js documentation states that the order in the main module depends on process timing.

## Demonstration audit

All original element identifiers were preserved: `runLoopBtn`, `loopOut`, `modFile`, `pkgType`, `modBtn`, `modOut`, `pathInput`, `testPathBtn`, `tryPrefixBtn`, `pathOut`, `fSize`, `fUsers`, `calcStreamBtn`, `streamOut`, `runAlsBtn`, `alsOut`, `netCase`, `netBtn`, `netOut`, `crySel`, `cryBtn`, `cryOut`, `concSel`, `concBtn`, `concOut`, `cWatch`, `cEnv`, `cPerm`, `cTs`, `cliOut`, `diagSel`, `diagBtn`, and `diagOut`.

The demonstration scripts were revised only where their displayed text made an incorrect or unsupported claim:

| Lesson | Change |
|---|---|
| 1 | Replaced a fixed "nextTick before promise" trace with the three observed orders and an explicit statement that the top-level immediate/timer order is not guaranteed. |
| 2 | Corrected the `.ts` description: type stripping erases types, performs no type checking, and rejects non-erasable syntax; `require(esm)` returns a namespace object. |
| 3 | Removed security theatre wording; labelled the output as a POSIX normalisation model that does not resolve symlinks, decode escapes, or handle Windows paths. |
| 4 | Replaced the "memory saved multiplier" with a bounded-buffer model that grows with concurrency rather than file size, and stated the assumptions. |
| 5 | Labelled the log as a model of ALS isolation and removed exclamation marks from the displayed lines. |
| 6 | Labelled the output as expected behaviour, corrected the timeout description, and added the child-process note. |
| 7 | Corrected the permission example: the model restricts accidental access and is not a sandbox for malicious code. |
| 8 | Removed overstated latency and crash-isolation claims; stated that the selector returns guidance only. |
| 9 | Added `--allow-child-process` automatically when watch mode is combined with `--permission`, matching the observed requirement. |
| 10 | Corrected the warning text to name `MaxListenersExceededWarning`; kept the selector as a diagnostic reference. |

The logic and the element identifiers are otherwise unchanged, and every demonstration still updates its output panel on the same control that existed before the pass.

## Verification performed

| Check | Command or method | Result |
|---|---|---|
| Structure, voice, preserved IDs, local links, inline-script syntax, demo logic against a DOM stub | Temporary Node.js verifier, removed after the pass | 11/11 files pass |
| External reference reachability | Link check from the same temporary verifier | 72/72 URLs reachable (HEAD or GET, redirects followed) |
| Runnable lab | `node --test "04 — Runnable Node Labs/node-labs.test.mjs"` | 9 tests pass, 0 fail |
| Real-browser demonstrations and layout | Chrome 158.0.8127.108 via the DevTools Protocol, 390×844 mobile emulation and 1280×900 desktop | All ten demonstrations produced their expected output; the overview and lessons showed no page-level horizontal scrolling at 390 px |
| Screenshot inspection | Headless screenshots of the overview and lessons 1, 4, and 9 | Layout, typography, tables, and code blocks render as intended |

The mobile check measured `document.documentElement.scrollWidth` against `innerWidth`. It was equal on every page, so no page-level horizontal scrolling was present. Wide tables extend inside their own `overflow-x: auto` block, which is the intended mobile behaviour. Lesson 10 reported a 415 px layout viewport under a 390 px emulation override on the last navigation; the page still had no horizontal scrolling, but the exact pixel fit for that page was not established by this check.

Keyboard traversal and screen-reader behaviour were not tested. The skip link was added and every input and select has an accessible name, but a full accessibility audit is not part of this pass.

## Link audit

A link check run during the pass checked 72 distinct external URLs on 2026-12-07; all returned a 2xx or 3xx status after redirects. The check proves reachability on that date only. Documentation URLs are versionless or point at the current documentation, so a later editorial move or a version-specific page rename can invalidate a link without changing the fact it was correct on the audit date.

## Preserved assets

- The practice page is a self-contained HTML file with its own styles and scripts. Its 20-question quiz, bug hunt, and event-loop predictor were not modified. It is described in the overview and README as legacy supporting material.
- The two interview banks are JavaScript data files. They were not modified and were not re-verified. Their question ranges remain as the module index states.
- The runnable lab was not modified. It passes on Node.js 26.13.1, but it imports `DatabaseSync`, which Node.js 26 documents as a deprecated alias for `Database`. Updating the lab is deferred.
- The style sheet received one additive rule for the skip link. The existing colour variables, layout, components, and responsive table rule are unchanged.

## Known gaps

| Gap | Decision |
|---|---|
| Practice page and interview banks are not at the documentation standard and their claims were not re-verified. | Deferred; they are labelled as legacy supporting material. |
| No runnable capstone with starter files and executable acceptance tests. A consolidation exercise with acceptance criteria is in the overview. | Deferred. |
| Node.js 22 and 24 were not executed; only 26.13.1 was. | Statements about 22 and 24 rely on their documentation and keep version boundaries explicit. Re-run the lab on each supported LTS before claiming support. |
| The lab uses `DatabaseSync`, a deprecated alias in Node.js 26. | Deferred; the lab still passes. |
| Default values (timeouts, high-water marks, `maxBuffer`, stability levels) are date-sensitive. | Recheck against the installed release when updating the module. |
| Keyboard and screen-reader behaviour were not tested. | Deferred to an accessibility pass. |
| Lesson 10 reported a 415 px layout viewport under a 390 px emulation override. | No page-level horizontal scrolling was observed; exact-fit verification is deferred. |
