# 00 — Database & Data Architecture Curriculum Map

Welcome to the architectural entrypoint for **Track 03 (`03 — Databases & Data`)**. Before mastering individual engines, SQL dialect nuances, or ORMs, this module builds the systems-thinking compass required to profile real workloads, pick defensible data engines, understand storage internals on disk and in RAM, avoid polyglot sync disasters, compare cloud/serverless economics, and evolve safely from a single database to horizontal scale.

---

## Module Structure

- [`index.html`](index.html) — Visual Learning Hub linking all 8 lessons, the interactive arcade, 200 interview Q&As, `README.md`, and `AUDIT.md`.
- `01 — Core Lessons/`
  - `db-map-styles.css` — Deep Indigo & Slate shared theme (`#3730a3`, `#4f46e5`, `#1e1b4b`, `#e0e7ff`).
  - `1. dataSystemsLandscapeOltpOlapHtapAndModels.html` — OLTP vs OLAP vs HTAP, all 8 database models + Interactive Database Paradigm Selector.
  - `2. workloadProfilingLatencyConsistencyAndAccessPatterns.html` — Read/write ratios, p50/p95/p99 tail latency, consistency spectrum, hot keys, working set vs RAM + Interactive Workload Profiler.
  - `3. choosingRelationalVsNoSqlDocumentKvGraphSearch.html` — Objective engine matrix (PostgreSQL, MySQL, SQLite, MongoDB, Redis, Cassandra/DynamoDB, Neo4j, Elasticsearch/pgvector) + Interactive Engine Decision Advisor.
  - `4. storageEngineInternalsBTreeLsmColumnarAndInMemory.html` — B+Tree page splits, LSM-Tree MemTables/SSTables/compaction/Bloom filters, Columnar Parquet/ClickHouse, In-Memory engines + Interactive Storage Engine Tradeoff Comparator.
  - `5. polyglotPersistenceAndDataGravity.html` — Why "Just Use Postgres" wins 85% of startups, data gravity, dual-write pitfalls, Transactional Outbox/CDC, operational tax + Interactive Architecture Complexity Estimator.
  - `6. cloudManagedServerlessAndSelfHostedDatabases.html` — RDS/Aurora, Neon, Supabase, PlanetScale/Vitess, Turso/libSQL, Cloudflare D1, Atlas, DynamoDB, Upstash, self-hosted Kubernetes/Patroni, connection pooling, egress + Interactive Hosting Selector.
  - `7. track03CurriculumRoadmapAndMasteryMatrix.html` — Complete guided map of Track 03 Modules 00–16, prerequisites, role-based study tracks, and milestones + Interactive Learning Path Planner.
  - `8. databaseEvolutionMonolithToScaleAndMigrationStrategy.html` — 8-stage evolutionary scaling ladder and zero-downtime Expand-and-Contract migrations + Interactive Scaling Stage Advisor.
- `02 — Practice & Challenges/`
  - `interactive-db-map-challenges.html` — 100% offline 3-mode Practice Arcade (20-question Mastery Quiz, 10-level Production Architecture Bug Hunt, and Live Data Stack & ADR Blueprint Generator).
- `03 — Interview Prep/`
  - `1. DbMapBasic.js` — 100 Basic/Core interview Q&As (Node/CommonJS exportable).
  - `2. DbMapAdvanced.js` — 100 Senior/Staff interview Q&As (Node/CommonJS exportable).
- [`AUDIT.md`](AUDIT.md) — Automated verification log confirming script parsing, link integrity, HTML hygiene, and Q&A counts.

---

## Complete Topic Coverage Checklist

- [x] OLTP vs OLAP vs HTAP workload separation & real production examples
- [x] All 8 database models: Relational, Document, Key-Value, Wide-Column, Graph, Time-Series, Search, Vector
- [x] Read/write ratios, p50/p95/p99 tail-latency amplification, working set vs RAM buffer pool
- [x] Consistency spectrum: Linearizability, Read-Your-Own-Writes, Bounded Staleness, Eventual Consistency
- [x] Hot keys, key skew, flash-sale lock contention, N+1 queries, `pg_stat_statements` profiling
- [x] Relational vs NoSQL decision matrix (PostgreSQL, MySQL/InnoDB, SQLite, MongoDB, Redis/Valkey, Cassandra/DynamoDB, Neo4j, Elasticsearch/pgvector)
- [x] Schema-on-write vs schema-on-read and debunks of the "schemaless NoSQL" myth
- [x] Storage engine internals: B+Trees & page splits (UUIDv4 vs UUIDv7), LSM-Trees (WAL/MemTable/SSTable/Compaction/Bloom Filters), Columnar (Parquet/ClickHouse), In-Memory (Redis/Valkey)
- [x] Read, Write, and Space Amplification (RUM Conjecture)
- [x] Polyglot Persistence, Data Gravity, Operational Tax, and "Just Use Postgres"
- [x] Dual-write failure modes, Transactional Outbox, and WAL-based CDC (Debezium)
- [x] Cloud Managed, Serverless, Edge, and Self-Hosted topologies (RDS/Aurora, Neon, Supabase, PlanetScale/Vitess, Turso/libSQL, Cloudflare D1, Atlas, DynamoDB, Upstash, K8s/Patroni)
- [x] Serverless connection pooling (PgBouncer/Supavisor), cold starts, cloud egress, and vendor lock-in
- [x] Complete Track 03 Roadmap across Modules 00–16 with role-based learning paths
- [x] 8-Stage Evolutionary Scaling Ladder (Indexing → Vertical → Pooling → Caching → Read Replicas → Partitioning → CQRS/CDC → Sharding)
- [x] Zero-downtime Expand-and-Contract migrations, `CREATE INDEX CONCURRENTLY`, `NOT VALID` constraints, and `lock_timeout`
- [x] 200 structured Interview Q&As (100 Basic + 100 Senior/Staff)
