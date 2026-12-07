# AUDIT.md — Foundations Capstone coverage and verification record

This audit records what the module covers, what was verified in this rewrite, and what remains unverified. It
replaces the previous claim of "100% syllabus coverage", which was not supported by a coverage method. Coverage
here is scoped to the capstone title and to the artifacts that exist.

## 1. Scope of this rewrite

| Artifact | Action | Status |
| --- | --- | --- |
| `index.html` | Rewritten | Complete |
| `01 — Core Lessons/1–10.*.html` | Rewritten | Complete |
| `README.md` | Rewritten | Complete |
| `AUDIT.md` | Rewritten | Complete |
| `PROJECT.md` | Added | Complete |
| `01 — Core Lessons/capstone-styles.css` | Retained | Unchanged |
| `02 — Practice & Challenges/interactive-capstone-challenges.html` | Retained | Counts verified; content not rewritten |
| `03 — Interview Prep/1–2.*.js` | Retained | Counts verified; content not rewritten |
| `04 — Runnable Capstone Lab/capstone.test.mjs` | Retained | Executed; 10/10 pass |

The lessons were rewritten against `CONTENT_STANDARD.md`: numbered sections, a scope statement, definitions on
first use, a failure-modes section, references to authoritative sources, and six to eight review questions. The
laboratory markup, element identifiers, and script behavior were preserved.

## 2. Verification performed

### 2.1 Reference test suite

Command, run from the module folder:

```powershell
node --test "04 — Runnable Capstone Lab/capstone.test.mjs"
```

Result on 2026-12-07 with Node.js v26.13.1:

```text
tests 10
pass 10
fail 0
duration_ms ≈ 142
```

The ten tests cover the SSRF IPv4 CIDR check, HMAC-SHA256 signing and replay rejection, the LRU cache, the
delivery finite state machine, bounded full-jitter backoff, the min-heap scheduler, Kahn's topological sort, the
token bucket, capacity arithmetic, and deep log redaction. The module's examples pin Node.js 22.x; the local run
used v26.13.1, which is recorded here rather than presented as a Node 22 result.

### 2.2 Structure and voice check

One aggregate check ran over the ten lessons and the module index. It checked:

- a doctype, `lang="en"`, viewport metadata, and closing `</body></html>` tags;
- balanced `<section>`, `<article>`, `<div>`, `<script>`, `<table>`, `<main>`, `<header>`, `<nav>`, `<ol>`, and
  `<ul>` counts;
- numbered `<h2>` headings in sequence for every lesson;
- a `Scope:` statement, a References heading, a Review questions heading, and a meta description on every lesson;
- exactly eight review questions per lesson and at least four references;
- script blocks parsed with `new Function` (syntax only, not execution in a browser);
- no unescaped tag-like text inside code blocks;
- no exclamation marks or banned marketing phrases in visible text;
- no mojibake sequences.

Result: `OK: no structural or voice problems found` for 11 HTML files. The check is lexical; it is not a full HTML
validator, and it does not execute the browser laboratories.

### 2.3 Counts and link targets

- Arcade: 20 quiz questions, 10 incident cases, and the RFC generator (source inspected).
- Interview banks: 100 basic and 100 advanced question objects (`id` fields counted).
- Every prerequisite module index linked from the lessons exists (modules 01–13), as does the Foundations
  curriculum map.
- The next-track links point to existing overview pages: Frontend HTML, Backend Fundamentals, and Database
  Fundamentals.
- Internal document links (`README.md`, `AUDIT.md`, `PROJECT.md`, the arcade, the interview banks, and the lab
  source) resolve to files in this folder.

External URLs were not crawled. A link that was correct when the lesson was written can move; the lesson text
names the source so that a reader can search for it if a URL changes.

## 3. Coverage matrix

| Foundations module | Concept applied | Lesson | Reference-lab proof |
| --- | --- | --- | --- |
| 01 — Computer & OS | File descriptors, signals, process resources | 5, 9 | None; covered by the drain test required in AC-12 |
| 02 — Computer Science | Bitwise masks, UTF-8, integer arithmetic | 3, 6 | Tests 1 and 2 |
| 03 — Command Line & Shell | Exit codes, `jq`, inspection commands | 9 | Runbook exercise only |
| 04 — Package Managers | Lockfiles, install scripts, audits | 2 | Workflow example; not executed by the lab |
| 05 — How the Web Works | DNS, TCP, TLS, HTTP status and redirects | 5, 6 | None; covered by AC-05 and AC-06 |
| 06 — Git & GitHub | Branching, review, CI, least privilege | 2 | Workflow generator lab; no automated check |
| 07 — Data Structures & Algorithms | Heap, LRU, token bucket, topological sort | 4 | Tests 3, 6, 7, 8 |
| 08 — Networking | Timeouts, backoff, CIDR, socket limits | 5, 6, 7 | Tests 1 and 5 |
| 09 — Programming Models & Data | Contracts, FSMs, UTC, serialization | 3 | Tests 4 and 2 |
| 10 — Reproducible Environments | Runtime pinning, editor and line-ending configuration | 2 | Workflow generator lab |
| 11 — Security & Privacy | STRIDE, SSRF, HMAC, secret redaction | 6 | Tests 1, 2, 10 |
| 12 — Performance & Capacity | Little's law, percentiles, SLOs | 7 | Test 9 |
| 13 — Math, Tests & Communication | Determinism, property tests, RFCs, ADRs, postmortems | 8, 9, 10 | Tests 5 and 8 for injected randomness and cap invariants |

The matrix shows coverage of concepts, not complete implementation. A module can be taught by a lesson and still
have no automated proof in this folder; the acceptance criteria in PROJECT.md name the test that the learner must
add.

## 4. Known gaps and limitations

1. **No learner service or starter repository.** PROJECT.md specifies the service, the thirteen acceptance
   criteria, and the evidence. This folder does not contain the function bodies, the persistence layer, the health
   endpoints, or the signal handling that the learner must build.
2. **The reference suite tests ten engines, not a system.** It does not exercise the control plane, the prober
   deadlines end to end, the redirect policy, the drain sequence, readiness, or a real webhook receiver.
3. **Browser laboratories are simplified models.** The SSRF laboratory checks IPv4 only; the FSM laboratory uses
   the real clock; the property runner uses unseeded randomness. The lessons state these limits.
4. **No database, queue, container, or cloud deployment.** Persistence and delivery are in-process in the build
   scope. The design target describes the distributed version, and the RFC must label the scale claims as
   estimates.
5. **The arcade and interview banks were retained, not rewritten.** Their counts were verified, but their wording
   was outside this rewrite. They should be reviewed against the content standard in a separate pass if the whole
   module is to meet it.
6. **External links were not crawled.** Internal targets were checked with the file-system existence test; external
   URLs were not fetched.
7. **The structure check is lexical.** It catches missing closing tags, unbalanced containers, script syntax
   errors, and banned phrases, but it does not validate HTML against the specification or render the pages in a
   browser.
8. **Accessibility was reviewed by markup inspection only.** The module index header contrast was corrected and
   the form controls have labels, but no automated accessibility audit (axe or similar) was run.
9. **The Node.js version in examples is illustrative.** The workflow example pins 22.14.0; the local verification
   ran on v26.13.1. The project should pin the version it actually tests.

## 5. Decisions recorded

- The module no longer claims "100% coverage". Coverage is scoped to the capstone concepts and to the reference
  laboratory, with gaps listed above.
- The capstone is split into a design target (50,000 monitors, 99.9% SLO) and a build scope (one local service).
  This makes the requirement measurable without pretending that a local lab runs a production fleet.
- Unmeasurable goals were replaced with acceptance criteria that name a command or an artifact. The old claims
  about "production-grade" behavior were removed or converted into criteria.
- The browser laboratories were preserved as teaching aids rather than acceptance tests.

## 6. Next steps

1. Build the service described in PROJECT.md and record the evidence for AC-01 to AC-13.
2. Add the missing automated tests for the prober deadlines, redirects, drain, and health endpoints.
3. Extend the SSRF laboratory and the learner's guard to IPv6, and record the vector table.
4. Review the arcade and interview banks against the content standard, if a full-module pass is required.
5. Re-run the reference suite and the structure check after any change to the lessons or the lab.
