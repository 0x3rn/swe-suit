/**
 * 07 — Data Structures & Algorithms: Interview Prep (Advanced, Q101–Q200)
 * Topics: Trees, BSTs, Balanced Trees, B-Trees & Tries (101–125),
 *         Heaps, Priority Queues, Top-K & Merge-K (126–145),
 *         Graphs, BFS, DFS, Topo Sort, Dijkstra, Bellman-Ford & Union-Find (146–175),
 *         Dynamic Programming, Greedy & Production System Tradeoffs (176–200)
 */

const dsaAdvanced = [
  // === TREES, BSTs, BALANCED TREES, B-TREES & TRIES (101–125) ===
  {
    id: 101,
    topic: "Binary Trees",
    question: "What distinguishes a Tree from a general Graph?",
    answer: "A Tree is a connected, acyclic undirected graph with N nodes and exactly N - 1 edges. There is a unique simple path between any two nodes, and in a rooted tree every non-root node has exactly one parent."
  },
  {
    id: 102,
    topic: "Tree Traversals",
    question: "List the visit orders of Preorder, Inorder, Postorder, and Level-Order traversals.",
    answer: "Preorder: Root -> Left -> Right. Inorder: Left -> Root -> Right. Postorder: Left -> Right -> Root. Level-Order (BFS): level by level from root downward using a FIFO queue."
  },
  {
    id: 103,
    topic: "Tree Traversals",
    question: "When should you use Postorder traversal instead of Preorder traversal?",
    answer: "Use Postorder whenever a parent's computation depends on its children's results first—such as computing subtree heights, folder disk sizes, evaluating expression trees, or safely freeing child nodes before the parent."
  },
  {
    id: 104,
    topic: "Binary Search Trees",
    question: "What is the common trap when validating whether a Binary Tree is a valid BST?",
    answer: "Only checking `node.left.val < node.val < node.right.val` is WRONG—a deep node in the left subtree could still exceed an ancestor! You must pass down valid `(minBound, maxBound)` ranges (or verify Inorder traversal is strictly increasing)."
  },
  {
    id: 105,
    topic: "Binary Search Trees",
    question: "What is the worst-case time complexity of searching an unbalanced BST, and how does it happen?",
    answer: "O(n). Inserting keys in already-sorted or reverse-sorted order produces a completely skewed chain of height n, degrading the BST into a linked list."
  },
  {
    id: 106,
    topic: "Binary Search Trees",
    question: "How do you delete a node that has TWO children from a Binary Search Tree?",
    answer: "Find its Inorder Successor (smallest node in the right subtree) or Inorder Predecessor (largest node in the left subtree), copy that replacement value into the target node, and delete the successor/predecessor (which has at most one child)."
  },
  {
    id: 107,
    topic: "Binary Trees",
    question: "How do you find the Lowest Common Ancestor (LCA) of two nodes p and q in a general Binary Tree vs. a BST?",
    answer: "In a general Binary Tree (O(n)): recurse left and right; the first node where both subtrees return non-null is the LCA. In a BST (O(h)): walk down from root—if both p and q are smaller go left, if both larger go right, otherwise the current node is the split point (LCA)."
  },
  {
    id: 108,
    topic: "Binary Trees",
    question: "What is the space complexity of BFS vs. DFS on a balanced binary tree of n nodes?",
    answer: "DFS recursion stack uses O(h) = O(log n) space (height of tree). BFS queue holds up to an entire bottom level of ~n/2 leaves, using O(n) space! On a completely skewed tree, the opposite happens: DFS uses O(n) stack while BFS uses O(1)."
  },
  {
    id: 109,
    topic: "Balanced Trees",
    question: "How do AVL Trees and Red-Black Trees compare in balance strictness and read/write trade-offs?",
    answer: "AVL Trees enforce `|height(left) - height(right)| <= 1`, yielding slightly faster lookups (shallower tree) at the cost of more rotations on writes. Red-Black Trees allow up to 2x path-length ratio, requiring fewer rotations on inserts/deletes—making them the default for general maps (`std::map`, `TreeMap`)."
  },
  {
    id: 110,
    topic: "Balanced Trees",
    question: "What is a tree rotation, and what is its time complexity?",
    answer: "A local pointer rewiring (Left or Right Rotation) that changes parent-child height relationships while strictly preserving the BST Inorder sequence. Every rotation takes O(1) time."
  },
  {
    id: 111,
    topic: "B-Trees & Databases",
    question: "Why do relational databases (PostgreSQL, MySQL InnoDB, SQLite) use B-Trees / B+ Trees instead of binary balanced trees?",
    answer: "Disks/SSDs read data in 4 KB–16 KB pages. A B+ Tree aligns each node to a full page holding hundreds of keys (fan-out B ~ 500), shrinking a 1-billion-row index to height ~3–4 (only 3–4 disk reads vs ~30 for a binary tree)."
  },
  {
    id: 112,
    topic: "B+ Trees",
    question: "What are the two architectural differences between a B-Tree and a B+ Tree?",
    answer: "1) In a B+ Tree, internal nodes hold ONLY routing keys (no row data), maximizing fan-out and keeping the tree even shallower. 2) All data/pointers reside in the leaves, which are linked in a doubly linked list for fast sequential SQL range scans."
  },
  {
    id: 113,
    topic: "B+ Trees",
    question: "Why can random UUIDv4 primary keys degrade B+ Tree insert performance compared to sequential IDs or UUIDv7?",
    answer: "Random UUIDv4 keys insert into random leaf pages across the entire index, causing frequent 50% page splits, fragmentation, and disk cache misses. Monotonically increasing keys (or time-ordered UUIDv7) append cleanly to the rightmost leaf page."
  },
  {
    id: 114,
    topic: "LSM Trees vs B+ Trees",
    question: "When do write-heavy databases (RocksDB, Cassandra, ScyllaDB) choose LSM Trees over B+ Trees?",
    answer: "LSM (Log-Structured Merge) Trees buffer writes in an in-memory sorted MemTable and flush sequentially to immutable SSTables on disk (backed by Bloom Filters), achieving far higher random write throughput than B+ Tree random page updates—at the cost of slightly higher read amplification and background compaction."
  },
  {
    id: 115,
    topic: "Tries",
    question: "What is the time complexity to insert, search, or check a prefix of length L in a Trie?",
    answer: "O(L), completely independent of the total number of words stored in the Trie."
  },
  {
    id: 116,
    topic: "Tries",
    question: "Why does every Trie node need an `isWord` (or `isEnd`) boolean flag?",
    answer: "Because one word can be a prefix of another (e.g., 'app' inside 'apple'). Without `isWord`, you could not tell whether 'app' was explicitly inserted or merely exists as a path toward 'apple'."
  },
  {
    id: 117,
    topic: "Tries & Radix Trees",
    question: "What is a Compressed Trie (Radix Tree / Patricia Trie), and where is it used in web infrastructure?",
    answer: "A Radix Tree collapses single-child chains of characters into one multi-character edge string, drastically cutting memory and pointer hops. It powers HTTP routers (Go Gin/Chi, Fastify `find-my-way`) and IP routing tables (Longest Prefix Match)."
  },
  {
    id: 118,
    topic: "Trees",
    question: "How do you compute the diameter (longest path between any two nodes) of a Binary Tree in O(n)?",
    answer: "Run a single postorder DFS returning each subtree's height. At every node, the longest path passing through that node is `leftHeight + rightHeight`; update a global `maxDiameter` while returning `1 + max(leftHeight, rightHeight)`."
  },
  {
    id: 119,
    topic: "Trees",
    question: "Can you reconstruct a unique Binary Tree from Preorder + Inorder traversals? What about Preorder + Postorder?",
    answer: "Preorder + Inorder (with unique values) uniquely reconstructs the tree because Preorder reveals the root and Inorder splits left vs. right subtrees. Preorder + Postorder alone is ambiguous unless the tree is strictly full (every node has 0 or 2 children)."
  },
  {
    id: 120,
    topic: "Trees",
    question: "What is a Segment Tree or Fenwick Tree (Binary Indexed Tree) used for?",
    answer: "When you need BOTH dynamic point/range updates AND fast range sum/min/max queries on an array, both structures handle updates and range queries in O(log n) (whereas static Prefix Sums take O(n) per update)."
  },
  {
    id: 121,
    topic: "Trees",
    question: "How does Morris Traversal traverse a Binary Tree in O(n) time and O(1) auxiliary space (no recursion or stack)?",
    answer: "It temporarily links each node's Inorder Predecessor's empty `right` pointer back to the current node (a thread) to find its way back up, then restores the pointer to `null` after visiting."
  },
  {
    id: 122,
    topic: "Trees",
    question: "How do you serialize and deserialize a Binary Tree into a string?",
    answer: "Perform Preorder DFS (or Level-Order BFS) emitting values and explicit `'#'` null markers. During deserialization, consume tokens in the exact same order to rebuild the original tree structure in O(n)."
  },
  {
    id: 123,
    topic: "Tries",
    question: "How does pairing a Trie with Backtracking optimize 'Word Search II' (finding hundreds of dictionary words on a 2D letter grid)?",
    answer: "Instead of running separate DFS searches for each dictionary word, you insert all words into one Trie and run one grid DFS—pruning immediately whenever the current grid path is no longer a valid Trie prefix."
  },
  {
    id: 124,
    topic: "Trees",
    question: "What is a Skip List, and why does Redis use a Skip List instead of a Red-Black Tree for Sorted Sets (`ZSET`)?",
    answer: "A Skip List layers probabilistic express-lane linked lists to achieve O(log n) search, insert, and delete. Redis favors it over Red-Black trees because it is simpler to implement, supports fast lock-friendly range scans (`ZRANGE`), and easily tracks element ranks."
  },
  {
    id: 125,
    topic: "BST",
    question: "How do you find the Kth smallest element in a BST efficiently?",
    answer: "Run an iterative Inorder traversal (Left -> Node -> Right) and stop immediately on the Kth visited node in O(h + K) time. If queried frequently on a dynamic BST, augment each node with its `subtreeSize` for O(log n) rank queries."
  },

  // === HEAPS, PRIORITY QUEUES, TOP-K & MERGE-K (126–145) ===
  {
    id: 126,
    topic: "Heaps",
    question: "What two properties define a Binary Min-Heap?",
    answer: "1) Structural property: it is a complete binary tree (all levels filled left-to-right). 2) Heap-order property: every parent node is less than or equal to both of its children, guaranteeing the global minimum is at the root (index 0)."
  },
  {
    id: 127,
    topic: "Heaps",
    question: "What are the 0-based array index formulas for a Binary Heap's parent, left child, and right child?",
    answer: "`parent(i) = Math.floor((i - 1) / 2)`, `left(i) = 2 * i + 1`, and `right(i) = 2 * i + 2`."
  },
  {
    id: 128,
    topic: "Heaps",
    question: "Walk through `popMin()` on a Binary Min-Heap step by step.",
    answer: "1) Save `heap[0]`. 2) Move the last array element `heap.pop()` into index 0. 3) Repeatedly swap index 0 downward (`siftDown`) with its SMALLER child until both children are >= the node or it reaches a leaf. Time: O(log n)."
  },
  {
    id: 129,
    topic: "Heaps",
    question: "Why does Floyd's bottom-up `heapify(array)` run in O(n) time instead of O(n log n)?",
    answer: "Starting from the last non-leaf node down to index 0, half the nodes are leaves needing 0 swaps, a quarter sift down at most 1 level, an eighth at most 2 levels, etc. The weighted sum converges tightly to <= n swaps = O(n)."
  },
  {
    id: 130,
    topic: "Heaps",
    question: "What is the time complexity of searching for an arbitrary value X inside a Binary Min-Heap?",
    answer: "O(n). Unlike a BST, a heap does not order left vs. right siblings—so you may have to inspect nearly all elements."
  },
  {
    id: 131,
    topic: "Top-K Pattern",
    question: "Why do you use a MIN-Heap of size K (not a Max-Heap) to find the Top-K LARGEST elements?",
    answer: "A Min-Heap of size K puts the smallest of the current Top-K at the root. Any new element smaller than the root is discarded in O(1); any larger element replaces the root in O(log K)—keeping total memory at O(K) and time at O(n log K)."
  },
  {
    id: 132,
    topic: "Two-Heap Pattern",
    question: "Explain the Two-Heap algorithm for computing a live running median on a data stream.",
    answer: "Store the lower half of numbers in a Max-Heap and the upper half in a Min-Heap, keeping `maxHeap.size` equal to `minHeap.size` or `minHeap.size + 1`. Insertion takes O(log n), and reading the median takes O(1) from the two heap roots."
  },
  {
    id: 133,
    topic: "Merge K Sorted",
    question: "How do you merge K sorted lists containing N total elements in O(N log K) time?",
    answer: "Push the head of each non-empty list into a Min-Heap of size <= K. Repeatedly pop the globally smallest node in O(log K), append it to output, and push that node's `.next` into the heap."
  },
  {
    id: 134,
    topic: "Heap Sort",
    question: "How does Heap Sort work, and why is it slower in practice than Quick Sort despite having O(n log n) worst-case time and O(1) space?",
    answer: "Heap Sort builds a Max-Heap in O(n), then repeatedly swaps index 0 with the end and calls `siftDown` (O(n log n) worst case, O(1) space, unstable). It is slower in practice than Quick Sort because jumping between `i` and `2i+1` causes far more CPU cache misses."
  },
  {
    id: 135,
    topic: "Priority Queues",
    question: "What is 'lazy deletion' in a Binary Heap (used in Dijkstra or Sliding Window Median)?",
    answer: "Because removing an arbitrary element from the middle of a heap takes O(n) to find, you record deleted/stale entries in a HashMap/distance table and simply discard them in O(log n) if they ever float to the top of the heap."
  },
  {
    id: 136,
    topic: "Priority Queues",
    question: "How do you solve 'Meeting Rooms II' (minimum number of conference rooms needed) using a Min-Heap?",
    answer: "Sort meetings by start time. Keep a Min-Heap of currently active meeting end times. For each meeting, if `minHeap.peek() <= meeting.start`, reuse that room (`pop()`), then push `meeting.end`. The final heap size is the minimum rooms needed in O(n log n)."
  },
  {
    id: 137,
    topic: "Priority Queues",
    question: "How do you solve 'K Closest Points to Origin' in O(n log K) without computing square roots?",
    answer: "Since `sqrt` is strictly increasing for non-negative numbers, compare squared distances `x^2 + y^2` directly using a Max-Heap of size K (evicting the farthest point whenever size exceeds K)."
  },
  {
    id: 138,
    topic: "Priority Queues",
    question: "Name three real-world infrastructure components powered by Priority Queues / Heaps.",
    answer: "1) Timer wheels & delayed job schedulers (next due timer at root). 2) Dijkstra / A* routing engines. 3) OS process/task schedulers and Huffman compression tree construction."
  },
  {
    id: 139,
    topic: "Heaps",
    question: "What is a d-ary Heap (e.g., 4-ary Heap), and why do some high-performance systems prefer it over a 2-ary Binary Heap?",
    answer: "A 4-ary heap gives each node 4 children, halving tree height (`log4 n`), speeding up `siftUp` (great for Dijkstra decrease-key/push-heavy workloads) and improving CPU cache-line utilization because 4 children sit adjacently in RAM."
  },
  {
    id: 140,
    topic: "Heaps",
    question: "How can you simulate a Max-Heap in languages like Python (`heapq`) that only provide a Min-Heap?",
    answer: "Negate numeric priorities (`-val`) on push and negate again on pop—or wrap custom objects with an inverted comparison wrapper."
  },
  {
    id: 141,
    topic: "Top-K Pattern",
    question: "How can you find the 'Top K Most Frequent Elements' in O(n) time—even faster than an O(n log K) Heap?",
    answer: "Count frequencies in a HashMap (O(n)), then use Bucket Sort with an array `buckets[freq]` of length `n + 1` (since max frequency <= n), and scan buckets downward from `n` to collect K items in O(n) total time."
  },
  {
    id: 142,
    topic: "Heaps",
    question: "How does a Priority Queue solve 'Task Scheduler' (cooldown n between identical tasks) or 'Reorganize String'?",
    answer: "Store character/task frequencies in a Max-Heap so you always greedily schedule the most frequent remaining task first, preventing any high-frequency task from getting stranded at the end."
  },
  {
    id: 143,
    topic: "Heaps",
    question: "What is an Indexed Priority Queue, and when is it worth the extra complexity?",
    answer: "A heap augmented with a `key -> heapIndex` map allowing true O(log n) `updatePriority(key, newVal)` and `delete(key)` in place—useful in dense-graph Dijkstra or event schedulers where stale entries would bloat memory."
  },
  {
    id: 144,
    topic: "Heaps",
    question: "In an array of n elements, which indices are guaranteed to be leaf nodes in a 0-indexed Binary Heap?",
    answer: "Every index from `Math.floor(n / 2)` through `n - 1` has no children (leaves). That is why Floyd's `heapify` starts looping downward from `Math.floor(n / 2) - 1`."
  },
  {
    id: 145,
    topic: "Heaps",
    question: "What is the time complexity of Huffman Coding using a Min-Heap for an alphabet of k distinct symbols?",
    answer: "O(k log k): push all k symbol frequencies into a Min-Heap, then repeat k - 1 times popping the two smallest trees, merging them, and pushing the combined node back."
  },

  // === GRAPHS: BFS, DFS, TOPO SORT, DIJKSTRA, BELLMAN-FORD & UNION-FIND (146–175) ===
  {
    id: 146,
    topic: "Graph Representations",
    question: "Compare Adjacency List vs. Adjacency Matrix in space and edge-lookup complexity.",
    answer: "Adjacency List uses O(V + E) space and O(deg(u)) edge check—ideal for sparse real-world graphs. Adjacency Matrix uses O(V^2) space and O(1) edge check—best only for small dense graphs."
  },
  {
    id: 147,
    topic: "BFS",
    question: "Why does BFS guarantee the shortest path in an unweighted graph while DFS does not?",
    answer: "BFS explores vertices in strictly non-decreasing order of hop distance (all distance-1 nodes, then distance-2, etc.) using a FIFO queue, so the first time it reaches `target` is guaranteed to be minimum hops."
  },
  {
    id: 148,
    topic: "BFS",
    question: "In BFS, why must you add a neighbor to `visited` WHEN ENQUEUING it rather than when dequeuing it?",
    answer: "If you wait until dequeue, multiple nodes in the current frontier can enqueue the same shared neighbor repeatedly—causing exponential duplicate queue entries on dense grids or graphs."
  },
  {
    id: 149,
    topic: "Multi-Source BFS",
    question: "What is Multi-Source BFS (e.g., 'Rotting Oranges' or 'Nearest 0 in a Matrix')?",
    answer: "Enqueue ALL starting sources simultaneously at distance 0 before running standard BFS. Every cell is visited once in O(V + E) total time, avoiding running separate BFS from every source."
  },
  {
    id: 150,
    topic: "Bidirectional BFS",
    question: "How does Bidirectional BFS speed up shortest-path search in high-branching graphs (like Word Ladder)?",
    answer: "Instead of expanding one frontier of size `b^d`, it expands simultaneously from both `start` and `target` until the frontiers meet—shrinking explored nodes from `O(b^d)` to `O(2 * b^(d/2))`."
  },
  {
    id: 151,
    topic: "DFS & Cycles",
    question: "How do you detect a cycle in an UNDIRECTED graph using DFS?",
    answer: "Pass the `parent` node along DFS. If you encounter an already-visited neighbor that is NOT the immediate `parent`, you found a back-edge forming a cycle."
  },
  {
    id: 152,
    topic: "DFS & Cycles",
    question: "Why doesn't a simple boolean `visited` set detect cycles correctly in a DIRECTED graph, and what fixes it?",
    answer: "Two different paths converging on the same already-finished node (a diamond DAG) is NOT a cycle! Directed cycle detection needs 3 states: `0 = Unvisited`, `1 = Visiting (on current recursion stack)`, `2 = Done`. A cycle exists iff you see an edge to a state-1 node."
  },
  {
    id: 153,
    topic: "Topological Sort",
    question: "What is a Topological Sort, and which graphs admit one?",
    answer: "A linear ordering of vertices where for every directed edge u -> v, u appears before v. A topological ordering exists if and only if the graph is a DAG (Directed Acyclic Graph)."
  },
  {
    id: 154,
    topic: "Topological Sort",
    question: "Walk through Kahn's BFS algorithm for Topological Sort and how it detects cycles.",
    answer: "Compute each node's in-degree, enqueue all 0-in-degree nodes, repeatedly dequeue u into output, decrement neighbors' in-degrees, and enqueue neighbors hitting 0. If `output.length < V` when the queue empties, a cycle exists. Time: O(V + E)."
  },
  {
    id: 155,
    topic: "Topological Sort",
    question: "Name three production engineering tools that rely on Topological Sort.",
    answer: "1) Package managers (npm, Cargo, pip) resolving installation/build order. 2) Build systems (Bazel, Webpack, Make, Turborepo). 3) Workflow orchestrators (Airflow, Temporal DAGs) and spreadsheet formula recalculation."
  },
  {
    id: 156,
    topic: "Dijkstra's Algorithm",
    question: "What is the time complexity of Dijkstra's Algorithm with an Adjacency List and a Binary Min-Heap?",
    answer: "O((V + E) log V), because each edge relaxation can push an updated distance into the heap in O(log V) and each heap pop takes O(log V)."
  },
  {
    id: 157,
    topic: "Dijkstra's Algorithm",
    question: "Why does Dijkstra fail when a graph has negative edge weights?",
    answer: "Dijkstra greedily assumes that once the smallest-distance node `u` is popped from the Min-Heap, its shortest path is final. A negative edge later in the graph could make a longer unvisited route end up shorter than `dist[u]`."
  },
  {
    id: 158,
    topic: "Dijkstra's Algorithm",
    question: "In lazy-heap Dijkstra, why do we write `if (d > dist[u]) continue;` immediately after popping `(d, u)`?",
    answer: "Because pushing an improved distance leaves older, larger `(oldD, u)` entries sitting in the heap. Checking `d > dist[u]` skips stale entries in O(1) so we don't re-relax all of u's outgoing edges redundantly."
  },
  {
    id: 159,
    topic: "0-1 BFS",
    question: "If every edge weight in a graph is either 0 or 1, how can you find shortest paths in O(V + E) without a Heap?",
    answer: "Use 0-1 BFS with a Deque: push 0-weight neighbor relaxations to the FRONT of the deque and 1-weight neighbor relaxations to the BACK, maintaining sorted distance order in O(1) per edge."
  },
  {
    id: 160,
    topic: "Bellman-Ford",
    question: "How does Bellman-Ford compute shortest paths with negative weights and detect negative cycles?",
    answer: "It relaxes EVERY edge across V - 1 full passes (since any simple shortest path has at most V - 1 edges). Running one extra V-th pass: if ANY edge can still be relaxed, a reachable negative-weight cycle exists. Time: O(V * E)."
  },
  {
    id: 161,
    topic: "Shortest Paths",
    question: "How does the A* (A-Star) search algorithm improve upon Dijkstra for maps and games?",
    answer: "A* prioritizes nodes by `f(n) = g(n) + h(n)` (actual distance so far + an admissible heuristic estimate to the goal, like Euclidean/Manhattan distance), guiding exploration straight toward the target instead of expanding blindly in all directions."
  },
  {
    id: 162,
    topic: "All-Pairs Shortest Path",
    question: "What does the Floyd-Warshall algorithm compute, and what is its complexity?",
    answer: "Floyd-Warshall computes shortest paths between ALL pairs of vertices `(i, j)` using 3 nested loops (`for k, for i, for j: dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])`) in O(V^3) time and O(V^2) space."
  },
  {
    id: 163,
    topic: "Union-Find (DSU)",
    question: "What two optimizations make Disjoint Set Union (Union-Find) run in nearly O(1) per operation?",
    answer: "1) Path Compression during `find(x)` (pointing visited nodes directly to the root). 2) Union by Rank or Size during `union(a, b)` (attaching the smaller/shorter tree under the larger/taller root). Together they yield O(alpha(n)) amortized time."
  },
  {
    id: 164,
    topic: "Union-Find (DSU)",
    question: "How does Union-Find detect a redundant edge (cycle) in an undirected graph?",
    answer: "Iterate through edges `(u, v)`. If `find(u) === find(v)`, u and v are already connected—so adding `(u, v)` creates a cycle! Otherwise call `union(u, v)`."
  },
  {
    id: 165,
    topic: "Minimum Spanning Tree",
    question: "Compare Kruskal's Algorithm and Prim's Algorithm for building a Minimum Spanning Tree (MST).",
    answer: "Kruskal's sorts all edges by weight (O(E log E)) and greedily adds edges that don't form a cycle using Union-Find (great for sparse graphs). Prim's grows one tree outward from a start node using a Min-Heap (O((V + E) log V), similar to Dijkstra)."
  },
  {
    id: 166,
    topic: "Graph Coloring",
    question: "How do you test whether a graph is Bipartite (2-colorable)?",
    answer: "Run BFS or DFS assigning alternating colors (0 and 1) to every component. If any edge connects two nodes of the SAME color, the graph contains an odd-length cycle and is NOT bipartite."
  },
  {
    id: 167,
    topic: "Graphs & Grids",
    question: "How is a 2D grid (like 'Number of Islands') modeled as an implicit graph?",
    answer: "Each cell `(r, c)` is a vertex and its 4 cardinal neighbors `(r+-1, c)` and `(r, c+-1)` are implicit edges—giving V = R*C and E <= 4*R*C so DFS/BFS runs in O(R * C) without allocating an adjacency list."
  },
  {
    id: 168,
    topic: "DAG Shortest Path",
    question: "How can you find shortest (or longest!) paths in a weighted DAG in linear O(V + E) time—even with negative edge weights?",
    answer: "Compute a Topological Sort of the DAG first, then relax outgoing edges of each vertex in topological order! Because all incoming paths to `u` are finalized before `u` is processed, one single pass suffices."
  },
  {
    id: 169,
    topic: "Strongly Connected Components",
    question: "What is a Strongly Connected Component (SCC) in a directed graph, and what algorithms find all SCCs in O(V + E)?",
    answer: "An SCC is a maximal subset of vertices where every vertex is reachable from every other vertex in the subset. Tarjan's Algorithm and Kosaraju's Algorithm both find all SCCs in O(V + E) time."
  },
  {
    id: 170,
    topic: "Graph Bridges",
    question: "What is a Bridge (cut-edge) in a network graph, and why do infrastructure engineers care about them?",
    answer: "A Bridge is an edge whose removal disconnects the network (a single point of failure in fiber links or service meshes). Tarjan's low-link DFS finds all bridges in O(V + E)."
  },
  {
    id: 171,
    topic: "Graphs",
    question: "What is the time complexity of cloning an arbitrary undirected graph with V vertices and E edges?",
    answer: "O(V + E) time and O(V) space using DFS or BFS paired with a `Map<OriginalNode, ClonedNode>` that both serves as the visited set and wires neighbor references."
  },
  {
    id: 172,
    topic: "Graphs",
    question: "Why should you always loop over ALL vertices `0..V-1` when launching DFS/BFS for connected components or cycle detection?",
    answer: "Because graphs can be disconnected! Starting from node 0 alone would completely miss isolated components or cycles living in unreachable subgraphs."
  },
  {
    id: 173,
    topic: "Graphs",
    question: "How does Union-Find solve 'Accounts Merge' (merging user emails sharing at least one email)?",
    answer: "Map each email to the first account index that owns it. Whenever an email appears in another account, `union()` the two account indices—then group all emails by their DSU root leader."
  },
  {
    id: 174,
    topic: "Graphs",
    question: "When modeling 'Cheapest Flights Within K Stops', why can plain Dijkstra fail if you only track `dist[city]`?",
    answer: "A cheaper path to an intermediate city might use too many stops and fail to reach the destination within K stops, whereas a slightly costlier path with fewer stops succeeds! You must include `stops` in the state or run K+1 iterations of Bellman-Ford."
  },
  {
    id: 175,
    topic: "Graphs",
    question: "What is the maximum number of edges in a simple undirected graph vs. a simple directed graph with V vertices?",
    answer: "Undirected: `V * (V - 1) / 2`. Directed (no self-loops): `V * (V - 1)`."
  },

  // === DYNAMIC PROGRAMMING, GREEDY & SYSTEM TRADEOFFS (176–200) ===
  {
    id: 176,
    topic: "Dynamic Programming",
    question: "What two properties indicate that a problem can be solved effectively with Dynamic Programming?",
    answer: "1) Overlapping Subproblems (the same smaller states are recomputed repeatedly). 2) Optimal Substructure (the global optimal answer can be constructed from optimal answers to smaller subproblems)."
  },
  {
    id: 177,
    topic: "Dynamic Programming",
    question: "Compare Top-Down Memoization and Bottom-Up Tabulation.",
    answer: "Top-Down Memoization adds a cache to natural recursion and computes only reachable states, but carries call-stack overhead. Bottom-Up Tabulation fills a table iteratively from base cases upward—avoiding stack overflow, improving cache locality, and enabling rolling space optimization."
  },
  {
    id: 178,
    topic: "Dynamic Programming",
    question: "How do you estimate the time complexity of any DP solution?",
    answer: "`Time = (Total number of unique DP states) * (Average work per state transition)`. For example, Coin Change has `amount` states and `numCoins` transitions per state -> `O(amount * numCoins)`."
  },
  {
    id: 179,
    topic: "Space Optimization",
    question: "How can you reduce space complexity in 1D DP (like House Robber) from O(n) to O(1), and in 2D DP (like LCS) from O(M * N) to O(min(M, N))?",
    answer: "Whenever `dp[i]` only reads the last 1 or 2 states (or `dp[r]` only reads row `r - 1`), discard the full table and keep only the rolling variables or a single 1D row."
  },
  {
    id: 180,
    topic: "0/1 Knapsack",
    question: "In 1D space-optimized 0/1 Knapsack, why MUST you iterate capacity `w` BACKWARDS from `W` down to `weight[i]`?",
    answer: "Iterating backwards ensures `dp[w - weight[i]]` still holds the value from the PREVIOUS item row (so item `i` is used at most ONCE). Iterating forwards reuses the freshly updated value, turning it into Unbounded Knapsack!"
  },
  {
    id: 181,
    topic: "Unbounded Knapsack / Coin Change",
    question: "In 'Coin Change II' (count unique combinations of coins summing to target), why does putting `for coin` as the OUTER loop prevent counting permutations like `1+2` and `2+1` twice?",
    answer: "Looping over coins in the outer loop forces coins to be added in a fixed canonical order (all 1s, then all 2s, etc.), counting combinations. Putting `amount` in the outer loop counts ordered permutations instead."
  },
  {
    id: 182,
    topic: "2-Sequence DP",
    question: "What is Longest Common Subsequence (LCS), and what everyday developer tool is built on it?",
    answer: "LCS finds the longest sequence of characters appearing in the same relative order in two strings in O(M * N) time. `git diff` (Myers diff algorithm) builds directly on LCS/shortest edit script to show minimal line additions and deletions."
  },
  {
    id: 183,
    topic: "2-Sequence DP",
    question: "How does Levenshtein Edit Distance compute the minimum insert/delete/replace operations between two strings?",
    answer: "If `s1[i-1] === s2[j-1]`, `dp[i][j] = dp[i-1][j-1]`; otherwise `dp[i][j] = 1 + min(dp[i-1][j] [delete], dp[i][j-1] [insert], dp[i-1][j-1] [replace])` in O(M * N) time."
  },
  {
    id: 184,
    topic: "LIS",
    question: "Compare the O(n^2) DP solution vs. the O(n log n) Patience-Sorting solution for Longest Increasing Subsequence (LIS).",
    answer: "O(n^2) DP checks all `j < i` with `nums[j] < nums[i]`. The O(n log n) method maintains a sorted `tails` array where `tails[len]` is the smallest possible tail of an increasing subsequence of length `len + 1`, updating via Binary Search on each element."
  },
  {
    id: 185,
    topic: "Greedy vs DP",
    question: "Why does Greedy work for unweighted Interval Scheduling (max non-overlapping meetings) when sorting by earliest END time, but fail when sorting by earliest start time or shortest duration?",
    answer: "Picking the meeting that finishes earliest leaves the maximum remaining timeline for all future meetings (provable by an exchange argument). Starting earliest could pick a 10-hour meeting blocking everything; shortest duration can bridge across two adjacent meetings."
  },
  {
    id: 186,
    topic: "Greedy vs DP",
    question: "When intervals have different PROFITS (Weighted Job Scheduling), why does Greedy fail and require DP + Binary Search?",
    answer: "A slightly longer job that ends later might pay 100x more than two shorter jobs. Sort by end time and compute `dp[i] = max(dp[i-1], profit[i] + dp[lastNonOverlapping(i)])`, finding `lastNonOverlapping(i)` via Binary Search in O(n log n)."
  },
  {
    id: 187,
    topic: "Greedy",
    question: "How does Greedy solve 'Jump Game' (can you reach the last index?) in O(n) time and O(1) space?",
    answer: "Track `maxReach = 0`. Scan left to right: if `i > maxReach`, you are stuck and return `false`; otherwise update `maxReach = Math.max(maxReach, i + nums[i])`."
  },
  {
    id: 188,
    topic: "Dynamic Programming",
    question: "How does 'House Robber' transition work when houses are arranged in a circle (first and last are adjacent)?",
    answer: "Since you cannot rob both house 0 and house n-1, break the circle into two standard linear House Robber subproblems: `max(robLinear(0..n-2), robLinear(1..n-1))`."
  },
  {
    id: 189,
    topic: "Dynamic Programming",
    question: "How do you solve 'Word Break' (can string `s` be segmented into dictionary words) with DP?",
    answer: "Store dictionary words in a HashSet. Let `dp[i]` be true if `s[0..i)` can be segmented (`dp[0] = true`). For each `i`, check `j < i` where `dp[j]` is true and `s.slice(j, i)` is in the set."
  },
  {
    id: 190,
    topic: "Dynamic Programming",
    question: "What is 'Partition Equal Subset Sum', and which classic DP pattern is it in disguise?",
    answer: "It is 0/1 Knapsack in disguise! If `totalSum` is odd, return false; otherwise ask whether any subset sums to `target = totalSum / 2` using a 1D boolean DP array updated backwards."
  },
  {
    id: 191,
    topic: "Dynamic Programming",
    question: "How do you reconstruct the actual chosen items or path (not just the optimal number) after filling a DP table?",
    answer: "Either store a `parentChoice[state]` array recording which transition achieved the optimum, or walk backwards from the final DP cell checking which neighbor produced the exact recorded value."
  },
  {
    id: 192,
    topic: "Dynamic Programming",
    question: "What is Bitmask DP, and when is it feasible?",
    answer: "Representing a subset of visited items/nodes as an integer bitmask `0 .. (2^n - 1)` inside the DP state (e.g., Held-Karp TSP in O(n^2 * 2^n)). It is feasible when `n <= 20`."
  },
  {
    id: 193,
    topic: "Dynamic Programming",
    question: "Why does 'Best Time to Buy and Sell Stock with Cooldown' use a Finite State Machine DP?",
    answer: "Modeling explicit states per day (`HOLD`, `SOLD_COOLDOWN`, `REST`) makes transitions crystal clear and O(1) space: `hold = max(prevHold, prevRest - price)`, `sold = prevHold + price`, `rest = max(prevRest, prevSold)`."
  },
  {
    id: 194,
    topic: "System Design & DSA",
    question: "Which data structure combination powers a real-time Leaderboard supporting `updateScore(user, score)` and `topK(k)`?",
    answer: "A HashMap (`user -> score`) paired with a Balanced BST / Skip List (like Redis `ZSET`, ordered by `(score, user)`), delivering O(log n) score updates, O(log n) rank queries, and O(K + log n) Top-K reads."
  },
  {
    id: 195,
    topic: "System Design & DSA",
    question: "Which data structure best implements an IP/User API Rate Limiter (Sliding Window Log vs. Token Bucket)?",
    answer: "Sliding Window Log stores timestamps in a Deque/Sorted Set (exact, O(requests) memory). Token Bucket stores just `(tokens, lastRefillTime)` in O(1) memory and O(1) time per request, making it the production standard at scale."
  },
  {
    id: 196,
    topic: "System Design & DSA",
    question: "What data structure powers an IDE's text editor buffer (VS Code) instead of a single flat string?",
    answer: "A Piece Table (or Rope / Gap Buffer). Inserting a character in the middle of a 10 MB flat string shifts millions of bytes (O(n)), whereas a Piece Table / Rope edits tree nodes in O(log n) with instant undo/redo."
  },
  {
    id: 197,
    topic: "Probabilistic DSA",
    question: "When would you use HyperLogLog or Count-Min Sketch instead of an exact HashMap?",
    answer: "When tracking unique visitors (`COUNT DISTINCT` -> HyperLogLog estimates cardinality of billions of items in ~12 KB RAM!) or heavy-hitter frequencies (Count-Min Sketch) at internet scale where exact HashMaps would exhaust gigabytes of RAM."
  },
  {
    id: 198,
    topic: "Engineering Tradeoffs",
    question: "When is it a mistake to choose a theoretically faster Big-O algorithm in production?",
    answer: "When `n` is guaranteed small, constant factors/allocations dominate, cache locality suffers, or maintenance complexity outweighs negligible latency gains (e.g., implementing a Fibonacci Heap instead of a cache-friendly Binary/4-ary Heap)."
  },
  {
    id: 199,
    topic: "Interview Strategy",
    question: "What is the disciplined 5-step engineering framework for solving any unfamiliar DSA problem?",
    answer: "1) Clarify constraints (`n`, negatives, duplicates, sorted?, mutability). 2) Identify the brute-force baseline and its bottleneck. 3) Map constraints to patterns (Window, Heap, BS on Answer, Graph, DP). 4) Dry-run edge cases (empty, 1 item, cycles, overflow). 5) State exact Time & Auxiliary Space complexity."
  },
  {
    id: 200,
    topic: "Synthesis",
    question: "Given constraint `n <= 100,000`, which Big-O complexities are safe, which will likely time out, and what patterns should jump to mind?",
    answer: "Safe: O(1), O(log n), O(n), O(n log n). Will time out: O(n^2) (10^10 ops) and anything exponential. Patterns that jump to mind: Two Pointers, Sliding Window, Prefix Sums, HashMap, Sorting + Binary Search, Heaps, Linear Graph BFS/DFS/Union-Find, or 1D DP."
  }
];

module.exports = dsaAdvanced;
