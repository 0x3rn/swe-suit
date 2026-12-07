# Audit — 01 Backend Fundamentals

Audit date: 2026-12-07
Auditor: agent-led documentation rebuild; no independent human review
Scope: the ten core lessons, `index.html`, `README.md`, `AUDIT.md` and `PROJECT.md` in this module directory
Standard: `_PLATFORM/CONTENT_STANDARD.md`
Out of scope: `_PLATFORM`, `_PLATFORM/scripts/build-content-index.mjs`, the platform application build and tests, `02 — Practice & Challenges`, `03 — Interview Prep`, `backend-styles.css`

This audit records what was changed, which specification claims were checked, what was verified by execution, and what remains unverified. It does not claim complete coverage of backend engineering.

## 1. Files reviewed and changed

| File | State | Notes |
| --- | --- | --- |
| `index.html` | Rewritten | Module overview; all ten lesson links and the practice link preserved. |
| `01 — Core Lessons/1. howTheWebAndBackendsWork.html` | Rewritten | Demonstration IDs and script behavior preserved. |
| `01 — Core Lessons/2. httpProtocolMethodsHeadersAndStatusCodes.html` | Rewritten | Demonstration IDs and script behavior preserved. |
| `01 — Core Lessons/3. restApisRoutingSerializationAndVersioning.html` | Rewritten | Cursor demonstration corrected. |
| `01 — Core Lessons/4. architectureLayersMvcAndCleanBoundaries.html` | Rewritten | Layer demonstration preserved. |
| `01 — Core Lessons/5. validationErrorHandlingAndIdempotency.html` | Rewritten | Idempotency model corrected and limited explicitly. |
| `01 — Core Lessons/6. databasesTransactionsAndPersistenceBasics.html` | Rewritten | Index-cost model corrected. |
| `01 — Core Lessons/7. cachingRateLimitingAndQueues.html` | Rewritten | Token-bucket demonstration preserved. |
| `01 — Core Lessons/8. authSessionsJwtAndBackendSecurity.html` | Rewritten | Audit demonstration preserved. |
| `01 — Core Lessons/9. concurrencyRaceConditionsAndDistributedBasics.html` | Rewritten | Race demonstration preserved. |
| `01 — Core Lessons/10. loggingMonitoringTestingAndDeployments.html` | Rewritten | Log-builder demonstration preserved. |
| `README.md` | Rewritten | Scoped coverage, documentation versions, gaps and decisions. |
| `AUDIT.md` | Rewritten | This file. |
| `PROJECT.md` | Added | Acceptance criteria and definition of done. |
| `01 — Core Lessons/backend-styles.css` | Unchanged | Visual design preserved. |
| `02 — Practice & Challenges/interactive-backend-challenges.html` | Unchanged | Existing supporting material; not audited for claims. |
| `03 — Interview Prep/1. BackendFundamentalsBasic.js` | Unchanged | 100 questions; not audited for claims. |
| `03 — Interview Prep/2. BackendFundamentalsAdvanced.js` | Unchanged | 100 questions; not audited for claims. |

No write operation was issued outside the module directory.

## 2. Claims checked and corrected

The task named ten areas for verification. The table records the main correction in each lesson. A correction listed here means the previous text was inaccurate, imprecise or unverified, not merely reworded.

| Lesson | Verified area | Main corrections |
| --- | --- | --- |
| 1 | How the web and backends work | Removed fabricated end-to-end timings (six steps in ~80 ms, ~67 ms total) and made the demonstration state that it shows order, not latency. Corrected the claim that a VPN is a forward proxy. Added the trust boundary, trusted-proxy rules for `Forwarded`/`X-Forwarded-For`, and corrected the connection statement: HTTP/3 uses a separate QUIC connection discovered by `Alt-Svc` or HTTPS DNS records, not a protocol negotiated on the same TCP connection. |
| 2 | HTTP methods, headers, status codes | Corrected `PATCH` from "idempotent: depends" to "not idempotent as a method" per RFC 5789. Added `TRACE` to the safe set and stated that the safe methods are also idempotent. Corrected `401` (missing or invalid credentials; `WWW-Authenticate` required) and `403` (request understood, authorization refused). Renamed `422` to "Unprocessable Content" per RFC 9110. Added `405` + `Allow`, `412`, `415`, `303`/`307`/`308` method behaviour, TCP-level head-of-line blocking in HTTP/2, QUIC stream independence, and QPACK. |
| 3 | REST, routing, serialization, versioning | Corrected keyset pagination from "O(1) index seek" to an index range seek plus page reads. Added the unique tiebreaker, cursor opacity, deletion and sort-change caveats, and offset scan cost. Fixed the demonstration's cursor URL and end-of-collection handling. Added JSON number precision, RFC 3339 dates, null versus absent members, content negotiation, the full RFC 9457 member set, and the absence of a standard API versioning mechanism. |
| 4 | Layered architecture, MVC, clean boundaries | Clarified that MVC is a presentation pattern, not a complete backend architecture, and that Django's "view" is a request handler comparable to a controller. Added the dependency rule, dependency inversion, transaction boundaries, composition root, service-locator and ORM-entity-leak failure modes, and middleware-order defects. Removed the "DI sounds intimidating" tutorial framing. |
| 5 | Validation, error handling, idempotency | Replaced the simplified idempotency claim with the IETF draft semantics: duplicate after completion returns the stored result, concurrent duplicate returns `409`, key reuse with a different payload returns `422`, missing required key returns `400`, keys expire, and the key record plus the side effect are committed atomically under a unique `(principal, key)` constraint. Added the request fingerprint, per-principal scope, mass assignment, the error taxonomy, stable error codes, redaction and retry budgets. Removed `425` from the retryable list. |
| 6 | Databases, transactions, persistence | Corrected transaction isolation claims. PostgreSQL treats Read Uncommitted as Read Committed; Read Committed is the default and permits non-repeatable reads and phantoms; Repeatable Read is snapshot isolation and prevents phantoms in PostgreSQL but permits write skew; Serializable uses SSI and aborts with SQLSTATE `40001`, requiring a whole-transaction retry. Replaced the B-tree demonstration's `log2` height (about 20 hops for one million rows) with a fan-out model (about three or four index pages). Removed the invented latency and "90% of backends" claims. Added constraints, money and timestamp types, `EXPLAIN`, connection limits, N+1, and migrations. |
| 7 | Caching, rate limiting, queues | Removed the "15 ms CDN" claim and the analogy. Corrected HTTP caching detail: `no-cache` permits storage with revalidation while `no-store` forbids storage; `s-maxage` applies to shared caches; `stale-while-revalidate` is an RFC 5861 extension; shared caches must not reuse an authorized response unless it explicitly allows this. Added cache poisoning and `Vary` limits. Corrected token-bucket deployment to require atomic shared-state updates, and computed `Retry-After` from the deficit. Clarified at-least-once delivery, the impossibility of general exactly-once delivery, visibility timeout, dead-letter queues and the transactional outbox. |
| 8 | Authentication, sessions, JWT, security | Corrected the central JWT claim: a JWS-secured JWT is signed, not encrypted, and its payload is readable. Added JWS versus JWE, JWT claim validation, algorithm allowlists and `alg: none`, signature verification before claims, key rotation, clock skew and the RFC 8725 best-practice reference. Clarified revocation limits for self-contained tokens. Replaced "gold standard" with OWASP's current Argon2id parameters and added scrypt, bcrypt and PBKDF2 guidance, plus salt and pepper. Added resource-level authorization, BOLA/BFLA, SSRF controls, CSRF/CORS, cookie prefixes, security headers and secret redaction. |
| 9 | Concurrency, races, distributed basics | Corrected the conditional-update explanation under Read Committed: the second `UPDATE` waits for the row lock, then re-evaluates its `WHERE` clause and affects zero rows, which the application maps to `409`. Added deadlock SQLSTATE `40P01`, unique-constraint races, Serializable write skew, fencing tokens and the paused-lock-holder failure, CAP as a partition-time constraint (not "pick two of three"), PACELC, read-after-write consistency, clock ordering, effectively-once processing and the graceful-shutdown sequence. |
| 10 | Logging, monitoring, testing, deployments | Labelled "three pillars" as industry usage rather than a standard. Added structured-log fields, redaction and log injection, metric cardinality and histogram aggregation, SLI/SLO/error budgets and symptom-based alerting, OpenTelemetry and W3C Trace Context, liveness versus readiness versus startup (including the dependency warning), test levels and test quality, and expand-and-contract with a rollback plan that covers both code and schema. Removed the "diagnose a 3 AM outage in 2 minutes" marketing copy. |

## 3. Verification performed

### 3.1 Structural check

A temporary Node.js script parsed all ten lessons and `index.html`. It checked:

- the title format, UTF-8 meta tag, unchanged style sheet link, top bar, `<h1>` and scope statement;
- balanced tags using a void-element-aware stack;
- sequential numbered `<h2>` headings with no unnumbered section headings;
- presence of the failure-modes, references and review-question sections;
- 8 review questions per lesson (80 total);
- 10 to 19 reference links per lesson: 122 external anchors, 109 unique URLs, each with `target="_blank"` and `rel="noopener noreferrer"`;
- every preserved demonstration identifier;
- no duplicate element identifiers;
- every local `href`/`src` resolves to an existing file;
- previous/next footer links form the expected chain;
- `index.html` links all ten lessons, the practice file and both interview banks;
- no HTML entity inside an inline script where a literal character is required.

Result: 0 failures. The final runs reported 8 review questions in every lesson and 10–19 references per lesson.

### 3.2 Prohibited-language check

The same script stripped `<script>`, `<style>`, `<pre>` and `<code>` content and scanned the visible prose for:

- exclamation marks;
- "let's", "you asked", "welcome";
- marketing adjectives from the standard ("powerful", "seamless", "superpower", "world-class", "game-changing", "revolutionary", "effortless", "zero-config", "magic");
- filler terms ("actually", "obviously", "of course", "simply", "just", "easy", "easily");
- second-person and first-person plural address before the review questions.

Result: 0 findings after correction. The initial scan found several instances (`easy`, `actually`, `just`, `let's` false positives from the third-person verb "lets", and "read-your-writes"); each was reworded or the rule was narrowed to the actual contraction. The final scan is clean.

### 3.3 Script syntax

Each lesson's single inline script was parsed with the JavaScript engine's function constructor. Result: all ten scripts parse.

### 3.4 Demonstration behavior

A temporary DOM harness supplied `document.getElementById`, event registration, element values and a captured interval callback, then executed each inline script and triggered the controls. The final harness ran 38 assertions; an earlier, more granular version ran 49. Both runs passed. The checks included:

- lesson 1: initial step, six advances to step 7, no overshoot, reset;
- lesson 2: default `201`, `403`, `429` with `Retry-After`, `401` with `WWW-Authenticate`;
- lesson 3: first page without a cursor, second page with `cursor=106`, insert, no duplicate, end of collection, reset;
- lesson 4: default, domain and adapter ownership;
- lesson 5: first charge, replay without a second charge, new key charges again, reset, missing key `400`;
- lesson 6: index height for 1,000, 1,000,000 and 50,000,000 rows;
- lesson 7: five allowed requests, sixth rejected, manual refill, consumption, interval refill;
- lesson 8: default, password fix, cookie fix;
- lesson 9: unsafe double spend, safe conditional update, conflict;
- lesson 10: error status, redaction, trace identifier, success status and event name.

Result: all assertions in both runs passed. The harness exercises script logic, not browser layout or CSS.

### 3.5 External reference links

All 109 unique `https` URLs in the lesson references were requested with `curl` (follow redirects, 25-second timeout, browser user agent). Result: 109 of 109 returned HTTP `200` after three dead links were replaced:

- the Reenskaug 1979 MVC memo now points to the archived copy at `web.archive.org`;
- the Fowler catalog page now points to the catalog index rather than the removed `layeredArchitecture.html`;
- the PACELC paper now points to the author's UMD PDF.

The check verifies HTTP status, not page content. It was run on 2026-12-07; links can change after that date.

### 3.6 Supporting material

Counted directly from the files:

- `02 — Practice & Challenges/interactive-backend-challenges.html`: 20 quiz objects, 10 incident objects, one backoff calculator. Not rewritten.
- `03 — Interview Prep/1. BackendFundamentalsBasic.js`: 100 `question` and 100 `answer` fields.
- `03 — Interview Prep/2. BackendFundamentalsAdvanced.js`: 100 `question` and 100 `answer` fields.

### 3.7 Index and documentation

- `index.html` contains ten lesson links, the practice link and both interview bank paths.
- `README.md` records the sources and versions checked, a coverage matrix, and known gaps with decisions.
- `PROJECT.md` contains module acceptance criteria and exercise acceptance criteria with observable outcomes.
- No document claims 100% coverage.

## 4. Commands used

The audit used commands equivalent to the following from the module directory. The temporary verification scripts were removed after the run, so these are descriptions rather than a preserved harness.

```text
node verify-module.mjs
node verify-demos.mjs
node -e "parse each inline script"
curl.exe -sS -L -o NUL -w "%{http_code}" --max-time 25 <url>
```

The link check was run over every unique external URL extracted from the ten lessons. The structural and demonstration checks were run after the final content edits.

## 5. Not verified

The following are explicitly unverified. They should not be inferred from the checks above.

| Item | Why it is unverified | What would verify it |
| --- | --- | --- |
| Rendering and layout in a real browser | No browser driver or installed browser automation was available in the session. The DOM harness executes logic only. | Open each lesson in Chromium, Firefox and WebKit; check layout, focus states, responsive table overflow and demonstration interaction. |
| SQL examples against a live PostgreSQL instance | No database was started, and the task restricted work to content. The SQL is illustrative and was checked against the manual, not executed. | Run the conditional-update, isolation, `EXPLAIN` and constraint examples against PostgreSQL 19; record plans and outputs. |
| Real HTTP, TLS, DNS, proxy and queue behavior | No network service was built or deployed. | Integration test with a local reverse proxy, a TLS certificate, a DNS record and a queue emulator. |
| Validity under the W3C HTML validator | The custom stack checker detects unbalanced tags and broken local links, not every HTML conformance rule. | Run the Nu HTML Checker against each file. |
| Content accuracy of the 109 reference pages at audit time | Only HTTP status was checked, not the current text of each page. | Re-read the cited sections; the RFCs and vendor docs are versioned and can change. |
| Claims in `02 — Practice & Challenges` and `03 — Interview Prep` | These files were deliberately not rewritten. They retain the earlier voice and some simplifications. | A separate documentation-standard pass over those files. |
| Platform content index and application rendering | `build-content-index.mjs` and the platform build/tests were prohibited by the task. | Run the index build and the platform verification after the module is accepted; confirm lesson discovery and titles. |
| Independent review | A single agent performed the rewrite and the checks. | A second reviewer should read each lesson against the standard and the cited specification. |

## 6. Known limitations and decisions

- **Practice and interview assets are not standards-compliant.** They are retained because the task scoped the rewrite to the lessons and the module index. The index states this explicitly. The quiz describes keyset pagination as an O(1) seek and calls idempotent retries "completely safe"; those statements are simplified relative to lesson 3 and lesson 5.
- **No runnable capstone.** The module has no `04 — Runnable Capstone` directory. `PROJECT.md` and the index provide a consolidation exercise with acceptance criteria, but no starter code or test harness.
- **Demonstrations are models.** The idempotency model omits fingerprints, in-flight conflicts, expiry and per-principal scope; the cursor model uses a raw identifier; the B-tree model fixes the fan-out; the token bucket is single-client and in-memory; the race model does not execute SQL. Each lesson states the limitation next to its demonstration.
- **HTTP/3 and TLS details are introductory.** The module explains enough to reason about the request path and does not teach transport tuning or cryptographic configuration.
- **Versioning is presented as a convention.** No HTTP specification standardizes API versioning; the lesson says so and describes trade-offs rather than prescribing one.
- **Isolation is PostgreSQL-specific where stated.** Other engines implement different defaults and different snapshot behaviour; the lesson labels the PostgreSQL statements and does not generalize them to every database.

## 7. Sign-off

The ten lessons and the module index meet the structural and voice requirements of the content standard as measured by the checks in sections 3.1 to 3.3. Demonstration logic passes the harness checks. All reference URLs returned HTTP 200 on the audit date. The unverified items in section 5 remain open, and the supporting assets in section 6 were not brought to the standard.
