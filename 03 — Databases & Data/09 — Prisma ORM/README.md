# 09 — Prisma ORM Complete Production Curriculum (Prisma 6+)

A comprehensive, production-grade learning module covering **Prisma ORM (Prisma 6+)** from schema-first architecture and Driver Adapters to PostgreSQL multi-tenant RLS, TypedSQL, connection pooling, and zero-downtime deployments.

## Module Structure

- `index.html` — Visual Hub linking all 8 Core Lessons, Interactive Mastery Arcade, 200 Interview Q&As, and Audit logs.
- `01 — Core Lessons/`
  - `prisma-styles.css` — Prisma Midnight Teal & Indigo theme (`#0d9488`, `#14b8a6`, `#134e4a`, `#ccfbf1`).
  - `1. prismaArchitecturePslGeneratedClientAndPrisma6DriverAdapters.html`
  - `2. dataModelingRelationsCompositeKeysEnumsAndMapping.html`
  - `3. crudFilteringPaginationSelectIncludeOmitAndTypeUtilities.html`
  - `4. transactionsBatchInteractiveIsolationAndOptimisticConcurrency.html`
  - `5. prismaMigrateDevDeployStatusResolveShadowDbAndSeeding.html`
  - `6. rawSqlTypedSqlClientExtensionsAndSoftDeletes.html`
  - `7. performanceServerlessColdStartsRelationJoinsAndConnectionPools.html`
  - `8. testingMultiTenancyRlsObservabilityAndZeroDowntimeDeploys.html`
- `02 — Practice & Challenges/`
  - `interactive-prisma-challenges.html` — 3-mode interactive offline Arcade (20-question quiz, 10-level production bug hunt, 6-pattern Prisma 6+ code generator).
- `03 — Interview Prep/`
  - `1. PrismaBasic.js` — 100 Basic & Core Production Interview Q&As (`Q1–Q100`).
  - `2. PrismaAdvanced.js` — 100 Senior & Staff Production Interview Q&As (`Q101–Q200`).
- `AUDIT.md` — Automated self-verification report.

## Complete Topic Coverage Checklist

- [x] **Lesson 01 — Architecture, PSL & Prisma 6+ Driver Adapters**: `schema.prisma`, `prisma generate`, Prisma Client, Prisma Migrate, Prisma Studio, Driver Adapters (`@prisma/adapter-pg`, `@prisma/adapter-neon`, `@prisma/adapter-libsql`, `@prisma/adapter-d1`), Rust-free pure-TS query compiler trajectory, `prisma.config.ts`, TypedSQL, multi-file schemas, global `omit`, and Interactive Stack & Adapter Selector.
- [x] **Lesson 02 — Data Modeling, Relations, Composite Keys & Mapping**: `model`, `enum`, native DB overrides (`@db.Timestamptz(6)`, `@db.Decimal(12, 2)`, `@db.Uuid`), UUIDv7, 1:1, 1:N, implicit vs explicit M:N join models, `@id`/`@@id`, `@unique`/`@@unique`, `@@index` (and PostgreSQL FK indexing rule), referential actions (`Cascade`, `Restrict`, `SetNull`, `NoAction`), `@map`/`@@map` snake_case DB conventions, multi-file `prisma/schema/` organization, and Interactive PSL Schema Builder.
- [x] **Lesson 03 — CRUD, Filtering, Pagination, `omit` & Type Utilities**: `create`/`createMany`/`createManyAndReturn`, `findUnique`/`findFirst`/`findMany`/`findUniqueOrThrow`, transactional nested writes, `upsert`, `select` vs `include` vs Prisma 6 `omit` (global & local override), relation filters (`some`, `every` vacuous truth guard, `none`), offset vs cursor pagination, `Prisma.OrderGetPayload` + `satisfies` + `Prisma.validator`, and Interactive Query & Pagination Generator.
- [x] **Lesson 04 — Transactions, Isolation & Optimistic Concurrency**: Sequential Batch `$transaction([...])` vs Interactive `$transaction(async (tx) => ...)`, why mixing global `prisma` inside `tx` breaks atomicity & causes deadlocks, `isolationLevel` (`ReadCommitted`, `RepeatableRead`, `Serializable`), `P2034` retry loops, `maxWait`/`timeout` (`P2028`), Optimistic Concurrency Control (OCC), idempotency keys (`P2002`), and Interactive Transaction Mode Advisor.
- [x] **Lesson 05 — Prisma Migrate, Shadow DB & Seeding**: `prisma migrate dev` (local shadow DB diffing) vs `prisma migrate deploy` (CI/CD production), `prisma db push` (prototyping only), `prisma migrate status`, `prisma migrate resolve --applied` / `--rolled-back`, baselining existing DBs, `--create-only` custom SQL (partial unique indexes, `CHECK` constraints, RLS), idempotent `prisma/seed.ts`, and Interactive Prisma CLI Command Chooser.
- [x] **Lesson 06 — Raw SQL, TypedSQL, Client Extensions & Soft Deletes**: Safe tagged template `$queryRaw` vs `$executeRaw` vs `$queryRawUnsafe` SQLi hazards, `Prisma.sql`/`Prisma.join`/`Prisma.empty` dynamic fragments (and empty array guard), Prisma 6 TypedSQL (`prisma/sql/*.sql` + `prisma generate --sql`), `$extends` (`result`, `model`, `query`, `client`) replacing deprecated `$use` middleware, soft-delete extensions + leak prevention, and Interactive Raw SQL & Extension Safety Checker.
- [x] **Lesson 07 — Performance, Serverless Cold Starts, Joins & Pooling**: `globalThis.prisma` singleton for Next.js HMR, serverless connection exhaustion & PgBouncer (`?pgbouncer=true` transaction pooler vs `DIRECT_URL` for migrations), Driver Adapters for Cloudflare Workers / Vercel Edge, `relationLoadStrategy: "join"` vs `"query"`, `findUnique` automatic DataLoader batching to kill N+1, and Interactive Prisma Performance Diagnoser.
- [x] **Lesson 08 — Testing, Multi-Tenancy RLS, Observability & Zero-Downtime**: Integration tests against real Postgres (Testcontainers / per-worker isolated schemas), PostgreSQL Row-Level Security multi-tenancy via `$extends` + `set_config('app.tenant_id', ..., true)` (`SET LOCAL`) + non-superuser DB role, slow-query `$on("query")` logging (redacting PII `e.params`) & OpenTelemetry tracing, Expand-and-Contract zero-downtime migrations, and Interactive Multi-Tenant RLS Simulator.
- [x] **Practice Arcade**: 20-question mastery quiz, 10-level production bug hunt, 6-pattern Prisma 6+ generator.
- [x] **Interview Prep**: 200 structured Node-loadable Q&As (`1. PrismaBasic.js` Q1–100 + `2. PrismaAdvanced.js` Q101–200).
