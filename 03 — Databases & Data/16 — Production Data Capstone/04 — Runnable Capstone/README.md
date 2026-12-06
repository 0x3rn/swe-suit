# 04 — Runnable Capstone: Meridian Ledger & Commerce Data Engine

A **zero-dependency, production-grade multi-tenant data engine** built on Node.js (`v24+` / `v26+`) using the built-in `node:sqlite` (`DatabaseSync`), `node:crypto`, `node:test`, and `node:assert/strict`. No `npm install` required.

## Quickstart

```bash
cd "04 — Runnable Capstone"
node --test
node demo.mjs
```

## Architecture & Guarantees Implemented

1. **Versioned SQL Migrations (`migrations/` + `schema_migrations`)**
   - `001_initial_schema.sql`: `STRICT` tables, composite tenant-scoped primary/foreign keys `(tenant_id, account_id)` and `(tenant_id, tx_id)`, signed double-entry `CHECK` constraints, FTS5 `products_fts` virtual table with INSERT/UPDATE/DELETE sync triggers, `idempotency_keys`, partial-indexed `outbox_events`, `processed_events`, and SHA-256 `audit_log`.
   - `002_expand_currency_and_metadata.sql`: Safe additive expand migration adding `risk_tier`, `currency_code`, `sku_normalized`, and reporting indexes without breaking v1 contracts.
2. **Double-Entry Financial Ledger (`postTransfer`)**
   - Integer minor units (`amount_cents`) — zero floating-point drift.
   - Strict `BEGIN IMMEDIATE` serialization, optimistic concurrency (`version = version + 1`), sufficient-funds enforcement, and a tenant `SYSTEM_GENESIS` equity clearing account so every penny sums to `0`.
3. **Idempotent API Semantics (`idempotency_keys`)**
   - Scoped to `PRIMARY KEY (tenant_id, idempotency_key)`.
   - Exact retry returns cached response with `replayed: true` without re-debiting.
   - Reusing an existing key with a modified payload throws `DomainError("IDEMPOTENCY_CONFLICT", ..., 409)`.
4. **Transactional Outbox & Consumer Deduplication (`relayOutboxBatch`)**
   - Domain write + `outbox_events` insert happen inside the exact same ACID transaction.
   - Consumer delivery tracks `(consumer_name, event_id)` in `processed_events` to guarantee idempotent at-least-once processing.
5. **FTS5 BM25 Full-Text Search (`searchProducts`)**
   - Weighted BM25 ranking across `name`, `description`, `category`, and `sku` with strict `tenant_id` filtering and automatic trigger sync.
6. **Tamper-Evident Audit Log & Automated Reconciliation (`verifyIntegrity`)**
   - Every mutation appends a SHA-256 hash-chained `audit_log` row linking `prev_hash -> entry_hash`.
   - `verifyIntegrity()` validates zero-sum journals, materialized balance parity, and the entire cryptographic hash chain.
7. **Safe Online Backups (`backupToFile`)**
   - Uses `VACUUM INTO ?` for transactionally consistent online snapshots verifiable by opening and auditing the restored database.

## File Inventory

- `package.json` — ESM package manifest (`node --test` and `node demo.mjs`)
- `migrations/001_initial_schema.sql` — Core multi-tenant OLTP + ledger + FTS5 + outbox + audit DDL
- `migrations/002_expand_currency_and_metadata.sql` — Additive expand migration
- `engine.mjs` — Core `createDataEngine(dbPath)` implementation
- `demo.mjs` — End-to-end runnable showcase
- `engine.test.mjs` — 15 automated unit, integration, index-plan, chaos, and backup/restore tests
