# Browser and Web APIs — Content Audit

Scope: the browser interfaces that a frontend application uses beyond ECMAScript.
This audit records the reference material checked, the coverage claimed by the
module, the accuracy corrections applied to the lesson rewrite, the verification
performed, and the work that remains. Coverage is scoped to the module title; the
module does not claim complete coverage of the Web platform.

## Reference documents

Checked against the live documentation on 2026-12-07.

| Domain | Reference |
| --- | --- |
| Web API index and guides | https://developer.mozilla.org/en-US/docs/Web/API |
| HTML Living Standard (event loop, workers, messaging, SSE, history) | https://html.spec.whatwg.org/multipage/ |
| DOM Standard | https://dom.spec.whatwg.org/ |
| Fetch Standard | https://fetch.spec.whatwg.org/ |
| Streams Standard | https://streams.spec.whatwg.org/ |
| URL Standard | https://url.spec.whatwg.org/ |
| URL Pattern Standard | https://urlpattern.spec.whatwg.org/ |
| File System Standard | https://fs.spec.whatwg.org/ |
| Storage Standard | https://storage.spec.whatwg.org/ |
| Indexed Database API | https://w3c.github.io/IndexedDB/ |
| Service Workers | https://w3c.github.io/ServiceWorker/ |
| CSSOM View | https://drafts.csswg.org/cssom-view/ |
| Resize Observer | https://drafts.csswg.org/resize-observer/ |
| Intersection Observer | https://w3c.github.io/IntersectionObserver/ |
| Performance Timeline | https://w3c.github.io/performance-timeline/ |
| Page Visibility | https://w3c.github.io/page-visibility/ |
| Navigation API | https://wicg.github.io/navigation-api/ |
| WebSocket protocol | https://datatracker.ietf.org/doc/html/rfc6455 |
| WebRTC overview | https://datatracker.ietf.org/doc/html/rfc8825 |
| WebTransport | https://w3c.github.io/webtransport/ |
| Clipboard API | https://w3c.github.io/clipboard-apis/ |
| File API | https://w3c.github.io/FileAPI/ |
| Permissions | https://w3c.github.io/permissions/ |
| Geolocation | https://w3c.github.io/geolocation/ |
| Notifications | https://notifications.spec.whatwg.org/ |
| Screen Wake Lock | https://w3c.github.io/screen-wake-lock/ |
| Web Share | https://w3c.github.io/web-share/ |
| Web Cryptography Level 2 | https://w3c.github.io/webcrypto/ |
| Web Authentication Level 3 | https://w3c.github.io/webauthn/ |
| ECMA-402 Internationalization API | https://tc39.es/ecma402/ |
| Web Animations | https://drafts.csswg.org/web-animations-1/ |
| CSS View Transitions | https://drafts.csswg.org/css-view-transitions-1/ |
| WebGPU | https://www.w3.org/TR/webgpu/ |
| Web Audio | https://webaudio.github.io/web-audio-api/ |
| Same-origin policy and CSP | https://developer.mozilla.org/en-US/docs/Web/Security and https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP |
| Password storage guidance | https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html |

## Coverage matrix

Status values are `Covered`, `Partial`, and `Out of scope`. `Partial` means the
lesson introduces the model and the APIs but does not provide a production
implementation of every aspect named in the row.

| Area (official documentation) | Status | Lesson | Notes |
| --- | --- | --- | --- |
| Event loop, tasks, microtasks, rendering updates (HTML) | Covered | 1 | Rendering step and observer ordering described; implementation-specific frame rate stated explicitly |
| DOM tree, node types, querying, mutation (DOM) | Covered | 1 | Includes static/live collections and parsing sinks |
| Event propagation, listener options, delegation, custom events | Covered | 1 | `AbortSignal` cleanup, passive listeners, pointer events |
| Fetch request/response, HTTP status handling, body types | Covered | 2 | Rejection cases separated from HTTP error statuses |
| AbortController, `AbortSignal.timeout`, `AbortSignal.any` | Covered | 2 | Reasons and timeout semantics included |
| Streams, incremental decoding, backpressure | Covered | 2 | Line framing and backpressure caveats included |
| CORS protocol, preflight, credentials, opaque responses | Covered | 2 | Server configuration itself is out of scope |
| Beacons and keepalive requests | Covered | 2 | 64 KiB limit and best-effort delivery stated |
| Storage keys, quotas, eviction, persistence (Storage) | Covered | 3 | `estimate`/`persist` and partitioning covered |
| Web Storage (`localStorage`, `sessionStorage`) | Covered | 3 | Cross-tab events and lost updates covered |
| Cookies and cookie attributes | Partial | 3 | `HttpOnly`, `Secure`, `SameSite`, prefixes and CSRF caveats; Cookie Store API only mentioned |
| IndexedDB schema, transactions, indexes, errors | Covered | 3 | Transaction inactivity across `await` covered |
| Cache API and versioning | Covered | 3 | `put`/`add`/`match` semantics and 206 restriction |
| Origin private file system | Covered | 3 | `createWritable` and worker sync handles |
| IntersectionObserver | Covered | 4 | Initial callback, thresholds, `rootMargin`, limits |
| ResizeObserver | Covered | 4 | Box sizes, delivery timing, loop errors |
| MutationObserver | Covered | 4 | Record timing and option requirements |
| PerformanceObserver and Core Web Vitals entries | Partial | 4 | Entry types and metric caveats; analytics pipeline not built |
| CSSOM View geometry and layout thrashing | Covered | 4 | Viewport/page coordinates, offset/client/scroll metrics, visual viewport |
| Dedicated workers, structured clone, transferables | Covered | 5 | Blob worker demonstration; module workers described |
| Shared workers | Partial | 5 | Described as a type; not demonstrated |
| Service worker lifecycle, fetch handling, caching strategies | Covered | 5 | `skipWaiting`, `clients.claim`, update checks, persistence caveats |
| BroadcastChannel and cross-tab messaging | Covered | 5 | Same-origin/partition limits; `storage` and `postMessage` alternatives |
| Web Locks and cross-origin isolation | Partial | 5 | API and header preconditions described; no isolated deployment |
| Server-sent events | Covered | 6 | Stream format, reconnection, `Last-Event-ID`, connection limits |
| WebSockets | Covered | 6 | Handshake model, reconnection/backoff, backpressure, origin checks |
| WebRTC | Partial | 6 | Signalling, ICE/STUN/TURN, media and data channels; no signalling server or codec implementation |
| WebTransport | Partial | 6 | Streams and datagrams; HTTP/3 server not implemented; availability noted |
| URL parsing, serialisation, encoding | Covered | 7 | Includes default ports, relative resolution, `URL.canParse` |
| URLSearchParams | Covered | 7 | Duplicate keys, in-place stable `sort`, live binding |
| URLPattern | Partial | 7 | Match model and availability; router implementation not included |
| History API | Covered | 7 | `pushState`, `replaceState`, traversal events, scroll restoration |
| Navigation API | Partial | 7 | Interception, entries, focus/scroll options; fallback not implemented |
| Page Visibility and bfcache | Covered | 7 | `pagehide`/`pageshow`, eligibility factors, `unload` caveats |
| Secure contexts, transient activation, Permissions Policy | Covered | 8 | Distinguishes policy denial from user denial |
| Clipboard API | Covered | 8 | Text and `ClipboardItem`; activation and privacy limits |
| File, Blob, object URLs, file input, File System Access | Partial | 8 | Core APIs covered; File System Access is described, not demonstrated |
| Drag and drop and its accessibility alternative | Partial | 8 | Event model and `DataTransfer`; pointer-event implementation not included |
| Permissions API | Partial | 8 | Query states and support variability; not every permission name is enumerated |
| Geolocation, Notifications, Fullscreen, Wake Lock, Web Share | Partial | 8 | API contracts and failure modes; platform prompt behaviour varies |
| Web Crypto randomness, digest, AES-GCM, PBKDF2, signatures | Covered | 9 | IV and key-management caveats included |
| WebAuthn registration, authentication, passkeys | Partial | 9 | Ceremony model and server verification steps; no server implementation |
| Intl formatters and locale resolution | Covered | 9 | Output variability and parsing limits stated |
| requestAnimationFrame, idle callbacks, long tasks | Covered | 10 | Frame-rate and availability caveats |
| Web Animations API | Covered | 10 | Compositor caveats, cancellation, reduced motion |
| View Transitions | Partial | 10 | Same-document and cross-document model; no example application |
| Canvas 2D, WebGL, WebGPU | Partial | 10 | Models and failure modes; no shader or rendering tutorial |
| Web Audio and speech synthesis | Partial | 10 | Graph and autoplay constraints; no DSP or recognition implementation |
| Same-origin policy, CSP, Trusted Types, cross-origin isolation | Covered | 10 | Header-level introduction; no complete deployment policy |
| Push API, background sync, periodic sync | Out of scope | — | Service worker lifecycle is covered; push infrastructure is not |
| WebUSB, WebSerial, WebHID, Web MIDI, Web Bluetooth | Out of scope | — | Specialised device APIs outside the module title |
| WebXR, WebNN, WebCodecs, Payment Request | Out of scope | — | Not part of the module scope |
| Full WebRTC signalling/TURN deployment | Out of scope | — | Requires server infrastructure |
| Framework-specific state management and routing | Out of scope | — | The module teaches platform APIs |

## Accuracy corrections applied

The previous lessons contained simplified claims that were inaccurate or
misleading. The rewrite corrects the following:

1. **`fetch()` rejection.** The old text said the promise rejects only on a
   network failure or abort. It also rejects on CORS failures, invalid requests,
   redirect errors, and other fetch-level failures. HTTP `4xx`/`5xx` responses
   fulfil with a `Response`.
2. **Frame timing.** The old text treated rendering as a fixed 60 Hz loop with a
   16.6 ms period. Rendering updates are scheduled by the browser and follow the
   display; 120 Hz, throttling, and hidden documents change the interval.
3. **Event-loop ordering.** Tasks, microtasks, and rendering updates are now
   separated. Microtasks drain after each task; a rendering update is not
   guaranteed after every task.
4. **Response bodies.** The rewrite states that a body is consumed once, that
   `clone()` tees it and can buffer, and that `204`/`HEAD` responses have no body.
5. **Storage tokens.** The old absolute "never store a token in `localStorage`"
   is replaced by the threat model: `localStorage` exposes the token to any script
   in the origin, while an `HttpOnly` cookie prevents script reads but not XSS
   actions and still requires CSRF defences.
6. **IndexedDB transactions.** Added the auto-commit behaviour across unrelated
   `await` points and the resulting `InvalidStateError`/`TransactionInactiveError`.
7. **`URLSearchParams.sort()`.** Corrected during verification: the method sorts
   by name only, is stable for duplicate names, and returns `undefined`. The
   example output was corrected to `a=3&a=1&b=2`.
8. **Service worker lifecycle.** Added waiting/active states, `skipWaiting()`
   mixed-version risk, `clients.claim()`, event-driven termination, and the rule
   that in-memory state does not survive between events.
9. **`BroadcastChannel`.** Corrected the scope: same origin and storage partition,
   no persistence, and no self-delivery.
10. **WebSocket reconnection.** Added that the API has no automatic reconnection,
    no exposed ping/pong frames, and no application-level delivery guarantee.
11. **SSE limits.** Added the GET-only request, custom-header restriction, `204`
    stop, `Last-Event-ID` resumption, and HTTP/1.1 connection limits.
12. **WebRTC.** Removed the implication that every connection is a direct peer
    link; signalling, STUN, TURN, DTLS-SRTP, and SCTP data channels are described.
13. **WebTransport.** Marked availability as version-sensitive (Baseline 2026 with
    varying support) and noted the HTTP/3 server and explicit-port requirements.
14. **Navigation API and URLPattern availability.** Both are presented with their
    Baseline status and a feature-detection requirement, not as universal APIs.
15. **bfcache and `unload`.** Replaced the absolute claim with the observed
    behaviour: `unload` is deprecated in Chromium, makes pages ineligible in some
    browsers, and is unreliable; `pagehide`/`pageshow` are the supported signals.
16. **View Transitions.** Removed the false claim of "automatic fallback"; the
    API must be feature-detected and the DOM update run directly when absent.
17. **Web Animations.** Narrowed the compositor claim to properties that can be
    composited; layout-affecting properties force layout.
18. **`requestIdleCallback`.** Marked as not Baseline and unsuitable for
    deadline-bound work.
19. **Web Crypto preconditions.** Distinguished `getRandomValues()` (available in
    insecure contexts) from `crypto.subtle` and `randomUUID()` (secure contexts).
    Added AES-GCM IV uniqueness and authentication-tag behaviour.
20. **Password hashing.** Clarified that SHA-256 is not a password hash and that
    PBKDF2 on the client is not a substitute for server-side password storage.
21. **Intl.** Added locale-data variability, currency fraction-digit rules, the
    absence of parsing, and the distinction between formatting and sorting.
22. **Core Web Vitals.** Added LCP finalisation, CLS `hadRecentInput` exclusion,
    and the March 2024 replacement of FID by INP.
23. **Device APIs.** Separated secure-context, activation, permission, and policy
    requirements; noted that Fullscreen does not require a secure context, and
    that Notifications on mobile commonly require a service worker.
24. **Canvas tainting.** Added the CORS/`crossOrigin` requirement and the
    `SecurityError` from reading a tainted canvas.
25. **CSP and Trusted Types.** Replaced the vague "feature detection" advice with
    concrete directives and the limits of client-side sanitisation.

## Verification performed

### Structure and editorial checks

A Python program using `lxml` parsed every lesson page and checked:

- exactly 10 lessons in `01 — Core Lessons`;
- one `h1`, a `Scope:` paragraph, numbered `h2` sections with contiguous numbers;
- a numbered `References` section and a numbered `Review questions` section;
- 6–8 review questions per lesson (lesson 10 was reduced from 9 to 8 after the
  first check);
- at least five external references per lesson, each with
  `target="_blank"` and `rel="noopener noreferrer"`;
- retention of every original demo element ID, and consistency between
  `getElementById()` calls and the IDs present in the document;
- no duplicate IDs;
- every relative link resolves to an existing file;
- no empty `catch {}` blocks;
- no banned editorial patterns in prose: exclamation marks, "let's", "welcome",
  "superpower", "seamless", "powerful", "game-changing", "revolutionary",
  "effortless", "magic", "zero-config", "silky", "awesome", "amazing", "100%",
  "complete learning hub", "plain-English", "arcade", "you'll", "our", "your".

Result: `10` lesson pages, `106` unique external URLs, `0` structural errors.

A second parser checked all `11` HTML files (the ten lessons and the module
overview) for unclosed or mismatched tags and checked the `9` non-empty inline
scripts with `node --check`. Result: no tag-balance errors and no JavaScript
syntax errors. The same pass verified every relative Markdown link in `README.md`,
`AUDIT.md`, and `PROJECT.md`; no link was broken.

### Behavioural checks in Node.js

The executable examples that do not require a browser were run in Node.js 24.21.0
with a temporary script. The script reported `22/22` checks passed:

- event-loop ordering (`A, E, C, D, B`);
- URL parsing, default-port normalisation, relative resolution, and
  `URLSearchParams` encoding, duplicate handling, stable sort, and plus decoding;
- fetch against a local HTTP server: `404` and `500` fulfil with
  `response.ok === false`; connection failure rejects; abort rejects with
  `AbortError`; `AbortSignal.timeout` rejects with `TimeoutError`;
  `AbortSignal.any` aborts on the first signal; a consumed body cannot be read
  again; `clone()` allows two reads; a `204` response has a `null` body;
- `ReadableStream` + `TextDecoderStream` incremental decoding of real network
  chunks and of the simulated lesson stream;
- `addEventListener` with an `AbortSignal` removes the listener;
- transferable `ArrayBuffer` ownership transfer (`byteLength` becomes `0` in the
  sender);
- `crypto.getRandomValues` limits, `crypto.randomUUID` format, SHA-256 digest of
  `"Hello Web Crypto!"` (`ab2beeabbb2067b4887c2fed7a0a8ea8ffc7cedec3d29c7d948bc6ce57766ef3`),
  AES-GCM round-trip and tamper rejection;
- `Intl` outputs for `en-US`, `de-DE`, and `ja-JP`, including currency, relative
  time, list format, plural rules, grapheme segmentation, and an explicit
  `Europe/Berlin` date format;
- `structuredClone` rejecting a function with `DataCloneError`.

The checks are reproducible with a temporary Node script; the module intentionally
contains no build tooling or test runner.

### Link checks

The 106 unique external URLs in the lesson references were requested with an HTTP
client after the documents were written. `105` returned a successful status to the
scripted client. One URL,
`https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html`, returned
`403` to the scripted request but returned `200` when fetched through a browser
client; it is a live page and is not a broken link. No 404 was found.

### What was not verified

- No browser automation was available in the session. Service worker
  registration, caching, WebAuthn ceremonies, device permissions, WebRTC, and
  WebGPU were not executed.
- The live network endpoints used by real applications are not part of the module;
  the fetch behaviour was tested against a local HTTP server.
- External link availability can change after the audit date.

## Known limitations

- **Practice and interview material.** `02 — Practice & Challenges` and
  `03 — Interview Prep` were not rewritten. They retain compact wording and some
  simplified claims that the lessons now qualify. Examples include treating
  `fetch()` rejection as network-only, describing `unload` as universally
  disqualifying pages from bfcache, and phrasing `localStorage` token storage as
  an absolute rule. These are known inconsistencies, not endorsements.
- **No runnable capstone folder.** The module has no `04 — Runnable Capstone`
  directory. `PROJECT.md` is a specification with observable acceptance criteria;
  starter files and a graded lab manifest are not included.
- **No platform content-index regeneration.** The platform's
  `build-content-index.mjs` was not run, by instruction. Any generated
  `content-index.json` or app content copy is therefore stale until the platform
  owner regenerates it.
- **No `_PLATFORM` or app changes.** The platform app, its tests, and its build
  were not run or modified.
- **Version-sensitive support.** Navigation API, URLPattern, WebTransport, Web
  Share, Fullscreen, `requestIdleCallback`, and WebGPU support change over time.
  The lessons state Baseline status where it is known and require feature
  detection; they do not promise a fixed support matrix.
- **Service worker and secure-context demonstrations.** Pages opened from the file
  system cannot register a service worker and may have restricted storage or
  clipboard behaviour. The lessons state these constraints rather than simulating
  a server.

## Remaining work

1. Align the practice quiz and interview banks with the corrected lesson wording
   and remove marketing voice from those files.
2. Add a runnable capstone folder with starter files and a lab manifest whose
   tests fail for the expected reasons before implementation.
3. Add browser end-to-end tests for the demos, the service worker cache flow, the
   IndexedDB upgrade path, and clipboard/permission error states.
4. Have the platform owner regenerate the content index and run the platform
   verification and content audit after these changes are merged.
5. Re-check external links and Baseline statuses at the next documentation review.

## File-level audit

| File | Change |
| --- | --- |
| `index.html` | Rewritten module overview; all lesson, practice, and interview references retained, plus the new `PROJECT.md` link |
| `01 — Core Lessons/1. browserArchitectureDomAndEvents.html` | Rewritten to the documentation standard |
| `01 — Core Lessons/2. fetchStreamsAndAbortController.html` | Rewritten; local stream demonstration retained |
| `01 — Core Lessons/3. clientStorageAndOfflineData.html` | Rewritten; guarded `localStorage` demonstration retained |
| `01 — Core Lessons/4. observersAndGeometry.html` | Rewritten; ResizeObserver and MutationObserver demonstrations retained; geometry section added |
| `01 — Core Lessons/5. workersThreadsAndCrossTab.html` | Rewritten; Blob worker demonstration retained and error handling added |
| `01 — Core Lessons/6. realtimeWebSocketsSseAndWebRtc.html` | Rewritten |
| `01 — Core Lessons/7. urlsHistoryAndNavigationApi.html` | Rewritten; URL parser demonstration retained |
| `01 — Core Lessons/8. deviceClipboardFilesAndPermissions.html` | Rewritten; clipboard and file metadata demonstration retained |
| `01 — Core Lessons/9. webCryptoIntlAndAuth.html` | Rewritten; SHA-256/UUID and Intl demonstrations retained |
| `01 — Core Lessons/10. graphicsAudioAnimationsAndSecurity.html` | Rewritten; Web Animations demonstration retained |
| `web-api-styles.css` | Unchanged |
| `README.md` | Rewritten with scoped coverage and known gaps |
| `AUDIT.md` | This file; rewritten with the coverage matrix, corrections, and verification |
| `PROJECT.md` | Added; capstone brief and acceptance criteria |
| `02 — Practice & Challenges/...` | Unchanged; known limitations recorded above |
| `03 — Interview Prep/...` | Unchanged; known limitations recorded above |
