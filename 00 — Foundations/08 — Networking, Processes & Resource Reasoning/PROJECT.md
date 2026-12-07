# Module 08 Project — Capacity and Diagnosis Dossier

This is the module's capstone. It converts the lessons into a small, testable tool and a written capacity model that another engineer can check. The brief states the context, the requirements, the constraints, the acceptance criteria and the rubric. The acceptance criteria are executable tests, not prose, and the intended failure path is stated explicitly.

The module does not currently ship starter files for this project. Nothing in the acceptance criteria can pass before the candidate writes code, and that is by design: the first step is to write the tests and watch them fail for the correct reason.

## Context

A service team suspects that its API is "slow because of the network". The claim is unfalsifiable without a model and without measurements. The deliverable is the artefact that settles the question: a set of pure functions that compute the facts the lessons describe, a self-contained measurement that produces real numbers from the candidate's own machine, and a short document that reconciles the two.

## Functional requirements

Build `net-capstone/` with these files:

1. `subnet.mjs`
   - `parseIPv4(text)` returns the address as an unsigned 32-bit integer, and throws `RangeError` for malformed input or an octet outside 0 to 255.
   - `formatIPv4(number)` returns the dotted-quad form.
   - `subnetInfo(text, prefix)` returns an object with the network address, broadcast address, mask, total address count, usable host count, first host and last host, and a scope label. Prefixes 31 and 32 follow RFC 3021 and the single-host rule.
   - `scopeOf(number)` returns one of `private`, `loopback`, `link-local`, `cgnat`, `documentation`, `multicast`, `reserved` or `public`.
2. `route.mjs`
   - `longestPrefixMatch(table, destination)` returns the matching route or `null`. The table is an array of `{ prefix, length, nextHop }`, and the destination may be text or an integer. The most specific prefix wins; equal lengths resolve to the first entry in table order, and that tie-break must be documented.
3. `capacity.mjs`
   - `concurrency(arrivalRate, serviceSeconds)` returns Little's law `L`.
   - `maxThroughput(poolSize, serviceSeconds)` returns the sustainable request rate.
   - `utilisation(offered, capacity)` returns a fraction.
   - `queueWaitFactor(utilisation)` returns `u / (1 - u)` and returns `Infinity` when `u` is 1 or greater.
   - Every function rejects a negative input with `RangeError`.
4. `triage.mjs`
   - `classifyError({ code, elapsedMs })` returns `{ layer, cause, firstCommand }` for the error codes taught in Lesson 10, and `{ layer: "unknown", ... }` for an unrecognised code. The mapping is the acceptance test table below, and the elapsed time must be used to distinguish a refusal from a timeout where the code alone is ambiguous.
5. `measure.mjs`
   - Starts an HTTP or TCP server on `127.0.0.1` with an ephemeral port, opens at least 300 sequential TCP connections to it, records each connect duration, closes the server, and prints `samples`, `p50`, `p95` and `max` in milliseconds. It must exit 0 and must not leave the port open.
6. `cli.mjs`
   - `subnet <ip>/<prefix>` prints the subnet summary.
   - `route <file.json> <dest>` prints the winning route.
   - `capacity --rps <n> --service-ms <n> --pools <k>x<n>` prints `L`, pool slots, utilisation and maximum sustainable rate.
7. `README.md`
   - A capacity model for the stated scenario, a measurement section with the values `measure.mjs` printed, and a runbook that maps five symptoms to the first command to run.
8. `test/` containing `node:test` files that encode the acceptance criteria below.

## Scenario fixed for the write-up

- 400 requests per second arrive at the API.
- The average database service time is 25 milliseconds.
- The fleet is 6 instances, each with a 10-connection database pool.
- The database has 8 cores.

The document must state the computed concurrency, the total pool size, the utilisation, the maximum sustainable rate, and what happens when the service time rises to 250 milliseconds. It must also state whether the pool configuration is larger than the database can usefully execute, and cite the reasoning from Lesson 7.

## Constraints

- Node.js 20 or later; standard library only. No packages, no network access beyond the loopback interface.
- Pure functions for `subnet.mjs`, `route.mjs`, `capacity.mjs` and `triage.mjs`; no global state, no console output inside them.
- `measure.mjs` may use `node:net` or `node:http` but must bind to loopback and use an ephemeral port.
- Every exported function has a short comment stating its contract and its error behaviour.
- No test may assert on a value that the implementation produces; expected values are written from the lessons and the specifications.
- Tests run with `node --test net-capstone/`.

## Acceptance criteria (executable)

Each criterion is a test case that must be present, must fail before implementation with a clear "not implemented" error, and must pass afterwards.

| ID | Input | Expected |
|---|---|---|
| A1 | `parseIPv4("10.0.0.1")` | `167772161` |
| A2 | `parseIPv4("10.0.0.256")` and `parseIPv4("10.0.0")` | both throw `RangeError` |
| A3 | `subnetInfo("172.16.4.35", 28)` | network `172.16.4.32`, broadcast `172.16.4.47`, usable `14`, first `172.16.4.33`, last `172.16.4.46` |
| A4 | `subnetInfo("192.168.10.37", 26)` | network `192.168.10.0`, broadcast `192.168.10.63`, usable `62` |
| A5 | `subnetInfo("10.20.30.7", 31)` | usable `2`, first is the network address, last is the broadcast address |
| A6 | `subnetInfo("203.0.113.9", 32)` | usable `1`, first and last are the input address |
| A7 | `scopeOf` for `10.0.0.1`, `127.0.0.1`, `169.254.169.254`, `100.64.0.1`, `203.0.113.9`, `224.0.0.1`, `8.8.8.8` | `private`, `loopback`, `link-local`, `cgnat`, `documentation`, `multicast`, `public` |
| A8 | `longestPrefixMatch` with the four-route table from Lesson 2, destination `10.20.30.7` | the `/32` route |
| A9 | same table, destination `10.20.44.1` | the `/16` route |
| A10 | same table, destination `9.9.9.9` | the default route |
| A11 | a table without a default route, destination `9.9.9.9` | `null` |
| A12 | `concurrency(400, 0.025)` | `10` |
| A13 | `maxThroughput(20, 0.05)` | `400` |
| A14 | `utilisation(10, 20)` | `0.5` |
| A15 | `queueWaitFactor(0.5)`, `(0.8)`, `(0.9)` | `1`, `4`, `9`, within a tolerance of 0.0001 |
| A16 | `queueWaitFactor(1)` and `(1.2)` | `Infinity` |
| A17 | `concurrency(-1, 0.1)` | throws `RangeError` |
| A18 | `classifyError({ code: "ECONNREFUSED", elapsedMs: 0.4 })` | `layer: "transport"`, `cause: "refused"`, and a first command that inspects listeners |
| A19 | `classifyError({ code: "ETIMEDOUT", elapsedMs: 30000 })` | `layer: "transport"`, `cause: "silent-drop"` |
| A20 | `classifyError({ code: "ECONNRESET", elapsedMs: 360000 })` | `layer: "transport"`, `cause: "reset"`, and a first command that inspects the path for an idle timeout |
| A21 | `classifyError({ code: "EAI_AGAIN", elapsedMs: 2100 })` | `layer: "dns"` |
| A22 | `classifyError({ code: "EMFILE", elapsedMs: 0 })` | `layer: "process"` and a first command that inspects descriptor limits |
| A23 | `classifyError({ code: "EZZZ", elapsedMs: 1 })` | `layer: "unknown"` |
| A24 | `node net-capstone/measure.mjs` | exits 0, prints `samples` of at least 300, and a positive `p50` and `p95` with `p95 >= p50` |
| A25 | `node net-capstone/cli.mjs capacity --rps 400 --service-ms 25 --pools 6x10` | output contains `L=10.0`, `60` slots, and a maximum rate of `2400` requests per second |
| A26 | `README.md` | contains the four computed values for the scenario and the 250-millisecond comparison, and one row for each of the five runbook symptoms |

## Definition of done

- All 26 criteria pass with `node --test net-capstone/`.
- Before implementation, at least one criterion fails with a message that names the missing function, proving the test exercises the code rather than passing vacuously.
- `README.md` states measured values as measured, and does not present modelled values as measurements.
- No secrets, no personal data, and no external network calls appear in the repository.
- The write-up names the lesson that justifies each formula.

## Rubric

| Criterion group | Requirement | Weight | Taught in |
|---|---|---|---|
| A1–A7 | Subnet arithmetic, masks, special ranges, RFC 3021 and `/32` behaviour | 20 | Lesson 2 |
| A8–A11 | Longest-prefix match and default route | 12 | Lesson 2 |
| A12–A17 | Little's law, throughput, utilisation, queueing, input validation | 20 | Lessons 7 and 8 |
| A18–A23 | Error classification and the first diagnostic command | 18 | Lesson 10 |
| A24 | Real loopback measurement with percentiles | 10 | Lesson 10 |
| A25 | Command-line arithmetic matching the model | 8 | Lessons 7 and 8 |
| A26 | Written model, measurement, and runbook | 12 | All lessons |

A submission that passes every test but reports modelled numbers as measurements does not meet the definition of done, regardless of the test result.
