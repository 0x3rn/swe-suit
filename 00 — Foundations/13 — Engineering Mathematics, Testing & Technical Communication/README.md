# Milestone 13 — Engineering Mathematics, Testing & Technical Communication

Welcome to the final Foundations milestone! This zero-setup, offline-first learning hub covers the **three force multipliers** that separate a coder who can make a prototype work from a senior software engineer who can reason rigorously, prove correctness, and lead teams clearly:

1. **Practical Engineering Mathematics** (Lessons 1–4): Discrete logic, sets & SQL joins, graphs/DAGs, logarithms, modular arithmetic, combinatorics & birthday collisions, Bayes' theorem & heavy-tailed latency distributions, A/B testing pitfalls, and linear algebra for embeddings & transforms.
2. **Disciplined Software Testing & Verification** (Lessons 5–7): Testing Pyramid vs. Testing Trophy, AAA pattern, boundary-value analysis, Fakes vs. Mocks, determinism & flakiness eradication, property-based & mutation testing, contract testing, regression suites, and CI verification gates.
3. **High-Leverage Technical Communication** (Lessons 8–10): Crisp RFCs, Technical Design Docs, ADRs, the Pyramid Principle, reviewable PRs, Conventional Comments, blameless postmortems, C4/Mermaid architecture diagrams, and translating technical risk for stakeholders.

---

## Quick Start (Zero Setup, 100% Offline)

1. Open `index.html` directly in any modern browser (Chrome, Firefox, Edge, Safari).
2. Read **Lessons 1 through 10** in order inside `01 — Core Lessons/`. Every lesson contains plain-English analogies, structured tables, diagrams, production pitfall callouts, and an interactive browser lab.
3. Test your mastery in `02 — Practice & Challenges/interactive-math-test-challenges.html`:
   - **Tab 1:** 20-Question Mastery Quiz with instant explanations
   - **Tab 2:** 10-Level Math, Testing & Comms Pitfall Hunt
   - **Tab 3:** Live 3-in-1 Workbench (Birthday Collision Calculator + Cosine Similarity Engine + ADR/PR Template Generator)
4. Drill for engineering interviews using the 200 structured Q&As in `03 — Interview Prep/`:
   - `1. MathTestingCommsBasic.js` (Questions 1–100)
   - `2. MathTestingCommsAdvanced.js` (Questions 101–200)

---

## Learning Path

| # | Lesson | Core Focus | Interactive Lab |
|---|--------|------------|-----------------|
| 1 | Discrete Math, Logic, Sets, Relations & Graph Basics | Logic, De Morgan's, Sets → SQL `JOIN`s, DAGs, Pigeonhole Principle | Set Operations & Logic Equivalence Lab |
| 2 | Logarithms, Exponentials, Modular Arithmetic & Combinatorics | `log2(N)`, exponential backoff, negative modulo, `nCr`, Birthday Paradox | Birthday Paradox & Modulo Hash Calculator |
| 3 | Probability, Statistics, Distributions & A/B Testing | Bayes' theorem, percentiles (`p50`/`p95`/`p99`), log-normal latency, Simpson's Paradox | Bayes False-Positive & Latency Simulator |
| 4 | Linear Algebra: Vectors, Matrices & Modern Software | Dot product, cosine similarity (RAG/AI), matrix transforms (CSS/3D/ML) | Vector Dot-Product & Cosine Similarity Calculator |
| 5 | Testing Foundations: Pyramid, Trophy, Unit, Integration & E2E | Pyramid vs Trophy, AAA, behavior testing, boundary values, coverage myths | Boundary-Value & Test-Strategy Advisor |
| 6 | Test Doubles, Fakes, Stubs, Mocks, Determinism & Property Testing | Dummy/Stub/Spy/Mock/Fake, injected clocks, fast-check, mutation testing | Test Double Picker & Property-Test Simulator |
| 7 | Contract Testing, Regression Suites & Verification Discipline | OpenAPI/Pact contracts, regression-first bugfixes, characterization tests, CI gates | Verification Gate Checklist Builder |
| 8 | Technical Writing: RFCs, Design Docs & ADRs | Problem/Non-Goals/Trade-offs, ADRs, Pyramid Principle | RFC / ADR Outline Generator |
| 9 | Code Reviews, Pull Requests, Async Comms & Feedback | Small PRs, Conventional Comments, high-signal bug reports & async updates | PR Description & Review Tone Improver |
| 10 | Incident Communication, Postmortems, Diagrams & Stakeholders | Status cadence, blameless postmortems, C4 & Mermaid, executive framing | Blameless Postmortem & Status Update Builder |

---

## Running Interview Prep Files with Node.js (Optional)

```powershell
node -e "const b = require('./03 — Interview Prep/1. MathTestingCommsBasic.js'); console.log(b.length, b[0]);"
node -e "const a = require('./03 — Interview Prep/2. MathTestingCommsAdvanced.js'); console.log(a.length, a[0]);"
```
