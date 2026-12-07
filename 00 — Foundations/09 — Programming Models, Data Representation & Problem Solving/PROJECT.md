# PROJECT.md — Contract Lab

## 1. Context

The module's lessons each demonstrate one defect class. This project combines them in a single small library whose tests prove that the representations are correct before the library is used by anything else.

**Contract Lab** is a dependency-free JavaScript module with an accompanying test suite. It exposes five small units — money, time, identifiers, results, and an order state machine — and it is verified by `node --test` with no network access and no external packages.

The project is runnable in a lab container with Node.js 18 or later. It does not need a framework, a database, or a browser.

## 2. Functional requirements

### R1 — Money

- Represent an amount as an object `{ minor: integer, currency: currencyCode }`, where `minor` is an integer count of the currency's smallest unit.
- Support at least USD (minor unit 2), JPY (0), and KWD (3).
- `add(a, b)` returns a new amount and fails when the currency codes differ.
- `parseAmount(text, currency)` accepts a decimal string such as `"19.99"` and returns a result whose `minor` value is exact; it rejects more fractional digits than the currency allows, a negative value, and a non-numeric string.
- `format(amount)` returns the decimal text for the currency's minor unit, without floating-point arithmetic.
- `allocate(total, parts)` returns an array of `parts` amounts whose minor values sum exactly to `total.minor`, with the remainder distributed by a documented deterministic rule.

### R2 — Time

- Represent an instant as an ISO 8601 string with a `Z` suffix, and a calendar date as a `YYYY-MM-DD` string with no zone.
- `parseInstant(text)` returns an error for a string with no offset and for an invalid calendar date such as `2026-02-30`.
- `formatInZone(instant, zoneId)` uses `Intl.DateTimeFormat` with an IANA identifier and returns an error for an unknown identifier.
- A duration is measured with a clock supplied by the caller: `measure(clock, fn)` takes `{ nowMs() }` and returns a non-negative integer number of milliseconds. The library does not read `Date.now()` internally.

### R3 — Identifiers

- `parseUuidV7(text)` accepts the canonical 36-character text form and rejects a value whose version nibble is not 7 or whose variant bits are not `10`.
- `generateUuidV7({ nowMs, randomBytes })` takes the timestamp and 10 random bytes from the caller and returns the 36-character text form.
- Two identifiers generated from timestamps 1 millisecond apart sort in timestamp order as strings, and the timestamp prefix of a generated identifier decodes to the input `nowMs`.

### R4 — Results

- Define `Result<T, E>` as `{ ok: true, value: T } | { ok: false, error: E }`.
- Define an error object with a stable `code`, a `retryable` boolean, and an optional `details` field.
- Every parser in R1, R2, and R3 returns a `Result` and never throws for invalid input.

### R5 — Order state machine

- States: `DRAFT`, `PAID`, `SHIPPED`, `DELIVERED`, `CANCELLED`, `REFUNDED`.
- Permitted transitions: `DRAFT + PAY → PAID`; `DRAFT + CANCEL → CANCELLED`; `PAID + SHIP → SHIPPED`; `PAID + REFUND → REFUNDED`; `SHIPPED + DELIVER → DELIVERED`; `DELIVERED + REFUND → REFUNDED`.
- `apply(order, event)` returns the next state and a list of emitted domain events, or a rejection with a stable code. Rejection does not change the state.
- `apply` is idempotent per `event.id`: applying the same event identifier twice to an order returns the result of the first application and does not advance the state a second time.

### R6 — Tests

- The suite is run with `node --test`.
- The suite contains at least 20 tests, covering each requirement's success path, at least two rejection paths, and the boundary values named in section 4.
- No test reads the real clock, generates real random values, or performs a network request.

## 3. Constraints

- No runtime or development dependency may be added. Use the Node.js standard library only.
- All time and randomness enter through function parameters, so every test is deterministic.
- Money is never converted through a floating-point value, including in `format` and in tests.
- Error objects are the only failure channel: no thrown exceptions for invalid input.
- Public functions validate their input; internal functions may assume the invariants that the public functions established.
- The module must not read `process.env`, the file system, or the network.

## 4. Acceptance criteria

The criteria below are stated as executable tests. The column "Input" and "Expected" define the assertion; the learner writes the test bodies.

| ID | Test | Input | Expected |
|---|---|---|---|
| AC1 | exact decimal parse | `parseAmount("19.99", "USD")` | `{ ok: true, value: { minor: 1999, currency: "USD" } }` |
| AC2 | zero-decimal currency | `parseAmount("500", "JPY")` | `{ ok: true, value: { minor: 500, currency: "JPY" } }` |
| AC3 | excess precision rejected | `parseAmount("1.999", "USD")` | `ok: false`, `error.code === "TOO_MANY_DECIMALS"` |
| AC4 | negative amount rejected | `parseAmount("-1.00", "USD")` | `ok: false`, `error.code === "NEGATIVE_AMOUNT"` |
| AC5 | currency mismatch rejected | `add({ minor: 100, currency: "USD" }, { minor: 100, currency: "EUR" })` | `ok: false`, `error.code === "CURRENCY_MISMATCH"`, `error.retryable === false` |
| AC6 | allocation sums exactly | `allocate({ minor: 100, currency: "USD" }, 3)` | minor values `[34, 33, 33]`, sum `100` |
| AC7 | format has no float error | `format({ minor: 1999, currency: "USD" })` | `"19.99"` |
| AC8 | calendar date rejected | `parseInstant("2026-02-30T00:00:00Z")` | `ok: false` |
| AC9 | missing offset rejected | `parseInstant("2026-03-08T02:30:00")` | `ok: false` |
| AC10 | zone formatting | `formatInZone("2026-03-08T07:00:00Z", "America/New_York")` | a string containing `03:00` |
| AC11 | unknown zone rejected | `formatInZone("2026-03-08T07:00:00Z", "Mars/Olympus")` | `ok: false` |
| AC12 | duration uses the injected clock | `measure({ nowMs: () => 1000 }, () => 250)` where the callback advances the clock by 250 | `250` |
| AC13 | UUIDv7 version rejected | `parseUuidV7("00000000-0000-4000-8000-000000000000")` | `ok: false`, `error.code === "WRONG_VERSION"` |
| AC14 | UUIDv7 round trip | generated from `nowMs = 1770000000000` and a fixed 10-byte buffer | prefix decodes to `1770000000000`, version is 7, variant is `10` |
| AC15 | UUIDv7 sort order | identifiers at `nowMs` and `nowMs + 1` | first sorts before second as a string |
| AC16 | illegal transition rejected | `apply({ state: "DRAFT", processed: [] }, { id: "e1", type: "SHIP" })` | `ok: false`, `error.code === "ILLEGAL_TRANSITION"`, state remains `DRAFT` |
| AC17 | permitted transition | `apply({ state: "PAID", processed: [] }, { id: "e2", type: "SHIP" })` | `ok: true`, `state === "SHIPPED"` |
| AC18 | terminal state | `apply({ state: "CANCELLED", processed: [] }, { id: "e3", type: "PAY" })` | `ok: false`, no state change |
| AC19 | duplicate event ignored | applying `{ id: "e4", type: "PAY" }` twice to a `DRAFT` order | first returns `PAID`, second returns `PAID` without a second transition and reports `duplicate: true` |
| AC20 | no floating point in money | a test that asserts every `minor` value produced by R1 satisfies `Number.isInteger` | true for all cases |

## 5. Deliverables

```text
contract-lab/
├── package.json            "type": "module", no dependencies, test script
├── src/
│   ├── money.mjs
│   ├── time.mjs
│   ├── identifiers.mjs
│   ├── result.mjs
│   └── order-machine.mjs
├── test/
│   ├── money.test.mjs
│   ├── time.test.mjs
│   ├── identifiers.test.mjs
│   └── order-machine.test.mjs
└── DESIGN.md               Decisions, invariants, and the rounding and allocation rules
```

`DESIGN.md` states, at minimum: the rounding rule used when a rate must be applied, the allocation rule for the remainder, the policy for a DST gap and a DST overlap in a scheduled job, the idempotency key used by the state machine, and the retryable classification of each error code.

## 6. Verification

Run the suite from the project directory:

```powershell
node --test
```

A correct submission reports every test as passing and no skipped test. A test that passes only because it depends on the machine clock, a real random value, or the network does not satisfy the requirement; the checker may re-run the suite in a container with no network access.

Manual checks that the tests cannot replace:

1. Read `DESIGN.md` and confirm that each stated rule matches the implementation.
2. Change the system clock forward by one hour, re-run the suite, and confirm the result is unchanged.
3. Confirm that no source file contains `Date.now()`, `Math.random()`, or `fetch`.

## 7. Rubric

| Criterion | Weight | Lesson that teaches it |
|---|---|---|
| R1 money: exact parse, add, format, allocate | 20 | Lesson 06 |
| R2 time: instant, calendar date, zone, duration | 20 | Lesson 05 |
| R3 identifiers: UUIDv7 validation and generation | 10 | Lesson 06 |
| R4 results: no thrown exceptions, stable codes, retryable flag | 15 | Lesson 07 |
| R5 state machine: transition table and idempotent apply | 20 | Lesson 08 |
| R6 tests: at least 20, deterministic, cover the acceptance criteria | 10 | Lesson 09 |
| `DESIGN.md`: rules stated and consistent with the code | 5 | Lessons 09 and 10 |

A submission that satisfies every acceptance criterion but whose `DESIGN.md` omits the rounding rule does not receive the design points. A submission whose tests read the real clock does not receive the test points, regardless of whether the tests pass.

## 8. Out of scope

- Tax calculation, currency conversion, and payment provider integration.
- Persistence: no database, no file writes.
- HTTP transport and authentication.
- Multiple currencies in one allocation.
- Concurrency: the state machine is tested sequentially; the idempotency rule is stated but not exercised under parallel calls.

## 9. Relation to the lessons

| Lesson | Contribution to the project |
|---|---|
| 01 | Separation of a pure core from the shell that performs effects. |
| 02 | Sum types for `Result` and for the transition outcome; exhaustiveness over states. |
| 03 | Immutability of amounts and orders; no shared mutable state between functions. |
| 04 | Parsing as a boundary operation; JSON-shaped error objects with stable codes. |
| 05 | Instant versus calendar date; zone identifiers; injected clock. |
| 06 | Minor units, ISO 4217, UUIDv7 layout, allocation remainders. |
| 07 | Result values, error classification, retryable flag, invariants. |
| 08 | Transition table, terminal states, idempotent event application. |
| 09 | Specification before implementation, acceptance criteria as tests. |
| 10 | Cohesion within each module, narrow interfaces between modules, refactoring under tests. |
