# Project — Capacity and SLO review for a checkout service

## Context

A checkout service is preparing for a seasonal traffic increase. The product team supplies the following planning inputs:

- 2,000,000 daily active users.
- 40 checkout-related requests per user per day.
- A peak multiplier of 5.
- 5,000,000 new order rows per day, at an estimated 1,000 bytes per row.
- One year of retention, a 1.3 index-overhead factor, and three replicas.
- An average response payload of 50 KB.
- A monthly infrastructure cost of USD 4,500 for 50 million monthly requests.

The engineering team must produce a capacity model, a latency budget, an SLO definition, and a recommendation. The model is a planning estimate; it must state its assumptions and must not present an estimate as a measurement.

## Goal

Build a small, dependency-free Node.js module that computes the quantities below, a test file that verifies the calculations, and a short report that interprets the results.

## Deliverables

Create the following files inside the module directory:

```
project/
  capacity.mjs        Pure functions with input validation
  capacity.test.mjs   node:test tests for the acceptance criteria
  report.md           Assumptions, results, interpretation, and limitations
```

No starter files are shipped. The test file is written first; it must fail before the implementation exists. Do not add third-party dependencies.

## Functional requirements

Implement these exported functions in `project/capacity.mjs`. All numeric inputs are finite numbers. Invalid input throws a `RangeError` with a message that names the argument.

| Function | Contract |
| :--- | :--- |
| `averageQps(dau, actionsPerUser)` | Returns `(dau × actionsPerUser) / 86400` requests per second. Both arguments must be greater than zero. |
| `peakQps(avg, multiplier)` | Returns `avg × multiplier`. `avg` must be non-negative and `multiplier` must be at least 1. |
| `storageBytes(rowsPerDay, bytesPerRow, years, indexOverhead, replicas)` | Returns `rowsPerDay × bytesPerRow × 365 × years × indexOverhead × replicas`. `indexOverhead` defaults to 1.3 and `replicas` defaults to 3. Every argument must be greater than zero; `indexOverhead` must be at least 1. |
| `egressMbps(qps, responseKB)` | Returns `(qps × responseKB × 8) / 1000`. Both arguments must be non-negative, and `responseKB` must be greater than zero. |
| `littleConcurrency(arrivalRps, responseSec)` | Returns `arrivalRps × responseSec`. Both arguments must be non-negative. |
| `mm1ResponseMs(serviceMs, utilization)` | `serviceMs` must be greater than zero. For `0 ≤ utilization < 1`, returns `serviceMs / (1 − utilization)`. A negative utilization or a utilization of at least 1 throws a `RangeError`, because the queue is not stable or the input is invalid. |
| `errorBudgetMinutes(targetPct, windowMinutes)` | Returns `windowMinutes × (1 − targetPct / 100)`. `targetPct` must be in `(0, 100]`, and `windowMinutes` must be greater than zero. |
| `compositeAvailability(targetPct, dependencies)` | Returns `100 × (targetPct / 100) ^ dependencies`. `targetPct` must be in `(0, 100]`, and `dependencies` must be a positive integer. The result assumes independent failures. |
| `costPerMillion(monthlyCost, monthlyMillions)` | Returns `monthlyCost / monthlyMillions`. Both arguments must be greater than zero. |

The module must not perform I/O, read environment variables, or depend on the current time.

## Acceptance criteria

Create `project/capacity.test.mjs` using `node:test` and `node:assert/strict`. The suite passes only when every case below passes.

1. `averageQps(2000000, 40)` is approximately `925.9259` requests per second, with a relative tolerance of `1e-6`.
2. `peakQps(925.9259, 5)` is approximately `4629.63`.
3. `storageBytes(5000000, 1000, 1, 1.3, 3)` equals `7.1175e12` bytes, with a relative tolerance of `1e-9`.
4. `egressMbps(5000, 50)` equals `2000`.
5. `littleConcurrency(400, 0.12)` is approximately `48`, with an absolute tolerance of `1e-9`.
6. `mm1ResponseMs(15, 0.5)`, `mm1ResponseMs(15, 0.95)`, and `mm1ResponseMs(15, 0.98)` are approximately `30`, `300`, and `750`, each with a relative tolerance of `1e-9`.
7. `mm1ResponseMs(15, 1)` throws a `RangeError`.
8. `errorBudgetMinutes(99.9, 43200)` is approximately `43.2`, with an absolute tolerance of `1e-9`.
9. `compositeAvailability(99.9, 3)` is approximately `99.7003`, with an absolute tolerance of `1e-3`.
10. `costPerMillion(4500, 50)` is approximately `90`, with an absolute tolerance of `1e-9`.
11. `averageQps(0, 40)`, `egressMbps(5000, 0)`, and `errorBudgetMinutes(100.1, 43200)` each throw a `RangeError`.
12. `mm1ResponseMs` is strictly increasing as `utilization` moves from `0.1` to `0.9`; `errorBudgetMinutes` is strictly decreasing as `targetPct` moves from `99` to `99.99`.

Run the suite from the module directory:

```powershell
node --test project/capacity.test.mjs
```

The result must show the expected number of passing tests and zero failures.

## Report requirements

`project/report.md` must contain:

1. A table of the planning inputs and the computed results, with units on every number.
2. The traffic estimate: average QPS, peak QPS, and the arithmetic.
3. The storage estimate: raw one-year bytes, provisioned bytes with index overhead and replication, and a note on decimal versus binary units.
4. The bandwidth estimate: peak egress in Mbps and Gbps, and the conversion.
5. The queueing check: Little's law concurrency at the peak, and the M/M/1 response time at 50%, 80%, and 95% utilization for the chosen service time.
6. A latency budget in milliseconds that allocates time to network, queueing, service, and client, and sums to the proposed p99 objective.
7. An SLI definition, an SLO target, a window, and the resulting error budget in both failed requests and downtime.
8. A composite-availability calculation for a stated dependency chain, with an explicit independence caveat.
9. A unit-economics section with cost per million requests and one cost or performance recommendation.
10. A limitations section naming every assumption that was not measured.

## Constraints

- Offline only. No network calls, no database, no profiler, and no load generator.
- Node.js 18 or later, built-in modules only.
- Deterministic output. The same inputs produce the same numbers.
- Functions are pure: no global state and no mutation of caller-owned objects.
- Units are part of every result name or of its documented contract.
- Do not claim that a computed estimate is a measurement.

## Rubric

| Criterion | Lesson that teaches it |
| :--- | :--- |
| Average and peak QPS, with a stated peak multiplier | Lesson 8 |
| Storage growth with index overhead and replication | Lesson 8 |
| Egress conversion from bytes to bits per second | Lesson 2 and Lesson 8 |
| Little's law concurrency at peak | Lesson 4 |
| M/M/1 response-time boundary behavior | Lesson 4 |
| Latency budget and percentile objective | Lesson 1 |
| SLI, SLO, window, and error budget | Lesson 10 |
| Composite availability with an independence caveat | Lesson 10 |
| Cost per million requests and a justified recommendation | Lesson 10 |
| Input validation and failure behavior | Lessons 3 and 4 |

## Marking guide

- **Pass**: all twelve acceptance cases pass, the report contains every required section, every number has a unit, and the limitations section is honest about what was assumed.
- **Needs work**: the tests pass but the report omits units, assumptions, or the independence caveat.
- **Fail**: the tests do not pass, an estimate is presented as a measurement, or the report contains a claim that the code does not support.

## Notes

The acceptance values are chosen so that an implementation can be checked exactly. They are not production targets. The report should present the results as a range where the input is uncertain, and should recommend a load test before capacity is purchased.
