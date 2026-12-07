# PROJECT — 01 Backend Fundamentals

Status: documentation rebuild complete. Continuous verification is manual until a module harness is added.

## Purpose

This document records what the module is expected to deliver and how that delivery is checked. It covers two things: the acceptance criteria for the curriculum rebuild, and the acceptance criteria for the consolidation exercise that learners complete. The module does not ship a runnable capstone; the exercise is a specification, not starter code.

## Deliverables

| Deliverable | Required state |
| --- | --- |
| `index.html` | Module overview with purpose, prerequisites, outcomes, a table linking all ten lessons, practice assets, the consolidation exercise, coverage against official documentation, and deliberately out-of-scope topics. |
| `01 — Core Lessons/1. howTheWebAndBackendsWork.html` | Standard lesson: scope, numbered sections, failure modes, references, 8 review questions, preserved demonstration. |
| `01 — Core Lessons/2. httpProtocolMethodsHeadersAndStatusCodes.html` | Same structure; HTTP semantics verified against RFC 9110, 9111, 9112, 9113, 9114 and 9000. |
| `01 — Core Lessons/3. restApisRoutingSerializationAndVersioning.html` | Same structure; REST, JSON, problem details, pagination and versioning. |
| `01 — Core Lessons/4. architectureLayersMvcAndCleanBoundaries.html` | Same structure; layering, MVC, dependency injection, middleware. |
| `01 — Core Lessons/5. validationErrorHandlingAndIdempotency.html` | Same structure; idempotency semantics verified against the IETF draft and RFC 9110. |
| `01 — Core Lessons/6. databasesTransactionsAndPersistenceBasics.html` | Same structure; isolation and indexing verified against the PostgreSQL manual. |
| `01 — Core Lessons/7. cachingRateLimitingAndQueues.html` | Same structure; caching verified against RFC 9111 and RFC 5861, queues against vendor documentation. |
| `01 — Core Lessons/8. authSessionsJwtAndBackendSecurity.html` | Same structure; JWT, password storage and OWASP claims verified against RFC 7519/7515/7516/8725 and OWASP. |
| `01 — Core Lessons/9. concurrencyRaceConditionsAndDistributedBasics.html` | Same structure; concurrency control, CAP/PACELC and shutdown verified against PostgreSQL, CWE and vendor documentation. |
| `01 — Core Lessons/10. loggingMonitoringTestingAndDeployments.html` | Same structure; observability, probes, testing and deployment claims verified against OpenTelemetry, W3C, Google SRE, Kubernetes and Fowler. |
| `README.md` | Contents, rebuild scope, documentation versions and URLs checked, coverage matrix, known gaps with decisions, verification summary. |
| `AUDIT.md` | Audit scope, files reviewed, corrections made, verification evidence, known limitations, unverified items. |
| `PROJECT.md` | This file. Acceptance criteria and definition of done. |
| `01 — Core Lessons/backend-styles.css` | Unchanged. Existing visual design preserved. |
| `02 — Practice & Challenges/interactive-backend-challenges.html` | Unchanged supporting asset. Not claimed to meet the documentation standard. |
| `03 — Interview Prep/1. BackendFundamentalsBasic.js` | Unchanged supporting asset. 100 questions. |
| `03 — Interview Prep/2. BackendFundamentalsAdvanced.js` | Unchanged supporting asset. 100 questions. |

## Module acceptance criteria

### A. Structure

- A.1 Ten lesson files exist with their original filenames.
- A.2 Each lesson has a `<title>` of the form `Lesson N — Topic | Backend Fundamentals`.
- A.3 Each lesson has a scope statement beginning `Scope:`.
- A.4 Each lesson has numbered `<h2>` sections with no gaps and no unnumbered section headings.
- A.5 Each lesson has a section titled `Failure modes and edge cases`.
- A.6 Each lesson has a section titled `References` with at least eight absolute `https` links, each using `target="_blank"` and `rel="noopener noreferrer"`.
- A.7 Each lesson has a section titled `Review questions` containing exactly eight questions in a single ordered list, without answers.
- A.8 Each lesson retains the original style sheet link, top bar, previous/next navigation and module footer.
- A.9 Each lesson retains every original demonstration element identifier: `stepNextBtn`, `stepResetBtn`, `hopOut`; `httpScenario`, `httpBtn`, `httpOut`; `nextPageBtn`, `insertNewBtn`, `resetPagBtn`, `pagOut`; `layerQ`, `layerBtn`, `layerOut`; `idemKey`, `payBtn`, `newKeyBtn`, `resetPayBtn`, `idemOut`; `rowCount`, `scanBtn`, `scanOut`; `fireReqBtn`, `refillNowBtn`, `rlOut`; `secPick`, `secBtn`, `secOut`; `raceBadBtn`, `raceGoodBtn`, `raceOut`; `logOkBtn`, `logErrBtn`, `logOut`.
- A.10 `index.html` links all ten lessons, the practice file and both interview banks; every local link resolves.

### B. Voice and content

- B.1 No exclamation marks, "let's", marketing adjectives, rhetorical questions, first-person narration or second-person address outside review questions.
- B.2 Every term is defined before or at first use.
- B.3 Claims that depend on a specification cite the specification or the vendor documentation.
- B.4 JWT is described as signed or encrypted according to JWS/JWE, not as encrypted when it is only signed.
- B.5 Idempotency-key behaviour states the duplicate-after-completion, concurrent-in-flight and payload-mismatch outcomes, and the atomic storage requirement.
- B.6 Transaction isolation is described by level and anomaly, including PostgreSQL's Read Committed default, snapshot-based Repeatable Read and Serializable retry behaviour.
- B.7 Outdated or incorrect claims from the previous version are corrected; the corrections are listed in `AUDIT.md`.

### C. Behaviour

- C.1 Every inline script parses as JavaScript.
- C.2 Every demonstration produces its documented initial state.
- C.3 Navigation controls, selectors, resets and interval refills produce the documented output.
- C.4 No HTML entity appears inside an inline script where a literal character is required.
- C.5 Every local `href` and `src` resolves to an existing file.

### D. Supporting documentation

- D.1 `README.md` names the documentation versions and URLs checked, provides a coverage matrix, and lists known gaps with a decision.
- D.2 `README.md` states that the practice and interview files were not rewritten.
- D.3 `AUDIT.md` records what was checked, what passed, what was not verified, and what is out of scope.
- D.4 No document claims complete coverage of backend engineering.

### E. Scope control

- E.1 No file outside the module directory is modified.
- E.2 `_PLATFORM/scripts/build-content-index.mjs` is not run.
- E.3 No platform application build or test is run.
- E.4 The shared style sheet is not edited.

## Definition of done

| Criterion | Verification method | Evidence |
| --- | --- | --- |
| A.1–A.10 | Automated structural scan of all ten lessons and the index | `AUDIT.md`, structural check results |
| B.1–B.7 | Automated prohibited-language scan plus manual review against the referenced specifications | `AUDIT.md`, corrections list |
| C.1–C.5 | JavaScript parse, DOM-harness behaviour test, local link resolution | `AUDIT.md`, 38 final demo assertions (49 in the earlier granular run) |
| D.1–D.4 | Manual review of `README.md`, `AUDIT.md`, `PROJECT.md` | This file, `AUDIT.md` |
| E.1–E.4 | Session file-operation log and review of changed paths | `AUDIT.md` |

## Consolidation exercise acceptance criteria

The exercise in `index.html` asks for an orders API with create, read, list and cancel operations. The criteria below are written as terminal-checkable HTTP behaviours. They apply to a learner implementation; they are not satisfied by the module's static pages.

Environment assumptions: a local HTTP server, a local PostgreSQL database, and an HTTP client that can send headers and concurrent requests. The learner documents the base URL and test command.

| ID | Given | When | Then |
| --- | --- | --- | --- |
| EX-1 | An authenticated user and a valid create body | Two identical create requests are sent concurrently with the same `Idempotency-Key` | Exactly one order exists; both responses report that order; the second is a replay of the first status and body. |
| EX-2 | An existing idempotency key | A create request reuses the key with a different body | The response is `422` and the original order is unchanged. |
| EX-3 | An operation that requires an idempotency key | A create request omits the header | The response is `400`. |
| EX-4 | An order owned by user A | User B requests that order and also attempts to cancel it | Both responses are `403` or `404` according to the documented policy; the order is unchanged. |
| EX-5 | An order in `created` state | Two cancel requests are sent concurrently | Exactly one succeeds; the other returns `409`; the final state is `cancelled` once. |
| EX-6 | A list of orders and a valid page cursor | A new order is inserted ahead of the cursor and the next page is requested | No order appears twice across pages, and no pre-existing order between the two cursors is skipped. |
| EX-7 | A valid create request | It succeeds | The response is `201` with a `Location` header identifying the new order. |
| EX-8 | A create body with an out-of-range field | It is submitted | The response is `422` with a Problem Details body and a field-level error. |
| EX-9 | A per-principal rate limit on create | The burst is exceeded | Excess requests receive `429` with a `Retry-After` value. |
| EX-10 | A running service | The database is stopped, then the liveness and readiness endpoints are queried | Liveness remains `200`; readiness reports not ready. |
| EX-11 | A clean checkout | The documented test command is run | Unit, integration and end-to-end tests pass. |
| EX-12 | A clean checkout | The ownership predicate is removed from the read query and the tests are run | The cross-user test fails, proving the test detects the defect. |
| EX-13 | A clean checkout | The idempotency insert and the order insert are split into separate transactions and the tests are run | At least one duplicate-request test fails, proving the atomicity test is meaningful. |

## Out of scope

- Frontend implementation for the exercise.
- Cloud deployment of the exercise.
- Multi-region replication, sharding or consensus implementation.
- OAuth 2.0 or OpenID Connect provider integration.
- Load testing beyond the concurrency cases listed above.
- A packaged starter repository for the exercise.

## Change log

- 2026-12-07: Ten lessons and the module overview rebuilt to the documentation standard; README and AUDIT replaced; this project document added. Supporting practice and interview files unchanged.
