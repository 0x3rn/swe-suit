# Frontend State and Data Management — Content Audit

Scope: the ten lessons and the module overview in this folder. The audit
records what the lessons teach, the documentation used to check claims, and
what remains unverified. It is not a claim of complete coverage of any library.

Reference versions checked on 7 December 2026:

- TanStack Query 5.108.6 — https://tanstack.com/query/latest
- Zustand 5.1.0 — https://zustand.docs.pmnd.rs/
- Jotai 3.1.0 — https://jotai.org/docs
- XState 5.33.5 and `@xstate/react` 6.1.0 — https://stately.ai/docs
- Redux Toolkit 2.16.0 — https://redux.js.org/toolkit/introduction/getting-started
- React 19.3.1 — https://react.dev/
- React Hook Form 7.93.0 — https://react-hook-form.com/
- Zod 4.6.7 — https://zod.dev/
- Valibot 1.6.0 — https://valibot.dev/

## Coverage matrix

| Documentation area | Reference | Lesson | Status | Notes |
| --- | --- | --- | --- | --- |
| Managing state, choosing state structure, sharing state | react.dev Learn | 1 | Covered | Ownership, derived values, colocation, context as injection. |
| Effects and derived state | react.dev Learn | 1 | Covered | The over-synchronization failure is explained; effect-based fetching is deferred to lesson 3. |
| `useMemo` | react.dev Reference | 1 | Covered | Memoization is presented as an optimization, not a guarantee. |
| `URLSearchParams` | MDN | 2 | Covered | Read, write, repeated keys, encoding, canonicalization. |
| History API and `popstate` | MDN, WHATWG URL | 2 | Covered | Push/replace, no `popstate` on push, validation, length and leakage. |
| Referrer policy | MDN | 2 | Covered | Query-string leakage is stated; header configuration is described, not configured. |
| TanStack Query queries, keys, defaults, invalidation | TanStack Query v5 docs | 3 | Covered | Defaults and v5 API changes are stated. |
| TanStack Query mutations and optimistic updates | TanStack Query v5 docs | 4 | Covered | `onMutate`/`onError`/`onSettled`, cancellation, concurrent-write limits. |
| React `useOptimistic` | react.dev Reference | 4 | Covered | Action scope and reversion are explained. |
| HTTP idempotency and `Idempotency-Key` | RFC 9110, IETF draft, Stripe docs | 4 | Covered with caveat | The header is described as a draft convention; the server contract is stated as the authority. |
| Pagination and infinite queries | TanStack Query v5 docs | 5 | Covered | Offset/cursor trade-offs, `initialPageParam`, `getNextPageParam`, `maxPages`. |
| Entity normalization | Redux docs, `createEntityAdapter` | 5 | Covered | Normalization costs and the query-cache boundary are stated. |
| React context | react.dev | 6 | Covered | Consumer re-renders, value identity, split contexts, children composition. |
| Zustand v5 | Zustand docs | 6 | Covered | `create`, selectors, `useShallow`, `createStore`, persist, SSR scope. |
| Jotai v3 | Jotai docs and v3 migration guide | 6 | Covered | Primitive and derived atoms, atom identity, v3 removals. |
| Redux data flow and RTK | Redux Toolkit docs | 7 | Covered | `configureStore`, `createSlice`, Immer, Reselect, listener middleware. |
| RTK Query | RTK Query docs | 7 | Covered | `createApi`, tags, cache defaults, optimistic patch, comparison with TanStack Query. |
| Finite state machines and statecharts | MDN, Stately, SCXML | 8 | Covered | Transition table, typed reducer, hierarchy, parallel regions, actors. |
| XState v5 API | Stately docs | 8 | Covered | `setup`, `createMachine`, `createActor`, snapshots, `useMachine`, v4 incompatibility. |
| Controlled and uncontrolled forms | React and MDN | 9 | Covered | Trade-offs and `FormData`; native validation. |
| React 19 form actions | react.dev | 9 | Covered | `useActionState`, `useFormStatus`, action signature, pending state. |
| Shared schema validation | Zod, Valibot | 9 | Covered as integration | The schema is shown; resolver wiring for form libraries is not. |
| Draft persistence | MDN Web Storage and IndexedDB | 9 | Covered | Versioned envelope, validation, quota errors, clearing on success. |
| SSE and WebSocket | MDN, WHATWG, RFC 6455 | 10 | Covered | Direction, reconnection, authentication, cache integration. |
| Offline queues and conflict resolution | RFC 9110, RFC 6585, CRDT paper | 10 | Covered | Queue durability, LWW, optimistic concurrency, CRDT limits. |
| Service workers and Background Sync | MDN | 10 | Partial | Model and failure modes; no service worker implementation. |
| Sync engines (Electric, PowerSync, Zero, Replicache, Linear) | Vendor documentation and Linear engineering post | 10 | Described | Read/write paths are distinguished; no product is recommended. |
| Framework-specific data APIs | Next.js, React Router, TanStack Router | 2, 9 | Mentioned only | `useSearchParams` and Suspense are noted; no App Router or Server Action tutorial. |
| GraphQL clients and normalized caches | Apollo Client, urql | — | Out of scope | The module uses REST-style examples. |
| SWR | SWR documentation | — | Out of scope | TanStack Query is the worked query library. |
| CRDT internals and OT | Yjs, Automerge, CRDT literature | 10 | Described only | Convergence and costs are stated; algorithms are not derived. |
| Testing stateful flows | Vitest, Testing Library, MSW | — | Out of scope | Specified in `PROJECT.md`; no harness is shipped. |

## Accuracy checks performed

- Package versions and peer requirements were read from the npm registry on
  7 December 2026. The lessons avoid pinning patch versions; they name major
  versions and state behaviours that changed between majors.
- TanStack Query v5 defaults and option names were checked against the
  "Important defaults", "Query keys", "Query options", and "Optimistic updates"
  pages. The lessons state `staleTime: 0`, `gcTime: 5 minutes`, three client
  retries, exponential backoff capped at 30 seconds, and the v5 renames.
- Zustand v5 behaviour was checked against the `useShallow` reference: the
  default equality is `Object.is`, and a selector that returns a new object or
  array can cause repeated renders or a maximum-update-depth error. The lesson
  requires `useShallow` for object selectors.
- Jotai v3 was checked against the official migration guide: React 18,
  TypeScript 5.5, Node.js 22.12, ESM-only packaging, `atomFamily` moved to
  `jotai-family`, `delay` removed, and the core hooks unchanged for most code.
- Redux Toolkit and RTK Query URLs were checked against the current Redux
  documentation. RTK Query defaults are stated as 60-second unused-cache
  retention, `refetchOnMountOrArgChange: false`, and opt-in focus/reconnect
  refetching.
- XState v5 was checked against Stately's machine, actor, and React pages.
  `useMachine` is documented as an alias of `useActor` and returns
  `[snapshot, send, actorRef]`.
- React 19 forms were checked against the `useActionState`, `useOptimistic`,
  and form references. The action signature is `(previousState, formData)`;
  `useFormStatus` must be called inside the form; optimistic state is temporary.
- HTTP conflict codes were checked against RFC 9110 (`If-Match` failure is
  `412`) and RFC 6585 (`428`). The lesson notes that many APIs use `409` for
  version conflicts.
- The offline section distinguishes an offline-capable cache from an
  offline-first architecture, states that `navigator.onLine` is only a hint,
  and marks the Background Synchronization API as limited availability.
- The CRDT description was checked against the 2011 INRIA report by Shapiro,
  Preguiça, Baquero, and Zawirski. The lesson states strong eventual
  consistency and the limits of merge-based resolution for uniqueness and
  balance constraints.

## Corrections to the previous revision

- Absolute coverage claims were removed. The overview and this audit state
  scoped coverage and explicit gaps.
- The "5 buckets" taxonomy is presented as a heuristic. Derived values are not
  a category, and a value can move between categories.
- "Single source of truth" is no longer defined as one global store.
- TanStack Query version claims were replaced with the v5 names and defaults;
  v4-only patterns are identified.
- The previous statement that offset pagination is simply "duplicates" and
  cursor pagination is "zero duplicates" was replaced with the conditions under
  which each occurs and the tiebreaker requirement.
- The previous "NEVER fake success" list was replaced with a suitability table
  and the reason for each exclusion. Payments and irreversible operations are
  not optimistic.
- The idempotency section now distinguishes HTTP method semantics, the IETF
  draft convention, and the server-side retention and fingerprint checks.
- Zustand, Jotai, RTK, XState, and React 19 APIs were updated to the current
  major versions.
- The previous "pick Zustand + TanStack Query for most modern apps" ranking was
  replaced with selection criteria and a comparison table.
- Conflict resolution now separates LWW, optimistic concurrency, and CRDTs by
  the kind of rule each can enforce.

## Verification performed

- Static HTML audit with Python and `lxml`: each lesson parses, has one `h1`,
  numbered `h2` sections, a references section whose links open in a new tab,
  6–8 review questions, and the required demonstration IDs. Duplicate IDs were
  checked; relative links resolve to existing files.
- Voice scan: no exclamation marks, no first-person plural invitations, no
  listed marketing adjectives, and no absolute coverage claim in the rewritten
  lesson, index, README, AUDIT, or PROJECT files.
- Node DOM-stub harness: the four inline demo scripts were executed with
  simulated events. The checks were the initial decision-helper text, the
  canonical URL for a search term and page, the optimistic increment and
  rollback after a simulated failure, and the blocked transition for an
  unhandled event.
- Reference URLs were requested with an HTTP client. Of the 85 external links,
  84 returned a 2xx or 3xx response. The remaining URL
  (`https://inria.hal.science/inria-00609399`) returned 200 through the fetch
  tool but failed the local client's certificate verification, so it was
  checked separately. Redirects were followed to the current documentation
  location where the vendor had moved a page.
- The module overview, lesson 2, and lesson 8 were rendered in headless Chrome
  at 1280 and 375 CSS pixels. At 375 pixels the document `scrollWidth` was 360,
  so the page itself did not overflow; wide tables remain scrollable inside
  their container.

## Remaining work

- Audit the 20-question quiz, the 10-level bug hunt, the recommender, and the
  200 interview answers. They were retained but are not part of this revision.
- Add a runnable capstone harness with the acceptance tests described in
  `PROJECT.md`. The current capstone is a specification only.
- Add framework-specific follow-ups for Next.js Server Components and Server
  Actions, Remix loaders/actions, and TanStack Router, if those frameworks are
  in scope for the track.
- Add a service worker and a sync-engine lab if the track needs an executable
  offline lab rather than a conceptual treatment.
- Automate the reference-link check and the demo harness instead of running
  them as temporary scripts.
