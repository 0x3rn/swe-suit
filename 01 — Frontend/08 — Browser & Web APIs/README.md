# Browser and Web APIs

This module teaches the browser interfaces that a frontend application uses beyond
the JavaScript language: the DOM and events, network requests, client storage,
observers and geometry, workers, real-time transport, navigation, device access,
cryptography, internationalisation, graphics, and browser security. It is one
module of the Frontend track and assumes the JavaScript module or equivalent
experience.

The lessons follow the structure in
[CONTENT_STANDARD.md](../../_PLATFORM/CONTENT_STANDARD.md): scope, numbered
sections, failure modes and edge cases, references to the specification, and
review questions.

## Prerequisites

- HTML document structure and the DOM tree.
- JavaScript syntax, functions, objects, promises, `async`/`await`, and modules.
- Basic HTTP: methods, status codes, headers, and the request/response model.
- A current browser with developer tools. Some demonstrations require a page
  served over HTTP or HTTPS rather than opened from the file system.

## Lessons

| # | Lesson | Main topics |
| --- | --- | --- |
| 1 | Browser architecture, the DOM, and events | ECMAScript vs host APIs, process/thread model, event loop, tasks and microtasks, DOM tree, propagation, delegation, pointer events |
| 2 | Fetch, streams, cancellation, and CORS | request/response model, HTTP status handling, body consumption, abort and timeout, Streams API, CORS preflight, beacons |
| 3 | Client-side storage and offline data | storage keys and quotas, Web Storage, cookies, IndexedDB, Cache API, origin private file system |
| 4 | Observers and geometry | Intersection, Resize, Mutation, and Performance observers; CSSOM View rectangles, box metrics, coordinates, layout thrashing |
| 5 | Workers, service workers, and cross-tab messaging | dedicated and shared workers, structured clone, transferables, service worker lifecycle, caching strategies, BroadcastChannel, postMessage, Web Locks |
| 6 | Real-time communication | server-sent events, WebSockets, WebRTC and ICE, WebTransport, reconnection and delivery semantics |
| 7 | URLs, history, navigation, and page lifecycle | URL parsing and encoding, URLSearchParams, URLPattern, History API, Navigation API, Page Visibility, bfcache |
| 8 | Clipboard, files, permissions, and device APIs | secure contexts and activation, Clipboard API, File/Blob and object URLs, drag and drop, Permissions API, geolocation, notifications, fullscreen, wake lock, web share |
| 9 | Web Crypto, WebAuthn, and Intl | random values, hashing, AES-GCM, PBKDF2, signatures, WebAuthn registration and authentication, passkeys, Intl formatters |
| 10 | Animation, graphics, audio, and browser security | requestAnimationFrame, idle callbacks, Web Animations, View Transitions, Canvas 2D, WebGL, WebGPU, Web Audio, same-origin policy, CSP, cross-origin isolation |

The lesson pages are `01 — Core Lessons/1. browserArchitectureDomAndEvents.html`
through `10. graphicsAudioAnimationsAndSecurity.html`.

## Practice

- `02 — Practice & Challenges/interactive-web-apis-challenges.html` contains a
  20-question quiz with explanations, a 10-level debugging exercise, and a live
  browser capability inspector. It is self-contained and runs from a local file.
- `03 — Interview Prep/1. WebAPIsInterviewBasic.js` and
  `2. WebAPIsInterviewAdvanced.js` contain 100 core and 100 advanced questions
  with answers, in the same JavaScript array shape as the other modules' banks.

The lesson text is authoritative where the practice material is more compact or
simplified. The practice page and interview banks predate the lesson rewrite and
were not re-audited against the corrected lessons; see
[AUDIT.md](./AUDIT.md#known-limitations).

## Project

The capstone brief is [PROJECT.md](./PROJECT.md). It specifies an offline-capable
notes client that exercises fetching, IndexedDB, a service worker, a worker,
observers, URL state, the Clipboard API, Web Crypto identifiers, and `Intl`
formatting, with observable acceptance criteria mapped to lessons.

## Coverage against the official documentation

Coverage was checked against the MDN Web API reference and the specifications named
in the lesson references. The reference URLs and the checked date are recorded in
[AUDIT.md](./AUDIT.md). Coverage is scoped to the module title: the module covers
the browser interfaces commonly used by frontend applications, not every Web API.

| Area | Status | Lessons | Notes |
| --- | --- | --- | --- |
| Event loop, DOM, events, pointer events (HTML Living Standard, DOM Standard) | Covered | 1 | Includes tasks, microtasks, rendering updates, propagation, delegation, listener options |
| Fetch, streams, abort, CORS, beacons (Fetch Standard, Streams Standard) | Covered | 2 | CORS preflight and credentials covered; server-side CORS configuration is out of scope |
| Storage: Web Storage, cookies, IndexedDB, Cache API, OPFS | Covered | 3 | Cookie Store API and Storage Access API are mentioned only in passing |
| Observers and geometry (Intersection, Resize, Mutation, Performance; CSSOM View) | Covered | 4 | Performance metric thresholds are described as guidance, not specification |
| Workers, service workers, cross-tab messaging | Covered | 5 | SharedWorker is described but not demonstrated; push and background sync are out of scope |
| Real-time transport: SSE, WebSockets, WebRTC, WebTransport | Partial | 6 | Protocol and API model covered; signalling servers, TURN deployment, and media codec selection are not implemented |
| URL, URLPattern, History, Navigation, Page Visibility, bfcache | Covered | 7 | Navigation API and URLPattern support is version-sensitive and feature-detected |
| Clipboard, files, drag and drop, permissions, device capabilities | Partial | 8 | Common APIs covered; push notifications, File System Access details, and platform-specific prompt behaviour are not exhaustive |
| Web Crypto, WebAuthn, Intl | Partial | 9 | Primitives and ceremonies covered; server-side verification, credential storage, attestation policy, and account recovery are specifications, not implemented code |
| Animation, graphics, audio, same-origin policy, CSP | Partial | 10 | Concepts and APIs covered; shader programming, audio DSP, and a complete production header policy are out of scope |
| Interactive practice page (20-question quiz, 10 debugging levels, capability inspector) | Covered as practice | — | Not a graded platform lab |
| Interview banks (100 core, 100 advanced) | Reference material | — | Multiple-choice and prose answers; not re-audited in this rewrite |

### Known gaps and decisions

| Gap | Decision |
| --- | --- |
| Push API, background sync, periodic background sync | Out of scope; service worker lifecycle and caching are covered in lesson 5 |
| WebUSB, WebSerial, WebHID, Web MIDI, Web Bluetooth | Out of scope; these are specialised device APIs outside the module title |
| WebXR, WebNN, WebCodecs, Payment Request | Out of scope; noted so that coverage is not overstated |
| Full WebRTC signalling, TURN provisioning, and codec negotiation | Deferred; lesson 6 states the architecture and the application's responsibilities |
| WebAuthn server verification and passkey user experience | Deferred; lesson 9 states the verification steps and the recovery requirement |
| Full Content Security Policy deployment | Partial; lesson 10 introduces directives and defensive patterns, not a complete policy for a specific deployment |
| Service worker demonstration | Not included; service workers require HTTPS or localhost and cannot be registered from a file URL |
| Real network endpoints for the `fetch` lesson | Not included; the stream demonstration uses a local `ReadableStream`, and the lesson states that it is a simulation |

## Verification

The claims in the lessons were checked against MDN and the cited specifications.
The executable examples that do not need a browser were exercised in Node.js
(22 checks, all passing): URL parsing and encoding, `AbortSignal` composition and
timeout behaviour, fetch resolution and abort behaviour against a local HTTP
server, stream decoding, Web Crypto digests and AES-GCM, and `Intl` output. The
module's HTML was checked for section numbering, references, review-question
counts, retained demo IDs, script/id consistency, duplicate IDs, broken relative
links, empty `catch` blocks, and banned editorial language. All 106 external
reference URLs were requested; 105 answered the scripted client, and the one
`403` from a W3C page was verified as `200` through a browser client.

Browser-only behaviour (service worker registration, WebAuthn ceremonies, device
permissions, WebRTC, WebGPU) is documented from the specifications and MDN; it is
not exercised by an automated browser test in this repository. See
[AUDIT.md](./AUDIT.md#verification-performed) for the exact checks and commands.

## File layout

```
08 — Browser & Web APIs/
  index.html                      Module overview
  01 — Core Lessons/              10 lesson pages and the shared style sheet
  02 — Practice & Challenges/      Interactive quiz, debugging exercise, inspector
  03 — Interview Prep/            100 core and 100 advanced questions
  README.md                       This file
  AUDIT.md                        Coverage and accuracy audit
  PROJECT.md                      Capstone brief and acceptance criteria
```
