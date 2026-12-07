# Project — In-memory dependency and cache toolkit

## Context

A deployment dashboard receives build metadata and service-dependency events. The backend needs a small in-memory toolkit that can:

- cache the most recent build records with a fixed capacity;
- report the slowest builds without sorting the entire history;
- check whether a set of deployment dependencies can be ordered;
- find the cheapest route through a service graph; and
- compute the minimum number of credit units for a target amount.

The project combines the structures from all ten lessons. It is intentionally small enough to implement in one sitting and strict enough that an implementation either satisfies the contract or does not.

## Deliverables

Create a directory named `capstone/` inside this module with:

```
capstone/
  toolkit.mjs        Implementation. No external dependencies.
  capstone-check.mjs Acceptance tests. Exits 0 when every check passes.
  NOTES.md           Complexity table and any assumptions.
```

The implementation must run with Node.js 20 or later. It must not require a browser, a network connection, or an installed package. The test file must use only `node:assert/strict` and the exported functions from `toolkit.mjs`.

## Functional requirements

### 1. LRU cache

Implement `createLruCache(capacity)` returning an object with `get(key)`, `put(key, value)`, and `size()`.

- `get` returns the stored value and marks the key as most recently used, or returns `undefined` on a miss.
- `put` inserts or updates a key and marks it as most recently used. If inserting would exceed the capacity, evict the least recently used key first.
- `size()` returns the number of stored entries.
- Capacity must be a non-negative integer. Capacity 0 stores nothing and every `put` is a no-op.
- `get` and `put` must run in average `O(1)` time. The implementation must combine a hash map with a doubly linked list; a linear scan for recency is not acceptable.

### 2. Top-k slowest builds

Implement `topKSlowest(builds, k)`.

- `builds` is an array of objects `{ id: string, durationMs: number }`.
- Return an array of the `k` objects with the largest `durationMs`, sorted from largest to smallest.
- Ties are broken by `id` in ascending lexicographic order, so the result is deterministic.
- `k <= 0` returns `[]`. If `k > builds.length`, return all builds sorted by the same rule.
- The implementation must use a min-heap of size at most `k` (or an equivalent bounded structure) and must run in `O(n log k)` time. Sorting the entire input is not acceptable for the required implementation, although a final sort of the `k` results is fine.
- Duplicate ids are allowed and are treated as separate entries.

### 3. Dependency ordering

Implement `topologicalOrder(nodes, edges)`.

- `nodes` is an array of unique strings.
- `edges` is an array of `[before, after]` pairs.
- Return an array containing every node exactly once, with `before` appearing before `after` for every edge, or `null` if the graph contains a cycle.
- The result may be any valid topological order.
- The implementation must use Kahn's algorithm and run in `O(V + E)` time.
- An edge that references an unknown node is an input error and must throw `RangeError`.
- Self-edges and duplicate edges must be treated correctly; a self-edge is a cycle.

### 4. Shortest paths

Implement `shortestPathHops(graph, start, end)` and `shortestPathWeighted(graph, start, end)`.

- `graph` is a `Map` from a node to an array of neighbors. For the unweighted function, each neighbor is a string. For the weighted function, each neighbor is `[node, weight]`.
- The unweighted function returns `{ distance, path }`, where `distance` is the number of edges and `path` is an array from `start` to `end` inclusive. If `end` is unreachable, return `null`.
- The weighted function uses Dijkstra's algorithm and returns `{ distance, path }`. If `end` is unreachable, return `null`.
- The weighted function must reject any negative edge weight with `RangeError`. It must not silently produce an incorrect shortest path.
- The unweighted function must run in `O(V + E)` time. The weighted function must run in `O((V + E) log V)` time with a binary heap.
- If `start === end`, return `{ distance: 0, path: [start] }`.
- The path must be reconstructed from predecessor information, not discovered by a second search.

### 5. Minimum coin change

Implement `minCoins(coins, amount)`.

- `coins` is an array of positive integers. Duplicate denominations are allowed and do not change the answer.
- `amount` is a non-negative integer.
- Return the minimum number of coins that sum exactly to `amount`, or `-1` if no combination exists.
- `amount === 0` returns `0`.
- An empty `coins` array with a positive amount returns `-1`.
- The implementation must use bottom-up dynamic programming and run in `O(amount * coins.length)` time and `O(amount)` space.
- A greedy implementation is not acceptable, even if it passes the default test cases. The tests include the non-canonical set `[1, 3, 4]`.

## Input validation

Every exported function must validate its inputs at the boundary. Invalid inputs must throw a typed error with a message that names the offending argument. The accepted error types are:

- `TypeError` for a wrong type or a missing argument;
- `RangeError` for a numeric value outside the allowed domain;
- `Error` for a graph edge that references an unknown node, unless a more specific type is documented.

The tests will call the functions with invalid inputs. Silent coercion, `NaN` propagation, and returning a sentinel instead of throwing are failures.

## Acceptance criteria

The project is accepted only when `node capstone/capstone-check.mjs` exits with status 0 and every check below passes. The checks are written as assertions; the expected values are exact.

| ID | Check | Expected result |
|---|---|---|
| AC-01 | `createLruCache(2)`; `put("A", 1)`, `put("B", 2)`, `get("A")`, `put("C", 3)`, `get("B")`, `get("C")`, `size()` | `1`, `undefined`, `3`, `2` in that order |
| AC-02 | `createLruCache(2)`; `put("A", 1)`, `put("A", 9)`, `get("A")`, `put("B", 2)`, `put("C", 3)`, `get("A")`, `get("B")` | `9`, `undefined`, `2` in that order; the update did not create a duplicate |
| AC-03 | `createLruCache(0)`; `put("A", 1)`, `get("A")`, `size()` | `undefined`, `0` |
| AC-04 | `topKSlowest([{id:"a",durationMs:5},{id:"b",durationMs:9},{id:"c",durationMs:9},{id:"d",durationMs:1}], 3)` | `[{id:"b",durationMs:9},{id:"c",durationMs:9},{id:"a",durationMs:5}]` |
| AC-05 | `topKSlowest([...], 0)` and `topKSlowest([...], 10)` on the AC-04 input | `[]` and all four entries sorted by duration descending, then id ascending |
| AC-06 | `topologicalOrder(["a","b","c"], [["a","b"],["b","c"]])` | `["a","b","c"]` |
| AC-07 | `topologicalOrder(["a","b"], [["a","b"],["b","a"]])` | `null` |
| AC-08 | `topologicalOrder(["a"], [["a","missing"]])` | throws `RangeError` |
| AC-09 | BFS on `A -> B`, `A -> D`, `B -> C`, `D -> C`, start `A`, end `C` | `{ distance: 2, path: ["A","D","C"] }` or `["A","B","C"]`; either two-hop path is valid |
| AC-10 | BFS from `A` to an unreachable `Z` | `null` |
| AC-11 | Dijkstra on `A -> B (4)`, `A -> C (1)`, `C -> B (2)`, start `A`, end `B` | `{ distance: 3, path: ["A","C","B"] }` |
| AC-12 | Dijkstra where the fewest-hop route is not the cheapest route | returns the route with the smaller total weight, not the smaller hop count |
| AC-13 | Dijkstra with an edge of weight `-1` | throws `RangeError` |
| AC-14 | `minCoins([1,3,4], 6)` | `2` |
| AC-15 | `minCoins([2], 3)` | `-1` |
| AC-16 | `minCoins([1,2,5], 11)` | `3` |
| AC-17 | `minCoins([1], 0)` and `minCoins([], 5)` | `0` and `-1` |
| AC-18 | Invalid capacity `-1`, invalid `k` as a string, negative amount | each throws the documented error type |
| AC-19 | The test file contains at least one boundary case and one invalid-input case for each of the five components | present in `capstone-check.mjs` |
| AC-20 | `node capstone/capstone-check.mjs` | process exits 0 and prints a summary line |

The expected order in AC-04 is deliberate. `b` and `c` have the same duration, and `b` is lexicographically smaller than `c`, so `b` comes first. A heap that does not define the tie-break order can produce either order, and that would fail this criterion.

## Constraints

- No external packages. Use the standard library only.
- No reliance on a particular working directory. The test command is run from the module root.
- No network access, timers, or file-system side effects in the implementation.
- The implementation must be deterministic. Do not use `Math.random`.
- The LRU cache must not be implemented by scanning an array for the oldest key.
- The top-k function must not sort the entire input as its primary selection strategy.
- Dijkstra must not be replaced by Bellman-Ford to satisfy the acceptance checks. The project requires the heap-based implementation.
- The coin-change function must not call a greedy algorithm as a shortcut.
- The tests must not depend on the exact wording of error messages, only on the error type and the fact that an error is thrown.

## Rubric

| Weight | Criterion | Lesson that teaches it |
|---|---|---|
| 25% | LRU cache is correct, average `O(1)`, and handles capacity 0, updates, and eviction order. | Lesson 3 |
| 20% | Top-k is bounded and deterministic, with the required tie-break and boundary behavior. | Lesson 8 |
| 20% | Topological order is correct, linear-time, and detects cycles and invalid nodes. | Lesson 9 |
| 20% | BFS and Dijkstra return correct distances and paths; negative weights are rejected. | Lesson 9 |
| 10% | Coin change is bottom-up, optimal on non-canonical denominations, and handles impossible amounts. | Lesson 10 |
| 5% | Input validation, error types, deterministic behavior, and a passing acceptance test file. | Lessons 1, 3, 8, 9, 10 |

The rubric is not a substitute for the acceptance checks. A criterion can be partially satisfied in review, but the project is accepted only when AC-01 through AC-20 pass.

## Notes

This module does not include a starter implementation for the capstone. This document is the contract: an implementer or maintainer can create `capstone/toolkit.mjs` and `capstone/capstone-check.mjs` from the requirements and assertions above without needing additional specification. The acceptance tests are intentionally written against public behavior, so they can be implemented before the toolkit is finished.
