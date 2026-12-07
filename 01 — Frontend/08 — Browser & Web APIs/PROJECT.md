# Browser and Web APIs — Capstone project

This document specifies the module capstone. It is a specification, not a
packaged starter project. The module has no `04 — Runnable Capstone` directory;
the requirements and acceptance criteria below define what a complete
implementation must demonstrate.

## Context

Build an offline-capable notes client that runs from static files and uses the
browser APIs taught in the module. The application has no backend of its own
beyond a small JSON endpoint and an optional event stream. The purpose is to make
the interactions between storage, networking, workers, navigation, and the
security model observable and testable.

## Deliverables

A single application directory served over HTTP or HTTPS:

```
capstone/
  index.html
  styles.css
  app.js            UI, events, rendering, and orchestration
  domain.mjs        pure functions used by the tests
  worker.js         search index and import parsing
  sw.js             service worker
  api/notes.json    seed data or a mock endpoint
  tests/domain.test.mjs
```

The application must run without a build step and without a third-party runtime
dependency. The service worker requires HTTPS or `localhost`. Opening
`index.html` from the file system is not an accepted deployment for the capstone
because service worker registration and storage behaviour differ.

## Functional requirements

1. **Notes model.** A note has an `id` (a version 4 UUID generated with
   `crypto.randomUUID()`), a `title`, a `body`, an `updatedAt` ISO 8601 timestamp,
   and a `deleted` flag for tombstones. The list is ordered by `updatedAt`
   descending.
2. **Persistence.** Notes are stored in IndexedDB in an object store named
   `notes` with `keyPath: "id"` and an index on `updatedAt`. The database version
   is 1. A reload restores all notes and the last selected note, if it still
   exists.
3. **Network refresh.** On load, the client requests `/api/notes.json` with
   `fetch()`, checks `response.ok`, and merges the result with local notes.
   A newer request aborts the previous one with an `AbortController`. A network
   failure or a non-2xx response produces a visible error state and keeps the
   local data.
4. **Offline behaviour.** A service worker precaches the application shell during
   `install` and serves a cached shell for navigation requests. A network-first
   strategy is used for the notes endpoint with a cache fallback. Reloading while
   offline must show the shell and the last successfully cached note list.
5. **Search worker.** A dedicated worker receives the note text and a query,
   computes a case-insensitive match list off the main thread, and posts the
   result with the request identifier. A slow or superseded request must not
   overwrite a newer result.
6. **Observers.** `IntersectionObserver` marks note rows as visible when they
   enter the viewport, and only visible rows are fully rendered.
   `ResizeObserver` reports the width of the detail panel and updates a layout
   class; it does not resize the observed element inside its own callback.
7. **URL state.** The search query and the selected note are represented in the
   URL, for example `?q=deploy&note=<uuid>`. Navigation updates the URL with the
   History API or the Navigation API. Back and forward restore the query and the
   selection. A cold load of a deep link produces the same state.
8. **Clipboard and files.** A copy action writes the selected note's text with
   `navigator.clipboard.writeText()` and reports denial or insecure-context
   failure. Export creates a JSON `Blob`, downloads it through an object URL, and
   revokes the URL. Import accepts a JSON file, validates it, and leaves existing
   notes unchanged if validation fails.
9. **Internationalisation.** Note timestamps are displayed with
   `Intl.DateTimeFormat` using the user's locale and an explicit time zone from
   the application settings. A relative time is displayed with
   `Intl.RelativeTimeFormat`. No formatted output is parsed back into a date.
10. **Real-time updates.** The client subscribes to `/api/events` with
    `EventSource` (or a WebSocket when the endpoint requires bidirectional
    messages). Reconnection uses exponential backoff with jitter and re-subscribes
    after reconnecting. Incoming updates are merged by note ID; a duplicate event
    does not create a duplicate note.
11. **Lifecycle.** Polling and animation pause when
    `document.visibilityState === "hidden"`. The application flushes pending
    analytics with `navigator.sendBeacon()` on `visibilitychange` and does not use
    `unload`. Data that may be stale after a bfcache restore is refreshed in
    `pageshow` when `event.persisted` is true.
12. **Accessibility and feedback.** Every control is a native `button`, `a`,
    `input`, or `select` with a label. The dialog uses a modal `dialog` element.
    Loading, empty, error, permission-denied, and offline states are rendered.
    Animations are suppressed or reduced under `prefers-reduced-motion`.

## Constraints

- No framework and no build step. Plain HTML, CSS, and ECMAScript modules.
- No secrets or private keys in client code or storage.
- Note bodies are rendered with `textContent` or a maintained sanitiser. Raw
  `innerHTML` with note content is prohibited.
- The service worker scope must cover the application directory; the API endpoint
  is out of scope for precaching except for its network-first cache.
- IndexedDB writes use transactions. A failed write does not leave the UI in a
  state that claims the note was saved.
- The mock API may be a static JSON file for the initial load. The real-time
  endpoint may be simulated with a small local server; if it is absent, the client
  must show a non-blocking "updates unavailable" state rather than failing the
  page.
- Browser support: current versions of the major engines. APIs that are not
  Baseline must be feature-detected, with a stated fallback. The Navigation API
  is optional; the History API fallback must work.

## Acceptance criteria

The criteria are executable tests. Criterion group A runs in Node against the pure
module. Criterion group B is a browser checklist with explicit console assertions
and observable states.

### A. Node tests for `domain.mjs`

Create `tests/domain.test.mjs` and run `node --test tests/domain.test.mjs`. The
tests must fail against an empty implementation and pass against a correct one.

1. **Route round-trip.** For `{ q: "a b", note: "n1" }`,
   `buildRoute(state)` returns `?q=a+b&note=n1`, and `parseRoute` of that string
   returns the same values. Duplicate `q` parameters resolve by a documented rule
   (first value or join with a space), and the test asserts that rule.
2. **Route encoding.** A query containing `&`, `#`, `+`, a space, and a non-ASCII
   character round-trips without loss. A missing or invalid note ID parses to
   `null`.
3. **Merge idempotency.** `mergeNotes(local, remote)` called twice with the same
   remote array produces the same list, with no duplicate IDs. A remote note with
   an older `updatedAt` does not replace a newer local note. A tombstone wins over
   an older live note.
4. **Import validation.** `validateImport` accepts a valid array of notes and
   rejects malformed JSON, a non-array value, a note without an `id`, a duplicate
   ID, a non-ISO `updatedAt`, and a payload larger than the configured limit.
   The test asserts that the caller's existing array is unchanged after a failed
   validation.
5. **Search result ordering.** `rankNotes(notes, query)` returns matches in
   descending `updatedAt` order, is case-insensitive for ASCII input, and returns
   an empty array for an empty query or no match.
6. **Date formatting.** `formatNoteDate(iso, locale, timeZone)` returns a
   non-empty string for a valid timestamp and a defined fallback for an invalid
   one. The test uses an explicit time zone so that the result does not depend on
   the machine's zone.
7. **Text safety.** `toPlainText(value)` returns a string with control characters
   removed and does not interpret markup.
8. **Backoff.** `nextBackoff(attempt)` returns `0 <= delay <= min(30000, 1000 * 2 ** attempt)`
   and produces different delays for repeated calls at the same attempt, proving
   that jitter is present.

### B. Browser acceptance checklist

Perform the checks in a current browser with developer tools open. Each item names
an observable result.

1. **Initial load.** Load the app with the network available. All seed notes
   appear, the console has no errors, and a note selected from the URL is shown.
2. **Offline reload.** In the Application panel, set the network to offline and
   reload. The shell renders from the service worker, the last cached notes are
   shown, and a visible offline indicator is present. No unhandled rejection is
   logged.
3. **Persistence.** Create a note, reload with the network online, and confirm
   that the note is restored from IndexedDB. Inspect the `notes` object store and
   verify the `byUpdatedAt` index exists.
4. **Aborted search.** Type a query, then type a different query before the first
   response completes. The results match the second query, and no `AbortError`
   is reported as a user-facing failure.
5. **Worker offload.** With the search worker active, a `setInterval` tick in the
   page continues to fire while a large note set is indexed. The worker response
   includes the request identifier and the newest response wins.
6. **URL state.** Change the query and the selected note. Copy the URL, open it in
   a new tab, and confirm the same state. Press Back twice and Forward twice; the
   query and selection follow the history entries.
7. **Observers.** Scroll the note list. Rows outside the viewport are not fully
   rendered; rows entering the viewport are marked visible and rendered.
   Resizing the detail panel updates the layout class without a console
   "ResizeObserver loop" error.
8. **Clipboard denial.** Run the copy action over HTTPS or localhost and confirm
   that the fixed note text reaches the clipboard. Disable clipboard permission
   in the browser settings and confirm that the UI reports denial rather than
   silently doing nothing.
9. **Export and import.** Export a note set; verify that the downloaded JSON
   parses and contains the note IDs. Import a valid file and confirm that the
   list updates. Import an invalid file and confirm that the list does not change
   and an error is shown. Instrument `URL.revokeObjectURL` and confirm that the
   export URL is revoked after the download.
10. **Real-time merge.** With the event endpoint running, insert a note
    externally. The note appears once. Disconnect the endpoint, reconnect it, and
    confirm that reconnection uses increasing delays with jitter and that a
    replayed event does not duplicate the note.
11. **Visibility and bfcache.** Navigate away and back. The page either restores
    from bfcache or reloads cleanly; in both cases, stale timestamps are refreshed
    and no duplicate event subscriptions accumulate. The Console shows no
    `unload` handler.
12. **Security.** Create a note whose title contains `<img src=x onerror=...>`.
    The title is displayed as text and no image request is made. The Content
    Security Policy blocks an inline script injected through the console. The
    application contains no secret tokens in `localStorage` or in the bundle.
13. **Accessibility.** Tab through the application. Every control receives a
    visible focus indicator. The note dialog traps focus and returns focus to the
    trigger on close. The empty, loading, and error states are announced through
    a live region.

### C. Optional automation

If a browser automation dependency is added, encode the group B checks as
end-to-end tests. The minimum acceptable automation is a Playwright test that
runs the app from `localhost`, sets offline mode, reloads, and asserts the
service worker shell and cached notes. Until such a test exists, group B is a
manual acceptance checklist and must be recorded with browser version and date.

## Rubric

| Criterion | Demonstrates | Lessons |
| --- | --- | --- |
| Fetch with status checks, abort, and error states | Request lifecycle and cancellation | 2 |
| IndexedDB schema, transactions, and reload persistence | Structured storage | 3 |
| Service worker precache, fetch handling, offline reload | Worker lifecycle and caching | 5 |
| Search and import in a dedicated worker | Thread separation and structured clone | 5 |
| Intersection and resize observation | Observer contract and geometry | 4 |
| URL query and selection state, back/forward | URL and history model | 7 |
| Clipboard, file export/import, object URL revocation | Device and file APIs | 8 |
| UUIDs, safe randomness, plain-text rendering | Crypto and injection defence | 9, 10 |
| Locale and time-zone formatting | Intl and date handling | 9 |
| SSE or WebSocket reconnection and idempotent merge | Real-time delivery semantics | 6 |
| Visibility, pagehide/pageshow, no `unload` | Page lifecycle | 7 |
| CSP, Trusted Types or safe rendering, no secrets | Security model | 10 |
| Keyboard access, focus handling, reduced motion | Accessibility and animation | 10 |

## Out of scope

- Multi-user authentication and server-side authorisation.
- Conflict resolution beyond last-write-wins by `updatedAt` and tombstones.
- End-to-end encryption or a key-management service.
- Push notifications, background sync, and periodic background sync.
- Native packaging or app-store distribution.
- A production backend, TURN server, or signalling service.
