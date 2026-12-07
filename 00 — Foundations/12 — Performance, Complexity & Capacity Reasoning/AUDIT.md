# Module 12 Audit — Performance, Complexity & Capacity Reasoning

This audit records what the module covers, which sources support the main claims, which models are simplified, and what has not been verified. It is a record of scope and evidence, not a claim that the module covers performance engineering completely.

## Method

- Each lesson was read against the sources listed in its References section.
- Arithmetic in the worked examples was recalculated: fan-out percentages, nines and downtime, Amdahl and USL values, M/M/1 values, hit-rate ratios, storage growth, and bandwidth conversion.
- The inline JavaScript was reviewed against the prose formulas. It was not executed in a browser during this rewrite.
- No production database, profiler, load generator, or cloud account was used.
- External links were not crawled. The link targets are stable canonical pages, but availability was not tested.

## Status legend

| Status | Meaning |
| :--- | :--- |
| **Covered** | The lesson explains the topic and a cited source supports the main claim. |
| **Simplified** | The lesson uses a model or rounded figure that is adequate for teaching but is not a general prediction. |
| **Deferred** | The topic is named but not taught in this module. |

## Coverage matrix

| # | Topic | Lesson | Supporting sources | Status | Notes |
| :---: | :--- | :--- | :--- | :--- | :--- |
| 1 | Latency, throughput, concurrency, response-time components, percentiles, fan-out amplification, coordinated omission | Lesson 1 | Google SRE Book (monitoring); Dean and Barroso, *The Tail at Scale*; Gil Tene; Prometheus histogram documentation | Covered | The fan-out formula is stated under an independence assumption. Percentile aggregation requires histograms. |
| 2 | Time units, hardware latency scale, bandwidth versus latency, round trips | Lesson 2 | Jeff Dean's latency table; Brendan Gregg; RFC 8446; RFC 9293 | Simplified | Figures are order-of-magnitude estimates; the human-time column is an illustration, not a measurement. |
| 3 | Big-O, constant factors, amortized complexity, cache locality, N+1, ReDoS | Lesson 3 | Cormen et al.; V8 blog; RE2 documentation; OWASP ReDoS guidance | Covered | Array-versus-list speed ratios are workload-dependent and are not given as fixed claims. |
| 4 | Queueing, Little's law, M/M/1, utilization, saturation, head-of-line blocking, backpressure, load shedding | Lesson 4 | Google SRE Book and Workbook (overload); Harchol-Balter; RFC 6298; AWS Builders' Library | Simplified | M/M/1 is a single-server model; the utilization target is a heuristic, not a law. |
| 5 | Cache layers, hit rate, effective latency, eviction, write policies, stampede, avalanche, penetration | Lesson 5 | MDN HTTP caching; Redis eviction documentation; singleflight reference; Bloom filter background | Covered | The 15% hot-key share in the lab is an explicit assumption. |
| 6 | Full scan and B-tree, selectivity, composite and covering indexes, query plans, pagination, pool sizing | Lesson 6 | PostgreSQL documentation (indexes, EXPLAIN, index-only scans); PostgreSQL wiki; Use The Index, Luke; MySQL manual | Covered | B-tree depth and fan-out depend on key and page size; the lesson states the assumption. |
| 7 | Vertical and horizontal scaling, Amdahl's law, USL, replicas, sharding | Lesson 7 | Amdahl (1967); Gunther's USL; PostgreSQL replication documentation; Kleppmann | Covered | USL parameters must be fitted to measurements; the model is not a first-principles prediction. |
| 8 | QPS, peak multiplier, storage growth, replication, egress bandwidth, working set, headroom | Lesson 8 | Google SRE Workbook; AWS Well-Architected; PostgreSQL page layout; RFC 7230 | Simplified | The 80/20 working-set heuristic and the 1,000 QPS per-instance capacity assumption are labeled. |
| 9 | Profiling, flamegraphs, benchmark errors, load-test shapes, RED and USE | Lesson 9 | Brendan Gregg (flamegraphs, USE); Google SRE Book (monitoring); k6 documentation; OpenTelemetry; JMH | Covered | Test durations in the playbooks are suggestions, not measured results. |
| 10 | SLI, SLO, SLA, nines, error budgets, dependency composition, FinOps, pragmatic optimization | Lesson 10 | Google SRE Book and Workbook (SLOs, error-budget policy); FinOps Foundation; Knuth (1974) | Covered | Serial availability assumes independent failures; the error-budget policy is an organizational practice, not a theorem. |

## Arithmetic rechecked

| Claim | Recalculation | Result |
| :--- | :--- | :--- |
| Mean of 95 × 20 ms, 4 × 80 ms, 1 × 3,000 ms | (1,900 + 320 + 3,000) / 100 | 52.2 ms |
| Fan-out with p = 1% and N = 10 | 1 − 0.99^10 | 9.56% |
| Fan-out with p = 1% and N = 50 | 1 − 0.99^50 | 39.50% |
| Fan-out with p = 1% and N = 100 | 1 − 0.99^100 | 63.40% |
| 99.9% downtime in a 30-day month | 43,200 × 0.001 | 43.2 min |
| 99.99% downtime in a 30-day month | 43,200 × 0.0001 | 4.32 min |
| 99.999% downtime in a 365-day year | 525,600 × 0.00001 | 5.26 min |
| Amdahl with s = 10% and N = 10 | 1 / (0.1 + 0.09) | 5.26× |
| Amdahl with s = 10% and N = 100 | 1 / (0.1 + 0.009) | 9.17× |
| USL peak with α = 5%, β = 0.2% | √(0.95 / 0.002) | 21.8; floor 21 |
| M/M/1 response with S = 15 ms, ρ = 0.95 | 15 / 0.05 | 300 ms |
| 99% to 95% hit rate, origin load | 0.05 / 0.01 | 5× |
| 5M rows/day × 1,000 bytes × 365 × 1.3 × 3 | decimal units | ≈ 7.12 TB/year |
| 5,000 QPS × 50 KB × 8 / 1,000 | Mbps | 2,000 Mbps |
| Three serial 99.9% dependencies | 0.999³ | 99.7003% |
| Cost per million requests at $4,500 / 50M | 4,500 / 50 | $90.00 |

## Corrections made during the rewrite

- Removed unsupported frequency and outage claims, such as an "80% of slow applications" statistic and a specific six-second outage.
- Replaced promotional language, exclamation marks, direct-address narration, and unlabeled analogies with neutral, third-person explanations.
- Defined the terms and acronyms used by the module on first use, including latency, throughput, percentile, p50/p95/p99, SLI, SLO, SLA, error budget, queueing, Little's law, utilization, saturation, capacity, headroom, amortized complexity, profiling, benchmark, and load test.
- Stated the assumptions behind the fan-out formula, M/M/1, USL, serial availability, and the capacity estimator.
- Corrected the lesson 4 lab so that utilization, arrival rate, and service time are mutually consistent; the previous version allowed three independent values that could not hold at once.
- Changed the 99% to 95% hit-rate claim from "500% more" to "five times the origin load" so that the ratio is not described as a percentage increase.
- Labelled hardware latency figures as approximations and noted that Jeff Dean's original table ages.
- Added event-based versus time-based error budgets, and noted that they are not interchangeable.
- Corrected the description of ReDoS so that it depends on a backtracking engine and input length, not on a fixed freeze duration.
- Replaced the fixed array-versus-linked-list speed multiplier with a qualitative statement that requires measurement.
- Corrected the connection-pool guidance to the PostgreSQL wiki formula and labeled it a starting point.
- Added the independence caveat to every composed-availability and fan-out formula.

## Known gaps

| Gap | Decision |
| :--- | :--- |
| No hands-on profiler, load generator, or database lab | Deferred. The labs are browser calculators; the measurement lessons describe tools without running them. |
| No distributed tracing internals or sampling strategy | Deferred. Named as out of scope for this module. |
| No compiler optimization, GPU, or kernel performance | Deferred. Out of scope. |
| No incident-management or on-call process detail | Deferred. The module covers SLOs and error budgets, not the full incident lifecycle. |
| Hardware latency figures are not benchmarked on a specific machine | Accepted limitation. They are labeled as order-of-magnitude estimates. |
| Capacity and queueing models are simplified | Accepted limitation. The lessons state the model and its assumptions, and recommend measurement. |
| External links were not crawled | Accepted limitation. The links point to canonical documentation and can be rechecked before publication. |
| No automated accessibility or keyboard-navigation audit | Accepted limitation. The pages use the existing module stylesheet and standard form controls, but no automated audit was run. |

## Structural checks performed

- Each lesson begins with `<!DOCTYPE html>` and ends with `</html>`.
- Each lesson contains one `main` element, numbered `h2` sections, a References section, and 8 review questions.
- The lesson navigation links were preserved: previous, dashboard, next, and the practice arcade.
- The inline lab element identifiers were preserved so that the existing scripts and links continue to work.
- The shared stylesheet `perf-styles.css` was not modified.
- The practice arcade and the two interview question banks were not modified.
