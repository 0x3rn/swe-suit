# AUDIT — `03 — Databases & Data / 04 — SQLite`

## Technical Scope & Verification Reference
Verified against official SQLite 3 documentation (`sqlite.org`), including modern production features through SQLite 3.45–3.46+:
- **Storage & Types:** 5 storage classes (`NULL`, `INTEGER`, `REAL`, `TEXT`, `BLOB`), `STRICT` tables (3.37+), `ANY` column escape hatch, `INTEGER PRIMARY KEY` (`rowid`) vs `AUTOINCREMENT`, `WITHOUT ROWID`, and `GENERATED ALWAYS AS ... VIRTUAL/STORED` (3.31+).
- **Concurrency & WAL:** Write-Ahead Logging (`PRAGMA journal_mode = WAL`), `BEGIN IMMEDIATE` snapshot-upgrade deadlock prevention, `PRAGMA busy_timeout`, `PRAGMA synchronous = NORMAL`, and WAL checkpointing (`PASSIVE`, `FULL`, `RESTART`, `TRUNCATE`).
- **Production PRAGMAs:** Persistent (`journal_mode`) vs per-connection (`foreign_keys = ON`, `synchronous`, `busy_timeout`, negative `cache_size`, `temp_store = MEMORY`, `mmap_size`, `PRAGMA optimize` / `0x10002`).
- **Extensions & Query Planning:** Built-in `JSON1` (`->`, `->>`, `json_extract`, `json_each`, `json_tree`, `JSONB`), `FTS5` (BM25 `ASC`, `highlight()`, `snippet()`, external-content sync triggers), `R-Tree`, `UPSERT`, `RETURNING` (3.35+), `EXPLAIN QUERY PLAN`, covering/partial/expression indexes, and batched `BEGIN IMMEDIATE ... COMMIT` writes.
- **Modern Ecosystem & Operations:** Litestream, LiteFS, Turso/libSQL embedded replicas, Cloudflare D1, Node.js `node:sqlite` & `better-sqlite3`, official SQLite WASM + OPFS (`opfs-sahpool`), safe `VACUUM INTO` & Online Backup API, `PRAGMA integrity_check` / `quick_check` / `foreign_key_check`, `PRAGMA user_version` migrations, and the 12-step foreign-key-safe table-rebuild pattern.

## Automated Node.js Verification Checklist
- 15 module files verified present and non-empty (`index.html`, `README.md`, `AUDIT.md`, 1 CSS, 8 core lessons, 1 interactive arcade, 2 interview Q&A banks).
- 10 HTML files (`index.html`, 8 core lessons, 1 interactive arcade) validated for zero raw Markdown backticks in HTML prose and zero external CDN requests (100% offline).
- 1 shared CSS theme (`01 — Core Lessons/sqlite-styles.css`) styled in Sky Cyan & Slate (`#0284c7`, `#0ea5e9`, `#0c4a6e`, `#e0f2fe`).
- 9 inline `<script>` blocks syntax-checked via Node.js `vm.Script` (`0` syntax errors) and 73 `document.getElementById(...)` references verified against static HTML `id` attributes (`0` missing IDs).
- 80 relative `href`/`src` links across every HTML file resolved against disk (`0` broken links).
- 200 Interview Q&As verified via Node.js `require()`:
  - `03 — Interview Prep/1. SqliteBasic.js`: 100 items (sequential IDs `1..100`)
  - `03 — Interview Prep/2. SqliteAdvanced.js`: 100 items (sequential IDs `101..200`)
