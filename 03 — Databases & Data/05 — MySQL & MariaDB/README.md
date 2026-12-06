# 05 — MySQL & MariaDB (MySQL 8.4 LTS · 9.x & MariaDB 11.4 LTS)

A complete, offline-first production curriculum mastering **MySQL 8.4 LTS / 9.x** and **MariaDB 11.4 LTS** — from InnoDB physical B+Tree storage internals and locking anomalies through GTID replication, ProxySQL/Vitess scaling, zero-downtime Online DDL, and hot physical PITR operations.

## Module Structure

- **`index.html`** — Module Learning Hub linking all 8 Core Lessons, Interactive Arcade, 200 Interview Q&As, `README.md`, and `AUDIT.md`.
- **`01 — Core Lessons/mysql-styles.css`** — Shared Ocean Teal & Warm Amber theme (`#0369a1` primary, `#0284c7` mid, `#0c4a6e` dark, `#e0f2fe` soft).
- **`01 — Core Lessons/`** — 8 comprehensive interactive lessons:
  1. `1. mysql84AndMariadb114ArchitectureAndEngineMap.html` — MySQL 8.4 LTS / 9.x vs MariaDB 11.4 LTS divergence, thread-per-connection model, SQL layer vs pluggable storage engines (`InnoDB`, `MyRocks`, `Aria`, `ColumnStore`), decision matrix + **Interactive MySQL vs MariaDB Selector**.
  2. `2. innodbInternalsClusteredIndexBufferPoolRedoUndoDoublewrite.html` — InnoDB clustered Primary Key B+Tree, UUIDv4 page splits & secondary index bloat, double lookup, `innodb_buffer_pool_size`, Redo vs Undo logs, Change Buffer, Doublewrite Buffer + **Interactive InnoDB Page & Buffer Pool Estimator**.
  3. `3. dataTypesUtf8mb4CollationsStrictModeJsonAndGeneratedCols.html` — `utf8` (`utf8mb3`) emoji bug vs `utf8mb4` (`utf8mb4_0900_ai_ci` / `utf8mb4_uca1400_ai_ci`), `STRICT_TRANS_TABLES` / `sql_mode`, `DECIMAL` vs `DOUBLE`, `DATETIME` vs `TIMESTAMP` (2038 cliff), `BINARY(16)` `UUID_TO_BIN(uuid, 1)`, `JSON` + virtual/stored generated column & multi-valued indexing + **Interactive Data Type & Collation Advisor**.
  4. `4. indexingCompositePrefixFunctionalInvisibleAndExplainAnalyze.html` — Leftmost prefix rule, covering indexes, prefix indexes, functional indexes (`INDEX ((LOWER(email)))`), invisible/ignored indexes, optimizer histograms, `EXPLAIN FORMAT=TREE` & `EXPLAIN ANALYZE` (`const`, `eq_ref`, `ref`, `range`, `index`, `ALL`, `Using filesort`, `Using temporary`) + **Interactive EXPLAIN Access Type Diagnoser**.
  5. `5. innodbLockingRecordGapNextKeyLocksRepeatableReadAndDeadlocks.html` — Why `REPEATABLE READ` is MySQL's default vs Postgres `READ COMMITTED`, MVCC read views vs locking reads (`FOR UPDATE`, `FOR SHARE`, `SKIP LOCKED`, `NOWAIT`), Record/Gap/Next-Key/Insert Intention locks, `SHOW ENGINE INNODB STATUS` deadlock decoding + **Interactive InnoDB Lock Scope Simulator**.
  6. `6. replicationBinlogGtidsSemiSyncGroupReplicationAndGalera.html` — Binary Log formats (`ROW` vs `STATEMENT` vs `MIXED`), GTIDs, MySQL 8.4 `REPLICA`/`SOURCE` commands, async vs semi-sync (`AFTER_SYNC`), replication lag & read-after-write consistency, Group Replication / InnoDB Cluster vs MariaDB Galera Cluster + **Interactive Replication Topology Picker**.
  7. `7. scalingMysqlReadReplicasProxySqlVitessAndOnlineDdl.html` — ProxySQL connection multiplexing & read/write splitting, Vitess horizontal sharding (`VTGate`, `VTTablet`, `VReplication`), Online DDL (`ALGORITHM=INSTANT`, `INPLACE`, `COPY`, `LOCK=NONE`), MDL lock-queue safety, `gh-ost` vs `pt-online-schema-change` + **Interactive Online DDL Safety Checker**.
  8. `8. operationsPerformanceSchemaSlowLogBackupsAndSecurity.html` — `performance_schema` & `sys` schema, slow query log tuning & throttling, `mysqldump --single-transaction` vs `mydumper` vs Percona `XtraBackup`/`mariabackup` + binlog PITR, `caching_sha2_password`, mandatory TLS, least-privilege RBAC roles + **Interactive MySQL Ops & Backup Checklist**.
- **`02 — Practice & Challenges/interactive-mysql-challenges.html`** — Multi-mode offline Arcade with 20-question mastery quiz, 10-level production bug hunt, and Live Production SQL/Ops Generator.
- **`03 — Interview Prep/`** — 200 structured Node-loadable Q&As:
  - `1. MysqlMariadbBasic.js` (Q1–Q100: Core & Production Fundamentals)
  - `2. MysqlMariadbAdvanced.js` (Q101–Q200: Senior & Staff Database Engineering)

## Complete Topic Coverage Checklist

- [x] MySQL 8.4 LTS / 9.x Innovation vs MariaDB 11.4 LTS divergence & selection guide
- [x] Thread-per-connection vs thread pools, SQL layer vs pluggable storage engines (InnoDB, MyRocks, Aria, ColumnStore)
- [x] InnoDB Clustered Primary Key B+Tree, 16 KB pages, UUIDv4 fragmentation & secondary index bloat
- [x] Secondary index double lookup vs covering indexes, Buffer Pool, Redo Log, Undo Log, Change Buffer, Doublewrite Buffer
- [x] `utf8mb3` vs `utf8mb4` (`utf8mb4_0900_ai_ci` / `utf8mb4_uca1400_ai_ci`), strict `sql_mode`, `DECIMAL` vs `DOUBLE`, `DATETIME` vs `TIMESTAMP` (2038), `BINARY(16)` `UUID_TO_BIN(uuid, 1)`, JSON virtual/stored generated columns & multi-valued indexes
- [x] Leftmost prefix rule, covering, prefix, functional, invisible/ignored indexes, histograms, `EXPLAIN FORMAT=TREE` & `EXPLAIN ANALYZE`
- [x] `REPEATABLE READ` vs `READ COMMITTED`, MVCC read views, `FOR UPDATE` / `FOR SHARE` / `SKIP LOCKED` / `NOWAIT`, Record/Gap/Next-Key/Insert Intention locks, `SHOW ENGINE INNODB STATUS` deadlocks
- [x] Binlog formats (`ROW`/`STATEMENT`/`MIXED`), GTIDs, async vs semi-sync (`AFTER_SYNC`), replication lag & read-after-write consistency, InnoDB Cluster / Group Replication vs MariaDB Galera
- [x] Read replicas, ProxySQL read/write splitting, Vitess sharding, Online DDL (`INSTANT`/`INPLACE`/`COPY`/`LOCK=NONE`), MDL safety, `gh-ost` & `pt-online-schema-change`
- [x] `performance_schema` & `sys` schema, slow query log throttling, `mysqldump`/`mydumper` vs `XtraBackup`/`mariabackup` + binlog PITR, `caching_sha2_password`, TLS, least-privilege roles
