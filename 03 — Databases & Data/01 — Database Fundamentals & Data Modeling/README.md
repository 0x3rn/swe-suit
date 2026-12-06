# 01 — Database Fundamentals & Data Modeling

**Track:** `03 — Databases & Data` · **Module:** `01` · **Theme Palette:** Emerald Teal & Deep Pine (`#0f766e` / `#14b8a6` / `#134e4a` / `#ccfbf1`)

A complete, 100% offline-ready production curriculum covering relational foundations, key architecture, ERD design, normalization, ACID/WAL crash recovery, MVCC concurrency control, disk storage & index physics, enterprise schema patterns, and Kimball dimensional modeling.

---

## Folder Structure

- `index.html` — Module Hub linking all lessons, Practice Arcade, 200 Interview Q&As, `README.md`, and `AUDIT.md`
- `01 — Core Lessons/modeling-styles.css` — Shared responsive Emerald Teal stylesheet
- `01 — Core Lessons/` — 8 comprehensive interactive HTML lessons (each with plain-English analogies, SQL DDL, diagrams, pitfalls, and a vanilla-JS interactive simulator)
- `02 — Practice & Challenges/interactive-modeling-challenges.html` — Multi-mode Practice Arcade (20-question quiz, 10-level production bug hunt, Live PostgreSQL DDL Pattern Builder)
- `03 — Interview Prep/1. DataModelingBasic.js` — 100 Basic & Core interview Q&As (`Q1–Q100`)
- `03 — Interview Prep/2. DataModelingAdvanced.js` — 100 Senior & Staff interview Q&As (`Q101–Q200`)
- `AUDIT.md` — Automated self-verification log

---

## Complete Topic Coverage Checklist

### Lesson 01 — Relational Model, Keys, UUIDv7/ULID & Referential Integrity
- [x] Relations, tuples, domains, degree vs. cardinality
- [x] Superkeys, Candidate Keys, Primary Keys, Alternate Keys, Composite Keys, Foreign Keys
- [x] Natural Keys vs. Surrogate Keys
- [x] `INT` vs. `BIGINT IDENTITY` vs. `UUIDv4` vs. `UUIDv7` / `ULID` B-Tree locality & WAL/page-split impact
- [x] `VARCHAR(36)` UUID anti-pattern vs. native 16-byte `UUID` / `BINARY(16)`
- [x] Referential integrity (`ON DELETE RESTRICT`, `NO ACTION`, `CASCADE`, `SET NULL`, `SET DEFAULT`) & FK indexing rule
- [x] Interactive Lab: **Primary Key Strategy Evaluator**

### Lesson 02 — ERD Modeling, Relationships, Junction Tables & Polymorphic Traps
- [x] Conceptual → Logical → Physical ERD workflow
- [x] 1:1 (vertical partitioning), 1:N, and M:N associative junction tables with payload attributes & reverse indexes
- [x] Self-referencing hierarchies: Adjacency List (`WITH RECURSIVE`), Materialized Path (`ltree`), Closure Table, Nested Sets
- [x] Why polymorphic `(entity_type, entity_id)` breaks FK integrity
- [x] The 3 clean alternatives: Exclusive Arcs (`num_nonnulls`), Class-Table Inheritance / Shared Supertype Table, Dedicated Join Tables / Validated `JSONB`
- [x] Interactive Lab: **Relationship & Cardinality Modeler**

### Lesson 03 — Normalization (1NF–5NF, BCNF) & Intentional Denormalization
- [x] Update, Insertion, and Deletion anomalies
- [x] Functional dependencies (`X -> Y`)
- [x] 1NF, 2NF (partial dependencies), 3NF (transitive dependencies), BCNF, 4NF (multivalued dependencies), 5NF (join dependencies) with concrete before/after SQL schemas
- [x] Intentional denormalization: historical invoice price snapshots, materialized totals/counters, materialized views, and `GENERATED ALWAYS AS (...) STORED` columns
- [x] Interactive Lab: **Normalization Step-Through Diagnoser**

### Lesson 04 — ACID Transactions, WAL Durability & Crash Recovery
- [x] Atomicity, Consistency (application + DB constraint contract), Isolation, Durability
- [x] Write-Ahead Logging (WAL) rules, Group Commit, `fsync()`, torn pages (`full_page_writes` / Doublewrite Buffer), and checkpoints
- [x] Buffer Pool Steal / No-Force policy
- [x] ARIES-style Crash Recovery phases: Analysis → Redo ("Repeating History") → Undo (Losers + CLRs)
- [x] `synchronous_commit = off` vs. `fsync = off` danger
- [x] Interactive Lab: **WAL Crash Recovery Simulator**

### Lesson 05 — Concurrency Control, MVCC, Locking & Isolation Levels
- [x] Dirty Read, Non-Repeatable Read, Phantom Read, Lost Update, Write Skew
- [x] Read Uncommitted, Read Committed, Repeatable Read / Snapshot Isolation, Serializable (SSI)
- [x] PostgreSQL MVCC (heap tuples + `xmin`/`xmax`) vs. InnoDB MVCC (in-place + Undo Log)
- [x] 2PL pessimistic locking (`SELECT ... FOR UPDATE`, `SKIP LOCKED`) vs. Optimistic Concurrency Control (`version` columns + HTTP `409`)
- [x] Interactive Lab: **Isolation Anomaly Explorer**

### Lesson 06 — Disk Storage, Slotted Pages, Buffer Pool, Heap Files & Index Internals
- [x] 8 KB (PostgreSQL) & 16 KB (InnoDB) fixed pages, Slotted Pages (`(page, slot)` CTIDs), TOAST overflow
- [x] Buffer Pool eviction (Clock-Sweep / ring buffer / midpoint LRU preventing sequential flooding)
- [x] Sequential vs. random I/O & selectivity thresholds
- [x] Heap tables (PostgreSQL + HOT updates) vs. Clustered tables (InnoDB secondary index double lookup)
- [x] B+Tree structure & fanout math, Hash indexes, LSM-Trees (MemTable, SSTables, Bloom Filters, Compaction), Partial & Covering (`INCLUDE`) indexes, index bloat & fillfactor
- [x] Interactive Lab: **B+Tree Height, Fanout & Disk I/O Estimator**

### Lesson 07 — Temporal Audit, Soft Deletes, Multi-Tenancy & Double-Entry Ledgers
- [x] Soft delete traps (unique constraint breakage, FK leaks, query bugs, bloat, GDPR) vs. transactional Archive tables
- [x] Immutable audit logs & bitemporal modeling (`valid_time` vs. `transaction_time`, `EXCLUDE USING gist`)
- [x] Multi-tenancy: Shared DB/Schema (`tenant_id` + `FORCE ROW LEVEL SECURITY` + composite FKs) vs. Schema-per-Tenant vs. Database-per-Tenant (Silo / Hybrid)
- [x] Immutable double-entry financial ledger tables (integer minor units, zero-sum transactions, `idempotency_key`)
- [x] Interactive Lab: **Multi-Tenant Pattern Advisor**

### Lesson 08 — Dimensional Modeling: Star, Snowflake, Facts, Dimensions & SCDs
- [x] OLTP vs. OLAP modeling & storage orientation
- [x] Star Schema vs. Snowflake Schema
- [x] Kimball Grain definition & mixed-grain double-counting traps
- [x] Fact table types: Transaction, Periodic Snapshot, Accumulating Snapshot & measure additivity (additive, semi-additive, non-additive)
- [x] Dimension surrogate keys & Slowly Changing Dimensions (SCD Types 0, 1, 2, 3, 4, and 6)
- [x] Interactive Lab: **Slowly Changing Dimension (SCD) Type Simulator**

### Practice Arcade & Interview Prep
- [x] 20-Question Interactive Mastery Quiz with explanations & score reset
- [x] 10-Level Production Schema & Concurrency Bug Hunt
- [x] Live Production PostgreSQL DDL Pattern Builder (7 customizable templates)
- [x] 100 Basic/Core Interview Q&As (`1. DataModelingBasic.js`)
- [x] 100 Senior/Staff Interview Q&As (`2. DataModelingAdvanced.js`)
