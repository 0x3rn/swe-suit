# Frontend State and Data Management

This module covers how a browser application assigns, stores, and synchronizes
state. It starts with ownership and derived values, then works through URL
state, server-state caching, optimistic mutations, pagination and
normalization, client stores, Redux Toolkit and RTK Query, finite state
machines, forms and drafts, and realtime or offline synchronization.

The lessons assume React function components and hooks, modern JavaScript, and
basic HTTP. TypeScript appears where it enforces a rule, particularly
discriminated unions and typed query keys.

## Scope

The module teaches the general mechanisms and uses the following libraries as
worked examples:

- TanStack Query v5 for server state.
- Zustand v5 and Jotai v3 for client state.
- Redux Toolkit 2.x and RTK Query for stores and server-state caching.
- XState v5 and `@xstate/react` 6 for statecharts.
- React 19 form actions, React Hook Form 7, Zod 4, and Valibot 1 for forms.

Coverage is scoped to the lesson topics. It is not a complete reference for any
of these libraries, and it does not cover every framework integration.

## Prerequisites

- React components, hooks, and rendering. Frontend 05 covers this material.
- JavaScript modules, promises, `fetch`, and the event loop.
- HTTP methods, status codes, headers, and request bodies.
- TypeScript is recommended for lessons 4, 5, 7, and 8, where the type-level
  guarantee is part of the point. The prose can be read without it.

No build step is required to read the lessons. They are static HTML with a
shared style sheet and run from the file system. Code examples that import a
library are illustrative and are not executed by the page.

## Lessons

| Lesson | File | Main topics |
| --- | --- | --- |
| 1 | `01 — Core Lessons/1. stateTaxonomyAndSingleSourceOfTruth.html` | Ownership categories, single source of truth, derived values, colocation |
| 2 | `01 — Core Lessons/2. urlStateAndDeepLinking.html` | `URLSearchParams`, History API, canonical URLs, validation, leakage |
| 3 | `01 — Core Lessons/3. serverStateAndTanStackQuery.html` | Query keys, `staleTime`, `gcTime`, retries, deduplication, invalidation |
| 4 | `01 — Core Lessons/4. optimisticUpdatesAndMutations.html` | Rollback snapshots, cancellation, `useOptimistic`, idempotency keys |
| 5 | `01 — Core Lessons/5. paginationInfiniteScrollAndNormalization.html` | Offset and cursor pagination, `useInfiniteQuery`, entity normalization |
| 6 | `01 — Core Lessons/6. clientStoresZustandAndJotai.html` | Context re-renders, Zustand selectors, Jotai atoms, SSR store scope |
| 7 | `01 — Core Lessons/7. reduxToolkitAndRtkQuery.html` | Slices, Immer, Reselect, RTK Query cache tags |
| 8 | `01 — Core Lessons/8. finiteStateMachinesAndXState.html` | Transition tables, discriminated unions, XState v5 actors |
| 9 | `01 — Core Lessons/9. formsValidationAndDraftPersistence.html` | Controlled inputs, form actions, validation, drafts |
| 10 | `01 — Core Lessons/10. realtimeOfflineFirstAndSyncEngines.html` | SSE and WebSocket, offline queues, conflicts, sync engines |

Each lesson has numbered sections, a failure-modes section, references to the
documentation used for its claims, and 6–8 review questions. The module
overview is `index.html`.

## Practice assets

- `02 — Practice & Challenges/interactive-state-challenges.html` — a 20-question
  quiz, a 10-level state bug hunt, and an architecture recommender.
- `03 — Interview Prep/1. StateInterviewBasic.js` and
  `2. StateInterviewAdvanced.js` — 200 questions and answers.

These two assets were retained from the previous revision. They were not
rewritten or audited line by line during this revision, and their claims should
be checked against the lessons before they are treated as authoritative.

## Coverage and accuracy

Coverage was checked against the documentation named in each lesson's
references. The package versions were read from the npm registry on 7 December
2026:

| Package | Version checked |
| --- | --- |
| `@tanstack/react-query` | 5.108.6 |
| `zustand` | 5.1.0 |
| `jotai` | 3.1.0 |
| `xstate` | 5.33.5 |
| `@xstate/react` | 6.1.0 |
| `@reduxjs/toolkit` | 2.16.0 |
| `react` | 19.3.1 |
| `react-hook-form` | 7.93.0 |
| `zod` | 4.6.7 |
| `valibot` | 1.6.0 |
| `@tanstack/react-form` | 1.33.6 |

Corrections made during the rewrite:

- The "five buckets" are presented as a heuristic for ownership, not as a
  formal taxonomy. Derived values are explicitly not a sixth category.
- "Single source of truth" is defined as one authority per value, not one
  global store.
- TanStack Query v5 defaults are stated as `staleTime: 0`, `gcTime: 5 minutes`,
  three retries on the client, and backoff capped at 30 seconds. v4 names that
  changed in v5 are called out (`cacheTime` → `gcTime`, query callbacks removed,
  single-object `useQuery`, `isLoading` meaning pending and fetching).
- Optimistic updates are limited to reversible, low-harm operations. The
  lesson states that idempotency keys are an IETF draft convention rather than
  a completed standard, and that disabling a button is not a server-side
  guarantee.
- Offset pagination is described with its duplicate/skip failure, and cursor
  pagination with the requirement for a unique tiebreaker.
- Zustand v5 is described with `Object.is` as the default equality and the
  `useShallow` requirement for object selectors. Jotai v3 changes are listed:
  ESM only, React 18, TypeScript 5.5, Node.js 22.12, `atomFamily` moved, and
  `delay` removed.
- XState v5 is described with `setup`, `createMachine`, `createActor`, and
  snapshots. The v4 `interpret` API is identified as incompatible.
- React 19 forms use `useActionState`, `useFormStatus`, and form actions, with
  server validation stated as mandatory.
- Conflict handling distinguishes RFC 9110's `412 Precondition Failed` for a
  failed `If-Match` from the `409 Conflict` that many APIs return, and it states
  what a CRDT can and cannot enforce.
- Background Sync is described as limited-availability, with an in-page queue
  required as the fallback.

## Known gaps

Recorded deliberately; see `AUDIT.md` for the decision on each item.

- Next.js Server Components, Server Actions, Remix loaders/actions, and
  TanStack Router search-param APIs are mentioned only where they affect a
  general rule.
- GraphQL clients with normalized caches (Apollo Client, urql) are out of
  scope; examples use REST.
- SWR is not covered; TanStack Query is the worked query library.
- IndexedDB schema design, migrations, and transactions are introduced as a
  storage option, not taught in depth.
- No service worker or sync engine is implemented. The lesson evaluates the
  models and failure modes.
- CRDT internals, garbage collection, and operational transformation are out of
  scope.
- Testing of stateful flows (MSW, fake timers, component tests for optimistic
  updates and conflicts) is specified in `PROJECT.md` but not shipped as a
  harness.
- The quiz, bug hunt, recommender, and interview banks are not part of the
  audited revision.

## Verification

The lesson pages are standalone HTML; the module has no test runner. This
revision was checked with temporary local scripts, not with a shipped suite:

1. A static HTML audit using Python and `lxml`: well-formed markup, one `h1`
   per page, numbered section headings, a references section with external
   links, 6–8 review questions per lesson, required demonstration IDs, no
   duplicate IDs, no external scripts, and resolving relative links.
2. A banned-voice scan: no exclamation marks, no first-person plural invitations,
   no listed marketing adjectives, and no absolute coverage claims in the
   rewritten files.
3. A Node DOM-stub harness that executes the four inline demo scripts
   (`scenarioPick`, the URL simulator, the optimistic like control, and the
   transition-table control) and checks their output after simulated events.
4. Headless Chrome rendering at 1280 and 375 CSS pixels. The document
   `scrollWidth` did not exceed the viewport at either width; wide tables
   scroll inside their own container.
5. Reference-link checks. All 85 external links in the lessons and overview
   were requested. 84 returned a 2xx or 3xx response. The remaining URL
   (`https://inria.hal.science/inria-00609399`) returned 200 through the fetch
   tool but failed the local HTTP client's certificate-chain check, so it was
   verified separately rather than counted as a failure.
6. Manual review of the versions and API names against the vendor
   documentation linked in each lesson.

The practice file and interview banks were not executed or audited in this
revision. The capstone is a specification, not an executable lab.
