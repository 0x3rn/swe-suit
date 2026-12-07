# 07 — Data Structures & Algorithms

This module is a self-contained set of ten lessons, ten in-page demonstrations, a practice page, and two interview-question data files. It is written for readers who can write functions and loops but have not studied algorithms formally. Every technical term is defined on first use, and each lesson ends with references and review questions.

The lessons are static HTML, CSS, and JavaScript. They open directly in a browser without a build step or a server. External reference links require an internet connection; the demonstrations themselves do not send data anywhere.

## Prerequisites

- Variables, functions, loops, conditionals, and arrays in at least one language.
- Basic JavaScript syntax, because most examples use JavaScript. The concepts also apply to Python, Java, Go, C++, and Rust.
- No prior algorithms or discrete-mathematics course. The notation is introduced in Lesson 1 and reused with reminders.

## Module contents

| Path | Contents |
|---|---|
| [`index.html`](./index.html) | Module overview, scope, prerequisites, learning outcomes, lesson table, study path, and project brief. |
| [`01 — Core Lessons/`](./01%20%E2%80%94%20Core%20Lessons/) | Ten numbered lessons. Each has numbered sections, a demonstration, failure modes, references, and 8 review questions. |
| [`02 — Practice & Challenges/interactive-dsa-challenges.html`](./02%20%E2%80%94%20Practice%20%26%20Challenges/interactive-dsa-challenges.html) | 20-question quiz, 10-level bug hunt, and a problem-pattern selector. |
| [`03 — Interview Prep/1. DsaBasic.js`](./03%20%E2%80%94%20Interview%20Prep/1.%20DsaBasic.js) | 100 structured questions, ids 1–100. |
| [`03 — Interview Prep/2. DsaAdvanced.js`](./03%20%E2%80%94%20Interview%20Prep/2.%20DsaAdvanced.js) | 100 structured questions, ids 101–200. |
| [`PROJECT.md`](./PROJECT.md) | Capstone brief, constraints, acceptance criteria, and rubric. |
| [`AUDIT.md`](./AUDIT.md) | Coverage scope, claim corrections, structural checks, and known limitations. |

## Lesson sequence

1. Big-O notation, amortized analysis, and space–time tradeoffs.
2. Arrays, strings, two pointers, and sliding windows.
3. Linked lists, stacks, queues, deques, and LRU caches.
4. Hash tables, collisions, load factors, and Bloom filters.
5. Recursion, backtracking, and divide and conquer.
6. Sorting, binary search, and search on the answer.
7. Trees, binary search trees, balanced trees, B-trees, and tries.
8. Heaps, priority queues, top-k, and merging sorted inputs.
9. Graphs, BFS, DFS, topological sort, Dijkstra, and union-find.
10. Dynamic programming: memoization, tabulation, and pattern recognition.

The lessons are designed to be read in order because later lessons assume earlier vocabulary. Each lesson states its assumptions in the Scope paragraph.

## How to study

1. Open [`index.html`](./index.html) in a current browser.
2. Read a lesson, then run its demonstration with small inputs, a boundary input, and an invalid input.
3. Answer the review questions without reopening the lesson. The questions are recall, code-reading, boundary, and failure-mode questions.
4. After Lesson 10, use the practice arcade for retrieval practice.
5. Build the project described in [`PROJECT.md`](./PROJECT.md). The project is where the structures are combined; reading alone is not enough.

The in-page demonstrations are deliberately small. They show a trace for one input; they do not prove the algorithm correct. The review questions and the project are where the reader has to reproduce the reasoning.

## Scope and non-goals

The module covers the structures and algorithms that appear most often in web backends, databases, caches, build tools, and routing systems. It does not cover:

- maximum flow, matching, linear programming, or computational geometry;
- randomized algorithms and approximation algorithms;
- distributed algorithms and consensus;
- compiler construction or language-runtime internals;
- the full contents of CLRS or every topic in MIT 6.006.

The coverage notes in [`AUDIT.md`](./AUDIT.md) map the lessons to the CLRS and MIT 6.006 topics that are in scope and name the deferred topics. The module does not claim complete coverage of either source.

## Coverage reference

The scope was aligned at the topic level with the following sources:

- Cormen, Leiserson, Rivest, and Stein, *Introduction to Algorithms*, 4th edition (MIT Press, 2022): <https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/>.
- MIT OpenCourseWare 6.006, *Introduction to Algorithms*, Spring 2020: <https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/>.
- MDN Web Docs, JavaScript reference: <https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference>.

| Topic | Lessons |
|---|---|
| Asymptotic notation, recurrences, amortized analysis | 1, 5 |
| Arrays, linked lists, stacks, queues, hash tables | 2, 3, 4 |
| Sorting and order statistics | 6 |
| Binary search trees, balanced trees, B-trees | 7 |
| Heaps and priority queues | 8 |
| Graph traversal, shortest paths, disjoint sets | 9 |
| Dynamic programming and greedy algorithms | 5, 10 |

The alignment is at the level of topics, not page-by-page reproduction. The exact scope and the deferred topics are listed in [`AUDIT.md`](./AUDIT.md#5-coverage-notes). The sources are living documents or editions that may change; the lesson claims should be rechecked against the current edition when a lesson is revised.

## Verification

After the rewrite, one structural and voice check was run over the ten lesson files. It checked:

- one `<!DOCTYPE html>` and one closing `</html>` per lesson;
- balanced `<section>`, `<div>`, `<p>`, and `<li>` counts;
- the presence of numbered `<h2>` sections, a lab panel, a References section, and 8 review questions;
- banned marketing terms and exclamation marks in prose.

No platform build, content-index regeneration, content test suite, browser automation, or link sweep was run. The demonstrations are preserved from the previous version; their scripts were reviewed and parsed, but their rendered layout and behavior were not exercised in a browser during this rewrite. This limitation is recorded in [`AUDIT.md`](./AUDIT.md).

The claim checks focused on the items most likely to be oversimplified:

- Big-O is a bound, not a synonym for worst case.
- Amortized cost is a sequence average, not a per-operation worst case.
- Hash-table `O(1)` is average case under stated assumptions.
- Dijkstra requires non-negative edge weights.
- Binary-search templates and midpoint overflow.
- Quicksort's worst case and stack space.
- String concatenation is conceptually quadratic but engine-dependent.
- Naive Fibonacci is `Θ(φⁿ)`, not tightly `Θ(2ⁿ)`.
- Greedy coin change fails for non-canonical denominations.

## Known limitations

- Examples use JavaScript, so some details are language-specific. Where behavior differs in Python, Java, C++, or Rust, the lesson says so.
- The demonstrations use small fixed inputs and simplified hash functions. They are teaching aids, not production implementations.
- The interview-question files were not rewritten in this pass. They are separate data files and remain part of the module.
- The capstone is specified but no starter implementation is included in this module. The brief defines the contract and the acceptance criteria.
