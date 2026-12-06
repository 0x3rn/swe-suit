# 06 — MongoDB Production Mastery Curriculum (MongoDB 7.0 & 8.0)

A complete, offline-ready, interactive production curriculum for mastering **MongoDB** — from BSON binary encoding and WiredTiger storage internals to schema design patterns, atomic updates, Aggregation Pipelines, the ESR Indexing Rule, `explain("executionStats")` profiling, Replica Sets & Multi-Document ACID Transactions, Horizontal Sharding, Change Streams, Time-Series Collections, and Atlas Vector Search.

---

## Folder Map

- `index.html` — Module Hub linking all lessons, the Interactive Arcade, 200 Interview Q&As, `README.md`, and `AUDIT.md`.
- `01 — Core Lessons/` — 8 deep interactive lessons with shared Leaf Forest Green stylesheet (`mongodb-styles.css`).
- `02 — Practice & Challenges/interactive-mongodb-challenges.html` — 3-mode offline Practice Arcade (20-question quiz, 10-level production bug hunt, live MongoDB query/index/schema generator).
- `03 — Interview Prep/1. MongodbBasic.js` — 100 Core/Basic MongoDB interview Q&As (Node-loadable CommonJS export).
- `03 — Interview Prep/2. MongodbAdvanced.js` — 100 Senior/Staff MongoDB interview Q&As (Node-loadable CommonJS export).
- `AUDIT.md` — Automated Node.js verification report.

---

## Complete Topic Checklist

- [x] **Lesson 01 — Document Model, BSON, WiredTiger & MongoDB 8.0 Architecture** (`1. documentModelBsonWiredTigerAndMongodb8Architecture.html`)
  - Collections, documents, BSON binary types (`ObjectId` 12-byte structure, `Decimal128`, `ISODate`, `Int32`/`Int64`, `BinData`/UUID)
  - 16 MiB document size limit & GridFS vs object storage
  - WiredTiger storage engine (document-level MVCC concurrency, Snappy/Zstd compression, 60s checkpoints, journal, cache sizing)
  - MongoDB 8.0 performance (TCMalloc, Express Path, Block Processing) & Queryable Encryption (equality + range queries)
  - Interactive Lab: **ObjectId & BSON Inspector**
- [x] **Lesson 02 — Schema Design Patterns** (`2. schemaDesignPatternsEmbeddingReferencingSubsetBucketOutlier.html`)
  - Access-pattern-driven modeling ("Data accessed together is stored together")
  - Embedding vs Referencing (1:1, 1:Few, 1:Many, 1:Squillions) & avoiding unbounded arrays
  - All 7 production patterns: **Subset**, **Bucket**, **Computed**, **Extended Reference**, **Outlier**, **Attribute**, **Polymorphic**
  - Interactive Lab: **Embed vs Reference Advisor**
- [x] **Lesson 03 — CRUD, Atomic Operators, `arrayFilters` & `$jsonSchema` Validation** (`3. crudAtomicOperatorsArrayFiltersAndJsonSchemaValidation.html`)
  - `insertOne`/`insertMany`, `find` projections, `updateOne`/`updateMany`/`replaceOne`
  - Atomic operators: `$set`, `$unset`, `$inc`, `$min`/`$max`, `$setOnInsert`, `$push`/`$each`/`$slice`, `$addToSet`, `$pull`, `$pop`
  - Positional `$`, `$[]`, and filtered `$[elem]` with `arrayFilters`
  - `findOneAndUpdate`, `bulkWrite`, and `$jsonSchema` validation (`validationLevel`, `validationAction`)
  - Interactive Lab: **Atomic Update Operator Simulator**
- [x] **Lesson 04 — Aggregation Pipeline Mastery** (`4. aggregationPipelineMasteryMatchGroupLookupFacetWindowFields.html`)
  - Pipeline stage order optimization (`$match` & `$project` early, `$sort` + `$limit` coalescing)
  - `$group`, `$unwind`, correlated pipeline `$lookup`, `$facet`, `$setWindowFields` (ranking & moving averages), `$merge` vs `$out`, `allowDiskUse`
  - Interactive Lab: **Aggregation Pipeline Builder & Explainer**
- [x] **Lesson 05 — Indexing Strategy & The Golden ESR Rule** (`5. indexingStrategyEsrRuleCompoundMultikeyPartialTtlGeospatial.html`)
  - Equality → Sort → Range (ESR) compound index ordering & prefix/reverse-sort rules
  - Multikey indexes & the parallel-array restriction
  - Partial indexes, TTL auto-expiring indexes, Wildcard indexes, `2dsphere` Geospatial indexes, Hidden indexes
  - Interactive Lab: **ESR Compound Index Order Checker**
- [x] **Lesson 06 — Query Profiling, `explain("executionStats")` & Covered Queries** (`6. queryProfilingExplainExecutionStatsCoveredQueriesAndLimits.html`)
  - `COLLSCAN` vs `IXSCAN` vs `FETCH` vs `SORT` vs `PROJECTION_COVERED`
  - `totalKeysExamined` vs `totalDocsExamined` vs `nReturned` ratios
  - Covered Queries (`totalDocsExamined: 0` & `_id: 0` rule)
  - 100 MiB in-memory sort limit, Database Profiler (`system.profile`), `currentOp()`, and MongoDB 8.0 `setQuerySettings`
  - Interactive Lab: **`explain("executionStats")` Diagnoser**
- [x] **Lesson 07 — Replica Sets, Oplog, Concerns & Multi-Document ACID Transactions** (`7. replicaSetsOplogElectionsWriteReadConcernsAndTransactions.html`)
  - Primary, Secondaries, Arbiters (PSS vs PSA), Oplog (`local.oplog.rs`), Raft-like elections
  - Write Concerns (`w: 1`, `w: "majority"`, `j: true`), Read Preferences (`primary`, `secondaryPreferred`), Read Concerns (`local`, `majority`, `linearizable`, `snapshot`)
  - Multi-Document ACID Transactions (`withTransaction()`) vs single-document atomicity
  - Interactive Lab: **Write/Read Concern & Failover Tradeoff Simulator**
- [x] **Lesson 08 — Sharding, Shard Keys, Change Streams, Time-Series & Vector Search** (`8. shardingShardKeysChangeStreamsTimeSeriesAndVectorSearch.html`)
  - Horizontal Sharding (`mongos`, CSRS, shard replica sets), chunks, scatter-gather vs targeted routing, jumbo chunks
  - Choosing a Shard Key (Cardinality, Frequency, Non-Monotonicity — Hashed vs Ranged vs Compound, Zone Sharding, online resharding)
  - Change Streams (`watch()` + `resumeToken`), native Time-Series collections, Atlas Search & Atlas Vector Search (`$vectorSearch` with pre-filtering)
  - Interactive Lab: **Shard Key Quality Evaluator**
- [x] **Practice Arcade** (`interactive-mongodb-challenges.html`) — 20-question Quiz + 10-level Bug Hunt + Live Code Generator
- [x] **Interview Prep** — 200 total Q&As (`1. MongodbBasic.js`: 100 Basic/Core + `2. MongodbAdvanced.js`: 100 Senior/Staff)
