# 15 — Data Architecture, Capacity Planning & Operations

Production Database Reliability Engineering (DBRE), quantitative capacity planning, connection pooling mathematics, observability & wait-event forensics, Patroni HA & split-brain fencing, zero-downtime upgrades, SEV-1 on-call runbooks, database FinOps, and Production Readiness Reviews (PRR).

## Folder Structure

- `index.html` — Module 15 Hub linking all 8 Core Lessons, Interactive Arcade, 200 Interview Q&As, README, and AUDIT.
- `01 — Core Lessons/data-ops-styles.css` — Shared Operations Slate & Burnt Copper theme (`#b45309`, `#d97706`, `#451a03`, `#fef3c7`).
- `01 — Core Lessons/` — 8 comprehensive, offline-ready interactive lessons:
  1. `1. capacityPlanningMathRowSizeIndexOverheadWalIopsAndWorkingSet.html`
  2. `2. connectionManagementPoolingQueueingTheoryAndConnectionStorms.html`
  3. `3. databaseObservabilityGoldenSignalsWaitEventsAndLockTrees.html`
  4. `4. highAvailabilityFailoverMultiRegionPatroniAndSplitBrain.html`
  5. `5. zeroDowntimeMajorUpgradesAndCrossEngineMigrations.html`
  6. `6. incidentResponsePlaybooksCpuDiskLocksLagAndWraparound.html`
  7. `7. finopsDatabaseCostOptimizationRightSizingPruningAndArchival.html`
  8. `8. productionReadinessReviewAndDatabaseArchitectureChecklist.html`
- `02 — Practice & Challenges/interactive-data-ops-challenges.html` — Multi-mode Interactive DBRE Arcade (20-Question Mastery Quiz, 10-Level Production Bug Hunt, and Live DBRE Runbook & Config Generator).
- `03 — Interview Prep/1. DataOpsBasic.js` — 100 Basic & Core DBRE interview Q&As (`Q1–Q100`).
- `03 — Interview Prep/2. DataOpsAdvanced.js` — 100 Senior & Staff DBRE interview Q&As (`Q101–Q200`).
- `AUDIT.md` — Automated self-verification report.

## Complete Topic Coverage Checklist

- [x] **Lesson 01 — Capacity Planning Math**: 8 KB pages, 24-byte `HeapTupleHeader` + 4-byte line pointer, 64-bit `MAXALIGN` column packing, index storage & write-amplification multiplier, 30–40% MVCC bloat headroom & HOT `fillfactor`, WAL generation MB/sec & Full-Page Writes, IOPS vs. throughput budgeting, Working Set vs. RAM 50x latency cliff, 12/24/36-month compound forecasting, and Live Capacity & RAM Working-Set Calculator.
- [x] **Lesson 02 — Connection Management & Queueing Theory**: Why 2,000 direct backends melt CPUs (context switching, cache thrashing, `ProcArrayLock`, backend RSS RAM), HikariCP hardware ceiling `(2 * cores) + effective_spindle_count` vs. Little's Law (`L = λ * W`), `transaction` vs. `session` vs. `statement` pooling, PgBouncer 1.21+ protocol prepared statements, connection storms & exponential backoff with full jitter, and Interactive Connection Pool & Little's Law Sizer.
- [x] **Lesson 03 — Database Observability**: Four Golden Signals (p50/p95/p99 latency, traffic, SQLSTATE errors, saturation), `pg_stat_statements` sorted by `total_exec_time`, wait event forensics (`IO:DataFileRead`, `IO:WALSync`, `Lock:tuple`, `Lock:relation`, `LWLock:BufferMapping`), recursive `pg_blocking_pids()` root-blocker lock tree, 99.9% buffer cache hit ratio pitfalls, and Interactive Top-Query & Wait-Event Triage Simulator.
- [x] **Lesson 04 — High Availability & Split-Brain Prevention**: Active-Passive vs. Active-Active, Patroni + 3/5-node etcd/Consul Raft quorum leases, AWS RDS Multi-AZ & Aurora Global Database, DNS TTL vs. HAProxy `/primary` cutover latency, Split-Brain catastrophe, STONITH / `/dev/watchdog` kernel fencing, `pg_rewind`, staging GameDays, and Interactive Failover RTO & Split-Brain Risk Simulator.
- [x] **Lesson 05 — Zero-Downtime Major Upgrades & Cross-Engine Migrations**: In-place `pg_upgrade --link` caveats (`vacuumdb --analyze-in-stages`, slow rollback) vs. Logical Replication Blue-Green (<15s cutover via PgBouncer `PAUSE`/`RESUME`), mandatory `setval()` sequence syncing, cross-engine MySQL/MongoDB to PostgreSQL migrations, dual-write + idempotent backfill + shadow-read diff verification, reverse logical replication instant rollback, and Interactive Upgrade Strategy & Cutover Planner.
- [x] **Lesson 06 — Incident Response Playbooks (6 SEV-1 Outages)**: Concrete step-by-step on-call runbooks for (1) 100% CPU plan flip / missing index, (2) Disk 98% full / inactive replication slot WAL pileup, (3) Lock queue avalanche (`ALTER TABLE` + `idle in transaction`), (4) Replication lag runaway, (5) Autovacuum / XID wraparound freeze, (6) Bad migration rollback & surgical PITR clone recovery, plus Interactive On-Call Incident Triage Simulator.
- [x] **Lesson 07 — Database FinOps**: Unused & duplicate index auditing (`pg_stat_user_indexes` where `idx_scan = 0`, checking replicas & excluding PK/unique constraints), `gp3` vs. `io2` IOPS right-sizing, ARM64 Graviton + Reserved Instances, Hot/Warm/Cold tiered archival to S3/R2 Parquet with `DETACH PARTITION CONCURRENTLY`, dev/staging scale-to-zero, query cost attribution by role/service (`application_name` + `sqlcommenter`), and Interactive Database FinOps Savings Calculator.
- [x] **Lesson 08 — Production Readiness Review (PRR)**: Complete 7-pillar pre-launch gate (schema invariants, query budgets, pool ceilings, role-scoped timeout hierarchy `statement_timeout`/`lock_timeout`/`idle_in_transaction_session_timeout`, automated + verified backup restore drills, cliff alerting & SLOs, runbooks & ownership) plus Interactive PRR Launch Readiness Grader.
- [x] **Interactive Practice Arcade**: 20-question mastery quiz, 10-level production bug hunt, and Live DBRE Config & Runbook Generator.
- [x] **200 Interview Q&As**: 100 Basic/Core (`1. DataOpsBasic.js`) + 100 Senior/Staff (`2. DataOpsAdvanced.js`) with CommonJS `module.exports`.
