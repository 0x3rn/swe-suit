# Milestone 13 — Syllabus Coverage Audit (`AUDIT.md`)

**Module:** `13 — Engineering Mathematics, Testing & Technical Communication`  
**Slug:** `math-test`  
**Theme:** Forest Pine & Academic Indigo (`#14532d`, `#15803d`, `#1d4ed8`)  
**Status:** Complete (100% syllabus coverage verified)

---

## Deliverable Inventory

| Deliverable | Path | Verification Target |
|-------------|------|---------------------|
| Hub Dashboard | `index.html` | Valid HTML5, balanced CSS, 0 broken links |
| Module Guide | `README.md` | Clear offline study instructions & roadmap |
| Syllabus Audit | `AUDIT.md` | 100% topic mapping across lessons, arcade & Q&As |
| Core Stylesheet | `01 — Core Lessons/math-test-styles.css` | Responsive layout, balanced `{}` braces |
| Core Lessons (1–10) | `01 — Core Lessons/1..10.*.html` | Plain-English depth + working inline JS lab each |
| Interactive Arcade | `02 — Practice & Challenges/interactive-math-test-challenges.html` | 20-Q Quiz + 10-Level Pitfall Hunt + 3-in-1 Workbench |
| Basic Interview Bank | `03 — Interview Prep/1. MathTestingCommsBasic.js` | 100 Q&As (IDs `1..100`), `module.exports` |
| Advanced Interview Bank | `03 — Interview Prep/2. MathTestingCommsAdvanced.js` | 100 Q&As (IDs `101..200`), `module.exports` |

---

## Domain Coverage Matrix

| Domain Area | Key Engineering Concepts Covered | Primary Lesson | Arcade & Interview Prep Coverage |
|-------------|----------------------------------|----------------|----------------------------------|
| Discrete Logic & Sets | Propositional/predicate logic, De Morgan's Laws, implication/contrapositive, set operations → SQL `JOIN`s, cardinality, equivalence relations, partial orders/DAGs, pigeonhole principle | Lesson 1 | Quiz Q1–Q2, Pitfalls 1–2, Basic Q1–Q14, Advanced Q101–Q114 |
| Logs, Modulo & Combinatorics | `log2(N)` in binary search/B-trees/bits, exponential growth & jittered backoff, `a mod n` sharding/ring buffers & negative modulo bug, `nPr` vs `nCr`, Birthday Paradox UUID/hash collisions | Lesson 2 | Quiz Q3–Q4, Pitfall 3, Workbench Tool 1, Basic Q15–Q28, Advanced Q115–Q128 |
| Probability, Stats & A/B Tests | Conditional probability, Bayes' Theorem (alert base-rate fallacy), mean vs median vs `p95`/`p99`, variance/SD, normal vs heavy-tailed/log-normal latency, A/B peeking, sample size, Simpson's Paradox | Lesson 3 | Quiz Q5–Q6, Pitfall 4, Basic Q29–Q42, Advanced Q129–Q142 |
| Linear Algebra in Software | Scalars, vectors, dot product, cosine similarity (AI embeddings & RAG), matrix multiplication, 2D/3D affine transforms (CSS/GPU), neural network layers, curse of dimensionality | Lesson 4 | Quiz Q7–Q8, Pitfall 5, Workbench Tool 2, Basic Q43–Q54, Advanced Q143–Q154 |
| Testing Foundations | Testing Pyramid vs Testing Trophy, AAA pattern, behavior vs implementation testing, boundary-value analysis, equivalence partitioning, coverage vs mutation/assertion quality | Lesson 5 | Quiz Q9–Q10, Pitfall 6, Basic Q55–Q66, Advanced Q155–Q166 |
| Test Doubles & Property Testing | Dummy, Stub, Spy, Mock, Fake, avoiding brittle over-mocking, determinism (clocks, RNG seeds, DB isolation), property-based testing (`fast-check`/Hypothesis), mutation testing | Lesson 6 | Quiz Q11–Q12, Pitfall 7, Basic Q67–Q76, Advanced Q167–Q176 |
| Contracts, Regression & CI Gates | OpenAPI schema validation, Consumer-Driven Contracts (Pact), regression-first bug workflow, characterization tests, smoke tests, CI sharding & verification gates | Lesson 7 | Quiz Q13–Q14, Pitfall 8, Basic Q77–Q84, Advanced Q177–Q184 |
| Technical Writing & ADRs | RFCs, Technical Design Docs (Problem, Non-Goals, Constraints, Options, Trade-offs, Rollout/Rollback), Architecture Decision Records (ADRs), Pyramid Principle | Lesson 8 | Quiz Q15–Q16, Pitfall 9, Workbench Tool 3, Basic Q85–Q90, Advanced Q185–Q190 |
| Code Reviews & Async Comms | Reviewable PR sizing, self-review, "why" > "what", testing proof, Conventional Comments (`nit`, `blocking`, `suggestion`), async updates & minimal reproducible bug reports | Lesson 9 | Quiz Q17–Q18, Pitfall 10, Workbench Tool 3, Basic Q91–Q95, Advanced Q191–Q195 |
| Incidents, Postmortems & Diagrams | Incident status cadence, blast radius, ETA/next-update discipline, blameless postmortems (timeline, contributing factors, concrete owners/actions), C4 & Mermaid diagrams, stakeholder framing | Lesson 10 | Quiz Q19–Q20, Basic Q96–Q100, Advanced Q196–Q200 |

---

## Automated Verification Criteria

- `htmlChecked === 12` (valid `<!DOCTYPE html>`, `<html lang="en">`, `<meta charset="UTF-8"`, `<title>`, balanced `<style>` braces)
- `cssChecked === 1` (balanced `{}` braces)
- `scriptChecked === 11` (all 10 lessons + Arcade inline scripts parse cleanly via `new Function(...)`)
- `brokenLinks === 0` (all relative `<a href>` and `<link href>` targets exist on disk)
- `qaTotal === 200` (`1..100` and `101..200`, non-empty `topic`, `question`, `answer`)
- `errorCount === 0`
