# Projects — 05 Python

Two briefs. The practice brief is a single-session exercise; the capstone brief is a multi-session
project. Each acceptance criterion is observable: a test, a command output, or a file inspection
decides it. No criterion depends on style or opinion.

Run everything in a project virtual environment created with the interpreter version recorded in
`README.md`. Pin every third-party dependency in `pyproject.toml`.

---

## 1. Practice brief — Inventory ledger with exact money

### Context

A warehouse tracks stock movements. Each movement is a row with a direction, a quantity and a unit
price. Money must be exact: `float` rounding is not acceptable for balances or invoices. The ledger
is read by a command-line report and by a test suite.

### Functional requirements

1. Model a movement as a frozen dataclass with `sku`, `quantity` (integer, may be negative),
   `unit_price` (`Decimal`), and `occurred_at` (timezone-aware UTC `datetime`).
2. Reject a movement whose `occurred_at` is naive, whose `quantity` is zero, or whose `unit_price`
   has more than four decimal places. Raise a dedicated exception type for each rule.
3. Provide `balance(movements)` returning a `Decimal` and `valuation(movements)` returning a
   `Decimal`, both using `decimal.Decimal` arithmetic with an explicit context.
4. Load movements from JSON with `json.load`, converting prices with `Decimal(str(value))`, never
   `Decimal(float)`.
5. Emit a report with `logging` at `INFO`, and errors at `ERROR` with the offending row identifier.
6. Store and reload the ledger in SQLite with parameterized statements inside one transaction.

### Constraints

- Standard library only, except `pytest` for tests.
- No global mutable state. Functions take their inputs and return their results.
- No `assert` for input validation; `assert` is allowed only in tests.
- Every public function has type annotations that pass `python -m compileall` and are consistent
  with the documented signatures.

### Acceptance criteria

| # | Criterion (observable) | Lesson |
| --- | --- | --- |
| 1 | `pytest` passes with at least 12 tests, including one test per rejection rule. | 15 |
| 2 | A movement with `occurred_at` lacking `tzinfo` raises `NaiveTimestampError`. | 2, 13 |
| 3 | `valuation` of `0.1 + 0.2` style prices returns an exact `Decimal`, and a test asserts the exact string. | 2 |
| 4 | Loading a JSON file with a float price produces the same `Decimal` as loading the equivalent string. | 2, 13 |
| 5 | The SQLite round trip returns an equal ledger, and a failed insert leaves the table unchanged. | 13 |
| 6 | Running the report twice produces byte-identical output for the same input. | 3, 8 |
| 7 | `python -O -m pytest` still passes, proving no test depends on `assert` in library code. | 16 |
| 8 | `tracemalloc` shows no growth across 1,000 repeated `balance` calls in a test marked `slow`. | 16 |

### Definition of done

- Repository contains `pyproject.toml`, `src/ledger/`, `tests/`, and a `README` with the exact
  commands used.
- `pytest -q` output and the `tracemalloc` figures are pasted into the README.
- No unused dependency is declared.

---

## 2. Capstone brief — Concurrent ingest service with bounded memory

### Context

A service accepts line-delimited JSON events over HTTP, validates them, and writes them to SQLite in
batches. Producers send bursts far faster than the disk can absorb. The service must apply
backpressure instead of growing memory without bound, must shut down without losing accepted
events, and must be testable without a network.

### Functional requirements

1. Define an async ingestion pipeline: an `asyncio.Queue` with a bounded `maxsize`, a producer
   coroutine per connection, and a fixed number of consumer tasks started in a `TaskGroup`.
2. Validate each event against a schema expressed as a `Protocol` plus explicit checks. Invalid
   events are counted and logged; they do not stop the stream.
3. Batch writes: commit at most every 250 events or every 2 seconds, whichever comes first.
4. On `SIGINT`, stop accepting new connections, drain the queue within a 10-second timeout, commit
   the final batch, and exit with status 0. If the timeout expires, log the number of uncommitted
   events and exit with status 1.
5. Expose a `stats()` coroutine returning accepted, rejected, committed and queue-depth counters.
6. Support cancellation: a cancelled consumer must not leave a partially written batch.

### Constraints

- Python 3.12 or later; `asyncio` only, no threads for the ingest path.
- No blocking call inside a coroutine on the hot path; SQLite writes go through `asyncio.to_thread`.
- Configuration from environment variables with documented defaults.
- Tests use `pytest` with `pytest.mark.asyncio` or `asyncio.run`, and must not require a real socket.

### Acceptance criteria

| # | Criterion (observable) | Lesson |
| --- | --- | --- |
| 1 | Feeding 10,000 events with a queue `maxsize` of 100 never exceeds 100 queued items, asserted by sampling `stats()`. | 14 |
| 2 | Peak RSS growth during the 10,000-event run stays under a documented bound, measured with `tracemalloc` or the OS. | 14, 16 |
| 3 | A test cancels a consumer mid-batch and asserts the database row count equals the number of committed batches times the batch size, with no partial batch. | 8, 14 |
| 4 | `SIGINT` during a burst exits 0 within 11 seconds and every accepted event is present in SQLite. | 8, 14 |
| 5 | An invalid event increments `rejected`, is logged once with its line number, and does not raise. | 8, 13 |
| 6 | A deliberate blocking call inserted on the hot path makes the latency test fail, proving the test detects the defect. | 14, 15 |
| 7 | A property-based test with Hypothesis asserts that committed + rejected + queued equals accepted at every checkpoint. | 15 |
| 8 | `python -X dev` runs the full test suite with no unawaited-coroutine or unclosed-resource warning. | 14, 15 |
| 9 | The README records the commands, the measured figures, and the interpreter and package versions. | 12, 16 |

### Definition of done

- `pyproject.toml` with pinned dependencies and a `src` layout.
- `tests/` passing with `pytest -q` and with `python -X dev -m pytest -q`.
- A short `RUNBOOK.md` stating how to start, stop, and inspect counters.
- The acceptance table above filled in with the observed value for each criterion.

### Rubric

| Level | Requirement |
| --- | --- |
| Not yet | Any acceptance criterion fails, or a figure in the README was not measured. |
| Pass | All nine criteria pass and are reproducible from the documented commands. |
| Distinction | The cancellation and backpressure tests fail when the corresponding protection is removed, demonstrating that the tests detect the defect. |
