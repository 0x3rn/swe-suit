# Frontend State and Data Management — Projects

The module has four inline demonstrations and one capstone specification. The
demonstrations run in the browser. The capstone is a brief with observable
acceptance criteria; this revision does not ship a starter repository or an
automated test harness for it.

## Project 1 — Inline demonstrations

These are the interactive controls in the lessons. They are simulations, and
each lesson states which mechanism it does not exercise.

Acceptance criteria:

1. Lesson 1, `#scenarioPick`: changing the selection updates `#scenarioOut`
   with the matching owner and reason. The initial text is the URL case.
2. Lesson 2, `#qIn`, `#sortIn`, `#pageIn`: the preview starts at
   `/catalog`; entering `red shoes` and selecting page 2 produces
   `/catalog?q=red+shoes&page=2`; returning the controls to their defaults
   produces `/catalog` again.
3. Lesson 4, `#likeBtn` and `#failToggle`: a click updates `#likeCount`
   immediately and then reports confirmation after 700 ms. With the failure
   toggle on, the count returns to its previous value and `#likeStatus`
   reports the rollback.
4. Lesson 8, `#fsmState` and the `data-ev` buttons: `SUBMIT` from `idle`
   enters `submitting`; `RESOLVE` from `idle` is rejected with an "Unhandled
   event" message and leaves the state unchanged; `REJECT` from `submitting`
   enters `failed`.

## Project 2 — Capstone: local-first project board

Build a project board that exercises the module end to end. The application
may use a local mock API with simulated latency and failures; it does not need
a production backend. The criteria below name observations, not a specific
implementation, so the board can use any of the libraries the lessons cover.

### Context

A small team manages projects and tasks. The board must keep filters shareable,
cache server data, confirm or revert writes, survive a refresh with an
unfinished task, and continue to accept writes while the network is
unavailable. The application is a teaching exercise, not a product; the point
is to make each state boundary explicit and testable.

### Functional requirements

1. **Board route.** The board displays tasks in three columns: Backlog, In
   progress, and Done. The route accepts `status`, `assignee`, `sort`, and
   `cursor` search parameters.
2. **Shareable filters.** The filter state is encoded in the URL using the
   rules in lesson 2. Defaults are omitted, unknown values fall back to
   defaults, and the Back button restores the previous filter.
3. **Server cache.** Tasks and projects are fetched through a query cache.
   The cache key includes every filter that changes the result. Two components
   that request the same key share one request.
4. **Optimistic move.** Moving a task between columns updates the board
   immediately. A failed request restores the previous column and shows an
   accessible error. A successful request reconciles with the server value.
5. **Create task.** A form creates a task with a title, an optional
   description, and a priority. Validation runs on the client for feedback and
   on the mock server for enforcement. Duplicate submission is guarded in the
   interface and by an idempotency key on the mock server.
6. **Draft.** The create form saves a versioned draft and restores it after a
   refresh. The draft is cleared after a successful create and can be
   discarded explicitly.
7. **Task editor state.** The editor uses a finite set of states such as
   `closed`, `editing`, `validating`, `saving`, `saved`, and `failed`. Illegal
   transitions are not representable, and a late response from an earlier
   save does not overwrite a newer edit.
8. **Client preferences.** Theme and sidebar width live in a client store.
   Updating one does not re-render components that subscribe only to the other.
9. **Pagination.** The task list uses cursor pagination. Loading the next page
   appends unique tasks, and inserting a new task at the top does not duplicate
   or skip an existing task.
10. **Realtime.** A simulated server event for a task invalidates or patches
    that task's cache entry. Duplicate and out-of-order events do not corrupt
    the board.
11. **Offline queue.** A task update made while offline is persisted locally,
    survives a reload, and is sent once when the connection returns. A version
    conflict is surfaced as a choice rather than silently overwritten.
12. **Session cleanup.** Signing out clears local drafts, cached user data, and
    queued writes that belong to the signed-out account.

### Constraints

- No production secrets, tokens, or personal data in `localStorage`,
  `sessionStorage`, or the URL.
- The board must remain usable at 375 CSS pixels without horizontal scrolling.
- Every interactive control must be reachable and operable with a keyboard,
  and every input must have a visible label.
- The mock server must enforce authorization, validation, idempotency, and
  optimistic concurrency checks; the client checks are not a substitute.
- No feature may depend on the Background Synchronization API as its only
  retry path.

### Acceptance criteria

The project is accepted when all of the following pass. Each criterion is a
testable observation.

1. Opening `/board?status=open&sort=priority` renders tasks with status
   `open`, sorted by priority. Reloading the page renders the same view.
2. Changing `status` adds one history entry; typing in the search field
   replaces the current entry. Back restores the previous filter.
3. Opening the board in two components that request the same task key causes
   one network request in the instrumented mock client.
4. After a successful task update, every active list that contains the task is
   reconciled with the server value; no list keeps the old value.
5. With the failure simulation enabled, a move updates immediately, then
   restores the previous column and announces the error. With it disabled, the
   move remains and the server value is the same as the rendered value.
6. A retry of a failed create reuses the first idempotency key. The mock server
   records one created task, not two.
7. Submitting a title shorter than three characters shows a field-level error
   and sends no request. A server-side rejection maps to the same field.
8. After a refresh, the draft restores the exact saved values. After a
   successful create, the draft is absent on the next visit.
9. The editor's transition test rejects `saving → editing` and `closed →
   saved`, and a delayed response from save attempt 1 does not replace the
   result of attempt 2.
10. A theme change re-renders the theme consumer and not the sidebar consumer;
    a sidebar change does the reverse.
11. Loading the next page appends tasks with no duplicate IDs. Inserting a task
    at the top between pages does not shift an item across the page boundary.
12. A duplicated server event is applied once. An event for an older version is
    ignored. A gap triggers a refetch.
13. A task update made offline appears in the local queue; after a reload it is
    still present; after reconnection it is sent exactly once.
14. A conflicting update returns a conflict outcome, and the interface offers
    reload, keep-local, or merge instead of overwriting silently.
15. Signing out removes drafts, cached account data, and queued writes.
16. The board passes a keyboard-only walkthrough of filter, move, create,
    discard-draft, and sign-out flows.
17. No horizontal scrollbar appears at 375, 768, and 1440 CSS pixels.
18. No token or password is present in web storage or the URL in the final
    review.

### Rubric

| Area | Lesson | Weight |
| --- | --- | --- |
| Ownership and derived state decisions | 1 | 10% |
| URL state, validation, history behaviour | 2 | 10% |
| Query cache, keys, defaults, invalidation | 3 | 15% |
| Optimistic update, rollback, idempotency | 4 | 15% |
| Cursor pagination and unique merging | 5 | 10% |
| Client store subscription boundaries | 6 | 10% |
| Redux Toolkit or RTK Query use, if chosen | 7 | 10% |
| Editor state machine and stale-response handling | 8 | 10% |
| Form validation, accessibility, draft lifecycle | 9 | 10% |
| Realtime or offline path and conflict handling | 10 | 10% |

The weights sum to more than the total because a submission may choose either a
client-store path or a Redux path for the shared state and either a query-cache
or RTK Query path for server state. The reviewer selects the applicable rows
and normalizes them; the learner should document which path was chosen.

### What is not provided

- No starter repository, package configuration, or mock server.
- No automated test suite. The criteria above are written so that they can be
  implemented as component tests, integration tests against the mock server,
  and a small number of end-to-end checks. A future revision should ship that
  harness; until then, the capstone is a specification.

### Suggested verification protocol

1. Record the chosen path and the libraries with their versions.
2. Implement the mock server with an in-memory data set, an artificial delay,
   a failure switch, idempotency-key storage, and entity versions.
3. Write component or integration tests for criteria 3–14 before styling the
   board.
4. Run the keyboard walkthrough and the viewport checks in a browser.
5. Capture the network log for criteria 3, 5, 6, 11, and 13 as evidence.
6. Review storage and URL contents for criterion 18 before declaring the
   project complete.
