# React — Projects

The module has one interactive challenge suite and one capstone brief with
observable acceptance criteria.

## Project 1 — Interactive challenge suite

- Source: `src/challenges/ReactChallenges.jsx`
- Runner: the module test suite and the browser challenge view.
- Scope: 12 component challenges with live solutions and a 15-question quiz.
- Acceptance criteria:
  1. All 12 "Reveal Live Solution" controls render a working demo.
  2. The first challenge ("Add +5 Safely") increments state to 5 when run.
  3. The quiz starts at "Question 1 of 15" and reports correct answers.
  4. No uncaught exception is logged while exercising the challenges.

## Project 2 — Capstone: task board

Build a task board that exercises the module end to end.

Functional requirements:

1. Three columns (Backlog, In progress, Done) with cards that can be moved.
2. Routing through distinct views without a full page reload.
3. Shared state for the board and the current filter, using context with a
   reducer or a client store.
4. Server data loaded with a query library that caches, retries, and exposes
   loading and error states.
5. Optimistic move: the card moves immediately and reverts if the simulated
   request fails.
6. A form to create a task using a form action with pending and error states.

Acceptance criteria:

1. A card moved between columns is rendered in the target column immediately.
2. On a simulated failure, the card returns to its original column and an error
   is shown.
3. Submitting an empty title shows a field error and sends no request.
4. A successful create adds the task without a full reload.
5. Reloading a route restores the matching view and filter.
6. The board state uses a discriminated union or reducer transitions, with no
   impossible combination representable.
7. Component tests cover the move, optimistic revert, and create flows.
8. An end-to-end test covers create → move → failure → revert.

Lessons: 1 (state), 2 (forms/effects), 3 (context/reducer), 4 (router, query),
7 (testing), 8 (optimistic actions).
