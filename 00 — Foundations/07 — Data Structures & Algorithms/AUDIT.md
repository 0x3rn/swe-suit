# AUDIT — 07 Data Structures & Algorithms

## Scope of this pass

This audit covers the rewrite of the ten lesson pages, the module `index.html`, `README.md`, and `PROJECT.md` in this module. It does not cover `_PLATFORM`, the practice arcade, or the two interview-question data files, which were left unchanged.

The rewrite used three references:

- `CONTENT_STANDARD.md` for structure, voice, references, and review-question requirements;
- the Frontend Performance lesson `1. coreWebVitalsAndPerformanceMindset.html` as a structural exemplar;
- the module's own `index.html` for existing links, demonstration identifiers, and styles.

No platform build, content-index generation, platform test suite, browser automation, or link sweep was run. Those checks were explicitly excluded from this pass.

## 1. Lesson structure

Every lesson was rewritten in the required order: title, scope, numbered sections and subsections, a preserved interactive demonstration, failure modes, references, and review questions. The existing stylesheet, topbar, footer navigation, demonstration markup, and element identifiers were preserved. The lesson scripts were retained and their user-facing messages were edited only where they contained exclamations or promotional wording.

The table records the structural check that was actually run. `<h2>` counts include the demonstration section and the References and Review questions headings; they are not a count of content topics alone.

| Lesson | `<h2>` headings | Lab panel | References | Review questions | Inline script parsed |
|---|---:|---|---|---:|---|
| 1. Big-O, amortized analysis, space–time tradeoffs | 11 | Present | Present | 8 | Pass |
| 2. Arrays, strings, two pointers, sliding windows | 11 | Present | Present | 8 | Pass |
| 3. Linked lists, stacks, queues, deques, LRU | 10 | Present | Present | 8 | Pass |
| 4. Hash tables, collisions, load factor, Bloom filters | 11 | Present | Present | 8 | Pass |
| 5. Recursion, backtracking, divide and conquer | 9 | Present | Present | 8 | Pass |
| 6. Sorting, binary search, search on the answer | 11 | Present | Present | 8 | Pass |
| 7. Trees, BSTs, balanced trees, B-trees, tries | 10 | Present | Present | 8 | Pass |
| 8. Heaps, priority queues, top-k, merge-k | 11 | Present | Present | 8 | Pass |
| 9. Graphs, BFS, DFS, topological sort, Dijkstra, union-find | 11 | Present | Present | 8 | Pass |
| 10. Dynamic programming | 10 | Present | Present | 8 | Pass |

Structural checks that passed for all ten lessons:

- exactly one `<!DOCTYPE html>` and one closing `</html>`;
- balanced `<section>`, `<div>`, `<p>`, and `<li>` open and close counts;
- one References section and eight review questions;
- one inline script per page, parsed with `node --check` (no execution of DOM code);
- no prose exclamation marks. The only `!` characters outside the doctype are logical-not operators and factorial notation such as `n!`.

## 2. Voice and terminology

The lessons use a neutral instructional voice. The previous version used second-person marketing copy, exclamations, and superlatives; those were removed. Each of the following terms is defined on first use in the lesson where it appears:

Big-O, time complexity, space complexity, amortized, array, index, dynamic array, linked list, node, stack, LIFO, queue, FIFO, deque, hash table, hash function, bucket, collision, load factor, set, Bloom filter, tree, root, leaf, depth, height, binary tree, binary search tree (BST), heap, min-heap, max-heap, priority queue, graph, vertex, edge, directed, undirected, weighted, BFS, DFS, DAG, topological sort, Dijkstra's algorithm, Bellman-Ford, union-find, recursion, base case, call stack, recurrence, backtracking, pruning, divide and conquer, sorting, comparator, stable sort, binary search, monotonic predicate, dynamic programming, memoization, tabulation, overlapping subproblems, optimal substructure, greedy algorithm.

"Master Theorem" is retained as the proper name of the theorem. It is not marketing language. The banned-word check therefore exempts that technical term.

## 3. Claim corrections

The rewrite corrected or qualified the following claims, which were either wrong or too broad in the previous version.

| Area | Correction |
|---|---|
| Big-O and cases | Big-O is an upper bound, not a synonym for worst case. Best, average, and worst case can each be bounded above, below, or tightly. |
| Complexity constants | Asymptotic notation hides constants; cache locality and implementation constants can reverse the ordering for small inputs. No universal "insertion sort beats merge sort below 64" claim is made. |
| Amortized analysis | Amortized cost is a bound over a worst-case sequence of operations, not the average over random inputs. A single dynamic-array push can still be `O(n)`. |
| Dynamic-array growth | The doubling argument applies to a geometric growth policy. A fixed-increment policy gives quadratic total copying and linear amortized cost. JavaScript `Array` is not a typed contiguous array. |
| String concatenation | Repeated `+=` is conceptually quadratic in copied data, but engines use ropes or in-place resize optimizations. The lesson states the optimization and recommends a builder or join for predictable behavior. |
| Array versus linked list | The comparison gives separate costs for known-node insertion, indexed access, and traversal. It states that a linked list can win when a node reference is already held, and that arrays usually win on locality. |
| Stack and queue use cases | Stacks model nested and recursive processes; queues model FIFO scheduling and BFS. The lesson warns that `Array.prototype.shift` and Python `list.pop(0)` are typically `O(n)` and that engine optimizations are not a guarantee. |
| Hash tables | `O(1)` is average case under a good hash function and a bounded load factor. The lesson covers chaining, linear probing, clustering, tombstones, rehashing, and hash flooding. |
| Bloom filters | The lesson states the no-false-negative guarantee, the false-positive formula, and the fact that a standard Bloom filter cannot delete. Counting and Cuckoo filters are named as alternatives. |
| Trees and BSTs | BST operations are `O(h)`, not automatically `O(log n)`. A plain BST can degenerate to a linked list. The lesson distinguishes AVL and red-black height bounds. |
| B-trees and B+ trees | The lesson explains the page-read motivation and high fan-out. It states that PostgreSQL, InnoDB, and SQLite use related B-tree-family designs rather than claiming byte-identical structures. |
| Tries | Exact lookup is `O(L)`, but prefix enumeration is `O(L + output size)`. The memory cost of a naive trie is stated. |
| Heaps | Floyd's build-heap is `O(n)`, not `O(n log n)`. Top-k largest uses a min-heap of size `k`; top-k smallest uses a max-heap. |
| Graph traversal | BFS finds shortest paths only in unweighted graphs. Dijkstra requires non-negative weights. Union-find answers undirected connectivity, not directed reachability, and its bound is inverse Ackermann, not `O(1)`. |
| Sorting | Quicksort is not stable in the usual in-place form, has an `O(n²)` worst case, and uses `O(log n)` stack space on balanced partitions but `O(n)` in the worst case. TimSort is stable and has an `O(n)` best case. Counting and radix sort require restricted key representations and do not violate the comparison lower bound. |
| Binary search | The lesson separates the closed-interval exact-match template from the half-open lower-bound template. It covers midpoint overflow and duplicate behavior. |
| Recursion | Stack depth is finite; most JavaScript engines do not implement proper tail calls. Naive Fibonacci is `Θ(φⁿ)`, not tightly `Θ(2ⁿ)`. The Master Theorem's simplified form has conditions and does not cover subtractive recurrences. |
| Dynamic programming | DP requires overlapping subproblems and optimal substructure. The lesson distinguishes 0/1 from unbounded knapsack, explains the loop order for combinations versus permutations, calls `O(n·W)` pseudo-polynomial, and distinguishes weighted interval scheduling (DP) from unweighted interval scheduling (greedy). |
| Greedy algorithms | Greedy coin change fails for `[1, 3, 4]` and amount 6. The lesson requires an exchange argument rather than a few passing tests. |

## 4. Example-output verification

A single Node.js check evaluated the documented outputs of the code examples that make specific numeric claims. The results matched the text:

| Example | Expected | Observed |
|---|---|---|
| `twoSumSorted([1,3,4,6,8,11,15], 14)` | `[1, 5]` | `[1, 5]` |
| `countSubarraysWithSum([1,2,3,-3,3], 3)` | `5` | `5` |
| `nextGreaterElements([73,74,75,71,69,72,76,73])` | `[74,75,76,72,72,76,-1,-1]` | same |
| `maxSlidingWindow([1,3,-1,-3,5,3,6,7], 3)` | `[3,3,5,5,6,7]` | same |
| `binarySearch([3,8,12,19,25,31,44,58,72], 31)` | `5` | `5` |
| `lowerBound([1,3,3,3,8], 3/4/9)` | `1`, `4`, `5` | `1`, `4`, `5` |
| `minShipCapacity([3,2,2,4,1,4], 3)` | `6` | `6` |
| `minCoins([1,3,4],6)`, `minCoins([2],3)`, `minCoins([1,2,5],11)` | `2`, `-1`, `3` | `2`, `-1`, `3` |
| `fibMemo(50)` | `12586269025` | `12586269025` |

This check was a temporary script outside the module. It did not exercise the browser demonstrations.

## 5. Coverage notes

The module maps to the following in-scope topics in CLRS and MIT OpenCourseWare 6.006:

| Topic | Lesson |
|---|---|
| Asymptotic notation, recurrences, amortized analysis | 1, 5 |
| Arrays, linked lists, stacks, queues, hash tables | 2, 3, 4 |
| Sorting and order statistics | 6 |
| Binary search trees, balanced trees, B-trees | 7 |
| Heaps and priority queues | 8 |
| Elementary graph algorithms, shortest paths, disjoint sets | 9 |
| Dynamic programming and greedy algorithms | 5, 10 |

The following topics are deliberately out of scope and are named in the module overview:

- maximum flow, bipartite matching, and linear programming;
- computational geometry;
- randomized and approximation algorithms;
- distributed algorithms and consensus;
- compiler and language-runtime internals;
- full coverage of every CLRS chapter or every MIT 6.006 lecture.

The module does not claim complete coverage of CLRS or MIT 6.006. Coverage is scoped to the module title and the lesson outcomes in `index.html`.

## 6. Verification commands and results

The checks that were run:

```text
PowerShell structural check over the ten lesson files
  -> doctype/closing tag, section/div/p/li balance, h2 count,
     references presence, 8 review questions, banned-word scan
  -> PASS

node --check on each extracted inline script (10 files)
  -> PASS

temporary Node.js claim check for the documented example outputs
  -> PASS; values listed in section 4
```

The checks that were not run:

- `npm run verify`, content-index generation, or the platform test suite;
- browser automation, screenshots, or manual click-through of the demonstrations;
- a link checker for external references;
- an accessibility audit of the rendered pages;
- execution of the capstone acceptance tests, because the capstone starter and test file are not included in this module.

## 7. Known limitations

- The demonstration scripts are preserved from the previous version and were parsed, not executed in a browser. Visual layout, responsive behavior, and keyboard interaction are unverified in this pass.
- External reference URLs were selected from stable documentation sources but were not fetched or checked for redirects during the rewrite.
- The practice arcade and interview-question files were not rewritten. Their content may still contain the voice and claims that this pass corrected in the lessons.
- The capstone is specified in `PROJECT.md` but has no starter implementation. The acceptance tests are therefore a contract, not a currently runnable test suite in this repository.
- Some examples use JavaScript and inherit its number and string semantics. The lessons state those limitations where they affect a claim, but they are not a substitute for language-specific documentation.
- The audit is a point-in-time review. A later edit to a lesson can invalidate a claim or a check result, so the checks should be rerun after any content change.
