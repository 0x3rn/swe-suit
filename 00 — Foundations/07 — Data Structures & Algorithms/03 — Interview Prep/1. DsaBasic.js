/**
 * 07 — Data Structures & Algorithms: Interview Prep (Basic, Q1–Q100)
 * Topics: Big-O, Amortized & Space-Time (1–20),
 *         Arrays, Strings, Two Pointers & Sliding Window (21–40),
 *         Linked Lists, Stacks, Queues, Deques & LRU Cache (41–60),
 *         Hash Tables, Collisions, Load Factor & Bloom Filters (61–80),
 *         Recursion, Backtracking, Sorting & Binary Search (81–100)
 */

const dsaBasic = [
  // === BIG-O, AMORTIZED ANALYSIS & SPACE-TIME TRADEOFFS (1–20) ===
  {
    id: 1,
    topic: "Big-O Notation",
    question: "What does Big-O notation measure, and why do engineers use it instead of just timing code in milliseconds?",
    answer: "Big-O describes the asymptotic upper bound on how an algorithm's operations or memory grow as input size n increases. Unlike millisecond benchmarks—which vary by CPU, OS load, and language runtime—Big-O predicts whether an algorithm will survive a 100x or 10,000x growth in traffic."
  },
  {
    id: 2,
    topic: "Big-O Notation",
    question: "What is the exact difference between Big-O, Big-Omega, and Big-Theta?",
    answer: "Big-O (O) is an asymptotic upper bound ('at most'), Big-Omega is a lower bound ('at least'), and Big-Theta is a tight bound where the upper and lower bounds match (e.g., Merge Sort is Theta(n log n) in all cases)."
  },
  {
    id: 3,
    topic: "Big-O Notation",
    question: "Does Big-O always mean 'worst-case runtime'?",
    answer: "No. Big-O only means 'upper bound.' You can express a Big-O bound for best case, average case, or worst case—for example, Quick Sort has O(n log n) average-case time and O(n^2) worst-case time."
  },
  {
    id: 4,
    topic: "Complexity Hierarchy",
    question: "Order these growth classes from fastest to slowest as n approaches infinity: O(n log n), O(1), O(2^n), O(log n), O(n^2), O(n), O(n!).",
    answer: "O(1) < O(log n) < O(n) < O(n log n) < O(n^2) < O(2^n) < O(n!)."
  },
  {
    id: 5,
    topic: "Big-O Simplification",
    question: "What is the time complexity of two sequential loops—one iterating over array A (size n) and another iterating over array B (size m)?",
    answer: "O(n + m). You add complexities for sequential steps and keep independent input variables separate instead of collapsing them into O(n)."
  },
  {
    id: 6,
    topic: "Big-O Simplification",
    question: "What is the time complexity of nested loops where the outer loop scans array A (size n) and the inner loop scans array B (size m)?",
    answer: "O(n * m). Nested independent loops multiply their iteration counts."
  },
  {
    id: 7,
    topic: "Big-O Simplification",
    question: "What is the time complexity of `for (i = 0; i < n; i++) for (j = i + 1; j < n; j++)`?",
    answer: "O(n^2). Even though the inner loop shrinks each iteration, the total iterations equal n(n - 1)/2 = (n^2 - n)/2, which simplifies to O(n^2) after dropping constants and lower-order terms."
  },
  {
    id: 8,
    topic: "Big-O Simplification",
    question: "What is the time complexity of a loop that multiplies its index by 2 each step (`for (i = 1; i < n; i *= 2)`)?",
    answer: "O(log n). Doubling i each iteration reaches n in log2(n) steps."
  },
  {
    id: 9,
    topic: "Big-O & Hardware",
    question: "Why can an O(n) scan over a contiguous array outperform an O(log n) or O(1)-hop pointer-based structure on small-to-medium n?",
    answer: "Modern CPUs load 64-byte cache lines into L1 cache (~1 ns) and automatically prefetch sequential array addresses. Pointer-chasing structures like linked lists or binary trees jump to random heap addresses, incurring ~100 ns main-RAM cache misses."
  },
  {
    id: 10,
    topic: "Amortized Analysis",
    question: "What does 'amortized O(1)' mean in plain English?",
    answer: "It means that although an occasional operation is expensive (like O(n)), those expensive events happen so rarely that the average cost per operation across any sequence of m operations is guaranteed to be O(1)."
  },
  {
    id: 11,
    topic: "Amortized Analysis",
    question: "Why is appending to a dynamic array that doubles its capacity amortized O(1)?",
    answer: "To append n elements starting from capacity 1, resize copies happen at sizes 1, 2, 4, 8, ..., n/2. That geometric series sums to less than n total copies, plus n direct writes—strictly fewer than 2n total operations, or < 2 ops per push."
  },
  {
    id: 12,
    topic: "Amortized Analysis",
    question: "What happens to the amortized cost of dynamic array push() if you grow capacity by a fixed constant (+100 slots) instead of multiplying by 2x?",
    answer: "It degrades to O(n) amortized per push (O(n^2) total for n pushes), because you trigger n/100 resizes copying 100 + 200 + 300 + ... + n elements."
  },
  {
    id: 13,
    topic: "Amortized Analysis",
    question: "What is the difference between amortized complexity and average-case complexity?",
    answer: "Average-case complexity assumes a probability distribution over random inputs (and can fail on adversarial inputs). Amortized complexity is a deterministic worst-case guarantee over a sequence of operations, with zero probability assumptions."
  },
  {
    id: 14,
    topic: "Space Complexity",
    question: "What is the difference between Auxiliary Space Complexity and Total Space Complexity?",
    answer: "Total space includes the input data itself plus extra memory allocated by the algorithm. Auxiliary space counts ONLY the extra memory allocated (temporary buffers, hash maps, and recursion call-stack frames)."
  },
  {
    id: 15,
    topic: "Space Complexity",
    question: "What does 'in-place algorithm' mean, and how much auxiliary space does it typically use?",
    answer: "An in-place algorithm transforms the input directly without allocating a full copy, typically using O(1) auxiliary space (or O(log n) stack space in the case of in-place Quick Sort)."
  },
  {
    id: 16,
    topic: "Space Complexity",
    question: "Why can a recursive function that allocates zero arrays still consume O(n) auxiliary space?",
    answer: "Each active recursive invocation pushes a stack frame (parameters, local variables, return address) onto the call stack. A recursion depth of n consumes O(n) stack space."
  },
  {
    id: 17,
    topic: "Space-Time Tradeoffs",
    question: "Give three real-world examples of trading extra space for faster time.",
    answer: "1) Using a HashMap to solve Two-Sum in O(n) time / O(n) space instead of O(n^2) time / O(1) space. 2) Storing B+ Tree database indexes on disk to turn O(n) table scans into O(log n) lookups. 3) Memoizing DP states to drop O(2^n) recursion to O(n)."
  },
  {
    id: 18,
    topic: "Complexity Estimation",
    question: "Roughly how many simple operations per second can one modern CPU core perform, and why is this rule useful?",
    answer: "Roughly 10^8 simple ops/sec in compiled languages (C++/Rust/Go) and ~10^7 ops/sec in interpreted/JIT loops (JS/Python). It lets you instantly check if an O(n^2) solution on n = 100,000 (10^10 ops = ~100 seconds) will blow your API latency SLA."
  },
  {
    id: 19,
    topic: "Logarithms in CS",
    question: "Why do we drop the base of a logarithm inside Big-O notation (writing O(log n) instead of O(log2 n) or O(log10 n))?",
    answer: "By the change-of-base formula, log_a(n) = log_b(n) / log_b(a). Changing bases only multiplies by a constant factor 1 / log_b(a), and Big-O drops constant multipliers."
  },
  {
    id: 20,
    topic: "Space-Time Tradeoffs",
    question: "When is it better to shrink capacity of a dynamic array at 25% load (1/4 full) instead of 50% load (1/2 full)?",
    answer: "Shrinking at 50% causes thrashing: alternating push() and pop() at the boundary triggers an O(n) copy on EVERY single operation! Shrinking by half only when load drops to 25% preserves amortized O(1) for mixed pushes and pops."
  },

  // === ARRAYS, STRINGS, TWO POINTERS & SLIDING WINDOW (21–40) ===
  {
    id: 21,
    topic: "Arrays",
    question: "How does an array achieve O(1) random access to index i?",
    answer: "Because elements occupy contiguous memory slots of equal byte size, the CPU computes address(arr[i]) = base_address + i * element_size in a single arithmetic step."
  },
  {
    id: 22,
    topic: "Arrays",
    question: "Why is inserting or deleting at index 0 of a dynamic array O(n)?",
    answer: "To preserve contiguous memory without gaps, every remaining element must be shifted one slot right (on insert) or one slot left (on delete), touching all n elements."
  },
  {
    id: 23,
    topic: "Strings",
    question: "Why is concatenating strings with `s += part` inside a loop often O(n^2), and how do you fix it?",
    answer: "Strings are immutable in JS, Python, Java, Go, and C#, so repeated concatenation copies all previously accumulated characters every iteration (1 + 2 + ... + n = O(n^2)). Fix it by appending to a list/buffer and joining once at the end (`arr.join('')` / `StringBuilder`) in O(n)."
  },
  {
    id: 24,
    topic: "Two Pointers",
    question: "What are the two main flavors of the Two Pointers pattern?",
    answer: "1) Opposite-End (Converging) pointers starting at 0 and n-1 (e.g., sorted Two-Sum, palindrome check, Container With Most Water). 2) Slow & Fast same-direction pointers starting at 0 (e.g., in-place deduplication, moving zeroes, array partitioning)."
  },
  {
    id: 25,
    topic: "Two Pointers",
    question: "In 'Container With Most Water', why do we always move the pointer at the shorter vertical line inward?",
    answer: "The water area is width * min(height[l], height[r]). Moving inward always shrinks width, and moving the taller wall can never increase min(height[l], height[r]). Only moving the shorter wall has a chance of finding a taller wall that beats the current area."
  },
  {
    id: 26,
    topic: "Two Pointers",
    question: "How does the Two Pointers technique solve 3Sum in O(n^2) instead of O(n^3)?",
    answer: "Sort the array in O(n log n), fix one index i in an outer loop, and run opposite-end Two Pointers (l = i + 1, r = n - 1) to find pairs summing to -nums[i] in O(n) per i—skipping adjacent duplicates to avoid repeated triplets."
  },
  {
    id: 27,
    topic: "Sliding Window",
    question: "How do you recognize a Sliding Window problem immediately?",
    answer: "The prompt asks for an optimal (longest, shortest, max sum, count) CONTIGUOUS subarray or substring satisfying a condition that changes predictably as you add on the right or remove on the left."
  },
  {
    id: 28,
    topic: "Sliding Window",
    question: "Explain why a variable-size Sliding Window with a `while` loop nested inside a `for` loop still runs in O(n) time, not O(n^2).",
    answer: "Because the `left` pointer only moves forward and never resets. Across the entire execution, `right` advances n times and `left` advances at most n times—at most 2n pointer moves total = O(n)."
  },
  {
    id: 29,
    topic: "Sliding Window",
    question: "How do you solve 'Longest Substring Without Repeating Characters' in O(n)?",
    answer: "Maintain a sliding window [left..right] and a HashMap recording the last seen index of each character. When s[right] was seen inside the current window (>= left), jump `left = lastSeen[ch] + 1`, update `lastSeen[ch] = right`, and track max(right - left + 1)."
  },
  {
    id: 30,
    topic: "Sliding Window",
    question: "When does a variable Sliding Window fail for subarray sum problems?",
    answer: "When the array contains negative numbers. Removing a negative element from the left increases the sum rather than decreasing it, breaking the monotonicity required to know when to shrink the window."
  },
  {
    id: 31,
    topic: "Prefix Sums",
    question: "What is a Prefix Sum array and how do you compute the sum of range [L, R] inclusive?",
    answer: "Define pref[0] = 0 and pref[i + 1] = pref[i] + arr[i]. Then the sum of arr[L..R] is pref[R + 1] - pref[L] in O(1) time."
  },
  {
    id: 32,
    topic: "Prefix Sums",
    question: "How do you count the number of subarrays whose sum equals K when the array includes negative numbers?",
    answer: "Keep a running prefix sum `curr` and a HashMap `counts` initialized to `{0: 1}`. At each element, add `counts.get(curr - K) || 0` to the answer (because `curr - prev = K` means the subarray in between sums to K), then increment `counts[curr]`."
  },
  {
    id: 33,
    topic: "Difference Arrays",
    question: "What is a Difference Array and what problem does it solve in O(1) per update?",
    answer: "A Difference Array stores adjacent deltas so adding +val to every element in range [L, R] takes just two O(1) writes: `diff[L] += val` and `diff[R + 1] -= val`. Taking one O(n) prefix sum at the end reconstructs the final array."
  },
  {
    id: 34,
    topic: "Arrays & Kadane's Algorithm",
    question: "How does Kadane's Algorithm find the maximum-sum contiguous subarray in O(n) time and O(1) space?",
    answer: "At each element x, decide whether extending the previous subarray (`currSum + x`) beats starting fresh at `x`: `currSum = Math.max(x, currSum + x)`, and track `best = Math.max(best, currSum)`."
  },
  {
    id: 35,
    topic: "Strings",
    question: "How can you check if two lowercase ASCII strings are anagrams in O(n) time and O(1) auxiliary space?",
    answer: "Verify equal length, then use a fixed 26-element integer frequency array: increment counts for string A, decrement for string B, and confirm all 26 entries end at 0."
  },
  {
    id: 36,
    topic: "Arrays",
    question: "How do you rotate an array right by k steps in-place using O(n) time and O(1) space?",
    answer: "Normalize k = k % n, then apply three reversals: 1) reverse the entire array [0..n-1], 2) reverse the first k elements [0..k-1], 3) reverse the remaining elements [k..n-1]."
  },
  {
    id: 37,
    topic: "Arrays",
    question: "What is the Dutch National Flag (3-way partitioning) algorithm?",
    answer: "Using three pointers (low, mid, high), it partitions an array of three values (e.g., 0, 1, 2 or < pivot, == pivot, > pivot) in a single O(n) pass with O(1) space—also used to make Quick Sort fast when arrays contain many duplicate values."
  },
  {
    id: 38,
    topic: "Prefix Products",
    question: "How do you compute 'Product of Array Except Self' in O(n) time without using division?",
    answer: "Make a left-to-right pass storing the product of all elements strictly before index i into `out[i]`, then make a right-to-left pass multiplying `out[i]` by a running suffix product of all elements strictly after index i."
  },
  {
    id: 39,
    topic: "Strings",
    question: "What is the difference between a substring and a subsequence?",
    answer: "A substring must be contiguous characters in the original string ('bcd' in 'abcde'). A subsequence preserves relative order but may skip characters ('ace' in 'abcde')."
  },
  {
    id: 40,
    topic: "2D Arrays & Cache",
    question: "In row-major languages (C, C++, Rust, Java, JS, Python/NumPy), why is iterating a 2D matrix row-by-row dramatically faster than column-by-column?",
    answer: "Row-major layout stores elements of the same row contiguously in RAM. Row-by-row access hits the CPU L1 cache sequentially, whereas column-by-column jumps across strides, causing constant cache misses."
  },

  // === LINKED LISTS, STACKS, QUEUES, DEQUES & LRU CACHE (41–60) ===
  {
    id: 41,
    topic: "Linked Lists",
    question: "Compare singly linked lists vs. dynamic arrays across indexing, head insertion, and cache locality.",
    answer: "Dynamic arrays offer O(1) indexing and superior L1 cache locality, but O(n) head insertion. Singly linked lists offer O(1) head insertion (and O(1) delete given the predecessor), but O(n) indexing and poor cache locality due to heap pointer chasing."
  },
  {
    id: 42,
    topic: "Linked Lists",
    question: "Why are dummy sentinel nodes (`dummyHead` / `dummyTail`) considered best practice in linked-list implementations?",
    answer: "Sentinel nodes ensure every real node always has a non-null previous/next neighbor, eliminating fragile edge-case branches when inserting into an empty list or removing the head/tail."
  },
  {
    id: 43,
    topic: "Linked Lists",
    question: "How do you reverse a singly linked list iteratively in O(n) time and O(1) space?",
    answer: "Track `prev = null` and `curr = head`. In a loop: save `next = curr.next`, point `curr.next = prev`, advance `prev = curr`, and `curr = next`. Return `prev`."
  },
  {
    id: 44,
    topic: "Linked Lists",
    question: "How does Floyd's Tortoise and Hare algorithm detect a cycle in a linked list?",
    answer: "Move `slow` by 1 node and `fast` by 2 nodes per step. If `fast` hits null, there is no cycle. If a cycle exists, `fast` laps `slow` and reduces the gap by 1 node each step until `slow === fast` in O(n) time and O(1) space."
  },
  {
    id: 45,
    topic: "Linked Lists",
    question: "After Floyd's slow and fast pointers collide inside a cycle, how do you find the exact starting node of the cycle?",
    answer: "Reset one pointer back to `head` and advance both pointers 1 step at a time. By modular distance math, the node where they meet again is guaranteed to be the cycle's entry node."
  },
  {
    id: 46,
    topic: "Linked Lists",
    question: "How do you find the middle node of a singly linked list in a single pass?",
    answer: "Advance `slow` 1 step and `fast` 2 steps per iteration. When `fast` or `fast.next` becomes null, `slow` sits at the middle node."
  },
  {
    id: 47,
    topic: "Linked Lists",
    question: "How do you remove the Nth node from the end of a singly linked list in one pass?",
    answer: "Use a dummy node before `head`, advance `fast` N steps ahead of `slow`, then move both 1 step at a time until `fast.next === null`. Now `slow.next` is the exact target node to unlink."
  },
  {
    id: 48,
    topic: "Stacks",
    question: "What is LIFO order, and what are four everyday systems that rely on Stacks?",
    answer: "LIFO means Last-In, First-Out. Stacks power function call frames, undo/redo history, browser back navigation, and syntax/expression parsing (balanced brackets, postfix evaluation)."
  },
  {
    id: 49,
    topic: "Stacks",
    question: "How do you design a MinStack that supports push, pop, top, and getMin() all in O(1) time?",
    answer: "Maintain a parallel min-stack (or store `(val, currentMin)` tuples on each push) so every stack level remembers the minimum value at or below it in O(1)."
  },
  {
    id: 50,
    topic: "Monotonic Stacks",
    question: "What is a Monotonic Stack and what class of problems does it solve in O(n)?",
    answer: "A stack whose elements stay strictly increasing or strictly decreasing. Whenever an incoming element violates monotonicity, popping resolves the 'Next Greater Element' or 'Next Smaller Element' (e.g., Daily Temperatures, Largest Rectangle in Histogram) in O(n) because each item is pushed and popped at most once."
  },
  {
    id: 51,
    topic: "Queues",
    question: "Why is calling `Array.shift()` (JS) or `list.pop(0)` (Python) a dangerous way to implement a Queue?",
    answer: "Removing from index 0 shifts every remaining element left in O(n) time, turning an O(n) BFS or queue pipeline into an O(n^2) bottleneck."
  },
  {
    id: 52,
    topic: "Queues",
    question: "How does a Circular Buffer (Ring Buffer) implement a fixed or dynamic Queue with true O(1) enqueue and dequeue?",
    answer: "It keeps `head` and `tail` indices inside a flat array and wraps around using modulo arithmetic (`(idx + 1) % capacity`), avoiding element shifting while preserving L1 cache locality."
  },
  {
    id: 53,
    topic: "Queues",
    question: "How can you implement a FIFO Queue using two LIFO Stacks with amortized O(1) operations?",
    answer: "Push new items onto `inStack`. On dequeue, if `outStack` is empty, pop all items from `inStack` into `outStack` (reversing order to FIFO), then pop from `outStack`. Each element moves at most once from `inStack` to `outStack` -> amortized O(1)."
  },
  {
    id: 54,
    topic: "Deques",
    question: "What is a Deque and how does a Monotonic Deque solve Sliding Window Maximum in O(n)?",
    answer: "A Deque (Double-Ended Queue) allows O(1) push/pop at both ends. Storing indices in decreasing value order lets you evict expired indices from the front and strictly smaller indices from the back, so the front is always the window's maximum in O(1)."
  },
  {
    id: 55,
    topic: "LRU Cache",
    question: "What eviction policy does an LRU Cache implement?",
    answer: "Least Recently Used: when the cache is full and a new key is inserted, it evicts the key that has not been read (`get`) or updated (`put`) for the longest time."
  },
  {
    id: 56,
    topic: "LRU Cache",
    question: "Why does an O(1) LRU Cache require a Doubly Linked List rather than a Singly Linked List?",
    answer: "When `get(key)` finds a node via the HashMap, you must unlink that node from the middle of the list in O(1) to move it to the head. Unlinking requires updating `node.prev.next`, which is O(1) only with a `prev` pointer (Singly Linked List would need an O(n) walk)."
  },
  {
    id: 57,
    topic: "LRU Cache",
    question: "Why must each Doubly Linked List node inside an LRU Cache store the `key` in addition to the `value`?",
    answer: "When capacity overflows and you evict `tail.prev`, you must also delete that evicted entry from the HashMap in O(1)—which requires knowing its `key`."
  },
  {
    id: 58,
    topic: "LRU Cache",
    question: "How does JavaScript's built-in `Map` allow a concise LRU Cache implementation without writing manual node pointers?",
    answer: "ES6 `Map` preserves insertion order in O(1). On `get(k)`, delete `k` and re-set `k` to move it to the most-recent end; on overflow, evict `map.keys().next().value` (the oldest key)."
  },
  {
    id: 59,
    topic: "Caching Policies",
    question: "What is the difference between LRU and LFU (Least Frequently Used) caches?",
    answer: "LRU evicts the item untouched for the longest time (great for recency/temporal locality, vulnerable to one-time full table scans). LFU evicts the item accessed the fewest total times (resistant to scans, slightly more complex O(1) implementation using frequency-bucket DLLs)."
  },
  {
    id: 60,
    topic: "Stacks",
    question: "How do you validate balanced brackets `()[]{}` in O(n) time?",
    answer: "Push opening brackets onto a stack; on each closing bracket, verify the stack is non-empty and its top matches the corresponding opening bracket, then pop. At the end, the stack must be empty."
  },

  // === HASH TABLES, COLLISIONS, LOAD FACTOR & BLOOM FILTERS (61–80) ===
  {
    id: 61,
    topic: "Hash Tables",
    question: "How does a Hash Table map an arbitrary string key to an array slot in O(1) average time?",
    answer: "A deterministic hash function converts the key into an integer hash code, and `hash(key) % bucketCount` (or a bitwise mask for power-of-2 sizes) produces the bucket array index."
  },
  {
    id: 62,
    topic: "Hash Tables",
    question: "What are the required properties of a good non-cryptographic hash function for hash tables?",
    answer: "Deterministic (same key always gives same hash), fast to compute, and uniform distribution (avalanche effect so similar keys like 'user1' and 'user2' scatter into different buckets)."
  },
  {
    id: 63,
    topic: "Hash Collisions",
    question: "Why are hash collisions mathematically unavoidable?",
    answer: "By the Pigeonhole Principle, the space of possible keys (e.g., all strings) is vastly larger than the finite number of array buckets, so multiple keys must map to the same bucket."
  },
  {
    id: 64,
    topic: "Hash Collisions",
    question: "Explain Separate Chaining vs. Open Addressing for collision resolution.",
    answer: "Separate Chaining stores a secondary collection (linked list or balanced tree) at each bucket. Open Addressing stores all entries directly in the flat bucket array and probes subsequent slots (linear, quadratic, double hashing) on collision."
  },
  {
    id: 65,
    topic: "Open Addressing",
    question: "What is 'primary clustering' in linear probing?",
    answer: "When keys collide and take the next empty slot `(i + 1) % cap`, contiguous runs of occupied slots grow and merge into long clusters, making both lookups and inserts probe longer chains."
  },
  {
    id: 66,
    topic: "Open Addressing",
    question: "Why can't you simply clear a slot to `null` when deleting a key in an Open Addressing hash table?",
    answer: "Setting the slot to empty (`null`) breaks the probe chain for keys inserted later that collided over that slot, causing lookup searches to stop early and falsely report 'not found.' Instead, deletions mark a special TOMBSTONE (or backward-shift entries)."
  },
  {
    id: 67,
    topic: "Open Addressing",
    question: "What is Robin Hood Hashing?",
    answer: "An open-addressing refinement that tracks each entry's probe distance from its home bucket; during insertion, if the incoming key has traveled farther ('poorer') than the slot's occupant ('richer'), they swap—drastically cutting worst-case probe variance."
  },
  {
    id: 68,
    topic: "Load Factor & Rehashing",
    question: "What is a Hash Table's Load Factor (alpha), and what happens when it crosses the resize threshold?",
    answer: "Load factor is `alpha = entries / buckets`. When alpha exceeds ~0.70–0.75, the table allocates a larger bucket array (typically 2x) and rehashes every entry into new bucket indices—an O(n) event that amortizes to O(1) per insert."
  },
  {
    id: 69,
    topic: "Hash Tables in Production",
    question: "How does Java's `HashMap` protect against worst-case O(n) lookup times in a heavily collided bucket?",
    answer: "Since Java 8, when a single bucket's chain reaches 8 entries (and table capacity >= 64), `HashMap` automatically converts that bucket's linked list into a balanced Red-Black Tree, improving worst-case bucket lookup from O(n) to O(log n)."
  },
  {
    id: 70,
    topic: "HashDoS Security",
    question: "What is a HashDoS attack and how do modern language runtimes defend against it?",
    answer: "An attacker sends thousands of crafted keys (HTTP params/JSON fields) that deliberately collide into one bucket under a predictable hash function, degrading inserts to O(n^2) CPU DoS. Modern runtimes defend with randomized per-process seeds and keyed hashes like SipHash."
  },
  {
    id: 71,
    topic: "Hash Table Keys",
    question: "Why should you never mutate a key object's hash-relevant fields after inserting it into a HashMap or HashSet?",
    answer: "Mutating the key changes its hash code without relocating the entry to its new bucket, making the entry unreachable on future lookups and creating a subtle memory leak."
  },
  {
    id: 72,
    topic: "HashSets",
    question: "How does a HashSet work internally, and what is the complexity of checking membership or deduplicating an array of n items?",
    answer: "A HashSet is backed by a Hash Table storing only keys (or mapping keys to a dummy sentinel value). Membership check is O(1) average, and deduplicating n items takes O(n) average time and O(n) space."
  },
  {
    id: 73,
    topic: "Hash Tables",
    question: "When is a Balanced BST (like C++ `std::map` or Java `TreeMap`) preferable to a HashMap?",
    answer: "When you need keys kept in sorted order, range queries (`keys between A and B`), predecessor/successor lookups, or strict deterministic O(log n) worst-case latency with zero resize spikes."
  },
  {
    id: 74,
    topic: "Bloom Filters",
    question: "What is a Bloom Filter and what two answers can it return?",
    answer: "A space-efficient probabilistic data structure using an m-bit array and k independent hash functions. It returns either 'DEFINITELY NOT in the set' (zero false negatives) or 'PROBABLY in the set' (small controllable false-positive rate)."
  },
  {
    id: 75,
    topic: "Bloom Filters",
    question: "Why do storage engines like RocksDB, LevelDB, and Cassandra attach a Bloom Filter to every SSTable on disk?",
    answer: "Before performing an expensive disk seek into an SSTable file, the engine checks its tiny in-RAM Bloom Filter in O(1). If any bit is 0, the key is guaranteed absent and the disk read is skipped completely."
  },
  {
    id: 76,
    topic: "Bloom Filters",
    question: "Why can't a standard Bloom Filter delete an element safely?",
    answer: "Multiple distinct keys may hash to and set the same bit position to 1. Clearing that bit back to 0 when deleting key A could accidentally cause a false negative for key B."
  },
  {
    id: 77,
    topic: "Bloom Filters",
    question: "How do Counting Bloom Filters or Cuckoo Filters solve the deletion limitation?",
    answer: "Counting Bloom Filters replace each single bit with a small multi-bit counter (increment on add, decrement on delete). Cuckoo Filters store compact key fingerprints in cuckoo-hashed buckets, supporting deletions with similar space efficiency."
  },
  {
    id: 78,
    topic: "Bloom Filters",
    question: "What happens to a Bloom Filter's false-positive rate as more elements are inserted into a fixed-size bit array?",
    answer: "As more bits fill up with 1s, the false-positive probability rises toward 100%, eventually making the filter useless unless sized properly (roughly ~10 bits per expected element achieves ~1% false positives)."
  },
  {
    id: 79,
    topic: "Hash Tables",
    question: "How does Consistent Hashing differ from `hash(key) % N` in distributed caches like Redis Cluster or Dynamo?",
    answer: "With `hash(key) % N`, adding or removing 1 cache server remaps almost 100% of keys (causing a cache stampede). Consistent Hashing maps both servers (with virtual nodes) and keys onto a ring so adding/removing a server only remaps ~1/N of keys."
  },
  {
    id: 80,
    topic: "Hash Tables",
    question: "How do you group anagrams (e.g., ['eat','tea','tan','ate','nat','bat']) efficiently using a HashMap?",
    answer: "Map each word to a canonical signature key—either its sorted string (O(K log K)) or a 26-letter frequency tuple string (O(K))—and append each word to `groups[signature]`."
  },

  // === RECURSION, BACKTRACKING, SORTING & BINARY SEARCH (81–100) ===
  {
    id: 81,
    topic: "Recursion",
    question: "What two invariants guarantee that a recursive function terminates cleanly?",
    answer: "1) At least one base case that returns without recursing. 2) Every recursive call strictly makes progress toward a base case (reducing input size or remaining choices)."
  },
  {
    id: 82,
    topic: "Master Theorem",
    question: "Give the plain-English intuition for the Master Theorem on `T(n) = a * T(n / b) + O(n^d)`.",
    answer: "Compare branching factor `a` against work-shrinkage `b^d`: if `a < b^d`, root work dominates -> O(n^d); if `a == b^d`, all log n levels do equal work -> O(n^d log n); if `a > b^d`, leaves dominate -> O(n^(log_b a))."
  },
  {
    id: 83,
    topic: "Divide & Conquer",
    question: "How does Divide & Conquer compute `x^n` (fast exponentiation) in O(log n) instead of O(n)?",
    answer: "Square recursively: compute `half = pow(x, floor(n/2))`; if n is even return `half * half`, else return `half * half * x`. Halving n every step takes O(log n) multiplications."
  },
  {
    id: 84,
    topic: "Backtracking",
    question: "What are the three steps inside the core loop of every Backtracking algorithm?",
    answer: "1) Choose (append choice / mark constraint set), 2) Explore (recurse to next state), 3) Unchoose (pop choice / unmark constraint set to cleanly restore state for sibling branches)."
  },
  {
    id: 85,
    topic: "Backtracking",
    question: "Why is branch pruning critical in constraint-satisfaction problems like N-Queens or Sudoku?",
    answer: "Pruning checks validity (e.g., O(1) column/diagonal sets in N-Queens) BEFORE recursing into invalid partial states, eliminating entire exponential subtrees instead of checking only at the leaves."
  },
  {
    id: 86,
    topic: "Backtracking",
    question: "How many subsets exist for a set of n distinct elements, and how many permutations exist?",
    answer: "There are 2^n subsets (power set, O(n * 2^n) to generate and copy) and n! permutations (O(n * n!) to generate and copy)."
  },
  {
    id: 87,
    topic: "Backtracking",
    question: "How do you avoid generating duplicate subsets or combinations when the input array contains duplicate values?",
    answer: "Sort the input array first, and inside the backtracking loop skip index `i` if `i > start && nums[i] === nums[i - 1]` so duplicate values are not picked at the same tree depth."
  },
  {
    id: 88,
    topic: "Sorting Theory",
    question: "Why can no comparison-based sorting algorithm beat Omega(n log n) in the worst case?",
    answer: "Any comparison returns 1 bit (yes/no), forming a binary decision tree whose leaves must distinguish all n! permutations. A binary tree with n! leaves has height at least log2(n!), which by Stirling's approximation is Omega(n log n)."
  },
  {
    id: 89,
    topic: "Sorting Algorithms",
    question: "What is a 'stable' sorting algorithm, and why does stability matter in UI tables and data pipelines?",
    answer: "A stable sort preserves the relative order of items with equal sort keys. If you sort orders by Date and then stably sort by Status, orders inside each Status remain chronologically sorted by Date."
  },
  {
    id: 90,
    topic: "Sorting Algorithms",
    question: "Compare Merge Sort and Quick Sort across worst-case time, auxiliary space, stability, and cache performance.",
    answer: "Merge Sort is guaranteed O(n log n) worst case and stable, but uses O(n) extra array space. Quick Sort is in-place (O(log n) stack), unstable, and faster in practice due to cache locality, but hits O(n^2) worst case with bad pivots."
  },
  {
    id: 91,
    topic: "Sorting Algorithms",
    question: "How do production implementations prevent Quick Sort from hitting O(n^2) worst-case runtime?",
    answer: "By choosing random or median-of-three pivots, using 3-way partitioning for duplicates, and switching to Heap Sort when recursion depth exceeds 2 * log2(n) (this hybrid is called Introsort, used by C++ `std::sort`)."
  },
  {
    id: 92,
    topic: "Sorting Algorithms",
    question: "What is TimSort, and why do Python, Java (objects), and V8 JavaScript use it?",
    answer: "TimSort is a stable hybrid of Merge Sort and Insertion Sort that detects already-sorted 'runs' in real-world data. It achieves O(n) best-case time on nearly sorted data while guaranteeing O(n log n) worst-case time."
  },
  {
    id: 93,
    topic: "Non-Comparison Sorting",
    question: "How do Counting Sort and Radix Sort beat the O(n log n) comparison barrier?",
    answer: "They never compare elements pairwise. Counting Sort tallies integer keys directly in O(n + k) when range k is small; Radix Sort stably sorts keys digit-by-digit (or byte-by-byte) in O(d * (n + b))."
  },
  {
    id: 94,
    topic: "Quickselect",
    question: "How does Quickselect find the Kth largest/smallest element in an unsorted array in O(n) average time?",
    answer: "Like Quick Sort, it partitions around a random pivot—but only recurses into the ONE side that contains index K! The geometric series n + n/2 + n/4 + ... sums to O(n) average time (O(n^2) worst case)."
  },
  {
    id: 95,
    topic: "Binary Search",
    question: "Why should you always compute midpoint as `lo + Math.floor((hi - lo) / 2)` instead of `Math.floor((lo + hi) / 2)`?",
    answer: "In fixed-width signed integer languages (Java, C++, Go, Rust), `lo + hi` can overflow INT_MAX into a negative index. Subtracting `hi - lo` first prevents overflow completely."
  },
  {
    id: 96,
    topic: "Binary Search",
    question: "When should you use `while (lo <= hi)` vs. `while (lo < hi)` in Binary Search?",
    answer: "Use `while (lo <= hi)` for closed-interval exact match when every branch discards `mid` (`lo = mid + 1` or `hi = mid - 1`). Use `while (lo < hi)` for finding a boundary (first True / lower bound) where `hi = mid` keeps `mid` as a candidate and the loop terminates when `lo === hi`."
  },
  {
    id: 97,
    topic: "Binary Search",
    question: "How do you search for a target in a rotated sorted array (e.g., `[4, 5, 6, 7, 0, 1, 2]`) in O(log n)?",
    answer: "At every `mid`, at least one half (`[lo..mid]` or `[mid..hi]`) is guaranteed to be cleanly sorted. Check whether `target` falls within the sorted half's bounds to decide which half to discard."
  },
  {
    id: 98,
    topic: "Binary Search on Answer",
    question: "What is 'Binary Search on the Answer Space', and what single condition makes it valid?",
    answer: "Instead of searching an input array, you binary search the range of possible numeric answers `[minAns, maxAns]` using a helper `feasible(x)`. It is valid whenever `feasible(x)` is monotonic (all False then all True, or all True then all False)."
  },
  {
    id: 99,
    topic: "External Sorting",
    question: "How do you sort a 100 GB log file on a machine with only 4 GB of RAM?",
    answer: "Use External Merge Sort: read 2 GB chunks into RAM, sort each chunk and write sorted run files to disk, then run a K-way merge using a Min-Heap streaming small input buffers from each sorted chunk into the final output file."
  },
  {
    id: 100,
    topic: "Sorting & Searching",
    question: "If you need to search an unsorted array of n elements once vs. 10,000 times, which strategy wins in each case?",
    answer: "For 1 search: a single O(n) linear scan beats sorting (O(n log n)). For 10,000 searches: sorting once in O(n log n) + 10,000 O(log n) binary searches (or building an O(n) HashSet for O(1) exact lookups) crushes 10,000 O(n) scans."
  }
];

module.exports = dsaBasic;
