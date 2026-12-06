# Module 12 — Performance, Complexity & Capacity Reasoning

A complete, zero-setup, 100% offline learning hub teaching software performance engineering, hardware latency mental models, cache-friendly algorithms, queueing theory, caching strategies, database performance, scaling laws, capacity planning, profiling & load testing, and SLO/FinOps reasoning in plain English.

## What Is Inside

- **`index.html`** — Visual module dashboard linking all 10 lessons, the Practice Arcade, both Interview Prep banks, and documentation.
- **`01 — Core Lessons/`** — 10 progressive plain-English lessons (`1.` through `10.`) styled with `perf-styles.css`, each featuring a working browser calculator/simulator:
  1. `1. latencyThroughputPercentilesAndTailLatencyAmplification.html` — Latency vs Throughput vs Concurrency, why Averages lie (`p50`/`p95`/`p99`/`p99.9`), Tail Latency Amplification (`1 - (1 - p)^N`), Coordinated Omission + *Interactive Tail-Latency Amplification & Percentile Calculator*
  2. `2. numbersEveryEngineerShouldKnowAndHardwareLatencies.html` — L1/L2/L3 cache, RAM, NVMe SSD, Same-AZ network, Cross-region RTT, human-scale analogies + *Interactive Latency Scale Comparator*
  3. `3. algorithmicComplexityVsConstantFactorsAndCacheLocality.html` — Big-O in practice, CPU cache lines & spatial locality (arrays vs linked lists), N+1 queries, unbounded payloads & ReDoS + *Interactive Algorithmic vs Constant-Factor Estimator*
  4. `4. queueingTheoryLittlesLawUtilizationAndSaturationKnees.html` — Little's Law (`L = λ × W`), M/M/1 saturation knee (80%–95% utilization explosion), head-of-line blocking, backpressure & load shedding + *Interactive Utilization Hockey-Stick & Little's Law Simulator*
  5. `5. cachingHierarchiesHitRatesEvictionAndStampedes.html` — Browser/CDN/App/DB cache tiers, effective latency math, LRU/LFU/FIFO/TTL eviction, cache-aside/write-through/write-behind, invalidation & stampedes + *Interactive Cache Hit-Ratio & Stampede Calculator*
  6. `6. databasePerformanceIndexesQueryPlansPaginationAndPools.html` — Full table scan vs B-tree (`O(N)` vs `O(log N)`), composite leftmost-prefix rule, covering indexes, `EXPLAIN ANALYZE`, offset vs cursor pagination, connection pool sizing + *Interactive Index Scan vs B-Tree Cost Calculator*
  7. `7. scalingLawsAmdahlsLawUniversalScalabilityAndHorizontalScale.html` — Vertical vs Horizontal scaling, Amdahl's Law, Gunther's Universal Scalability Law (contention & coherency), stateless vs stateful tiers, sharding & read replicas + *Interactive Amdahl's Law Speedup Calculator*
  8. `8. backOfTheEnvelopeCapacityPlanningQpsStorageAndBandwidth.html` — DAU to average & peak QPS, storage growth with replication, egress bandwidth (`Mbps`/`Gbps`), working-set RAM sizing + *Interactive Back-of-the-Envelope Capacity Estimator*
  9. `9. profilingBenchmarkingLoadTestingAndObservability.html` — Measure-first engineering, CPU & memory flamegraphs, micro-benchmark pitfalls (JIT warmup, DCE), Load/Stress/Soak/Spike tests (k6/Locust), RED & USE methods + *Interactive Load-Test Profile & Metric Chooser*
  10. `10. slisSlosErrorBudgetsFinopsAndPragmaticOptimization.html` — SLIs, SLOs, SLAs, Availability Nines math (99.9% vs 99.99%), Error Budgets, FinOps cost-per-million requests, premature optimization vs high-leverage bottlenecks + *Interactive Availability Nines & Error Budget Calculator*
- **`02 — Practice & Challenges/interactive-perf-challenges.html`** — 3-tab offline Performance Arcade:
  - Tab 1: 20-Question Mastery Quiz with instant scoring and plain-English explanations
  - Tab 2: 10-Level Performance & Capacity Disaster Hunt ("Spot the Bottleneck / Trap")
  - Tab 3: Live 3-in-1 Capacity + Tail-Latency + Availability Nines Calculator Workbench
- **`03 — Interview Prep/`** — 200 structured interview Q&As in CommonJS format (`1. PerformanceCapacityBasic.js` for Q1–Q100 and `2. PerformanceCapacityAdvanced.js` for Q101–Q200).
- **`AUDIT.md`** — Full syllabus coverage verification matrix.

## How to Study (Zero Setup)

1. Open `index.html` directly in any modern browser (Chrome, Edge, Firefox, Safari) — no server, build step, or internet connection required.
2. Read Lessons 1 through 10 in sequence, experimenting with every interactive calculator to build intuition for orders of magnitude and nonlinear knees.
3. Complete all three tabs in `02 — Practice & Challenges/interactive-perf-challenges.html`.
4. Drill the 200 interview questions directly in Node.js or your editor:
   ```powershell
   node -e "const b = require('./03 — Interview Prep/1. PerformanceCapacityBasic.js'); console.log(b.length, b[0]);"
   ```
