// Milestone 13 — Engineering Mathematics, Testing & Technical Communication
// Interview Prep: Advanced (Questions 101–200)

const mathTestingCommsAdvanced = [
  // --- Advanced Discrete Math, Logic, Sets & Graphs (101–114) ---
  {
    id: 101,
    topic: "Discrete Logic",
    question: "How does SQL's Three-Valued Logic (TRUE, FALSE, UNKNOWN) break classical boolean laws like the Law of Excluded Middle?",
    answer: "In SQL, comparing anything to NULL yields UNKNOWN, not FALSE. Therefore 'col = 5 OR col != 5' is NOT always true (rows where col IS NULL evaluate to UNKNOWN and get dropped). Always handle NULLs explicitly with IS NULL / IS DISTINCT FROM."
  },
  {
    id: 102,
    topic: "Discrete Logic",
    question: "Why does 'NOT IN (subquery)' return zero rows in SQL if the subquery contains even a single NULL?",
    answer: "x NOT IN (1, NULL) expands via De Morgan's Law to (x != 1) AND (x != NULL). Because x != NULL evaluates to UNKNOWN, TRUE AND UNKNOWN is UNKNOWN, filtering out EVERY row! Use NOT EXISTS or filter WHERE col IS NOT NULL."
  },
  {
    id: 103,
    topic: "Discrete Logic",
    question: "What is a short-circuit evaluation invariant and how does it prevent null-dereference crashes?",
    answer: "In A && B, B is only evaluated when A is true (implication guard). Writing user && user.profile.email relies on short-circuiting; reordering operands or using bitwise & instead of && breaks the precondition guard."
  },
  {
    id: 104,
    topic: "Discrete Logic",
    question: "How do truth tables help simplify complex feature-flag or RBAC permission matrices?",
    answer: "Enumerating all 2^k combinations of k boolean flags exposes contradictory rules, unreachable branches, and unintended allow paths. Tools like Karnaugh maps or decision tables collapse redundant rules cleanly."
  },
  {
    id: 105,
    topic: "Sets & Cardinality",
    question: "How does HyperLogLog estimate massive set cardinality (like unique daily visitors) in just ~12 KB of memory?",
    answer: "HyperLogLog hashes each element and tracks the maximum number of leading zeros observed across m registers. Observing k leading zeros happens roughly once in 2^k items; harmonic averaging across registers yields <1% error in constant memory."
  },
  {
    id: 106,
    topic: "Sets & Cardinality",
    question: "Why can a Bloom Filter guarantee zero false negatives while allowing tunable false positives?",
    answer: "Inserting an item sets k hash-indexed bits in a bit array to 1. If any of those k bits is 0 on lookup, the item was definitely never inserted (0% false negatives). If all k bits are 1, other items might have collided on those bits (false positive)."
  },
  {
    id: 107,
    topic: "Relations",
    question: "Why must a custom comparator function in Array.prototype.sort() enforce a Strict Weak Ordering?",
    answer: "Sorting algorithms (like Timsort) assume irreflexivity (cmp(a,a)=0), antisymmetry, and transitivity. Violating transitivity (e.g., inconsistent NaN or tie-breaking) causes undefined order, infinite loops, or crashes in native C++/V8 sorts."
  },
  {
    id: 108,
    topic: "Relations & Graphs",
    question: "How do distributed databases use partial orders (Lamport clocks and Vector Clocks) to reason about causality?",
    answer: "Without perfectly synchronized wall clocks, events form a partial order ('happened-before'). Vector clocks distinguish causal precedence (A happened before B) from true concurrency (A and B conflicted and need merge/CRDT resolution)."
  },
  {
    id: 109,
    topic: "Graphs",
    question: "Compare Kahn's algorithm (BFS in-degree) vs. DFS three-color marking for cycle detection and topological sorting.",
    answer: "Kahn's algorithm repeatedly dequeues 0-in-degree nodes; if fewer than V nodes are processed, a cycle exists. DFS marks nodes unvisited/visiting/visited; hitting a 'visiting' node detects a back-edge cycle and directly prints the exact cycle path."
  },
  {
    id: 110,
    topic: "Graphs",
    question: "What are Strongly Connected Components (SCCs) and why are they useful in analyzing circular code dependencies?",
    answer: "An SCC is a maximal subgraph where every node can reach every other node. Condensing each SCC into a single super-node turns any directed graph into a DAG — pinpointing exact clusters of tangled circular module imports."
  },
  {
    id: 111,
    topic: "Discrete Math",
    question: "How does the Generalized Pigeonhole Principle apply to sharding hot-spot capacity planning?",
    answer: "With M items distributed across N shards, at least one shard must hold at least ceil(M / N) items. Even with uniform hashing, the 'balls-into-bins' maximum load grows by an additional O(log N / log log N) factor above the mean."
  },
  {
    id: 112,
    topic: "Sets & SQL",
    question: "What is the operational difference between SQL UNION and UNION ALL in terms of set theory and performance?",
    answer: "UNION enforces mathematical set uniqueness by sorting or hashing all rows to deduplicate (expensive CPU/memory). UNION ALL preserves a multiset (bag) with zero deduplication overhead — always prefer UNION ALL when rows are already disjoint."
  },
  {
    id: 113,
    topic: "Discrete Logic",
    question: "What is idempotency mathematically (f(f(x)) = f(x)) and why is it essential for distributed retries?",
    answer: "An idempotent operation produces the exact same system state whether executed once or ten times. Since networks provide at-least-once delivery under timeouts, idempotency keys make retries safe against duplicate charges or corrupt state."
  },
  {
    id: 114,
    topic: "Discrete Math",
    question: "How does mathematical induction mirror proving a recursive algorithm or loop invariant correct?",
    answer: "The base case proves correctness on the smallest input (e.g., n=0 or empty tree). The inductive step assumes correctness for smaller subproblems and proves the combine step preserves the invariant for size n."
  },

  // --- Advanced Logs, Exponentials, Modulo & Combinatorics (115–128) ---
  {
    id: 115,
    topic: "Logarithms",
    question: "Why does changing the logarithm base from log2 to log10 only change Big-O complexity by a constant factor, yet dramatically impacts real-world disk I/O?",
    answer: "By the change-of-base identity, log_b(N) = log2(N) / log2(b). Asymptotically the constant 1/log2(b) drops out, but in practice dividing 30 disk seeks by log2(1024) = 10 slashes latency by 10x!"
  },
  {
    id: 116,
    topic: "Logarithms",
    question: "What is the information-theoretic lower bound for comparison-based sorting, and how is it derived?",
    answer: "There are N! possible permutations of N distinct keys. A binary decision tree needs at least log2(N!) levels to distinguish them. By Stirling's approximation, log2(N!) = Theta(N log N), proving no comparison sort can beat O(N log N) worst-case."
  },
  {
    id: 117,
    topic: "Exponentials",
    question: "Compare Full Jitter, Equal Jitter, and Decorrelated Jitter in exponential backoff strategies.",
    answer: "Full Jitter picks random(0, expDelay), minimizing total server work and contention. Equal Jitter picks expDelay/2 + random(0, expDelay/2) to avoid ultra-short retries. Decorrelated Jitter scales from the previous sleep, balancing spread and latency."
  },
  {
    id: 118,
    topic: "Exponentials",
    question: "What is retry amplification across microservice hops and why can it cause cascading outages?",
    answer: "If Service A retries 3 times calling Service B, which retries 3 times calling Service C, which retries 3 times calling DB, one failing user request triggers 3 * 3 * 3 = 27 DB queries! Fix with retry budgets, deadline propagation, and circuit breakers."
  },
  {
    id: 119,
    topic: "Modular Arithmetic",
    question: "Why does naive modulo sharding (hash(key) % N) cause massive cache misses when adding a server (N -> N + 1)?",
    answer: "Changing the modulus from N to N + 1 remaps almost 100% of keys (~N/(N+1)) to different servers simultaneously! Consistent Hashing (hash ring with virtual nodes) limits remapping to only ~1/(N+1) of keys."
  },
  {
    id: 120,
    topic: "Modular Arithmetic",
    question: "Why do ring buffers and hash tables often restrict capacity to a power of two (N = 2^k)?",
    answer: "When N is a power of two, x mod N equals the bitwise operation x & (N - 1), which executes in a single CPU cycle without an expensive integer division instruction — and handles unsigned wraparound cleanly."
  },
  {
    id: 121,
    topic: "Modular Arithmetic",
    question: "How does modular exponentiation (a^e mod m) enable RSA and Diffie-Hellman cryptography?",
    answer: "Computing a^e mod m is fast via repeated squaring in O(log e) steps, while reversing it (finding e given a, m, and a^e mod m — the Discrete Logarithm Problem) is computationally infeasible for large prime moduli."
  },
  {
    id: 122,
    topic: "Modular Arithmetic",
    question: "What is 'modulo bias' when generating uniform random numbers in [0, N) from a random byte stream?",
    answer: "If a 256-value byte is mapped via byte % 10, values 0..5 occur 26 times while 6..9 occur only 25 times (4% bias!). Security tokens and shuffles eliminate modulo bias using rejection sampling."
  },
  {
    id: 123,
    topic: "Combinatorics",
    question: "Why are 64-bit random IDs risky at multi-billion scale, and when do you need 128-bit IDs (UUIDv4 / ULID / UUIDv7)?",
    answer: "At 64 bits, a 1% collision probability hits around 600 million IDs, and 50% hits at ~5 billion. High-scale distributed systems need 128-bit identifiers (e.g., UUIDv7 for B-tree-friendly time-ordering + 74 random bits per millisecond)."
  },
  {
    id: 124,
    topic: "Combinatorics",
    question: "Why does UUIDv7 outperform random UUIDv4 as a PostgreSQL or InnoDB clustered primary key?",
    answer: "UUIDv4 is completely random, scattering inserts across random B-tree leaf pages and causing severe page splits and buffer-pool thrashing. UUIDv7 embeds a millisecond timestamp prefix so inserts append sequentially at the right edge of the index."
  },
  {
    id: 125,
    topic: "Combinatorics",
    question: "How does the Birthday Paradox dictate the minimum digest size of a collision-resistant cryptographic hash?",
    answer: "To achieve 128-bit collision resistance (requiring ~2^128 operations to find any two colliding inputs), the hash output must be at least 2 * 128 = 256 bits — which is why SHA-256 is the modern standard and 128-bit MD5 / 160-bit SHA-1 are broken."
  },
  {
    id: 126,
    topic: "Combinatorics",
    question: "How do you calculate the entropy (in bits) of a password or API token?",
    answer: "Entropy = L * log2(A), where L is token length and A is alphabet size. For example, a 32-character hex token (A=16, log2(16)=4) has 128 bits of entropy; Base64URL needs only 22 chars for ~132 bits."
  },
  {
    id: 127,
    topic: "Combinatorics",
    question: "In quorum-based replication with N replicas, why must Write Quorum (W) + Read Quorum (R) > N?",
    answer: "By the Pigeonhole Principle, if W + R > N, every read set of size R is guaranteed to intersect every write set of size W in at least one replica — ensuring reads can observe the latest committed version."
  },
  {
    id: 128,
    topic: "Combinatorics",
    question: "How many pairwise feature-flag interactions exist if an app has 20 independent boolean flags?",
    answer: "2^20 = 1,048,576 total combinations! Since exhaustive E2E testing of all combinations is impossible, teams use combinatorial pairwise testing (covering every pair of flag states in ~10–15 runs) and expire stale flags aggressively."
  },

  // --- Advanced Probability, Statistics & A/B Testing (129–142) ---
  {
    id: 129,
    topic: "Probability",
    question: "How do you combine multiple weak anomaly signals using Bayesian updating to eliminate alert fatigue?",
    answer: "Treat the posterior probability from Signal 1 (e.g., error spike) as the new prior for Signal 2 (e.g., latency jump or saturation). Requiring two independent corroborating signals multiplies the likelihood ratio and slashes false alarms dramatically."
  },
  {
    id: 130,
    topic: "Statistics",
    question: "What is Coordinated Omission in load testing and how does it corrupt p99 latency measurements?",
    answer: "When a load generator waits for a slow request to finish before sending the next one, it stops sending traffic during a server stall — omitting all the requests that real users would have queued up and underreporting true p99 by 10x–100x!"
  },
  {
    id: 131,
    topic: "Statistics",
    question: "Explain Little's Law (L = lambda * W) and how it predicts server saturation.",
    answer: "Average concurrency L equals arrival rate (lambda, req/s) times average latency (W, seconds). If traffic is 500 req/s and a DB slowdown increases W from 0.05s to 0.5s, active connections jump from 25 to 250 — exhausting a 100-connection pool immediately."
  },
  {
    id: 132,
    topic: "Statistics",
    question: "Why do M/M/1 queueing systems see latency explode asymptotically well before 100% CPU utilization?",
    answer: "Average queue wait time scales roughly as utilization / (1 - utilization). Moving from 50% to 80% utilization quadruples wait time, and moving from 80% to 95% quadruples it again! That is why production headroom targets ~60–70% peak utilization."
  },
  {
    id: 133,
    topic: "Statistics",
    question: "How do DDSketch and HDR Histograms enable mergeable, accurate p99 telemetry across distributed fleets?",
    answer: "They map latency measurements into logarithmically spaced buckets guaranteeing bounded relative error (e.g., +/-1%). Because bucket counts are simple additive integers, any number of server histograms can be summed cleanly across clusters and time windows."
  },
  {
    id: 134,
    topic: "A/B Testing",
    question: "What is the Multiple Comparisons Problem when evaluating 20 metrics in one A/B test?",
    answer: "At alpha = 0.05, checking 20 independent metrics gives a 1 - 0.95^20 = 64% chance that at least one metric looks 'statistically significant' purely by noise! Fix by designating one Primary OEC metric and applying Bonferroni or Benjamini-Hochberg (FDR) corrections."
  },
  {
    id: 135,
    topic: "A/B Testing",
    question: "What is CUPED (Controlled-experiment Using Pre-Experiment Data) and why do big tech teams use it?",
    answer: "CUPED uses each user's pre-experiment baseline metric as a covariate to subtract natural user-to-user variance. Reducing variance shrinks required sample sizes by 30–50%, letting teams ship valid experiments much faster."
  },
  {
    id: 136,
    topic: "A/B Testing",
    question: "What are Novelty Effects and Primacy Effects in product experiments?",
    answer: "Novelty effect: existing users temporarily click a shiny new UI more often before reverting to baseline. Primacy effect: users initially perform worse because muscle memory is disrupted. Always segment New vs. Returning users and run tests across 1–2 full weekly cycles."
  },
  {
    id: 137,
    topic: "A/B Testing",
    question: "What is Network Interference (SUTVA violation) in marketplace or social A/B tests?",
    answer: "When Control and Treatment users compete for the same inventory (e.g., rideshare drivers or auction bids) or message each other, Treatment steals supply from Control — exaggerating measured lift. Fix using cluster randomization (by city/market) or switchback experiments."
  },
  {
    id: 138,
    topic: "A/B Testing",
    question: "How does Sequential Testing (Group Sequential / Always-Valid p-values) solve the peeking problem safely?",
    answer: "It spends the false-positive budget (alpha) gradually across checkpoints using stricter early significance boundaries, letting teams stop runaway regressions or massive wins early while strictly preserving the 5% overall false-positive guarantee."
  },
  {
    id: 139,
    topic: "Probability",
    question: "Compare Precision, Recall, and F1-Score when evaluating a fraud or spam classifier.",
    answer: "Precision = TP / (TP + FP) measures how trustworthy positive alerts are. Recall = TP / (TP + FN) measures what fraction of real bad events you catch. F1 is their harmonic mean; tune thresholds based on the asymmetric business cost of false alarms vs. missed fraud."
  },
  {
    id: 140,
    topic: "Probability",
    question: "Why is 'Availability = 99.9%' (three nines) fundamentally different across serial vs. parallel dependencies?",
    answer: "Serial dependencies multiply: three independent 99.9% services in a chain yield 0.999^3 = 99.7% (3x the downtime!). Parallel redundant replicas multiply failure probability: two independent 99% nodes fail together only 0.01^2 = 0.01% of the time (99.99%)."
  },
  {
    id: 141,
    topic: "Statistics",
    question: "Why can 'Mean Time Between Failures (MTBF)' mislead teams when systems experience correlated cascading failures?",
    answer: "MTBF assumes memoryless exponential failure intervals, whereas real outages cluster around deployments, traffic spikes, and shared dependencies (correlated failures). Track SLO error-budget burn rate and Time to Detect / Mitigate (TTD/TTM) instead."
  },
  {
    id: 142,
    topic: "A/B Testing",
    question: "What are Guardrail Metrics in A/B testing?",
    answer: "Non-negotiable health metrics (crash rate, p99 latency, unsubscribe rate, payment failure rate) monitored alongside the primary goal. Even if conversion rises +3%, breaching a latency or crash guardrail automatically blocks rollout."
  },

  // --- Advanced Linear Algebra in Software (143–154) ---
  {
    id: 143,
    topic: "Linear Algebra",
    question: "Why do 2D and 3D graphics use Homogeneous Coordinates (3x3 matrices for 2D, 4x4 for 3D)?",
    answer: "A pure 2x2 matrix can only scale, rotate, and shear around the origin — it CANNOT represent translation (moving x -> x + tx). Adding a dummy 1 coordinate [x, y, 1] lets translation, rotation, scaling, and perspective projection compose via a single matrix multiplication!"
  },
  {
    id: 144,
    topic: "Linear Algebra",
    question: "How does Singular Value Decomposition (SVD) / Low-Rank Approximation power recommendation engines and LoRA fine-tuning?",
    answer: "SVD factors a massive sparse matrix into compact low-rank matrices capturing dominant latent concepts. In LLM fine-tuning (LoRA), updating tiny low-rank adapter matrices (A * B) instead of full weight matrices cuts trainable parameters and VRAM by >95%."
  },
  {
    id: 145,
    topic: "Linear Algebra",
    question: "What is Principal Component Analysis (PCA) and when do ML/search pipelines apply it to embeddings?",
    answer: "PCA projects high-dimensional vectors onto orthogonal axes of maximum variance. Truncating from 1,536 dimensions to 256–512 dimensions (or using Matryoshka embeddings) slashes vector DB RAM usage and latency with minimal retrieval recall loss."
  },
  {
    id: 146,
    topic: "Linear Algebra",
    question: "Why does hybrid search (BM25 lexical + Vector Cosine Similarity via Reciprocal Rank Fusion) outperform pure vector search in RAG?",
    answer: "Dense embeddings capture semantic paraphrases well but struggle with exact SKU numbers, error codes, and rare acronyms. Combining sparse keyword scoring (BM25) with dense cosine similarity via RRF gets the best of both worlds."
  },
  {
    id: 147,
    topic: "Linear Algebra",
    question: "How does vector quantization (Scalar int8 / Binary quantization) accelerate vector databases?",
    answer: "Replacing 32-bit floats with 8-bit integers (4x smaller) or 1-bit signs (32x smaller) fits millions of vectors in CPU cache and lets hardware compute Hamming/int8 dot products via SIMD instructions — often followed by full-precision rescoring on the top-K candidates."
  },
  {
    id: 148,
    topic: "Linear Algebra",
    question: "Explain the linear algebra inside a Transformer's Scaled Dot-Product Attention: softmax(Q * K^T / sqrt(d_k)) * V.",
    answer: "Q * K^T computes pairwise similarity scores between every query token and key token. Dividing by sqrt(d_k) stops dot products from growing so large that softmax saturates (vanishing gradients). Softmax turns scores into attention weights that form a weighted sum of Value vectors V."
  },
  {
    id: 149,
    topic: "Linear Algebra",
    question: "Why does matrix memory layout (Row-Major vs. Column-Major) cause 5x–10x speed swings in matrix multiplication?",
    answer: "CPUs fetch contiguous cache lines. Iterating in row-major order accesses sequential RAM (cache hits + hardware prefetching), whereas striding down columns causes constant L1/L2 cache misses. Tiled/blocked BLAS kernels maximize cache reuse."
  },
  {
    id: 150,
    topic: "Linear Algebra",
    question: "What is an eigenvalue/eigenvector intuitively, and how did Google's PageRank use it?",
    answer: "An eigenvector of matrix M is a special direction that M only stretches (by scalar eigenvalue lambda) without rotating. PageRank modeled web links as a Markov transition matrix and found its principal eigenvector (lambda=1) representing steady-state surfer probability."
  },
  {
    id: 151,
    topic: "Linear Algebra",
    question: "Why is floating-point matrix arithmetic non-associative on real hardware ((A + B) + C != A + (B + C))?",
    answer: "IEEE-754 floats round after every operation. Changing summation order (e.g., across GPU thread blocks) produces tiny rounding drift, which is why LLM inference and numerical tests assert tolerances (abs(a - b) < 1e-6) rather than strict === equality."
  },
  {
    id: 152,
    topic: "Linear Algebra",
    question: "What is the Cosine Distance vs. Cosine Similarity, and is Cosine Distance a true mathematical metric?",
    answer: "Cosine distance is 1 - cosine_similarity (range [0, 2]). Strictly speaking, it violates the triangle inequality (angular distance arccos(cos)/pi is the true metric), though ranking order is identical for nearest-neighbor search."
  },
  {
    id: 153,
    topic: "Linear Algebra",
    question: "How does Graph Adjacency Matrix multiplication (A^k) count walks in a network?",
    answer: "The entry (i, j) of the k-th power of an adjacency matrix A^k equals the exact number of directed walks of length k from node i to node j — useful in reachability, recommendation paths, and social graph analysis."
  },
  {
    id: 154,
    topic: "Linear Algebra",
    question: "Why do sparse matrices (CSR / CSC formats) matter for real-world graphs and recommender systems?",
    answer: "A 1M x 1M user-item matrix with 99.99% zeros would require terabytes as a dense 2D array. Compressed Sparse Row (CSR) stores only non-zero values and their column/row offsets, cutting memory by >1,000x."
  },

  // --- Advanced Testing Foundations & Architecture (155–166) ---
  {
    id: 155,
    topic: "Testing Architecture",
    question: "How does Hexagonal Architecture (Ports & Adapters) directly improve testability?",
    answer: "By isolating pure domain logic from HTTP frameworks, databases, and third-party APIs behind explicit interfaces (ports), you can test core rules with fast in-memory fakes and test each adapter independently."
  },
  {
    id: 156,
    topic: "Testing Foundations",
    question: "What is the 'Ice-Cream Cone' testing anti-pattern and why do teams fall into it?",
    answer: "An inverted pyramid heavy on slow, brittle manual QA and E2E browser tests with few unit/integration tests. Teams fall into it by skipping testability early; it causes hour-long flaky CI pipelines and painfully slow releases."
  },
  {
    id: 157,
    topic: "Testing Foundations",
    question: "How should you test authentication and authorization boundaries so horizontal privilege escalation (IDOR) cannot ship?",
    answer: "Create two distinct users/tenants in integration tests (User A owns Resource 1, User B does not) and explicitly assert that User B receives HTTP 403/404 on GET, PATCH, and DELETE — plus unauthenticated 401 checks."
  },
  {
    id: 158,
    topic: "Testing Foundations",
    question: "How do you test concurrency bugs like double-spending or race conditions reliably?",
    answer: "Fire N concurrent requests simultaneously (Promise.all) against a real database enforcing UNIQUE constraints, optimistic locking (version column), or SELECT FOR UPDATE, and assert that exactly one succeeds and invariants hold."
  },
  {
    id: 159,
    topic: "Testing Foundations",
    question: "What are Snapshot Tests good for, and how do they go horribly wrong?",
    answer: "Snapshots are useful for small, stable serialized outputs (like CLI help text or compiled ASTs). Huge DOM snapshots become 'rubber-stamp debt': developers blindly run --updateSnapshot on failures without noticing real visual or logic regressions."
  },
  {
    id: 160,
    topic: "Testing Foundations",
    question: "How do you test daylight-saving time (DST) and timezone edge cases properly?",
    answer: "Store all timestamps internally in UTC, inject a fixed clock, and add explicit unit tests covering spring-forward missing hours (02:30 AM nonexistent), fall-back ambiguous hours, leap day (Feb 29), and year-end rollovers."
  },
  {
    id: 161,
    topic: "Testing Foundations",
    question: "What is Differential Testing and when is it ideal?",
    answer: "Running identical production-like inputs through two implementations — e.g., an old legacy pricing engine vs. a rewritten engine — and alerting on any discrepancy. It catches subtle edge-case divergences before cutover."
  },
  {
    id: 162,
    topic: "Testing Foundations",
    question: "Why should tests avoid sharing a single mutable fixture object across test cases?",
    answer: "If Test 1 mutates sharedUser.role = 'ADMIN', Test 2 silently inherits corrupted state — creating order-dependent failures that break whenever tests run in parallel or shuffled order. Use fresh factory builders per test."
  },
  {
    id: 163,
    topic: "Testing Foundations",
    question: "What is the Test Data Builder / Factory pattern and why does it improve test readability?",
    answer: "A helper like buildOrder({ status: 'PAID', totalCents: 5000 }) supplies sensible defaults for 15 irrelevant fields while highlighting ONLY the 1–2 fields relevant to that test's assertion."
  },
  {
    id: 164,
    topic: "Testing Foundations",
    question: "How do you test pagination, sorting, and filtering endpoints thoroughly?",
    answer: "Test empty set (0 items), single page, exact page-size boundary, last partial page, cursor stability when new rows are inserted mid-pagination, invalid/negative limits, and deterministic tie-breaking on equal sort keys."
  },
  {
    id: 165,
    topic: "Testing Foundations",
    question: "How should you handle testing cryptographic logic (encryption, HMAC webhook verification)?",
    answer: "Verify against deterministic known test vectors, verify unique nonces/IVs per encryption, test tamper detection (flipping 1 bit in ciphertext/signature MUST reject), and verify constant-time signature comparison."
  },
  {
    id: 166,
    topic: "Testing Foundations",
    question: "What is the danger of 'tautological tests' that duplicate production formulas inside the test?",
    answer: "Writing expect(calcTax(100)).toBe(100 * TAX_RATE) just repeats the bug if TAX_RATE or rounding logic is wrong. Assert concrete pre-computed business expectations (expect(calcTax(10000)).toBe(825)) instead."
  },

  // --- Advanced Test Doubles, Determinism & Property Testing (167–176) ---
  {
    id: 167,
    topic: "Test Doubles",
    question: "What is 'Mock Drift' and how do Contract Tests against Fakes prevent it?",
    answer: "Mock drift happens when a real dependency changes behavior (e.g., starts returning 429 or a new JSON shape) while your hand-written Fake/Mock still simulates the old behavior. Run the exact same Contract Test suite against BOTH the Fake and the real adapter!"
  },
  {
    id: 168,
    topic: "Test Doubles",
    question: "Compare Chicago (Classical/Stateist) vs. London (Mockist) schools of TDD.",
    answer: "Chicago style uses real collaborators/Fakes and verifies final observable state, yielding refactor-resilient tests. London style mocks every collaborator to isolate one class strictly, giving hyper-localized failures at the cost of tighter coupling to internal design."
  },
  {
    id: 169,
    topic: "Determinism",
    question: "How do Testcontainers (ephemeral Docker Postgres/Redis) change the integration testing trade-off?",
    answer: "Testcontainers spin up real, isolated PostgreSQL/Redis instances per test run in seconds, letting you test real SQL constraints, transactions, JSONB indexes, and migrations instead of inaccurate SQLite approximations."
  },
  {
    id: 170,
    topic: "Determinism",
    question: "What strategies isolate database tests running concurrently in parallel workers?",
    answer: "Either wrap each test in a transaction that rolls back in afterEach (fast, though tricky with nested transactions), truncate tables between tests on per-worker DB schemas, or namespace rows by unique per-test tenant IDs."
  },
  {
    id: 171,
    topic: "Determinism",
    question: "How should a mature engineering team manage a flaky test once detected in CI?",
    answer: "Never ignore it or blindly add retries forever. Immediately quarantine or file a high-priority ticket with the captured seed/trace, reproduce locally with --repeat=50, fix the nondeterminism root cause, and restore it to the blocking gate."
  },
  {
    id: 172,
    topic: "Property-Based Testing",
    question: "What is Stateful (Model-Based) Property Testing and what bugs does it find?",
    answer: "You define a tiny, obviously-correct in-memory model alongside your real system (e.g., a cache or state machine). The framework generates random command sequences (create, update, cancel, retry, delete) and verifies the real system matches the model after every step — catching gnarly sequence-dependent bugs."
  },
  {
    id: 173,
    topic: "Property-Based Testing",
    question: "Name four strong invariants you can write for almost any backend service even when exact outputs are complex.",
    answer: "1. Conservation laws (total money across debited/credited accounts stays constant). 2. Idempotency under duplicate webhook/job delivery. 3. Round-trip serialization fidelity. 4. Monotonicity / non-negativity bounds (balances/counts never drop below zero)."
  },
  {
    id: 174,
    topic: "Mutation Testing",
    question: "What is an 'Equivalent Mutant' in mutation testing and why does it limit 100% mutation scores?",
    answer: "An equivalent mutant changes code syntax without altering observable behavior (e.g., changing i < len to i != len in a step-1 loop). No test can kill it, so teams aim for strong mutation scores (~80–90% on critical domain modules) rather than chasing 100%."
  },
  {
    id: 175,
    topic: "Fuzz Testing",
    question: "How does Coverage-Guided Fuzzing (AFL, libFuzzer, Go fuzz) differ from basic Property-Based Testing?",
    answer: "Coverage-guided fuzzers instrument binary/bytecode branches and mutate inputs specifically to explore previously unreached code paths — making them extraordinary at uncovering parser crashes, infinite loops, and memory/DoS vulnerabilities."
  },
  {
    id: 176,
    topic: "Determinism",
    question: "Why should tests randomize their execution order periodically in CI?",
    answer: "Running tests in a seeded shuffled order immediately exposes hidden global state leaks and implicit ordering dependencies between Test A and Test B before they cause mysterious failures later."
  },

  // --- Advanced Contracts, Regression & Verification Discipline (177–184) ---
  {
    id: 177,
    topic: "Contract Testing",
    question: "What constitutes a backward-compatible vs. breaking API contract change?",
    answer: "Backward-compatible: adding an optional request field or adding a new response field (tolerant reader). Breaking: removing/renaming a field, making an optional input required, changing a field's type/format, or tightening enum values."
  },
  {
    id: 178,
    topic: "Contract Testing",
    question: "What is Postel's Law (Tolerant Reader pattern) in API consumers and why does it prevent brittle integrations?",
    answer: "Consumers should ignore unknown extra JSON fields rather than crashing on strict unknown-key rejection, allowing providers to evolve responses additively without coordinating lockstep deployments."
  },
  {
    id: 179,
    topic: "Verification",
    question: "How do Shadow Traffic (Dark Launches) and Canary Releases complement pre-merge CI tests?",
    answer: "CI tests synthetic scenarios; shadow traffic mirrors real production traffic shapes asynchronously to a new version without affecting users, while canaries expose 1–5% of live traffic with automated SLO rollback gates."
  },
  {
    id: 180,
    topic: "Verification",
    question: "What is Chaos Engineering / Fault Injection and how is it done safely?",
    answer: "Deliberately injecting controlled failures (latency, packet loss, replica failover, dependency 503s) in a bounded blast radius to verify timeouts, circuit breakers, and fallbacks actually work before a real outage tests them for you."
  },
  {
    id: 181,
    topic: "CI/CD Verification",
    question: "What is a Merge Queue and why do high-velocity repositories need one?",
    answer: "Two PRs can each pass CI against main individually yet break when both merge together (semantic conflict). A Merge Queue tests batches of PRs rebased onto the exact upcoming main commit before fast-forwarding, keeping main perpetually green."
  },
  {
    id: 182,
    topic: "Verification",
    question: "How do you safely test background queues and scheduled jobs before production?",
    answer: "Explicitly test duplicate job delivery (idempotency), out-of-order events, partial mid-flight crashes with retries, dead-letter queue (DLQ) routing after max attempts, and poisoning with malformed payloads."
  },
  {
    id: 183,
    topic: "Verification",
    question: "Why must schema migrations be tested against a production-sized dataset clone rather than an empty dev database?",
    answer: "An ALTER TABLE or unindexed backfill takes 5 ms on 50 dev rows and locks production writes for 25 minutes on 50 million rows. Testing on realistic row counts catches lock waits, bloat, and query-plan regressions."
  },
  {
    id: 184,
    topic: "Verification",
    question: "What is Test Impact Analysis (affected-only test selection) and what is its trade-off?",
    answer: "Running only tests reachable from changed files in the dependency graph speeds up PR feedback dramatically, but hidden dynamic/config/DB dependencies can slip through — so full suites still run in merge queues or nightly."
  },

  // --- Advanced Technical Writing, RFCs & ADRs (185–190) ---
  {
    id: 185,
    topic: "Technical Writing",
    question: "How do you run an asynchronous RFC review effectively across timezones so it reaches a firm decision?",
    answer: "Set an explicit Review Deadline, name the single DRI (Directly Responsible Individual / Approver), highlight 2–3 specific Open Questions needing input, resolve minor comments async, and hold a focused live meeting ONLY for unresolved high-stakes disagreements."
  },
  {
    id: 186,
    topic: "Technical Writing",
    question: "Explain Jeff Bezos's 'One-Way Door vs. Two-Way Door' framework in architectural decision making.",
    answer: "Two-way doors are easily reversible (picking a UI helper or internal cache TTL) — decide quickly with lightweight review. One-way doors are costly to reverse (public API contracts, primary DB engine, auth token scheme) — invest in a rigorous RFC, prototypes, and ADR."
  },
  {
    id: 187,
    topic: "Technical Writing",
    question: "What is a 'Pre-Mortem' section in a high-stakes Technical Design Doc?",
    answer: "Before writing code, the team imagines it is 6 months later and the project failed catastrophically, then brainstorms the top 5 likely causes (migration stall, cost explosion, vendor limit) and designs mitigations upfront."
  },
  {
    id: 188,
    topic: "Technical Writing",
    question: "How do you write an objective trade-off matrix without subtly biasing reviewers toward your preferred option?",
    answer: "State evaluation criteria and constraints BEFORE scoring options, include genuine weaknesses of your preferred choice (e.g., higher latency or operational cost), and explicitly note under what future condition a rejected option would become the better choice."
  },
  {
    id: 189,
    topic: "Technical Writing",
    question: "What belongs in a Runbook vs. a Design Doc?",
    answer: "A Design Doc explains WHY a system was built a certain way. A Runbook is an operational playbook for 3 AM on-call: exact symptoms, dashboard links, diagnostic commands, safe mitigation steps, and escalation contacts."
  },
  {
    id: 190,
    topic: "Technical Writing",
    question: "How do you prevent documentation rot in fast-moving codebases?",
    answer: "Keep docs close to code in Git (ADRs, Mermaid diagrams, OpenAPI specs generated or verified by CI), delete obsolete pages ruthlessly, and treat updating runbooks/contracts as part of the PR Definition of Done."
  },

  // --- Advanced Code Reviews & Async Communication (191–195) ---
  {
    id: 191,
    topic: "Code Reviews",
    question: "What are Stacked PRs and how do they solve the problem of reviewing large multi-week features?",
    answer: "Breaking a big feature into a sequence of small, dependent PRs (PR1: DB schema -> PR2: domain service -> PR3: API route -> PR4: UI) so each PR is ~200 lines, reviewable in 15 minutes, and safely mergeable behind a feature flag."
  },
  {
    id: 192,
    topic: "Code Reviews",
    question: "How should a senior reviewer handle a disagreement over architecture during a PR review?",
    answer: "Move off endless threaded GitHub comments into a quick 10-minute pairing call or huddle, align on shared constraints (correctness, latency, maintainability), defer pure style preferences to the author, and document the decision back in the PR."
  },
  {
    id: 193,
    topic: "Code Reviews",
    question: "What is the reviewer's prioritized checklist (highest-value bugs to look for first)?",
    answer: "1. Correctness & edge cases (nulls, boundaries, concurrency, retries). 2. Security & authorization boundaries (IDOR, injection, secret leaks). 3. Data integrity & migrations. 4. Failure modes & observability. 5. Maintainability & clarity. Leave formatting to CI."
  },
  {
    id: 194,
    topic: "Async Communication",
    question: "How do you write a high-signal weekly engineering status update for leadership?",
    answer: "Use a tight scannable structure: TL;DR status (Green/Yellow/Red), Key Wins shipped (impact, not just tasks), Risks/Blockers with specific ask/owner, and Next Week's Top 3 priorities — readable in under 60 seconds."
  },
  {
    id: 195,
    topic: "Communication",
    question: "What is 'Disagree and Commit' and when is it healthy vs. harmful?",
    answer: "Healthy when a reversible or judgment-call decision is made after your concerns were heard — you execute wholeheartedly without passive resistance. Harmful when hiding critical security, legal, or data-loss risks that require formal escalation."
  },

  // --- Advanced Incidents, Postmortems, Diagrams & Stakeholders (196–200) ---
  {
    id: 196,
    topic: "Incident Comms",
    question: "Explain the Incident Command System (ICS) roles during a SEV-1 outage.",
    answer: "Incident Commander (IC) coordinates overall strategy and decisions (doesn't touch keyboards); Operations/Tech Leads investigate and mitigate; Comms Lead owns internal/external status cadence; Scribe records timestamps and key actions for the postmortem."
  },
  {
    id: 197,
    topic: "Postmortems",
    question: "Why do modern resilience engineers reject the 'Single Root Cause' fallacy in complex distributed systems?",
    answer: "Major outages almost never stem from one mistake; they result from multiple interacting contributing factors (Swiss Cheese model): a subtle code edge case + an unrepresentative load test + missing circuit breaker + noisy alerts. Fixing all layers yields real resilience."
  },
  {
    id: 198,
    topic: "Postmortems",
    question: "How do you prevent postmortem action items from quietly dying in the backlog?",
    answer: "Limit postmortems to 2–4 high-leverage P0/P1 preventative actions (not 25 wish-list items), assign a single named owner and due date to each, track them in sprint planning, and review overdue P0 reliability items weekly with engineering leadership."
  },
  {
    id: 199,
    topic: "Diagrams",
    question: "Why is Mermaid (diagrams-as-code) often superior to static PNG exports from GUI tools for engineering docs?",
    answer: "Mermaid diagrams live as plain text in Git, diff cleanly in PRs, render natively in GitHub/GitLab/Notion, can be updated in 10 seconds alongside code changes, and never get locked inside an ex-employee's private design account."
  },
  {
    id: 200,
    topic: "Stakeholder Alignment",
    question: "How should a Staff/Senior engineer deliver bad news (a slipped deadline or unexpected outage risk) to executives?",
    answer: "Deliver it early with zero sugarcoating using the Pyramid Principle: (1) Clear bottom line & impact, (2) Concise factual cause without blaming others, (3) 2–3 concrete options with scope/timeline/risk trade-offs, and (4) Your explicit recommendation."
  }
];

module.exports = mathTestingCommsAdvanced;
