# 02 — Node.js (100% Plain-English Hub — Node 22 / 24 / 26 LTS)

A complete, zero-dependency learning hub aligned with current official `nodejs.org` documentation (Node.js 22, 24, and 26 LTS), combining interactive browser lessons with a **real runnable `node --test` terminal lab suite**.

## Contents

- **`index.html`** — Visual hub dashboard.
- **`01 — Core Lessons/`** — 10 plain-English lessons with live interactive browser demos:
  1. `1. nodeRuntimeV8LibuvAndEventLoop.html` — V8, libuv, OS kernel vs. thread pool, Event Loop phases, `nextTick` vs. microtasks.
  2. `2. modulesEsmCommonJsAndNativeTypeScript.html` — ESM vs. CommonJS, `node:` built-ins, `import.meta.dirname`, `require(esm)`, native TypeScript type stripping (`node app.ts`).
  3. `3. fileSystemPathAndOsModules.html` — `node:fs/promises`, avoiding `*Sync` in HTTP servers, `node:path` traversal defense, `os.availableParallelism()`.
  4. `4. buffersStreamsAndBackpressure.html` — `Buffer.alloc`, 4 stream types, `stream/promises` `pipeline()`, backpressure, Web Streams interop.
  5. `5. eventsAsyncPatternsAndAsyncLocalStorage.html` — `EventEmitter` traps, `AbortController` / `AbortSignal.timeout()`, `AsyncLocalStorage` per-request tracing.
  6. `6. httpServerFetchAndNetworking.html` — Hardened `node:http` servers, body size limits, timeouts, native Undici `fetch()`, native `WebSocket`, `SIGTERM` graceful shutdown.
  7. `7. cryptoSecurityAndPermissionModel.html` — `node:crypto` (`randomBytes`, `scrypt`, HMAC + `timingSafeEqual`, AES-256-GCM), Node Permission Model (`--permission`, `--allow-fs-read`, `process.permission.has()`).
  8. `8. childProcessesWorkerThreadsAndClustering.html` — Worker Threads & pools, safe `execFile`/`spawn` (preventing shell injection), `node:cluster` vs. containers.
  9. `9. builtInSqliteTestingAndDevTooling.html` — Stable `node:sqlite` (`DatabaseSync`), `node:test` + mocking, `--watch`, `--env-file`, `util.parseArgs`.
  10. `10. performanceMemoryLeaksDiagnosticsAndProduction.html` — V8 GC generations, top 4 memory leaks, `monitorEventLoopDelay`, heap snapshots, crash-and-restart policy.
- **`02 — Practice & Challenges/interactive-node-challenges.html`** — 20-Q Mastery Quiz, 10-Level Node Bug Hunt, Live Event-Loop Predictor.
- **`03 — Interview Prep/`** — 200 structured Q&As (`1. NodeInterviewBasic.js` Q1–100 + `2. NodeInterviewAdvanced.js` Q101–200).
- **`04 — Runnable Node Labs/node-labs.test.mjs`** — Executable `node --test` lab suite proving core Node 26 APIs live in your terminal!
