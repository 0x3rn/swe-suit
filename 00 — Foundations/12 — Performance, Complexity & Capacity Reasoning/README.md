# Module 12 — Performance, Complexity & Capacity Reasoning

A static, ten-lesson module on performance and capacity reasoning for web systems. Each lesson is a single HTML file with an inline calculator or simulator. There is no build step and no server; the lessons open directly from disk.

## Requirements

- A current version of Chrome, Edge, Firefox, or Safari.
- No package installation, framework, or network connection is required to read the lessons or run the inline labs.
- External reference links require internet access.
- Node.js 18 or later is optional, and is only needed to inspect the two interview question banks.

## Contents

| Path | Contents |
| :--- | :--- |
| `index.html` | Module overview, lesson table, practice links, and documents |
| `01 — Core Lessons/1. …html` | Latency, throughput, percentiles, fan-out amplification, coordinated omission |
| `01 — Core Lessons/2. …html` | Time units, approximate hardware latencies, bandwidth, round trips |
| `01 — Core Lessons/3. …html` | Big-O, constant factors, amortized cost, cache locality, N+1, ReDoS |
| `01 — Core Lessons/4. …html` | Queueing, Little's law, M/M/1, saturation, backpressure, load shedding |
| `01 — Core Lessons/5. …html` | Cache layers, hit rate, eviction, write policies, stampede and penetration |
| `01 — Core Lessons/6. …html` | Full scan and B-tree access, composite and covering indexes, plans, pagination, pools |
| `01 — Core Lessons/7. …html` | Vertical and horizontal scaling, Amdahl's law, USL, replicas, sharding |
| `01 — Core Lessons/8. …html` | QPS, peak multiplier, storage, egress bandwidth, working set, headroom |
| `01 — Core Lessons/9. …html` | Profiling, flamegraphs, benchmark errors, load-test shapes, RED and USE |
| `01 — Core Lessons/10. …html` | SLI, SLO, SLA, nines, error budgets, dependency composition, FinOps |
| `02 — Practice & Challenges/interactive-perf-challenges.html` | 20-question quiz, 10-level disaster hunt, and a three-part workbench |
| `03 — Interview Prep/1. PerformanceCapacityBasic.js` | 100 basic questions in CommonJS format |
| `03 — Interview Prep/2. PerformanceCapacityAdvanced.js` | 100 advanced questions in CommonJS format |
| `AUDIT.md` | Coverage, source support, simplifications, and known gaps |
| `PROJECT.md` | Scoped capacity and SLO project with executable acceptance criteria |

The lesson files are named with numeric prefixes so that the order is stable in a file browser. The module index displays the order positionally.

## Study path

1. Open `index.html` and read the ten lessons in order.
2. Work through each inline lab at its default values, then at the extremes of every slider and field. Record which formula produces which output.
3. Complete the quiz and the disaster hunt in `02 — Practice & Challenges/interactive-perf-challenges.html`.
4. Use the basic and advanced question banks for recall. Each file exports an array of objects with `id`, `topic`, `question`, and `answer`.
5. Complete the project in `PROJECT.md` if a written deliverable is required.

## Optional Node.js check

The interview banks are CommonJS modules. From the module directory:

```powershell
node -e "const basic = require('./03 — Interview Prep/1. PerformanceCapacityBasic.js'); console.log(basic.length, basic[0]);"
node -e "const advanced = require('./03 — Interview Prep/2. PerformanceCapacityAdvanced.js'); console.log(advanced.length, advanced[0]);"
```

No other file in this module requires Node.js.

## Coverage and sources

The lessons cover the topics listed in `AUDIT.md`. The main claims were checked against the following sources:

- Google SRE Book and SRE Workbook: monitoring, overload, service-level objectives, and error-budget policy.
- Jeff Dean's latency table and Brendan Gregg's material on flamegraphs and the USE method.
- Gil Tene's material on coordinated omission and latency measurement.
- Dean and Barroso, *The Tail at Scale*.
- Little's law, the M/M/1 model, Amdahl's law, and Gunther's Universal Scalability Law.
- PostgreSQL documentation for indexes, `EXPLAIN`, index-only scans, and connection sizing.
- MDN for HTTP caching, status codes, and the Performance API.
- k6 and OpenTelemetry documentation for load testing and observability.

The module does not claim complete coverage of performance engineering. Distributed tracing internals, compiler optimization, GPU performance, and production incident management are out of scope and are named as gaps in `AUDIT.md`.

## Verification status

- Every HTML file was written directly and checked for a document type declaration, a closing `html` tag, balanced section markup, and the absence of placeholder or corrupted tokens.
- The numeric examples in the lessons were recalculated by hand: the fan-out percentages, nines and downtime table, Amdahl and USL examples, M/M/1 values, hit-rate ratios, storage example, and bandwidth example.
- The inline JavaScript was reviewed for the same formulas, but it was not executed in a browser as part of this rewrite. The lessons can be checked by opening them and changing the controls.
- External links were not crawled. They point to stable canonical pages, but a link can move or change after publication.
- No production database, profiler, or load generator was used. Numbers that depend on hardware or workload are labeled as approximations or as model assumptions.

## Known limitations

- Hardware latency figures are order-of-magnitude estimates, not specifications. They vary by device, cloud instance type, and network path.
- The M/M/1 and USL models are simplifications. They illustrate the shape of the utilization and scaling curves; they do not replace measurement.
- The capacity estimator assumes that every request returns the average payload, that index overhead is 1.3 times raw data, and that one application instance has a capacity of 1,000 requests per second with a 65% target utilization. These assumptions are visible in the lab and should be replaced with measured values.
- The lesson labs are teaching models. They are not load-testing tools and should not be used to size production capacity without validation.
