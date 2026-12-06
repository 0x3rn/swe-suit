# 04 — SQLite Complete Production Curriculum

A complete, plain-English, zero-setup production curriculum for **SQLite 3** — covering single-file B-Tree internals, `STRICT` tables, WAL concurrency, production `PRAGMA` tuning, built-in JSON1 / FTS5 / R-Tree engines, `EXPLAIN QUERY PLAN`, 100k+/sec bulk writes, modern edge/replication stacks (Litestream, LiteFS, Turso/libSQL, Cloudflare D1, Browser WASM + OPFS), and safe online backups & migrations.

## What Is Included

- **[index.html](index.html)** — Master visual curriculum dashboard.
- **`01 — Core Lessons/`** — 8 comprehensive, analogy-driven HTML lessons, each with a dedicated offline interactive simulator/lab:
  1. `1. sqliteArchitectureSingleFileEngineAndUseCases.html` — In-process zero-network-hop architecture, `.db`/`-wal`/`-shm` B-Tree format, 100k+ reads/sec & N+1 math, SQLite vs PostgreSQL, and **Interactive SQLite Fit Evaluator**.
  2. `2. dynamicTypeAffinityStrictTablesRowidAndGeneratedColumns.html` — 5 storage classes, flexible type affinity vs `STRICT` tables (3.37+), `INTEGER PRIMARY KEY` (`rowid`) vs `AUTOINCREMENT`, `WITHOUT ROWID`, `GENERATED ALWAYS AS ... VIRTUAL/STORED`, `ANY`, and **Interactive Type Affinity vs STRICT Simulator**.
  3. `3. concurrencyWalModeBusyTimeoutAndSingleWriterDesign.html` — Rollback Journal vs WAL mode, concurrent readers + 1 writer, `BEGIN IMMEDIATE` upgrade-deadlock prevention, `busy_timeout = 5000`, `synchronous = NORMAL`, WAL checkpointing (`PASSIVE`, `FULL`, `RESTART`, `TRUNCATE`), and **Interactive WAL Lock & Transaction Flow Simulator**.
  4. `4. productionPragmasForeignKeysCacheMmapAndOptimize.html` — Persistent vs per-connection `PRAGMA` checklist (`foreign_keys = ON`, `journal_mode = WAL`, `synchronous = NORMAL`, `busy_timeout = 5000`, `cache_size = -64000`, `temp_store = MEMORY`, `mmap_size`, `PRAGMA optimize`), and **Interactive Production Pragma Generator**.
  5. `5. json1Fts5FullTextSearchRTreeAndVirtualTables.html` — Built-in `JSON1` (`json_extract`, `->` vs `->>`, `json_each`, `json_tree`, `JSONB`, expression indexes), `FTS5` (BM25 ranking, `highlight()`, `snippet()`, external-content sync triggers), `R-Tree` spatial indexes, `UPSERT`, `RETURNING`, virtual tables, and **Interactive FTS5 & JSON1 Query Builder**.
  6. `6. queryPlanningExplainQueryPlanIndexesAndBulkWrites.html` — Reading `EXPLAIN QUERY PLAN` (`SCAN`, `SEARCH USING INDEX`, `USING COVERING INDEX`, `USE TEMP B-TREE`), covering/partial/expression indexes, why unbatched inserts run at ~50/sec vs 100k+/sec batched transactions, prepared statement reuse, and **Interactive Bulk Write Throughput Calculator**.
  7. `7. modernProductionSqliteLitestreamLitefsTursoD1AndWasm.html` — Litestream S3/R2 WAL streaming, LiteFS FUSE replicas, libSQL/Turso embedded replicas, Cloudflare D1, Node.js built-in `node:sqlite` vs `better-sqlite3`, `sql.js` vs official SQLite WASM + OPFS, and **Interactive SQLite Deployment Topology Picker**.
  8. `8. backupsVacuumIntoIntegrityChecksMigrationsAndTesting.html` — Why `cp` corrupts live WAL databases, safe Online Backup API & `VACUUM INTO`, `PRAGMA integrity_check` / `quick_check` / `foreign_key_check`, `PRAGMA user_version` migrations, 12-step table-rebuild pattern, `:memory:` vs temp-file tests, and **Interactive Safe Backup & Migration Ops Generator**.
- **`02 — Practice & Challenges/interactive-sqlite-challenges.html`** — Offline Interactive Mastery Arcade:
  - 20-question SQLite production mastery quiz with scoring & explanations
  - 10-level SQLite production bug hunt
  - Interactive Schema, Index & Query Challenge Builder
- **`03 — Interview Prep/`** — 200 structured Node-loadable Interview Q&As:
  - `1. SqliteBasic.js` (EXACTLY 100 Basic & Core Production Q&As, IDs 1–100)
  - `2. SqliteAdvanced.js` (EXACTLY 100 Senior & Staff Internals/Ops Q&As, IDs 101–200)
- **`AUDIT.md`** — Automated verification log.

## Complete Topic Coverage Checklist

- [x] In-process embedded architecture, single `.db` B-Tree format + `-wal`/`-shm`
- [x] 100k+ reads/sec sub-millisecond latency & N+1 network-hop elimination
- [x] SQLite vs PostgreSQL architectural trade-offs & Database-Per-Tenant pattern
- [x] 5 storage classes (`NULL`, `INTEGER`, `REAL`, `TEXT`, `BLOB`), flexible affinity quirks, `STRICT` tables & `ANY`
- [x] `INTEGER PRIMARY KEY` (`rowid` alias), why `AUTOINCREMENT` hurts, `WITHOUT ROWID` clustered tables
- [x] `GENERATED ALWAYS AS (...) VIRTUAL` vs `STORED`
- [x] Rollback Journal vs WAL mode, concurrent readers + 1 writer, `BEGIN IMMEDIATE` deadlock prevention
- [x] `busy_timeout = 5000`, `synchronous = NORMAL` in WAL, WAL checkpoint modes & checkpoint starvation
- [x] Complete Production PRAGMA checklist (`foreign_keys = ON`, `cache_size = -64000`, `temp_store = MEMORY`, `mmap_size`, `PRAGMA optimize`)
- [x] Built-in `JSON1` (`json_extract`, `->` vs `->>`, `json_each`, `json_tree`, `JSONB`, expression indexes)
- [x] `FTS5` full-text search (BM25 `ASC`, `highlight()`, `snippet()`, external-content triggers)
- [x] `R-Tree` spatial indexes, `RETURNING`, `UPSERT` (`ON CONFLICT`), triggers & virtual tables
- [x] `EXPLAIN QUERY PLAN` decoding, covering/partial/expression indexes, 50/sec vs 100k+/sec bulk writes & prepared statement reuse
- [x] Litestream, LiteFS, libSQL/Turso embedded replicas, Cloudflare D1, Node `node:sqlite`, `better-sqlite3`, `sql.js` vs SQLite WASM + OPFS
- [x] Safe backups (`VACUUM INTO`, Online Backup API), why `cp` corrupts live WAL DBs, `integrity_check` / `quick_check`, `user_version` migrations, 12-step table-rebuild pattern, `:memory:` & temp-file test suites

## How to Use

Open `index.html` directly in any browser — 100% offline, zero build step or external CDN required.
