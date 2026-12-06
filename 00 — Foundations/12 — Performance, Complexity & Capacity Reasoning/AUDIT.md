# Module 12 Audit — Performance, Complexity & Capacity Reasoning

This audit verifies 100% syllabus coverage, mathematical and technical accuracy against established systems engineering standards (Jeff Dean's latency numbers, Gil Tene's Coordinated Omission, Little's Law, M/M/1 queueing theory, Amdahl's Law, Neil Gunther's Universal Scalability Law, Brendan Gregg's USE method & Flamegraphs, Tom Wilkie's RED method, Google SRE SLIs/SLOs/Error Budgets, PostgreSQL/B-Tree internals), and structural completeness across all deliverables.

## Deliverable Inventory

| Deliverable | Path | Verification Target |
| :--- | :--- | :--- |
| Module Dashboard | `index.html` | Theme `#78350f`/`#d97706`/`#b45309`, stats row, valid links to all 10 lessons, Arcade, Q&As, docs |
| Shared Stylesheet | `01 — Core Lessons/perf-styles.css` | Responsive layout, Electric Amber / Deep Charcoal palette, accessible contrast, balanced `{}` braces |
| 10 Core Lessons | `01 — Core Lessons/1. ...html` to `10. ...html` | Plain-English prose, analogies, formulas, diagrams, tables, pitfalls, working inline JS lab, Prev/Dashboard/Next nav |
| Practice Arcade | `02 — Practice & Challenges/interactive-perf-challenges.html` | 20-Q Mastery Quiz, 10-Level Disaster Hunt Arena, Live Capacity + Tail-Latency + Nines Workbench |
| Basic Interview Prep | `03 — Interview Prep/1. PerformanceCapacityBasic.js` | 100 structured Q&As (`id: 1..100`, `topic`, `question`, `answer`) |
| Advanced Interview Prep | `03 — Interview Prep/2. PerformanceCapacityAdvanced.js` | 100 structured Q&As (`id: 101..200`, `topic`, `question`, `answer`) |
| Study Guide & Audit | `README.md`, `AUDIT.md` | Clear offline study path & syllabus coverage matrix |

## Syllabus Coverage Matrix (100%)

| # | Domain & Required Concepts | Core Lesson | Interactive Lab | Arcade Coverage | Interview Prep |
| :---: | :--- | :--- | :--- | :--- | :--- |
| 1 | Latency vs Throughput vs Concurrency, Averages Lie (`p50`/`p95`/`p99`/`p99.9`), Tail Latency Amplification `1-(1-p)^N`, Coordinated Omission | Lesson 1 | Tail-Latency Amplification & Percentile Calculator | Quiz Q1–Q2, Arena L1, Workbench Tail Tab | Basic Q1–10, Adv Q101–110 |
| 2 | Hardware Latency Scale: L1 (~1 ns), RAM (~100 ns), NVMe SSD (~100 µs), Same-AZ (~0.5 ms), Cross-Region RTT (~70–150 ms), Network vs CPU | Lesson 2 | Latency Scale Comparator (Human-Time Analogy) | Quiz Q3–Q4, Arena L2 | Basic Q11–20, Adv Q111–120 |
| 3 | Big-O in Practice, Constant Factors, Cache Lines & Spatial Locality (Arrays vs Linked Lists), N+1 Queries, Unbounded Payloads & ReDoS | Lesson 3 | Algorithmic vs Constant-Factor Estimator | Quiz Q5–Q6, Arena L3 & L4 | Basic Q21–30, Adv Q121–130 |
| 4 | Little's Law (`L = λ × W`), M/M/1 Queueing Hockey-Stick Knee (80%–95% Utilization), Queue Depth, HoL Blocking, Backpressure & Load Shedding | Lesson 4 | Utilization Hockey-Stick & Little's Law Simulator | Quiz Q7–Q8, Arena L5 | Basic Q31–40, Adv Q131–140 |
| 5 | Browser/CDN/App/DB Caches, Effective Latency Math, LRU/LFU/FIFO/TTL, Cache-Aside vs Write-Through vs Write-Behind, Invalidation & Stampedes | Lesson 5 | Cache Hit-Ratio & Stampede Calculator | Quiz Q9–Q10, Arena L6 | Basic Q41–50, Adv Q141–150 |
| 6 | Full Table Scan vs B-Tree (`O(N)` vs `O(log N)`), Composite Leftmost-Prefix, Covering Indexes, `EXPLAIN ANALYZE`, Offset vs Cursor Pagination, Pool Sizing | Lesson 6 | Index Scan vs B-Tree Cost Calculator | Quiz Q11–Q12, Arena L7 & L8 | Basic Q51–60, Adv Q151–160 |
| 7 | Vertical vs Horizontal Scaling, Amdahl's Law, Gunther's USL (Contention & Coherency Retrograde Scaling), Stateless vs Stateful, Sharding & Read Replicas | Lesson 7 | Amdahl's Law & USL Speedup Calculator | Quiz Q13–Q14, Arena L9 | Basic Q61–70, Adv Q161–170 |
| 8 | Back-of-the-Envelope Capacity Planning: DAU → Avg & Peak QPS (5x–10x), Storage Growth & Replication, Egress Bandwidth (Mbps/Gbps), Working-Set RAM | Lesson 8 | Back-of-the-Envelope Capacity Estimator | Quiz Q15–Q16, Workbench Capacity Tab | Basic Q71–80, Adv Q171–180 |
| 9 | Measure First, CPU & Memory Flamegraphs, Micro-Benchmark Pitfalls (JIT Warmup, DCE), Load/Stress/Soak/Spike Testing (k6/Locust), RED & USE Methods | Lesson 9 | Load-Test Profile & Metric Chooser | Quiz Q17–Q18, Arena L10 | Basic Q81–90, Adv Q181–190 |
| 10 | SLIs, SLOs, SLAs, Availability Nines (99.9% = 43.8m/mo vs 99.99% = 4.38m/mo), Error Budgets, FinOps Cost/1M Requests, Pragmatic Optimization | Lesson 10 | Availability Nines & Error Budget Calculator | Quiz Q19–Q20, Workbench Nines Tab | Basic Q91–100, Adv Q191–200 |
