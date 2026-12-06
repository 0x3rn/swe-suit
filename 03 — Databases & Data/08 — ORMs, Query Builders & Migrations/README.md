# 08 — ORMs, Query Builders & Migrations

> **Track:** `03 — Databases & Data` · **Module 08**  
> **Theme Accent:** Violet Plum & Indigo (`#7c3aed` primary, `#8b5cf6` mid, `#4c1d95` dark, `#ede9fe` soft)

A complete, 100% offline production curriculum covering the full data-access spectrum — from raw drivers and SQL-first codegen to modern type-safe query builders (**Drizzle ORM** & **Kysely**), full ORMs (**Prisma**, **SQLAlchemy 2.0**, **ActiveRecord**, **EF Core**, **Hibernate**), transactional concurrency control, zero-downtime **Expand-and-Contract** schema migrations, connection pooling, safe raw SQL escape hatches, and Testcontainers-based integration testing.

---

## Module Structure

- [`index.html`](index.html) — Central Module 08 Learning Hub
- `01 — Core Lessons/`
  - [`orms-styles.css`](01%20%E2%80%94%20Core%20Lessons/orms-styles.css) — Shared Violet Plum & Indigo clean theme
  - [`1. dataAccessSpectrumRawDriversSqlFirstQueryBuildersAndOrms.html`](01%20%E2%80%94%20Core%20Lessons/1.%20dataAccessSpectrumRawDriversSqlFirstQueryBuildersAndOrms.html)
  - [`2. activeRecordVsDataMapperVsRepositoryPattern.html`](01%20%E2%80%94%20Core%20Lessons/2.%20activeRecordVsDataMapperVsRepositoryPattern.html)
  - [`3. nPlusOneProblemEagerLoadingDataLoaderAndOverFetching.html`](01%20%E2%80%94%20Core%20Lessons/3.%20nPlusOneProblemEagerLoadingDataLoaderAndOverFetching.html)
  - [`4. typeSafeQueryBuildersDrizzleAndKyselyDeepDive.html`](01%20%E2%80%94%20Core%20Lessons/4.%20typeSafeQueryBuildersDrizzleAndKyselyDeepDive.html)
  - [`5. transactionsUnitOfWorkSavepointsAndConcurrencyControl.html`](01%20%E2%80%94%20Core%20Lessons/5.%20transactionsUnitOfWorkSavepointsAndConcurrencyControl.html)
  - [`6. databaseMigrationEngineeringImperativeVsDeclarativeTools.html`](01%20%E2%80%94%20Core%20Lessons/6.%20databaseMigrationEngineeringImperativeVsDeclarativeTools.html)
  - [`7. zeroDowntimeMigrationsExpandAndContractLockTimeoutsBackfills.html`](01%20%E2%80%94%20Core%20Lessons/7.%20zeroDowntimeMigrationsExpandAndContractLockTimeoutsBackfills.html)
  - [`8. connectionPoolingPreparedStatementsRawSqlAndTesting.html`](01%20%E2%80%94%20Core%20Lessons/8.%20connectionPoolingPreparedStatementsRawSqlAndTesting.html)
- `02 — Practice & Challenges/`
  - [`interactive-orms-challenges.html`](02%20%E2%80%94%20Practice%20%26%20Challenges/interactive-orms-challenges.html) — 20-Question Mastery Quiz, 10-Level Production Bug Hunt, and Live Query & Migration Generator
- `03 — Interview Prep/`
  - [`1. OrmsMigrationsBasic.js`](03%20%E2%80%94%20Interview%20Prep/1.%20OrmsMigrationsBasic.js) — 100 Basic & Core Interview Q&As
  - [`2. OrmsMigrationsAdvanced.js`](03%20%E2%80%94%20Interview%20Prep/2.%20OrmsMigrationsAdvanced.js) — 100 Senior & Staff Interview Q&As
- [`AUDIT.md`](AUDIT.md) — Automated self-verification report

---

## Complete Topic Coverage Checklist

- [x] **Lesson 01 — Data Access Spectrum:** Raw Drivers (`pg`, `psycopg`, `database/sql`), SQL-First Codegen (`sqlc`, `PgTyped`), Type-Safe Query Builders (`Kysely`, `Drizzle ORM`, `Knex`), Full ORMs (`Prisma`, `TypeORM`, `SQLAlchemy 2.0`, `ActiveRecord`, `EF Core`, `GORM`, `Hibernate`), Object-Relational Impedance Mismatch & Hybrid strategy + **Interactive Data Access Layer Selector**.
- [x] **Lesson 02 — Persistence Patterns:** Active Record (Rails/Eloquent, fat models & callback pitfalls) vs Data Mapper (SQLAlchemy/Doctrine/MikroORM/Hibernate, Identity Map) vs Repository Pattern & Hexagonal Ports/Adapters, Generic Repository anti-pattern, CQRS read queries + **Interactive Pattern Tradeoff Comparator**.
- [x] **Lesson 03 — N+1, Eager Loading & Over-Fetching:** Diagnosing 1+N query storms, `JOIN` vs `IN (...)` / `= ANY($1)` batching (`preload`/`includes`/`selectinload`/`AsSplitQuery`), Cartesian product explosion from multi-`JOIN`s, per-request GraphQL **DataLoader** batching & ordering contract, DTO projections & Index-Only Scans + **Interactive N+1 Query Counter & Cartesian Simulator**.
- [x] **Lesson 04 — Drizzle ORM & Kysely Deep Dive:** 1:1 SQL transparency, zero hidden magic, compile-time column/join nullability typing, Drizzle TypeScript schema & `db.query` lateral-join relational API, `.prepare()` prepared statements, Kysely immutable dynamic filter composition, ~7 KB serverless/edge compatibility + **Interactive SQL-to-Drizzle/Kysely Translator**.
- [x] **Lesson 05 — Transactions, Unit of Work & Concurrency Control:** Unit of Work dirty tracking, explicit `tx` client propagation vs `AsyncLocalStorage`, nested `SAVEPOINT`s & PostgreSQL aborted-TX/subtransaction caveats, Optimistic Locking (`WHERE version = $1` + retry) vs Pessimistic Locking (`SELECT ... FOR UPDATE`, `SKIP LOCKED`, deadlock ordering), atomic conditional updates, never holding open DB transactions across HTTP/Stripe calls + **Interactive Transaction Concurrency Lab**.
- [x] **Lesson 06 — Migration Engineering:** Imperative versioned tools (Flyway, Liquibase, Knex, Drizzle-Kit, Alembic, Rails) vs Declarative diffing (Atlas, Prisma Migrate), `_migrations` SHA-256 checksum history tables, forward-only discipline vs `down()` rollback myths, drift detection, dedicated single-runner CI/CD pre-deploy jobs & least-privilege DB roles + **Interactive Migration Strategy Validator**.
- [x] **Lesson 07 — Zero-Downtime Migrations:** Rolling-deploy incompatibility & PostgreSQL lock queue pile-ups, 4-phase **Expand-and-Contract** workflow, `lock_timeout` + `statement_timeout`, `CREATE INDEX CONCURRENTLY`, `NOT VALID` + `VALIDATE CONSTRAINT` non-blocking constraints, chunked keyset-paginated backfills, ORM `ignored_columns` safety before `DROP COLUMN` + **Interactive Expand-and-Contract Phase Planner**.
- [x] **Lesson 08 — Pooling, Prepared Statements, Raw SQL & Testing:** Pool lifecycle & sizing, PgBouncer transaction pooling vs named prepared statements, parameterized tagged-template raw SQL vs string-concatenation SQLi & allowlisted dynamic identifiers, Testcontainers ephemeral DBs, per-test transaction rollback vs truncation, CI query-count & slow-query assertions + **Interactive Safe vs Unsafe ORM Query Auditor**.
- [x] **Practice Arcade:** 20-question quiz, 10-level production bug hunt, 6-template live code & zero-downtime SQL generator.
- [x] **Interview Prep:** 200 structured Node-loadable Q&As (100 Basic + 100 Advanced) with `module.exports`.
