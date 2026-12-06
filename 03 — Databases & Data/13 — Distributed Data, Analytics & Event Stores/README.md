# 13 — Distributed Data, Analytics & Event Stores

A complete, offline, Principal-engineer-grade curriculum covering distributed consensus, replication, sharding, reliable event streaming, columnar OLAP analytics, open Data Lakehouses, time-series engines, and globally distributed NewSQL systems.

## What Is Included
- **[index.html](index.html)** — Master visual curriculum hub.
- **`01 — Core Lessons/`** — 8 comprehensive, analogy-driven HTML lessons, each with a working vanilla-JS interactive simulator:
  1. **CAP, PACELC, Consistency Models & Raft Consensus** — Why partitions `P` are inevitable, CP vs AP, PACELC latency vs consistency, Linearizability → Eventual spectrum, Raft terms, leader election, log replication & majority quorum.
  2. **Replication Topologies, Quorums & CRDTs** — Single-leader (sync/semi-sync/async, failover split-brain), multi-leader (LWW vs CRDTs), leaderless Dynamo (`W + R > N`, sloppy quorums, hinted handoff, read repair, Merkle trees), session guarantees (Read-Your-Writes, Monotonic Reads).
  3. **Partitioning, Sharding, Consistent Hashing, Hot Spots & Sagas** — Range vs hash partitioning, consistent hashing + virtual nodes, celebrity hot-key salting, local vs global secondary indexes, 2PC blocking failure modes, Orchestrated vs Choreographed Sagas.
  4. **Transactional Outbox, Debezium CDC & Idempotent Consumers** — Dual-Write failure modes, single-transaction Transactional Outbox, PostgreSQL WAL logical replication via Debezium + Outbox Router SMT, `max_slot_wal_keep_size`, at-least-once delivery + `processed_events` idempotent inbox.
  5. **Event Streaming (Kafka & Redpanda), Event Sourcing & CQRS** — Topics, partitions, offsets, partition keys for ordering, consumer group parallelism, ISR & `acks=all`, log compaction, KRaft vs Redpanda, Event Sourcing with optimistic concurrency & snapshots, CQRS read projections.
  6. **OLAP & Columnar Analytics (DuckDB, ClickHouse, Snowflake, BigQuery)** — Row vs columnar storage, column pruning, zone maps, dictionary/RLE/delta compression, SIMD vectorized execution, embedded DuckDB, ClickHouse `MergeTree` + incremental materialized rollups, cloud warehouse cost guardrails.
  7. **Data Lakes, Lakehouses, Parquet, Iceberg, Delta Lake & dbt Medallion** — Object storage economics, Apache Parquet row groups, escaping data swamps, Apache Iceberg & Delta Lake ACID snapshots, time-travel, field-ID schema evolution, hidden/partition evolution, Bronze → Silver → Gold Medallion tiers, dbt incremental models & data tests.
  8. **Time-Series & NewSQL (TimescaleDB, Spanner, CockroachDB, FoundationDB)** — TimescaleDB hypertables, hybrid row-to-columnar compression, chunk-drop retention, continuous aggregates, InfluxDB high-cardinality traps, Google Spanner TrueTime + Commit Wait, CockroachDB Multi-Raft + HLC, FoundationDB ordered KV + Deterministic Simulation Testing.
- **`02 — Practice & Challenges/interactive-distributed-data-challenges.html`** — 3-mode offline Interactive Arcade (20-question mastery quiz, 10-level production incident bug hunt, Live SQL/Config Blueprint Generator).
- **`03 — Interview Prep/`** — 200 structured Node-loadable Interview Q&As:
  - `1. DistributedDataBasic.js` (Q1–Q100)
  - `2. DistributedDataAdvanced.js` (Q101–Q200)

## Complete Topic Coverage Checklist
- [x] CAP Theorem & PACELC Framework
- [x] Consistency Models (Linearizability, Sequential, Causal, Read-Your-Writes, Monotonic Reads, Eventual)
- [x] Raft Consensus (Terms, Leader Election, Log Replication, Majority Quorum, Split-Brain Fencing)
- [x] Single-Leader, Multi-Leader (LWW vs CRDTs), and Leaderless Dynamo (`W + R > N`, Sloppy Quorums, Hinted Handoff, Read Repair, Merkle Trees)
- [x] Range vs Hash Partitioning, Consistent Hashing + Virtual Nodes, Hot-Key Salting, Local vs Global Secondary Indexes
- [x] Two-Phase Commit (2PC) Blocking Tradeoffs & Saga Pattern (Orchestration vs Choreography + Compensations)
- [x] Dual-Write Problem, Transactional Outbox, Debezium WAL CDC & Idempotent Inbox (`processed_events`)
- [x] Kafka / Redpanda Architecture (Partitions, Offsets, Keys, Consumer Groups, ISR, Compaction), Event Sourcing & CQRS
- [x] Columnar OLAP (DuckDB, ClickHouse `MergeTree`, Snowflake, BigQuery, Column Pruning, Compression, SIMD, Rollups)
- [x] Data Lakes vs Lakehouses (Parquet, Apache Iceberg, Delta Lake, ACID Snapshots, Time-Travel, Hidden Partitioning, Medallion, dbt)
- [x] Time-Series (TimescaleDB Hypertables, Compression, Continuous Aggregates, InfluxDB) & NewSQL (Spanner TrueTime, CockroachDB Raft/HLC, FoundationDB DST)

## How to Use
Open `index.html` directly in any browser — 100% offline, zero external CDNs or build step required.
