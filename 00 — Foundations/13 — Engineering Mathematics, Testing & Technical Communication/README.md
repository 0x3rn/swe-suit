# Milestone 13 — Engineering Mathematics, Testing & Technical Communication

This module covers three areas that support engineering decisions:

1. **Applied mathematics** (Lessons 1–4): discrete logic and sets, growth and counting, probability and statistics, and vectors and matrices.
2. **Testing and verification** (Lessons 5–7): test levels, test doubles and determinism, contracts, regression suites, and release gates.
3. **Technical communication** (Lessons 8–10): design documents and decision records, code review and asynchronous messages, and incident communication and diagrams.

## How to use the module

No build step and no server are required. Open `index.html` in a modern browser and follow the lessons in order. Each lesson uses the shared stylesheet `01 — Core Lessons/math-test-styles.css`, and each lesson ends with an interactive lab, references, and review questions. The lessons are written to be readable without any prior study of the mathematical topics; every term and acronym is defined where it first appears.

The questions in the lessons are not graded. The practice arcade holds a scored quiz, and the interview banks hold questions and answers for interview preparation.

## What is in this directory

| Path | Content |
|---|---|
| `index.html` | Module overview, lesson cards, practice links, and documentation links |
| `01 — Core Lessons/` | Ten lessons and the shared stylesheet |
| `01 — Core Lessons/1. …` to `10. …` | One HTML file per lesson |
| `02 — Practice & Challenges/interactive-math-test-challenges.html` | 20-question quiz, ten-level pitfall set, and three calculators |
| `03 — Interview Prep/1. MathTestingCommsBasic.js` | 100 questions and answers, IDs 1–100 |
| `03 — Interview Prep/2. MathTestingCommsAdvanced.js` | 100 questions and answers, IDs 101–200 |
| `README.md` | This guide |
| `AUDIT.md` | What was verified, what was not, and the known limits |
| `PROJECT.md` | Project brief, acceptance tests, and rubric |

## Lessons

| # | Lesson | Main topics | Lab |
|---|---|---|---|
| 1 | Discrete mathematics: logic, sets, relations, and graphs | Propositions and quantifiers, De Morgan's laws, implication, sets and SQL, relations, partial orders, DAGs, pigeonhole principle | Set operations and a truth table |
| 2 | Logarithms, exponentials, modular arithmetic, and combinatorics | log₂N and index depth, exponential growth, backoff with jitter, signed remainders, permutations, combinations, birthday bound | Collision probability and modulo hashing |
| 3 | Probability, statistics, distributions, and A/B testing | Conditional probability, Bayes' theorem, expected value and variance, distributions, sampling, hypothesis tests, regression, power and peeking, Simpson's paradox | Bayes posterior and a latency sample |
| 4 | Linear algebra: vectors, matrices, and software applications | Norms, dot product, cosine similarity, embeddings, matrix multiplication, CSS transforms, approximate nearest-neighbour search | Dot product and cosine similarity |
| 5 | Testing foundations: unit, integration, end-to-end, and coverage | Test levels, pyramid and trophy, arrange–act–assert, behavior versus implementation, boundary values, coverage limits | Boundary cases and a test mix |
| 6 | Test doubles, determinism, property-based testing, and mutation testing | Dummy, stub, spy, mock, fake; state and interaction verification; flaky tests; seeded randomness; property checks; mutation score | Double selection and property checks |
| 7 | Contract testing, regression suites, and verification gates | Schema-first and consumer-driven contracts, breaking changes, regression-first fixes, characterization tests, smoke tests, migrations, canary rollback | Gate planner |
| 8 | Technical writing: RFCs, design documents, and ADRs | Recommendation-first structure, non-goals, trade-off tables, ADRs, documentation types | RFC and ADR outline generator |
| 9 | Code reviews, pull requests, asynchronous communication, and feedback | Reviewable change size, Conventional Comments, review turnaround, SBI feedback, async messages, bug reports | Comment rewrite and pull-request template |
| 10 | Incident communication, postmortems, diagrams, and stakeholders | Incident roles, status updates, blameless postmortems, action items, C4 and Mermaid, stakeholder framing | Status and postmortem builder |

## Study sequence

- Lessons 1–4 introduce the vocabulary used by later examples.
- Lesson 5 defines the test levels; Lesson 6 depends on them; Lesson 7 depends on both.
- Lessons 8–10 are independent of each other and assume the testing vocabulary from Lessons 5–7.
- The labs are small enough to repeat with unusual input. Negative numbers, empty lists, mismatched dimensions, and out-of-range values are part of the exercise, and the observed behaviour should be compared with the lesson text.

## Optional inspection of the interview banks

The banks are CommonJS modules. With Node.js installed:

```powershell
node -e "const b = require('./03 — Interview Prep/1. MathTestingCommsBasic.js'); console.log(b.length, b[0].id);"
node -e "const a = require('./03 — Interview Prep/2. MathTestingCommsAdvanced.js'); console.log(a.length, a[0].id);"
```

The expected output is `100 1` and `100 101` respectively. These commands were not run as part of the verification for this revision; see `AUDIT.md`.

## Verification status

A local structure and voice check was run over the eleven HTML files. It confirmed the doctype and closing tag of each file, balanced `section`, `table`, `main`, `body`, `script`, and `html` tags, compilable inline scripts (compiled with `new Function`, not executed), eight review questions per lesson, a references section per lesson, no banned wording or exclamation marks in body text, and resolvable local links. The arithmetic used by several labs was checked separately with assertions.

The checks did not cover browser rendering, the measurement of any performance numbers, or the reachability of external reference links. `AUDIT.md` lists the limits in full.
