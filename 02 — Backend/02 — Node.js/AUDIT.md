# Audit & 100% Coverage Matrix — 02 Node.js

Verified against current `nodejs.org` official documentation (Node.js 22 LTS, 24 LTS, and 26 LTS):
- Event Loop, libuv thread pool, `process.nextTick`, microtask queues, `setImmediate`
- ESM & CommonJS interoperability, `node:` built-in specifier prefix, `import.meta.dirname`, `require(esm)` enabled by default, native TypeScript type stripping (`node app.ts`)
- `node:fs/promises`, `node:path` traversal safety, `node:os` (`availableParallelism`), `Buffer`, `node:stream/promises` (`pipeline`), Web Streams interop
- `EventEmitter`, `AbortController` / `AbortSignal.timeout()` / `AbortSignal.any()`, `AsyncLocalStorage`
- `node:http` hardened server configuration, Undici native `fetch()`, native `WebSocket`, graceful shutdown (`SIGTERM`/`SIGINT` + `.unref()`)
- `node:crypto` (`randomBytes`, `scrypt`, HMAC + `timingSafeEqual`, AES-256-GCM) & Stable Permission Model (`--permission`, `--allow-fs-read`, `process.permission.has()`)
- `node:worker_threads`, `node:child_process` (`execFile`/`spawn` shell safety), `node:cluster`
- Stable `node:sqlite` (`DatabaseSync`), `node:test` + `node:assert/strict` + mocking, `--watch`, `--env-file`, `util.parseArgs`
- V8 GC, `process.memoryUsage()`, `perf_hooks.monitorEventLoopDelay()`, heap snapshots, crash recovery

## Coverage Matrix

| Domain | Lesson(s) | Interactive / Live Lab | Interview Prep |
| :--- | :--- | :--- | :--- |
| V8, libuv, Thread Pool & Event Loop Phases | Lesson 1 | Quiz + Predictor + `node-labs.test.mjs` | Basic Q1–16, Adv Q101–112 |
| ESM, CJS, `require(esm)` & Native TypeScript | Lesson 2 | Quiz + Bug Hunt | Basic Q17–30, Adv Q113–124 |
| `node:fs/promises`, `node:path` Safety, `node:os` | Lesson 3 | Quiz + Bug Hunt + `node-labs.test.mjs` | Basic Q31–44, Adv Q125–134 |
| Buffers, Streams, `pipeline()` & Backpressure | Lesson 4 | Quiz + Bug Hunt + `node-labs.test.mjs` | Basic Q45–58, Adv Q135–146 |
| `EventEmitter`, `AbortSignal`, `AsyncLocalStorage` | Lesson 5 | Quiz + Bug Hunt + `node-labs.test.mjs` | Basic Q59–70, Adv Q147–156 |
| `node:http`, Native `fetch()`, WebSockets, `SIGTERM` | Lesson 6 | Quiz + Bug Hunt + `node-labs.test.mjs` | Basic Q71–82, Adv Q157–166 |
| `node:crypto` & Stable Permission Model | Lesson 7 | Quiz + Bug Hunt + `node-labs.test.mjs` | Basic Q83–92, Adv Q167–178 |
| Worker Threads, `execFile`/`spawn`, Cluster | Lesson 8 | Quiz + Bug Hunt | Basic Q93–100, Adv Q179–186 |
| Built-In `node:sqlite`, `node:test`, CLI Flags | Lesson 9 | Quiz + `node-labs.test.mjs` | Adv Q187–194 |
| V8 GC, Memory Leaks, Diagnostics & Prod Hardening | Lesson 10 | Quiz + Bug Hunt | Adv Q195–200 |
