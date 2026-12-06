# 16 — Production Data Capstone (Meridian Ledger & Commerce)

The capstone module of **03 — Databases & Data**, uniting relational schema engineering, double-entry financial accounting, multi-tenant isolation, indexing & `EXPLAIN` discipline, idempotency & concurrency control, transactional outbox, full-text search, zero-downtime migrations, backups/reconciliation, and production SRE operations into one end-to-end runnable platform.

## Module Structure

- `index.html` — Module Learning Hub linking all lessons, arcade, 200 interview Q&As, runnable capstone, and audit log
- `01 — Core Lessons/` — 8 comprehensive interactive HTML lessons + Royal Indigo & Gold stylesheet (`capstone-styles.css`)
- `02 — Practice & Challenges/interactive-capstone-challenges.html` — 3-mode offline Practice Arcade (20-question Quiz, 10-level Bug Hunt, Live SQL Blueprint Lab)
- `03 — Interview Prep/` — 200 structured Node-loadable Q&As (`1. DataCapstoneBasic.js` Q1–100, `2. DataCapstoneAdvanced.js` Q101–200)
- `04 — Runnable Capstone/` — Zero-dependency Node.js (`v24+`/`v26+`, `node:sqlite`, `node:crypto`, `node:test`) production data engine with SQL migrations, `demo.mjs`, and 15 passing tests
- `AUDIT.md` — Automated self-verification log

## Complete Topic Checklist

- [x] **Lesson 01 — System Specification**: Meridian Ledger & Commerce end-to-end 7-subsystem architecture, SLOs, and Interactive Component Explorer
- [x] **Lesson 02 — Physical Schema & Invariants**: Exact DDL for `tenants`, `accounts`, `products`, `ledger_transactions`, `ledger_entries`, `idempotency_keys`, `outbox_events`, `audit_log`; integer cents, signed DEBIT/CREDIT `CHECK` constraints, `SYSTEM_GENESIS` equity clearing, composite tenant FKs, SQLite `STRICT`, PostgreSQL RLS, and Interactive Invariant Checker
- [x] **Lesson 03 — Indexing & EXPLAIN Plans**: Composite, covering (`INCLUDE`), partial (`WHERE status = 'PENDING'`), and FTS5/GIN indexes for the 6 critical paths; SQLite `EXPLAIN QUERY PLAN` & PostgreSQL `EXPLAIN (ANALYZE, BUFFERS)`; keyset pagination vs `OFFSET`; latency budgets (p95 < 15ms OLTP, < 40ms search); Interactive Query Plan Analyzer
- [x] **Lesson 04 — Concurrency, Idempotency & Outbox**: `UNIQUE (tenant_id, idempotency_key)` + SHA-256 `request_hash` (`409 Conflict`), optimistic concurrency (`version = version + 1`), deterministic AB-BA deadlock prevention, atomic domain + `outbox_events` commit, at-least-once relay + `processed_events` deduplication; Interactive Transfer & Retry Simulator
- [x] **Lesson 05 — Search Projection & Caching**: Trigger-synced external-content FTS5 (`bm25` weights + query sanitization) & PostgreSQL generated `tsvector` + GIN, tenant-namespaced cache-aside invalidation after SQL commit, TTL jitter, window-ranked revenue rollups; Interactive Search & Cache Sync Simulator
- [x] **Lesson 06 — Zero-Downtime Migrations**: Expand → Dual-Write → Chunked Backfill → `NOT VALID` / `VALIDATE CONSTRAINT` → `CREATE INDEX CONCURRENTLY` → Contract; `lock_timeout` protection against lock queue amplification; Interactive Cutover Stepper
- [x] **Lesson 07 — Backups, Reconciliation & Chaos**: Online `VACUUM INTO` & PostgreSQL PITR workflows, 3-layer integrity audit (`SUM(amount_cents) = 0`, materialized balance parity, SHA-256 `audit_log` hash chain), chaos fault injection matrix; Interactive Integrity Auditor
- [x] **Lesson 08 — Operations Runbook & Defense Rubric**: 10M ledger entries/month capacity model (TPS, storage, RAM working set, PgBouncer pool sizing), SLO alert thresholds, incident response playbook, and 10-point Staff Defense Scorer
- [x] **02 — Practice Arcade**: 20-question Quiz + 10-level Incident Bug Hunt + SQLite/PostgreSQL Blueprint Generator
- [x] **03 — Interview Prep**: 100 Basic/Core Q&As + 100 Senior/Staff Q&As (200 total)
- [x] **04 — Runnable Capstone**: Working `createDataEngine()`, migrations `001` & `002`, `demo.mjs`, and 15 automated tests (`node --test`)

## Run the Capstone Engine Locally

```bash
cd "04 — Runnable Capstone"
node --test
node demo.mjs
```
