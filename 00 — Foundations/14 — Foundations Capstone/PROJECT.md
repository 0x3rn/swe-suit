# PROJECT.md — EdgePulse Local capstone specification

This document defines the project that the learner builds for the Foundations capstone. The lessons teach the
concepts; this file defines the deliverable, the acceptance criteria, the milestones, the evidence, and the rubric.
Read it together with lesson 1, which introduces the terms and the system map.

## 1. Purpose and audience

The capstone is intended for a learner who has completed Foundations modules 01–13 and wants one project that
demonstrates the whole track: operating-system resources, binary and UTF-8 handling, the shell, dependency
management, HTTP and TLS, Git and CI, data structures, state machines and time, reproducibility, security,
capacity, testing, and technical communication.

The output is a repository that a reviewer can clone, run, and inspect. The reviewer does not have to take any
claim on trust: every requirement in this document names the command or artifact that demonstrates it.

## 2. Design target and build scope

| Item | Design target | Build scope |
| --- | --- | --- |
| Workload | 50,000 monitors checked every 60 seconds, 3× burst headroom | One process; synthetic load and a local target server |
| Persistence | Time-series store with retention and hourly rollups | In-memory or file-backed store with the documented record schema |
| Delivery | Durable queue, retries, dead-letter, multiple receivers | In-process queue implementing the delivery state machine and retry schedule |
| Security | SSRF guard, signed payloads, secret redaction, rate limiting | The same controls, implemented and tested against the vectors in AC-04 and AC-07 |
| Availability | 99.9% monthly service-level objective | Capacity model, error-budget calculation, and a SIGTERM drain test |
| Interface | HTTP API and webhook receiver | HTTP API or CLI plus a local webhook receiver used by the tests |

The distinction is part of the assessment. A result that was computed from a model is labeled as a design
estimate; a result that was produced by running the built service is labeled as measured. Both are acceptable
when labeled correctly.

## 3. Non-goals

The following are outside the build scope and must be listed as non-goals in the RFC: distributed scheduling
across nodes, multi-region failover, a user interface, tenant billing, email or pager integrations, TLS
termination, a production database, and an authentication system with multiple users. If the learner adds one of
these, it is extra work and must not displace the acceptance criteria.

## 4. Functional requirements

The identifiers are defined in lesson 1. The short form is:

| ID | Behavior |
| --- | --- |
| FR-01 | Create, read, update, and delete monitors with the validated fields in lesson 3. |
| FR-02 | Execute due checks and record status, outcome, failure reason, phase durations, and total duration. |
| FR-03 | Apply the failure threshold before UP to DOWN and the recovery threshold before DOWN to UP. |
| FR-04 | On each state change, create one signed webhook delivery, retry up to five attempts, then dead-letter. |
| FR-05 | Reject unsafe targets at save time and at probe time, including redirect hops and DNS rebinding. |
| FR-06 | Expose liveness and readiness endpoints and emit one structured JSON log line per event. |

## 5. Acceptance criteria

Each criterion is pass/fail and is decided by the named verification. A criterion that is only described in a
document does not pass.

| ID | Criterion | Verification |
| --- | --- | --- |
| **AC-01** | A clean checkout installs and passes on Node.js 22.x, and the project has no runtime dependencies. | From a fresh clone: `npm ci`, `npm test` (exit 0), `npm ls --omit=dev --depth=0` (no packages). Record `node --version` and the command output. |
| **AC-02** | The repository contains no `node_modules/`, build output, `.env` file, private key, or signing secret, and `.gitignore` covers them. | Inspect the tree and `git log --all --name-only`; run a secret scan or `git grep` for canary values. Record the output. |
| **AC-03** | Invalid monitor configurations are rejected with an error that names the field: a non-HTTP(S) scheme, embedded credentials, interval 29 and 3601, timeout 999 and 30001, expected status 99 and 600, an empty name and a 101-character name, a URL longer than 2048 characters, and an unknown top-level key. | A table-driven test with one case per vector. Record the test names and output. |
| **AC-04** | The SSRF guard blocks `127.0.0.1`, `10.0.0.1`, `192.168.1.1`, `169.254.169.254`, `100.64.0.1`, `0.0.0.0`, `::1`, `fe80::1`, and `::ffff:127.0.0.1`; blocks `172.16.0.0` and `172.31.255.255`; allows `172.15.255.255` and `172.32.0.0`; blocks a hostname that resolves to a blocked address before connecting; blocks a redirect to a blocked address before the second request; and rejects embedded credentials. | A parameterized test for each vector, plus a connection counter that proves no socket reached a blocked address. Record the output. |
| **AC-05** | The prober enforces a 3000 ms connect deadline, a 5000 ms read-idle deadline, and a 10000 ms total deadline, with a 65,536-byte body cap. A server that accepts and never responds produces `READ_TIMEOUT` at 5000–5500 ms; a slow trickle that keeps the read-idle timer alive produces `TOTAL_DEADLINE` at 10000–10500 ms; 65,536 bytes succeeds and 65,537 bytes is aborted. | Integration tests with a local server, or the injected clock and socket fakes. State the tolerance and the test environment in the evidence. |
| **AC-06** | Three redirects are followed; a fourth is rejected as `TOO_MANY_REDIRECTS`; a redirect to a blocked address is rejected as `SSRF_BLOCKED`; an HTTPS-to-HTTP downgrade is rejected as `INSECURE_REDIRECT`; an authorization header is removed after a cross-origin redirect. | One test per case against a local redirect server. Record the test names and output. |
| **AC-07** | A valid HMAC-SHA256 signature is accepted; a one-byte body mutation is rejected as `SIGNATURE_MISMATCH`; a timestamp at exactly 300 seconds is accepted and at 301 seconds is rejected as `REPLAY_WINDOW_EXCEEDED`; a malformed header returns `MALFORMED_HEADER` without throwing; a duplicate `eventId` is not processed twice. | Signature test vectors, including the exact boundary timestamps. Record the vectors and output. |
| **AC-08** | The delivery state machine permits `PENDING → DELIVERING → SUCCEEDED`, `… → RETRYING → DELIVERING → …`, and `… → DEAD_LETTER`; rejects `PENDING → SUCCEEDED` and any transition out of a terminal state; two concurrent claims for one delivery produce exactly one delivery attempt; five failed attempts produce `DEAD_LETTER`. | Unit tests for the transition table and a concurrency test with two workers. Record the state history and output. |
| **AC-09** | Ten thousand jobs pushed in random order are popped in nondecreasing `nextRunAt` order, with a deterministic tie-break by monitor id; an empty pop returns `null`; a rescheduled job is not dispatched twice; the scheduler has no operation that scans the full job set. | A property test with a recorded seed and a code-review checklist item for the scan prohibition. Record the output. |
| **AC-10** | Structured logs contain no canary value for `authorization`, `cookie`, `password`, `api_key`, `webhook_secret`, or `token`, including nested objects and arrays; the input object is not mutated; each event is one JSON object. | A redaction test with canary values, plus one sample log line. Record both. |
| **AC-11** | For 50,000 monitors, a 60-second interval, a 3× burst, 0.25 seconds per probe, 512 bytes per row, and a 99.9% SLO, the capacity output reports 833.3 average queries per second (QPS), 2,500 peak QPS, 625 peak concurrent sockets, 43.20 minutes of 30-day error budget, and 13.46 TB of raw rows per year, with the stated assumptions shown. | A test that asserts each value with a documented tolerance, plus the printed report. Record both. |
| **AC-12** | On SIGTERM the readiness endpoint returns 503 within 100 ms, no new checks start, in-flight checks and deliveries finish, and the process exits with code 0; the drain deadline path records abandoned work and exits non-zero. The runbook covers a prober stall, a delivery failure, and a resource-exhaustion incident. | A drain integration test, the runbook, and a completed postmortem from the simulated outage. Record the exit codes and the documents. |
| **AC-13** | The RFC contains status, summary, motivation, goals and non-goals, design, alternatives, risks, rollout, and open questions; two ADRs use context, decision, and consequences; the retrospective names two or three changes with owners; the case study has problem, design, evidence, trade-offs, and limitations; a five-minute demonstration outline exists; the release is tagged. | Inspect the documents and the tag. Record the links. |

## 6. Milestones

| Milestone | Lessons | Deliverable | Evidence | Criteria |
| --- | --- | --- | --- | --- |
| M1 — Brief and contracts | 1–3 | Project brief, record schemas, delivery state machine and tests | Schema file, transition table, test output | AC-03, AC-08 |
| M2 — Workspace and pipeline | 2 | Pinned runtime, lockfile, CI workflow, protected main | Clean install log, green CI run, workflow file | AC-01, AC-02 |
| M3 — Scheduling core | 4 | Min-heap scheduler, LRU cache, token bucket, cycle validation | Property test output, cache and bucket tests, cycle test | AC-09 |
| M4 — Probing and security | 5–6 | Prober deadlines and redirect policy, SSRF guard, signer and verifier, redacting logger | Timeout and body-cap tests, SSRF vector output, signature vectors, log scan | AC-04 to AC-07, AC-10 |
| M5 — Capacity and SLO | 7 | Capacity calculator and SLO document with alert thresholds | Calculator output, SLO document | AC-11 |
| M6 — Operations and defense | 8–10 | Full fault matrix, runbook, postmortem, RFC, ADRs, retrospective, case study | Tag, test output, documents, demonstration outline | AC-12, AC-13 |

## 7. Evidence bundle

Store the evidence in the repository and link it from the README. A reviewer must be able to open each item
without asking for access.

- Repository URL and the tagged release (`v1.0.0`).
- The green CI run URL, with the commit and the workflow file.
- The full test output, including the negative security tests and the property-test seed.
- The capacity calculator output for the stated inputs.
- The RFC, two ADRs, and the runbook.
- The postmortem from the simulated outage and the retrospective.
- The one-page case study and the five-minute demonstration outline.
- A short note that labels each number as measured or estimated.

## 8. Self-assessment rubric

Score each pillar from 0 to 3. A score of 3 requires a recorded ten-minute explanation without notes and answers
to two "why not the alternative" questions. A pillar without that recording is scored at most 2.

| Score | Level | Required evidence |
| --- | --- | --- |
| 0 | Not started | No artifact. |
| 1 | Concepts read | Can explain the concept and name the lesson, with no artifact of own work. |
| 2 | Built and verified locally | Named artifacts exist, the tests pass, and the command output is recorded. |
| 3 | Can defend the trade-offs | Level 2 evidence plus the recorded explanation and the two alternative questions. |

| Pillar | Level 2 evidence | Maximum |
| --- | --- | --- |
| 1. OS, CLI, Git, and reproducibility | Pinned runtime, lockfile, CI run, clean checkout | 3 |
| 2. Binary, contracts, time, and state machine | Schema tests, exact-byte signing, transition tests | 3 |
| 3. Algorithms | Heap ordering, cache eviction, token bucket, cycle detection | 3 |
| 4. Networking and security | Deadlines, SSRF vectors, signature vectors, clean log scan | 3 |
| 5. Capacity and SLO | Capacity output with assumptions, SLO document | 3 |
| 6. Testing, operations, and communication | Fault matrix, runbook, postmortem, RFC, ADRs, retrospective | 3 |

Readiness bands: 16–18 is distinction; 12–15 is graduated with gaps to close; below 12 is in progress. The band
is advisory. The evidence, not the total, is what a reviewer evaluates.

## 9. Definition of done

A deliverable is complete when all of the following are true:

- The acceptance criteria assigned to it pass on a clean checkout, and the command is recorded.
- The behavior is covered by a test that fails if the behavior is removed.
- Failure paths are tested: invalid input, dependency timeout, duplicate job, and illegal transition.
- The relevant documentation is updated in the same change.
- The change is reviewed and the comments are resolved or explicitly deferred with an owner.
- No secret appears in the repository, the logs, or the recorded output.
- Formatting, linting, and type checks pass where the project uses them.
- The evidence is linked from the milestone and the README.

## 10. Reference lab and learner service

The folder `04 — Runnable Capstone Lab/` contains `capstone.test.mjs`, a zero-dependency Node.js suite that
verifies ten reference implementations: the SSRF CIDR check, HMAC signing, the LRU cache, the delivery state
machine, full-jitter backoff, the min-heap scheduler, topological sort, the token bucket, capacity arithmetic, and
log redaction.

Run it with:

```powershell
node --test "04 — Runnable Capstone Lab/capstone.test.mjs"
```

The suite is expected to report 10 passing tests. It is a reference and a set of executable examples. It is not the
learner's service, and passing it does not satisfy the acceptance criteria. The learner's service must contain its
own tests and its own evidence.

## 11. Submission checklist

- [ ] Repository cloned and tests run from a clean checkout.
- [ ] All thirteen acceptance criteria pass or are explicitly reported as not met, with the reason.
- [ ] Milestones M1–M6 have their evidence linked.
- [ ] The RFC and two ADRs are present and reviewed.
- [ ] The runbook and the postmortem are present.
- [ ] The retrospective lists two or three changes with owners.
- [ ] The case study and the five-minute demonstration outline are present.
- [ ] The release is tagged and the CI run is green.
- [ ] The limitations of the local build are stated in the RFC and the case study.

## 12. Related documents

- Lesson 1: scope, requirements, system map, glossary.
- Lesson 10: RFC and ADR formats, portfolio, self-assessment, retrospective.
- [README.md](README.md): module map and study sequence.
- [AUDIT.md](AUDIT.md): coverage matrix and known gaps.
