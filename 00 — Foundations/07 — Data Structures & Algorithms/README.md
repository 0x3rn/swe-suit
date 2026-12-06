# 07 — Data Structures & Algorithms

A 100% offline, plain-English engineering hub for mastering **Data Structures, Algorithms, Complexity Analysis, and Production Pattern Recognition**—built with zero external dependencies, 10 interactive browser labs, a 3-tab Practice Arcade, and 200 structured interview Q&As.

---

## How to Study This Module Locally

1. **Open the Hub Dashboard:** Double-click [`index.html`](./index.html) in any modern browser (Chrome, Edge, Firefox, Safari). No web server, npm install, or internet connection is required.
2. **Work Through Lessons 1–10 in Order:** Each lesson builds directly on the previous mental models—moving from Big-O and contiguous arrays up to B+ Trees, Priority Queues, Graphs, and Dynamic Programming. Experiment with the embedded interactive simulator at the bottom of every lesson.
3. **Test Yourself in the DSA Arcade:** Open [`02 — Practice & Challenges/interactive-dsa-challenges.html`](./02%20%E2%80%94%20Practice%20%26%20Challenges/interactive-dsa-challenges.html) for:
   - **Tab 1:** 20-Question Mastery Quiz with instant scoring and plain-English rationales.
   - **Tab 2:** 10-Level Algorithm & Complexity Bug Hunt covering real production traps (off-by-one binary search, quadratic string concatenation, missing BFS visited set, negative weights in Dijkstra, etc.).
   - **Tab 3:** Live Problem-Pattern → Data Structure & Algorithm Selector.
4. **Drill the 200 Interview Q&As:** Both files in `03 — Interview Prep/` export clean JavaScript arrays (`module.exports`) that you can read directly or query with Node.js:

```powershell
node -e "const basic = require('./03 — Interview Prep/1. DsaBasic.js'); console.log(basic.length, basic[0]);"
node -e "const adv = require('./03 — Interview Prep/2. DsaAdvanced.js'); console.log(adv.length, adv[0]);"
```

---

## Recommended Learning Path

| Step | Deliverable | Focus & Interactive Lab |
|---|---|---|
| 1 | `01 — Core Lessons/1. bigONotationAmortizedAnalysisAndSpaceTimeTradeoffs.html` | Big-O/Omega/Theta, growth rates, CPU cache locality, amortized O(1), space-time tradeoffs + **Big-O Operation Growth Calculator** |
| 2 | `01 — Core Lessons/2. arraysStringsTwoPointersAndSlidingWindow.html` | Contiguous memory, dynamic resizing, Two Pointers, Sliding Window, Prefix Sums & Difference Arrays + **Sliding Window & Two Pointers Stepper** |
| 3 | `01 — Core Lessons/3. linkedListsStacksQueuesDequesAndLruCache.html` | Linked lists, Floyd's cycle detection, Monotonic Stacks, Deques, O(1) LRU Cache + **LRU Cache & Monotonic Stack Visualizer** |
| 4 | `01 — Core Lessons/4. hashTablesCollisionsLoadFactorAndBloomFilters.html` | Hash functions, chaining vs open addressing, load factor, rehashing, HashDoS, Sets, Bloom Filters + **Hash Table Collision & Load-Factor Simulator** |
| 5 | `01 — Core Lessons/5. recursionBacktrackingDivideAndConquer.html` | Base cases, recurrences, Master Theorem intuition, backtracking decision trees & pruning, D&C + **Backtracking Tree & Subset Generator** |
| 6 | `01 — Core Lessons/6. sortingBinarySearchAndSearchOnAnswer.html` | Merge Sort, Quick Sort, TimSort, Counting/Radix Sort, Binary Search invariants, Search on Answer + **Sorting & Binary Search Stepper** |
| 7 | `01 — Core Lessons/7. treesBstBalancedTreesBtreesAndTries.html` | Binary trees, DFS/BFS, BSTs, AVL/Red-Black trees, B-Trees / B+ Trees for disk pages, Tries + **BST / Traversal / Trie Simulator** |
| 8 | `01 — Core Lessons/8. heapsPriorityQueuesTopKAndMergeKSorted.html` | Min/Max Heaps (`2i+1`, `2i+2`), siftUp/siftDown, Floyd's O(n) heapify, Top-K, Two-Heap Median, Merge K Sorted + **Min-Heap Insert/Pop Visualizer** |
| 9 | `01 — Core Lessons/9. graphsBfsDfsTopologicalSortDijkstraAndUnionFind.html` | Adjacency list/matrix, BFS, DFS, Kahn's Topological Sort, Dijkstra, Bellman-Ford, Union-Find + **Graph BFS/Dijkstra & Topological Sort Lab** |
| 10 | `01 — Core Lessons/10. dynamicProgrammingMemoizationTabulationAndPatternRecognition.html` | Overlapping subproblems, optimal substructure, memoization vs tabulation, space optimization, classic DP patterns + **DP Table & Coin-Change Stepper** |
| 11 | `02 — Practice & Challenges/interactive-dsa-challenges.html` | 20-Q Mastery Quiz, 10-Level Bug Hunt, Live Problem-Pattern → DS/Algo Selector |
| 12 | `03 — Interview Prep/1. DsaBasic.js` & `2. DsaAdvanced.js` | 200 structured interview Q&As (`id: 1..200`) |

---

## Engineering Philosophy

Every lesson answers **why** real production software chooses a structure—not just how to pass a whiteboard test:
- Why `O(n)` scanning a contiguous array can beat `O(1)` pointer-chasing in a linked list due to **L1/L2 CPU cache lines**.
- Why PostgreSQL, MySQL InnoDB, and SQLite use **B+ Trees** instead of Red-Black trees on disk.
- Why Python, Java, and V8 use **TimSort** instead of textbook Quick Sort.
- Why **Bloom Filters** sit in front of RocksDB / Cassandra SSTables to skip useless disk seeks.
- Why **Kahn's Topological Sort** powers npm, Webpack, Bazel, and database migration runners.
