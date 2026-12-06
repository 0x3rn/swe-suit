# AUDIT — `02 — Backend / 14 — Go`

## Official Documentation Verification Scope
Cross-checked against official `go.dev` release notes and standard library documentation:
- **Go 1.22–1.23:** Enhanced `net/http.ServeMux` (`"GET /items/{id}"`, `r.PathValue`), per-iteration `for` loop variable semantics, `log/slog`, `iter` (`iter.Seq`/`iter.Seq2` range-over-func).
- **Go 1.24 (Feb 2025):** Swiss Table built-in maps, `os.Root` (`os.OpenRoot`) directory sandboxing, `omitzero` JSON tag, `weak` pointers, `go.mod` `tool` directive.
- **Go 1.25 (Aug 2025):** Linux container-aware `GOMAXPROCS` (reads cgroup CPU limits natively), graduated `testing/synctest` deterministic concurrency testing bubbles, experimental Green Tea GC.
- **Go 1.26 (Feb 2026):** `new(expr)` expression syntax (e.g., `new("Alice")`, `new(30)`), **Green Tea GC enabled by default** (10–40% GC CPU reduction), ~30% faster CGO calls, self-referencing generic constraints, modernized `go fix`.
- **Go 1.27 (Aug 2026):** Stable **`encoding/json/v2`** & **`encoding/json/jsontext`** (strict UTF-8, duplicate key rejection, faster unmarshaling), **Generic Methods**, standard library **`uuid`** package, GA **Goroutine Leak Profiles**, and struct field selector keys.

## Automated Verification Checklist
- 14 HTML files (`index.html`, 12 lessons, 1 Arcade) checked for valid HTML5 structure.
- 1 shared CSS theme (`01 — Core Lessons/go-styles.css`) verified.
- 13 inline `<script>` blocks syntax-validated via Node `new Function()`.
- All relative `href` links resolved against disk (`0` broken links).
- 200 Interview Q&As (`1. GoBasic.js` IDs `1..100`, `2. GoAdvanced.js` IDs `101..200`) loaded via Node `require()`.
- Environment note: `go` CLI is not installed on this Windows host (`GO_NOT_INSTALLED`), so live `go test -race` was not executed.
