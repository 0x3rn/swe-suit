# 02 — SQL Mastery Module (ANSI SQL:1999 – SQL:2023)

Complete, production-grade SQL engineering curriculum inside **03 — Databases & Data**, featuring 9 deep interactive lessons, a multi-mode offline Practice Arcade, and 200 structured Basic + Senior/Staff interview Q&As.

## Module Structure

- `index.html` — Interactive SQL Mastery Hub linking all lessons, Practice Arcade, interview banks, README, and AUDIT
- `01 — Core Lessons/sql-styles.css` — Shared Royal Cobalt & Navy theme (`#1d4ed8`, `#2563eb`, `#1e3a8a`, `#dbeafe`)
- `01 — Core Lessons/1. sqlStandardAndLogicalQueryExecutionOrder.html`
- `01 — Core Lessons/2. ddlConstraintsGeneratedColumnsAndDataTypes.html`
- `01 — Core Lessons/3. filteringThreeValuedNullLogicPatternMatchingAndSorting.html`
- `01 — Core Lessons/4. joinsMasteryInnerLeftFullCrossSelfAntiSemiAndLateral.html`
- `01 — Core Lessons/5. aggregationsGroupByHavingFilterRollupCubeGroupingSets.html`
- `01 — Core Lessons/6. subqueriesExistsVsInCtesAndRecursiveCtes.html`
- `01 — Core Lessons/7. windowFunctionsRankingLagLeadRunningTotalsAndFrames.html`
- `01 — Core Lessons/8. setOperationsUpsertMergeTransactionsAndSavepoints.html`
- `01 — Core Lessons/9. viewsMaterializedViewsQueryPlansAndSargableSql.html`
- `02 — Practice & Challenges/interactive-sql-challenges.html` — 20-question Quiz + 10-level Production Bug Hunt + Live SQL Pattern Generator
- `03 — Interview Prep/1. SqlBasic.js` — 100 Basic & Core SQL interview Q&As (Node/CommonJS loadable)
- `03 — Interview Prep/2. SqlAdvanced.js` — 100 Senior & Staff SQL interview Q&As (Node/CommonJS loadable)
- `AUDIT.md` — Automated self-verification report

## Complete Topic Checklist

- [x] **Lesson 01**: Declarative SQL, ANSI SQL standards (SQL-92, SQL:1999, SQL:2003, SQL:2008/2011, SQL:2016, SQL:2023), exact logical evaluation order (`FROM` → `JOIN` → `WHERE` → `GROUP BY` → `HAVING` → `SELECT` → `DISTINCT` → `ORDER BY` → `LIMIT/FETCH`), why column aliases fail in `WHERE`, Interactive Logical Execution Order Stepper
- [x] **Lesson 02**: `CREATE`/`ALTER`/`DROP TABLE`, `PRIMARY KEY`, `FOREIGN KEY`, `UNIQUE` (`NULLS NOT DISTINCT`), `CHECK`, `NOT NULL`, `DEFAULT`, `GENERATED ALWAYS AS (...) STORED`, exact `NUMERIC`/`DECIMAL` vs `FLOAT`, `TIMESTAMPTZ` vs `TIMESTAMP`, `TEXT` vs `VARCHAR`, `BIGINT IDENTITY`, Interactive DDL Constraint Validator
- [x] **Lesson 03**: Three-valued logic (`TRUE`, `FALSE`, `UNKNOWN`), why `= NULL` and `NOT IN (subquery with NULL)` silently fail, `IS NULL`, `IS DISTINCT FROM`, `COALESCE`, `NULLIF`, `CASE`, `LIKE`/`ILIKE` + `ESCAPE`, `NULLS FIRST/LAST`, deterministic `ORDER BY` with tie-breakers, Keyset/Cursor pagination vs `OFFSET`, Interactive 3-Valued NULL Truth Table Explorer
- [x] **Lesson 04**: `INNER`, `LEFT`, `RIGHT`, `FULL OUTER`, `CROSS`, Self-Join, Anti-Join (`LEFT JOIN ... WHERE right.id IS NULL` & `NOT EXISTS`), Semi-Join (`EXISTS`), `LATERAL` joins, `ON` vs `WHERE` filter trap on `LEFT JOIN`, two-child fan-out/cartesian explosion traps, Interactive Join Visual & Output Simulator
- [x] **Lesson 05**: `COUNT(*)` vs `COUNT(col)` vs `COUNT(DISTINCT col)`, `SUM`/`AVG`/`MIN`/`MAX` NULL semantics, `GROUP BY` Single-Value rule, `WHERE` vs `HAVING`, conditional aggregation (`FILTER (WHERE ...)` and `SUM(CASE ...)`), `ROLLUP`, `CUBE`, `GROUPING SETS`, `GROUPING()`, `STRING_AGG`/`ARRAY_AGG`, Interactive Aggregation Builder
- [x] **Lesson 06**: Scalar, row, table, and correlated subqueries, `EXISTS` vs `IN` performance & `NULL` semantics, `WITH` CTEs (`MATERIALIZED` vs `NOT MATERIALIZED`), `WITH RECURSIVE` for org charts, category trees, bill of materials, date series & cycle detection (`CYCLE` / path arrays + max depth), Interactive Recursive Hierarchy Simulator
- [x] **Lesson 07**: `OVER (PARTITION BY ... ORDER BY ...)`, `ROW_NUMBER` vs `RANK` vs `DENSE_RANK`, `NTILE`, `LAG`/`LEAD`, `FIRST_VALUE`/`LAST_VALUE` frame trap, running totals, 7-day moving averages, `ROWS` vs `RANGE` vs `GROUPS` frames, `QUALIFY`/CTE filtering, Top-N per group & Gaps-and-Islands, Interactive Window Frame Explorer
- [x] **Lesson 08**: `UNION ALL` vs `UNION`, `INTERSECT`, `EXCEPT`, `INSERT ... ON CONFLICT` / `ON DUPLICATE KEY`, SQL:2003+ `MERGE`, `RETURNING`, `BEGIN`/`COMMIT`/`ROLLBACK`, `SAVEPOINT`, idempotent batch writes, Interactive Set Operation & Upsert Lab
- [x] **Lesson 09**: Views vs Materialized Views (`REFRESH MATERIALIZED VIEW CONCURRENTLY`), reading `EXPLAIN (ANALYZE, BUFFERS)` query plans, SARGable predicates (half-open date ranges, isolating indexed columns, avoiding leading `%wildcard`), avoiding `SELECT *`, parameterized queries & SQL injection defense, Interactive SARGable Query Rewriter
- [x] **Arcade**: 100% offline 3-mode interactive SQL Practice Arcade (20-question quiz, 10-level bug hunt, 7-pattern live SQL generator)
- [x] **Interview Prep**: 200 total Q&As (`1. SqlBasic.js` = 100, `2. SqlAdvanced.js` = 100)
