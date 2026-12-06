# 14 — Modern Go Learning Hub (Go 1.24 · 1.25 · 1.26 & 1.27)

A thorough, plain-English, zero-setup production curriculum for modern **Go (Golang)** — verified against official `go.dev` release notes and standard library documentation through **Go 1.24**, **Go 1.25**, **Go 1.26 (Feb 2026)**, and **Go 1.27 (Aug 2026)**.

## What Is Included
- **[index.html](index.html)** — Master visual curriculum dashboard.
- **`01 — Core Lessons/`** — 12 deep, analogy-driven HTML lessons, each with an interactive browser lab/simulator:
  1. Go Philosophy, Static Binaries, G-M-P Scheduler, Container `GOMAXPROCS` & Go 1.22–1.27 Map
  2. Zero Values, Pointers, Go 1.26 `new(expr)`, Slice Internals, Runes & Go 1.24 Swiss Table Maps
  3. Structs, Receivers, Implicit Interfaces, Typed-Nil Trap, Generics, Go 1.27 Generic Methods & `iter.Seq`
  4. Error Handling (`%w`, `errors.Is`/`As`/`Join`), `defer` Mechanics & `panic`/`recover` Boundaries
  5. Goroutines, Channels, `select`, `context.Context`, Worker Pools, `errgroup` & Leak Prevention
  6. `sync` Primitives (`Mutex`/`RWMutex`/`Once`/`Pool`/`atomic`), `singleflight` & `-race` Detector
  7. Production `net/http`: `ServeMux` Routing, Middleware, Timeouts, Go 1.27 `encoding/json/v2` & Graceful Shutdown
  8. Resilient `http.Client`, Body-Drain Rule, SSRF `DialContext` Guard, Routers & Go gRPC
  9. Databases: `database/sql`, `pgxpool`, `sqlc` vs GORM, ACID Transactions & Pool Tuning
  10. Testing: Table-Driven Tests, `httptest`, Go 1.25 `testing/synctest`, Fuzzing & `b.Loop()` Benchmarks
  11. Observability: `log/slog`, `pprof`, Go 1.27 Goroutine Leak Profiles, OpenTelemetry & `go tool trace`
  12. Security (`os.Root`, Crypto, `govulncheck`), Escape Analysis, `GOMEMLIMIT`/Green Tea GC & Scratch Docker
- **`02 — Practice & Challenges/interactive-go-challenges.html`** — Offline Interactive Arcade (20-question Go 1.24–1.27 quiz, 10-level Go production bug hunt, Live Modern Go Code Generator).
- **`03 — Interview Prep/`** — 200 structured Node-loadable Interview Q&As:
  - `1. GoBasic.js` (Q1–Q100)
  - `2. GoAdvanced.js` (Q101–Q200)

## How to Use
Open `index.html` directly in any browser — 100% offline, zero build step required.
