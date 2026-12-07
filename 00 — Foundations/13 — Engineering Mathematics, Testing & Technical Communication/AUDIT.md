# Milestone 13 — Verification record

This file records what was changed, what was checked, how it was checked, and what remains unverified. It replaces the earlier audit, which claimed complete syllabus coverage and zero defects without recording a method. No module can demonstrate full coverage of a topic, and this module does not claim it.

## Scope of this revision

Rewritten: `index.html`, the ten lesson files in `01 — Core Lessons/`, `README.md`, `AUDIT.md`, and the new `PROJECT.md`.

Not rewritten: `math-test-styles.css`, `02 — Practice & Challenges/interactive-math-test-challenges.html`, and the two interview banks in `03 — Interview Prep/`. The arcade and the banks are linked from the hub and were counted, not edited.

## What was checked

A single local check script read the eleven HTML files and reported per-file results. It did not use a browser, a network request, or the platform build.

| Check | Method | Result |
|---|---|---|
| Doctype and document end | Regular expression at the start and end of each file | 11 of 11 pass |
| Tag balance | Counted `section`, `table`, `main`, `body`, `script`, `html`, `pre`, `code`, `ol`, `ul`, `li`, and `tr` open and close tags | 11 of 11 balanced; no mismatch |
| Inline script syntax | Each `<script>` block compiled with `new Function(code)` — compiled, never executed | 11 of 11 compile |
| Entity corruption in scripts | Searched script bodies for HTML entities outside the escaping helper | No hits |
| Review question count | Counted list items in the review section | 8 per lesson, 10 of 10 |
| References section | Section heading present | 10 of 10 |
| Voice scan | Body text stripped of markup, scripts, and code, then searched for banned wording and exclamation marks (factorial notation excluded) | No hits |
| Local links | Every relative `href` resolved on disk | All resolve, including `PROJECT.md` |
| Lab element identifiers | Compared each lesson against the identifier list the lab script depends on | All present |

Result: 11 files checked, 0 failures.

A second temporary script checked the arithmetic that several labs display, using assertions rather than reading the output: the contrapositive truth table over all four assignments, the 32-bit birthday probability and 50% threshold, the Bayes posterior for the 0.1% base-rate example (9.0164%), the dot product and cosine similarity for the lab's default vectors (1.37 and 0.99924), the difference between the default and numeric sort, and the shard estimate for a 24-minute suite with a 6-minute target. All assertions passed. The two temporary scripts were deleted after use.

Not checked: browser rendering, the execution of the labs against a DOM, external link reachability, accessibility, and the accuracy of the reference material beyond the citations listed below.

## Content corrections

The previous lessons contained claims that were imprecise or wrong. The following changes were made, and the corrected form is what the lessons now state.

| Previous claim | Correction |
|---|---|
| "2²⁰ ≈ 1 MB" | `2²⁰` is about 1.05 million, which is one mebibit, not one megabyte. The unit was removed. |
| "An O(2ⁿ) algorithm hangs for years at n = 50" | `2⁵⁰ ≈ 1.13 × 10¹⁵` operations, about 13 days at 10⁹ operations per second. Each extra input doubles the time. |
| "Continuous peeking raises the false-positive rate from 5% to 25–40%" | Repeated significance testing inflates the error rate, but the exact value depends on the monitoring schedule. The lesson now says so, and names sequential methods. |
| "A 2.0% → 2.1% lift needs tens of thousands of users per variant" | The two-proportion calculation gives about 315,000 per variant for 80% power at α = 0.05. The formula and the result are now shown. |
| "Eight boundary cases catch 99% of validation bugs" | Removed; the share depends on the validator and is not measured here. |
| Property-based libraries "run 1,000 cases" | fast-check and Hypothesis default to 100 cases or examples; the count is configurable. |
| Simpson's paradox table | The previous table's arithmetic did not produce the reversal it described. It was replaced with a consistent example in which variant A wins both segments and variant B wins when the segments are pooled, and the canonical published example is cited. |
| "99% coverage" framing | Kept only as an illustration that statement coverage measures execution, not verification; the lesson states that coverage cannot report code that was never written. |
| "Keep CI under 15 minutes or engineers will bundle mega-PRs" | Replaced with the reasoning: a slow gate delays feedback and encourages batching. No specific threshold is presented as a law. |
| "Provider verification in 2 seconds" | Removed; no measurement supports it. |
| "B-tree branching factor is 500–1,000 and lookups take 3–4 reads" | Softened: branching is in the hundreds for short keys, and index height for large tables is typically a small number of levels; the logarithmic model predicts growth, not timings. |
| "A 32-bit ID collides at 77,163 records" | Retained, with the explicit assumption of independent uniform draws and the note that sequential identifiers do not satisfy it. |
| "UUIDv4 uses 122 random bits" | Retained and tied to RFC 9562, which obsoletes RFC 4122. |
| "1,500-line pull request gets LGTM" | Kept as a description of a failure mode, but the size guidance now follows Google's published recommendation (around 100 lines typical, 1,000 usually too large) instead of an invented 250–400 line rule. |
| "Review turnaround drops from 3 days to 30 minutes" | Removed; no measurement supports it. |
| "A container in C4" | Clarified: a deployable unit or data store, not necessarily a Docker container. |
| "Blameless means no accountability" | Clarified: the postmortem assumes reasonable action given available information, and still records system conditions and owners. |
| "Regression" used for two different concepts | Disambiguated: statistical regression is defined in Lesson 3, and the software-testing regression test in Lesson 7, with a pointer between them. |

The review also added definitions for the terms that the module requires to be defined on first use: discrete mathematics, logic, set, function, probability, expected value, variance, distribution, Bayes' theorem, statistics, regression, linear algebra, vector, matrix, unit test, integration test, end-to-end test, coverage, flaky test, property-based testing, code review, pull request, ADR, and blameless postmortem. Definitions are placed at first use rather than collected in a glossary.

## Coverage map

| Topic | Lesson | What the lesson covers |
|---|---|---|
| Propositional and predicate logic, quantifiers, vacuous truth | 1 | Truth tables, `every`/`some`, empty-domain behaviour |
| Logical equivalence, De Morgan, implication forms | 1 | Contrapositive, converse, inverse, comparison negation with `NaN` |
| Sets, cardinality, set operations, SQL mapping | 1 | Union, intersection, difference, symmetric difference, product, inclusion–exclusion, join caveats |
| Relations, partial orders, graphs, topological order | 1 | Equivalence relations and partitions, DAGs, cycles |
| Pigeonhole principle | 1 | Hash collisions, lossless compression, connection capacity |
| Logarithms, B-trees, binary search | 2 | `log₂N`, index depth, hash versus ordered indexes |
| Exponentials, key size, retry backoff and jitter | 2 | Full jitter, cap, deadline, retryable errors |
| Modular arithmetic and signed remainders | 2 | Language differences, Euclidean helper, resharding |
| Permutations, combinations, birthday bound | 2 | `nPr`, `nCr`, 32/64/122/128-bit collision points |
| Probability, conditional probability, independence | 3 | Sample space, events, complement, mutual exclusivity |
| Expected value, variance, standard deviation, percentiles | 3 | Fair-die example, linearity, tail compounding |
| Bayes' theorem and base rates | 3 | Alert precision worked example, sensitivity versus precision |
| Distributions and the central limit theorem | 3 | Bernoulli, binomial, Poisson, exponential, normal, log-normal; latency shape |
| Statistics: sampling, confidence intervals, hypothesis tests, power | 3 | p-value definition, Type I and II errors, multiple comparisons |
| Regression and its cautions | 3 | Least squares, R², correlation and causation, regression to the mean |
| A/B testing design and failure modes | 3 | SRM, peeking, power, guardrails, interference, novelty, Simpson's paradox |
| Vectors, norms, embeddings | 4 | L2 and L1 norms, normalisation, model-specific coordinate systems |
| Dot product and cosine similarity | 4 | Geometric interpretation, zero vector, pre-normalisation, thresholds |
| Matrices and linear transformations | 4 | Shape rules, composition, non-commutativity, CSS `matrix` and `matrix3d` |
| High dimensions and approximate search | 4 | Concentration, k-d tree limits, HNSW, IVF, PCA |
| Test levels and strategy models | 5 | Unit, integration, E2E, pyramid, trophy, test sizes |
| Test structure and case selection | 5 | AAA, behavior versus implementation, equivalence partitioning, boundaries, pairwise |
| Coverage | 5 | Statement, branch, function, condition; the assertion-free test; missing code |
| Test doubles | 6 | Dummy, stub, spy, mock, fake; state versus interaction verification |
| Determinism and flakiness | 6 | Clock injection, seeded PRNG, shared state, async waits, query order, policy |
| Property-based testing | 6 | Properties, generators, shrinking, defaults, limits |
| Mutation testing | 6 | Killed and survived mutants, equivalent mutants, mutation score |
| Contracts | 7 | Schema-first, OpenAPI, JSON Schema, Protobuf, breaking-change analysis |
| Consumer-driven contracts | 7 | Pact workflow, broker, deployment gate, what it does not cover |
| Regression and characterization | 7 | Regression-first fix loop, characterization tests, golden master, limitations |
| Verification gates | 7 | Local checks, pull-request gate, smoke tests, canary, SLI/SLO, migrations |
| Technical writing | 8 | Pyramid Principle, SCQA, MECE, proposal structure, review process |
| Design documents | 8 | Problem, goals and non-goals, constraints, options, failure modes, rollout |
| ADRs | 8 | Format, when to write one, immutability and supersession |
| Documentation maintenance | 8 | Docs as code, Diátaxis, ownership and dates |
| Code review and pull requests | 9 | Purpose, size, description, verification evidence, review order |
| Review comments and feedback | 9 | Conventional Comments, SBI, receiving feedback, public versus private criticism |
| Asynchronous communication and bug reports | 9 | Self-contained messages, no-hello convention, bug report fields, redaction |
| Incident communication | 10 | Roles, severity, five status fields, cadence, estimates, escalation |
| Postmortems | 10 | Blameless framing, structure, contributing factors, action items |
| Diagrams | 10 | C4 levels, container meaning, diagram rules, Mermaid |
| Stakeholder communication | 10 | Audience, translation, decision framing |

## Known gaps and unverified items

1. **No runnable capstone.** The content standard describes a `04 — Runnable Capstone/` directory with starter files and acceptance tests. This module has `PROJECT.md`, which specifies the project and prints the acceptance tests, but no starter module and no CI runner. The acceptance test file was extracted from the brief and passed `node --check`, so its syntax is valid, but the suite was not executed because the implementation it imports does not exist in the repository.
2. **The arcade and interview banks were not rewritten.** Their wording may not match the revised lessons, and their content was not reviewed for accuracy in this revision. Their counts were verified by inspection of the files: 20 quiz entries, 10 pitfall entries, 3 tools, and 100 questions in each bank with identifiers 1–100 and 101–200.
3. **External links were not fetched.** The references point to stable documentation pages and to several books. Link rot and redirects were not checked, and a network check was outside the instruction for this revision.
4. **Browser rendering was not tested.** The labs were compiled and selected arithmetic was checked, but no lab was run against a DOM, so layout, focus behaviour, and the live output formatting are unverified.
5. **Accessibility was not audited.** Semantic structure, keyboard operation of the labs, focus visibility, and contrast were not measured. The hub's header colour was corrected during the rewrite because white text on a light background was unreadable, but that is a single fix, not an audit.
6. **The definition-on-first-use requirement was checked by review, not by automation.** A future change could introduce an undefined term without failing any check.
7. **No HTML validator was run.** Tag balance and script compilation are weaker than conformance validation, and they do not check every content model rule.
8. **Reading level and lesson length were not measured.** The lessons were rewritten for plain wording and explicit definitions, but no readability metric was applied.

## Status

The ten lessons, the hub, the three Markdown documents, and the project brief are complete and internally consistent with the checks described above. The module is not a substitute for the documentation it cites, and it does not claim complete coverage of any of the three areas. The limits listed in the previous section are the honest boundary of this revision.
