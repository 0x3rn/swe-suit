# JavaScript — Projects

The module has two graded browser projects and one capstone brief. Acceptance
criteria are observable behaviors, not prose descriptions.

## Project 1 — Sliding-window rate limiter

- Lab: `js-async-rate-limiter` (browser lab, automated checks)
- Objective: implement `createRateLimiter({ maxRequests, windowMs })` returning
  `allow(tenantId, nowMs)`.
- Acceptance criteria:
  1. At most `maxRequests` calls are allowed per tenant inside any `windowMs`
     span.
  2. Tenants are isolated: exhausting one tenant does not affect another.
  3. Timestamps older than `nowMs - windowMs` are discarded, so capacity
     recovers after the window passes.
  4. Boundary cases: exactly `maxRequests` calls pass; the next call in the same
     window is rejected; a call at the window edge is evaluated correctly.
- Lessons: 10 (asynchronous JavaScript), 17 (memoization and throttling).

## Project 2 — Idempotent multi-tenant ledger

- Lab: `js-idempotent-ledger-project` (browser lab, automated checks)
- Objective: implement `createLedger()` returning
  `{ createAccount, getAccount, transfer }`.
- Acceptance criteria:
  1. Accounts are scoped to a tenant; `getAccount(tenantId, id)` returns `null`
     for an account owned by another tenant.
  2. Transfers use integer cents and reject overdrafts with
     `{ ok: false, status: 409 }`.
  3. Replaying a request with the same idempotency key returns the original
     result and does not move money twice.
  4. Reusing an idempotency key with a different payload returns
     `{ ok: false, status: 409 }`.
- Lessons: 6 (objects), 9 (error handling), 10 (promises).

## Capstone brief — Offline notes app

Build a single-page notes app that runs from local files and stores data in the
browser. The project exercises the module end to end.

Functional requirements:

1. Create, edit, delete, and list notes; each note has an id, title, body, and
   updatedAt timestamp.
2. Filter notes by a search string; show a count of visible notes.
3. Persist notes in `localStorage` under a versioned key; restore them on load.
4. Export notes as a JSON file using a Blob and an object URL; import a JSON file
   with validation.
5. Show loading, empty, and error states; validation errors are field-specific.

Acceptance criteria:

1. Reloading the page restores all notes and the last selected note.
2. Search filters live and is case-insensitive; clearing the query restores the
   list.
3. Deleting a note removes it from storage and from the view.
4. Import rejects malformed JSON without changing existing notes.
5. Export and import round-trip preserves ids, titles, bodies, and timestamps.
6. No uncaught exceptions appear in the console during the flows above.
7. Notes are never inserted with `innerHTML`; user content is rendered as text.

Lessons: 3 (control flow), 5 (arrays), 6 (objects), 7 (DOM), 8 (events), 9
(errors), 10 (async), 12 (storage and fetch), 13 (modules), 14 (strings).

The capstone is a specification, not a graded lab. A runnable version can be
produced by adding a lab manifest under `_PLATFORM/labs` with `testCode` covering
criteria 1–5.
