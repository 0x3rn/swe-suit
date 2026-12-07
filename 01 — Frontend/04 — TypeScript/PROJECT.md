# TypeScript — Projects

The module has one type-level challenge suite and two project briefs. Acceptance
criteria are observable compiler or runtime behaviors.

## Project 1 — Type-level challenge suite

- Source: `02 — Practice & Challenges/tsChallenges.ts`
- Runner: the module test suite (`npm test`) and `tsc --noEmit`.
- Objective: implement the requested generic and conditional types.
- Acceptance criteria:
  1. Every `Expect<Equal<Actual, Expected>>` assertion compiles, which requires
     `Actual` and `Expected` to be identical.
  2. `tsc --noEmit` reports no errors under the module's strict configuration.
  3. The runtime Vitest cases pass.
  4. No `any`, `@ts-ignore`, or type assertions are used to satisfy a challenge.

## Project 2 — Typed API boundary

- Objective: build a typed client for an external JSON API without asserting
  response types.
- Functional requirements:
  1. `fetchJson<T>(url, validate)` returns `Result<T, string>` and never throws
     for HTTP or validation failures.
  2. A validator for one resource rejects missing, extra, and mistyped fields,
     using own-property reads.
  3. Error results distinguish network/HTTP failures from validation failures.
- Acceptance criteria:
  1. A valid payload produces `{ ok: true }` with a strongly typed value.
  2. A malformed payload produces `{ ok: false }` and no uncaught exception.
  3. A 404 produces an error result, not a rejected promise.
  4. The validator removes unknown fields from the returned object.
  5. `tsc --noEmit` passes with no assertions in the client or validator.
- Lessons: 10 (runtime validation), 11 (fetch typing).

## Project 3 — Capstone: typed form state machine

- Objective: implement a form flow whose state is a discriminated union.
- Functional requirements:
  1. State is
     `{ status: "idle" } | { status: "editing"; values: FormValues } |
      { status: "submitting"; values: FormValues } |
      { status: "success"; data: SavedRecord } |
      { status: "error"; message: string; values: FormValues }`.
  2. Field validation returns `Result<FormValues, FieldErrors>` and never throws
     for user input.
  3. Submission uses a typed fetch wrapper and preserves entered values on error.
- Acceptance criteria:
  1. The state union makes an impossible combination a compile error (for
     example, `success` cannot carry form-field errors).
  2. Invalid input produces field-level errors without a network call.
  3. A failed submission retains the entered values and shows the error state.
  4. A successful submission removes the editing values from the success state.
  5. The exhaustive `switch` over the state has no `default` branch and compiles
     with `assertNever`.
- Lessons: 2 (narrowing), 5 (generics), 8 (classes), 10 (validation), 11 (typing).

The project briefs are specifications; the type-level suite is executable and run
by the module test command.
