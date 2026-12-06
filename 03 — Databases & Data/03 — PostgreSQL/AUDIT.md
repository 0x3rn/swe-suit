# AUDIT — `03 — Databases & Data / 03 — PostgreSQL`

## Technical Accuracy & Release Verification Scope
Verified against PostgreSQL 16, PostgreSQL 17, and PostgreSQL 18 production documentation and internals:
- **PostgreSQL 16:** Logical replication from standby servers, `pg_stat_io` unified I/O statistics view, parallel `FULL`/`RIGHT` hash joins, SIMD JSON/ASCII optimizations.
- **PostgreSQL 17:** `TidStore` radix-tree vacuum memory (removing the 1 GB vacuum memory cap), Streaming I/O for sequential scans & `ANALYZE`, SQL/JSON `JSON_TABLE()`, native incremental backups (`summarize_wal` + `pg_basebackup --incremental`), `COPY ... ON_ERROR ignore`, `MERGE ... RETURNING`.
- **PostgreSQL 18:** Asynchronous I/O (`io_method = io_uring | worker | sync`), native `uuidv7()`, Virtual Generated Columns (default), B-Tree Skip Scan, `OLD`/`NEW` references in `RETURNING`, `pg_upgrade` preserving optimizer statistics, data checksums enabled by default, OAuth 2.0 auth.

## Automated Self-Verification Checklist
- **HTML Inventory (11 files):** `index.html`, 9 Core Lessons (`01 — Core Lessons/1..9`), and 1 Interactive Arcade (`02 — Practice & Challenges/interactive-postgres-challenges.html`).
- **Shared Theme CSS (1 file):** `01 — Core Lessons/postgres-styles.css` (Postgres Steel Blue `#1e40af` / `#336791` / `#0f294a` / `#dbeafe`).
- **Inline `<script>` Validation:** All 10 inline `<script>` blocks (9 interactive lesson labs + 1 multi-mode arcade) parsed cleanly via Node.js `new vm.Script(...)` with 0 syntax errors.
- **Link Integrity:** Every relative `href`/`src` across all 11 HTML files decoded and verified against disk (`0` broken links, `0` external CDN dependencies).
- **HTML Hygiene:** `0` raw Markdown backticks found in HTML prose across all 11 HTML files.
- **Interview Banks:** `1. PostgresBasic.js` (`100` items, IDs `1..100`) and `2. PostgresAdvanced.js` (`100` items, IDs `101..200`) loaded cleanly via Node `require()` (`200` total Q&As).
