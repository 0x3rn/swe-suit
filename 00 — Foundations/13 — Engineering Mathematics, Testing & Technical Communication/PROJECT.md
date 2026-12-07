# Project — A verified pricing change with a written decision

Status: brief. This module does not ship starter files for the project; the specification, the acceptance tests, and the rubric below are the deliverable. The acceptance tests are written so that they fail at import until the module under test exists, which is the intended starting state.

## Context

A checkout service computes order totals in integer cents. A defect report states that a retry after a network timeout can apply the percentage discount twice. The team has decided to add a single pure function for the total, with tests, a decision record for the rounding rule, and a short incident write-up. The exercise is small on purpose: it exercises the verification and communication practices from Parts II and III on a domain that can be reasoned about completely.

## Functional requirements

1. Implement `computeOrderTotal(items, coupon)` in `pricing.mjs` (ES module).
   - `items` is an array of `{ unitPriceCents, quantity }`.
   - `unitPriceCents` is an integer greater than or equal to 0.
   - `quantity` is an integer from 1 to 999 inclusive.
   - `subtotalCents` is the sum of `unitPriceCents × quantity`.
   - The coupon `"SAVE20"` gives a 20% discount when `subtotalCents >= 10000`, rounded to the nearest cent with halves rounded up. Below the threshold the discount is 0.
   - A coupon of `null`, `undefined`, or `""` means no coupon.
   - An unknown coupon is rejected.
   - `finalCents = subtotalCents − discountCents`.
2. Export `ValidationError` with a `code` property. The required codes are `EMPTY_CART`, `INVALID_ITEM`, `INVALID_PRICE`, `INVALID_QUANTITY`, `UNKNOWN_COUPON`, and `TOTAL_OVERFLOW`.
3. Reject any line product or subtotal that is not a safe integer (`Number.isSafeInteger`). Checking each line product before adding it keeps the sum exact and makes the result independent of item order.

## Constraints

- Node.js 18 or later; no third-party dependencies; no network access.
- The function is pure: no clock, no randomness, no I/O.
- The test files must not be edited to make the implementation pass.
- The implementation file should stay under 120 lines.

## Deliverables

| File | Content |
|---|---|
| `pricing.mjs` | The implementation and the exported error type |
| `acceptance.test.mjs` | The acceptance suite below, saved unchanged |
| `property.test.mjs` | At least three property checks, written by hand with a seeded generator |
| `docs/adr/0001-discount-rounding.md` | An ADR recording the rounding rule, its context, and its consequences |
| `incident.md` | A status update for the duplicate-discount incident and a list of action items with owner, due date, and verification |

## Acceptance criteria

Save the following file as `acceptance.test.mjs` and run `node --test acceptance.test.mjs`. The implementation passes when every test passes and no test is skipped.

```js
import test from "node:test";
import assert from "node:assert/strict";
import { computeOrderTotal, ValidationError } from "./pricing.mjs";

const line = (unitPriceCents, quantity) => ({ unitPriceCents, quantity });

test("no discount below the threshold", () => {
  const total = computeOrderTotal([line(9999, 1)], "SAVE20");
  assert.equal(total.discountCents, 0);
  assert.equal(total.finalCents, 9999);
});

test("discount at the exact threshold", () => {
  assert.deepEqual(computeOrderTotal([line(5000, 2)], "SAVE20"), {
    subtotalCents: 10000,
    discountCents: 2000,
    finalCents: 8000
  });
});

test("discount rounds to the nearest cent", () => {
  assert.equal(computeOrderTotal([line(10003, 1)], "SAVE20").discountCents, 2001);
});

test("unknown coupon is rejected with a typed error", () => {
  assert.throws(
    () => computeOrderTotal([line(5000, 2)], "NOPE"),
    (error) => error instanceof ValidationError && error.code === "UNKNOWN_COUPON"
  );
});

test("quantity boundaries are accepted and rejected", () => {
  assert.equal(computeOrderTotal([line(100, 1)], null).subtotalCents, 100);
  assert.equal(computeOrderTotal([line(100, 999)], null).subtotalCents, 99900);
  assert.throws(() => computeOrderTotal([line(100, 0)], null), { code: "INVALID_QUANTITY" });
  assert.throws(() => computeOrderTotal([line(100, 1000)], null), { code: "INVALID_QUANTITY" });
});

test("malformed prices are rejected", () => {
  assert.throws(() => computeOrderTotal([line(-1, 1)], null), { code: "INVALID_PRICE" });
  assert.throws(() => computeOrderTotal([line(10.5, 1)], null), { code: "INVALID_PRICE" });
});

test("an empty cart is rejected", () => {
  assert.throws(() => computeOrderTotal([], null), { code: "EMPTY_CART" });
});

test("an unsafe line total is rejected", () => {
  assert.throws(
    () => computeOrderTotal([line(Number.MAX_SAFE_INTEGER, 2)], null),
    { code: "TOTAL_OVERFLOW" }
  );
});
```

## Property checks

Write `property.test.mjs` with `node:test` and a seeded generator, not with `Math.random`. Each property must be stated as a universally quantified sentence in the test name.

1. For any valid cart, `finalCents` equals `subtotalCents − discountCents`.
2. For any valid cart with `"SAVE20"`, `0 <= discountCents <= subtotalCents`.
3. Adding a line with a non-negative price never reduces `subtotalCents`.
4. Reordering the items never changes `subtotalCents`.

A failing case must print the seed and the shrunk input. A hand-written shrinker that reduces the failing cart to a single line is sufficient for this exercise.

## Incident write-up

The status update must contain the five fields from Lesson 10: status, customer impact, workaround, current action, and next update time. The action items must be system changes with an owner, a due date, and a verification; "be more careful" is not an acceptable item.

## Rubric

| Criterion | Evidence | Lesson |
|---|---|---|
| Boundary values are tested, not only nominal values | Acceptance tests at 9999, 10000, and 10003 cents; quantities 1 and 999 | 5 |
| The failing test is observed before the fix | A failing run is recorded before `pricing.mjs` is completed | 7 |
| Tests assert behavior, not internals | Assertions are on returned values and error codes | 5 |
| Property checks are generated and reproducible | Seeded generator; seed printed on failure | 6 |
| The rounding decision is recorded | ADR with context, decision, and at least one negative consequence | 8 |
| The incident is described without blame | Contributing factors and verifiable action items | 10 |
| A reviewer can verify the change | Test command and output included in the change description | 9 |
| Constraints are respected | No dependencies; pure function; tests unmodified | 5, 7 |

## Definition of done

- [ ] `node --test acceptance.test.mjs` passes with zero failures.
- [ ] `node --test property.test.mjs` passes, and the generator's seed is printed when a property fails.
- [ ] The ADR is committed under `docs/adr/` and links to the code it describes.
- [ ] The incident write-up contains the five status fields and at least three action items with owners and dates.
- [ ] The change description states the verification command and the observed result.
