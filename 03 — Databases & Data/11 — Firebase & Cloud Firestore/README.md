# 11 — Firebase & Cloud Firestore

Complete, offline-ready production curriculum covering **Cloud Firestore**, **Firebase Auth**, **Cloud Functions v2 (Eventarc)**, **Cloud Storage Security Rules**, **Firebase Data Connect (Cloud SQL PostgreSQL)**, **Local Emulator Suite**, and **FinOps Cost Optimization**.

## Module Structure

- `index.html` — Module learning hub linking all lessons, interactive arcade, and interview banks.
- `01 — Core Lessons/` — 8 deep technical lessons + shared Amber Flame & Charcoal theme (`firestore-styles.css`), each containing mental models, production SDK v10+/v11 code, pitfalls, and a 100% offline vanilla-JS interactive lab.
- `02 — Practice & Challenges/interactive-firestore-challenges.html` — Multi-mode Interactive Arcade (20-question mastery quiz, 10-level production bug & security hunt, and a 6-pattern live production code/rules generator).
- `03 — Interview Prep/` — 200 structured Node-loadable interview Q&As:
  - `1. FirestoreBasic.js` (Q1–Q100: Core & Production Foundations)
  - `2. FirestoreAdvanced.js` (Q101–Q200: Senior / Staff Architecture, Security, FinOps & System Design)
- `AUDIT.md` — Automated self-verification log.

## Complete Topic Checklist

- [x] **Lesson 01 — Architecture, Hierarchy, Consistency & Offline Sync**
  - Strict alternating `Collection → Document → Subcollection` path model
  - Spanner + TrueTime multi-region strong consistency (`nam5`/`eur3` vs regional) & multiple named databases
  - Automatic offline persistence (`persistentLocalCache` / `persistentMultipleTabManager`, SQLite/IndexedDB) & latency compensation
  - Cloud Firestore vs Realtime Database (RTDB) vs Firebase Data Connect (PostgreSQL) + Interactive Store Chooser
- [x] **Lesson 02 — NoSQL Data Modeling, Subcollections, Denormalization & Limits**
  - Hard limits: 1 MiB max document size, 20,000 fields/doc, ~1 sustained write/sec per single document, 40,000 index entries/doc, 100 subcollection nesting depth, 500 ops/WriteBatch
  - Avoiding sequential ID Spanner hotspots & phantom parent documents
  - Shallow queries, Embed vs Subcollection vs Root Collection, deterministic composite IDs, denormalization & chunked write fan-out + Interactive Schema Stress Evaluator
- [x] **Lesson 03 — Querying, Composite Indexes, Collection Groups, Cursors & Aggregations**
  - Index-backed result-size scaling guarantee (no collection scans!)
  - Automatic single-field indexes, composite indexes (`firestore.indexes.json`), and `fieldOverrides` index exemptions
  - Multi-field inequalities, `array-contains`, `array-contains-any`, `in`, `not-in`, composite `or()`/`and()` (30-disjunction limit)
  - Collection Group queries (`collectionGroup()`), cursor pagination (`startAfter(lastDoc)` + `__name__`, never `offset()`), and server-side `getCountFromServer()`, `sum()`, `average()` + Interactive Query & Index Validator
- [x] **Lesson 04 — Atomic Writes, Batches, Transactions & Distributed Counters**
  - `serverTimestamp()`, `increment()`, `arrayUnion()`, `arrayRemove()`, `deleteField()`
  - Atomic `writeBatch()` (up to 500 ops, works offline) vs `runTransaction()` (reads-before-writes, optimistic client retries vs pessimistic server locking, pure/idempotent callbacks)
  - Distributed Sharded Counters + server-side `sum()` aggregation + Interactive Contention Simulator
- [x] **Lesson 05 — Security Rules, Auth RBAC, Validation & Quotas**
  - Default-deny posture & granular `get`/`list` vs `create`/`update`/`delete`
  - `request.auth.uid`, Custom Claims (`request.auth.token.role`), `hasOnly([...])`, `diff(resource.data).affectedKeys()`, `request.time` enforcement
  - Cross-doc `get()`/`exists()` 10/20-read limits & read billing, and why Rules Are NOT Filters (QAP) + Interactive Security Rules Simulator
- [x] **Lesson 06 — Realtime Listeners, Offline Cache & Cost Optimization**
  - `onSnapshot()`, `docChanges()` (`added`, `modified`, `removed`), metadata (`hasPendingWrites`, `fromCache`), mandatory `unsubscribe()` cleanup, 30-minute disconnect resume window
  - CDN-cached Data Bundles (`loadBundle()`, `namedQuery()`, `getDocsFromCache()`)
  - Six major billing traps (empty queries cost 1 read, `offset()`, unbounded listeners, rule `get()` fan-out, React re-subscription leaks, unused indexes/TTL) + Interactive Monthly Cost Calculator
- [x] **Lesson 07 — Cloud Functions v2 Triggers, Auth, Storage & Data Connect**
  - Eventarc v2 Firestore triggers (`onDocumentCreated`/`Updated`/`Deleted`/`Written`), `event.id` idempotency, before/after infinite-loop guards, `maxInstances`
  - Firebase Auth + Admin SDK (`verifyIdToken(token, true)`, `setCustomUserClaims`)
  - Hardened Cloud Storage Security Rules (`storage.rules`: size, MIME type, cross-service `firestore.exists()`)
  - Firebase Data Connect (Cloud SQL PostgreSQL + GraphQL `@table`, `@auth`, `auth.uid`, generated type-safe SDKs) + Interactive Trigger Safety Auditor
- [x] **Lesson 08 — Local Emulator Suite, Rules Testing, Backups & Monitoring**
  - Firebase Local Emulator Suite (`firebase.json`, `emulators:start`, `emulators:exec`, `--import`/`--export-on-exit`, `demo-` project prefix)
  - Automated unit testing with `@firebase/rules-unit-testing` (`assertSucceeds`, `assertFails`, `withSecurityRulesDisabled`)
  - 7-day 1-minute Point-in-Time Recovery (PITR), scheduled managed backups, `gcloud firestore export`
  - Cloud Monitoring alerts, Query Explain (`explain({ analyze: true })`), Cloud Audit Logs + Interactive Rules Test Case Builder
