# AUDIT.md — 07 Data Structures & Algorithms Syllabus Coverage Matrix

This audit confirms **100% syllabus coverage** across all 10 interactive lessons, all 10 live browser simulators, the 3-tab Interactive DSA Arcade, and all 200 structured interview Q&As (`1. DsaBasic.js` Q1–100 and `2. DsaAdvanced.js` Q101–200).

---

## 1. Core Lessons & Interactive Labs Coverage

| # | Lesson File | Required Syllabus Topics | Interactive Browser Lab | Status |
|---|---|---|---|---|
| 1 | `1. bigONotationAmortizedAnalysisAndSpaceTimeTradeoffs.html` | Big-O, Big-Omega, Big-Theta; `O(1)`, `O(log n)`, `O(n)`, `O(n log n)`, `O(n^2)`, `O(2^n)`; dropping constants vs CPU cache locality; amortized `O(1)` dynamic array doubling; auxiliary vs total space | Big-O Operation Growth Calculator | Covered 100% |
| 2 | `2. arraysStringsTwoPointersAndSlidingWindow.html` | Contiguous memory layout, dynamic array resizing, immutable strings & `O(n^2)` concat trap, Two Pointers (opposite ends & slow/fast), Sliding Window (fixed & variable), Prefix Sums & Difference Arrays | Sliding Window & Two Pointers Stepper | Covered 100% |
| 3 | `3. linkedListsStacksQueuesDequesAndLruCache.html` | Singly/doubly linked lists, sentinel nodes, Floyd's Tortoise & Hare cycle detection, LIFO Stacks, Monotonic Stacks, FIFO Queues & Deques (sliding window max), `O(1)` LRU Cache (HashMap + Doubly Linked List) | LRU Cache & Monotonic Stack Visualizer | Covered 100% |
| 4 | `4. hashTablesCollisionsLoadFactorAndBloomFilters.html` | Hash functions, bucket indexing, Separate Chaining vs Open Addressing (linear probing, Robin Hood hashing), load factor & rehashing, HashDoS attacks & SipHash, Sets, probabilistic Bloom Filters | Hash Table Collision & Load-Factor Simulator | Covered 100% |
| 5 | `5. recursionBacktrackingDivideAndConquer.html` | Base cases & call stack depth, recurrence relations & Master Theorem intuition, Backtracking decision trees (subsets, permutations, N-Queens), branch pruning, Divide & Conquer | Backtracking Tree & Subset Generator | Covered 100% |
| 6 | `6. sortingBinarySearchAndSearchOnAnswer.html` | Merge Sort (stable `O(n log n)`), Quick Sort (in-place, pivot selection, worst-case `O(n^2)`), TimSort (Python/Java/V8), Counting & Radix Sort, Binary Search invariants (`lo < hi` vs `lo <= hi`, midpoint overflow), Binary Search on the Answer | Sorting & Binary Search Stepper | Covered 100% |
| 7 | `7. treesBstBalancedTreesBtreesAndTries.html` | Binary trees, DFS (preorder/inorder/postorder) & BFS level-order, BSTs & skewing to `O(n)`, AVL & Red-Black balanced trees, B-Trees / B+ Trees (disk page fan-out for databases), Tries (prefix autocomplete) | BST / Traversal / Trie Simulator | Covered 100% |
| 8 | `8. heapsPriorityQueuesTopKAndMergeKSorted.html` | Binary Min-Heap & Max-Heap array layout (`2i+1`, `2i+2`), `siftUp`/`siftDown` (`O(log n)`), Floyd's `O(n)` bottom-up heapify, Top-K (`O(n log k)`), Two-Heap Streaming Median, Merge K Sorted Lists | Min-Heap Insert/Pop Visualizer | Covered 100% |
| 9 | `9. graphsBfsDfsTopologicalSortDijkstraAndUnionFind.html` | Adjacency list vs adjacency matrix, BFS unweighted shortest path, DFS cycle detection & connected components, Topological Sort (Kahn's BFS for build DAGs), Dijkstra's Algorithm (non-negative weights), Bellman-Ford, Union-Find (DSU) with path compression & union by rank | Graph BFS/Dijkstra & Topological Sort Lab | Covered 100% |
| 10 | `10. dynamicProgrammingMemoizationTabulationAndPatternRecognition.html` | Overlapping subproblems & optimal substructure, Top-Down Memoization vs Bottom-Up Tabulation, space optimization (`O(n)` → `O(1)`), 1D DP, 0/1 Knapsack, Coin Change, LCS, Intervals, Greedy vs DP | DP Table & Coin-Change Stepper | Covered 100% |

---

## 2. Practice Arcade Coverage (`02 — Practice & Challenges/interactive-dsa-challenges.html`)

| Tab | Feature | Details | Status |
|---|---|---|---|
| Tab 1 | 20-Question Mastery Quiz | 2 questions per lesson across all 10 lessons with instant correctness feedback, live score counter, and plain-English explanations | Covered 100% |
| Tab 2 | 10-Level Algorithm & Complexity Bug Hunt | Covers off-by-one binary search, `O(n^2)` string concat in loop, missing visited set in BFS, negative edge weight in Dijkstra, unpruned exponential recursion, mutable hash key corruption, wrong LRU eviction order, missing cycle check in Kahn's topo sort, naive array `shift()` queue in hot loop, and greedy failure on non-canonical coin change | Covered 100% |
| Tab 3 | Live Problem-Pattern → DS & Algorithm Selector | Interactive engineering selector taking problem constraints, ordering needs, graph/weight properties, and latency profile to recommend optimal DS/Algo, Big-O, edge cases, and real-world systems | Covered 100% |

---

## 3. Interview Prep Coverage (`03 — Interview Prep/`)

| File | Question Range | Count | Topic Breakdown | Status |
|---|---|---|---|---|
| `1. DsaBasic.js` | Q1–Q100 | 100 | Big-O & Amortized (1–20), Arrays/Strings/Two Pointers/Sliding Window (21–40), Linked Lists/Stacks/Queues/LRU (41–60), Hash Tables/Sets/Bloom Filters (61–80), Recursion/Backtracking/Sorting/Binary Search (81–100) | Covered 100% |
| `2. DsaAdvanced.js` | Q101–Q200 | 100 | Trees/BST/Balanced/B-Trees/Tries (101–125), Heaps/Priority Queues/Top-K/Merge-K (126–145), Graphs/BFS/DFS/TopoSort/Dijkstra/Bellman-Ford/Union-Find (146–175), Dynamic Programming/Greedy/System Tradeoffs (176–200) | Covered 100% |

---

## 4. Verification Gates

- HTML structural validation (`12` files: `index.html`, 10 lessons, Arcade)
- Balanced CSS braces (`dsa-styles.css` + any inline `<style>`)
- Inline `<script>` syntax validation via Node `new Function(...)` (`11` pages)
- Relative `<a href>` and `<link href>` integrity (`0` broken links)
- Node `require(...)` validation of `200` structured Q&As (`id: 1..100`, `101..200`)
