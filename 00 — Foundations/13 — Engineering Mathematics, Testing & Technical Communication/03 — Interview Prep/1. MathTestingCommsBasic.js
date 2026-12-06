// Milestone 13 — Engineering Mathematics, Testing & Technical Communication
// Interview Prep: Basic (Questions 1–100)

const mathTestingCommsBasic = [
  // --- Discrete Math, Logic, Sets, Relations & Graphs (1–14) ---
  {
    id: 1,
    topic: "Discrete Logic",
    question: "What is the difference between propositional logic and predicate logic in programming?",
    answer: "Propositional logic combines standalone true/false statements (like isAdmin && isActive). Predicate logic adds variables and quantifiers over collections: 'for all' (every()) and 'there exists' (some())."
  },
  {
    id: 2,
    topic: "Discrete Logic",
    question: "State De Morgan's two laws and show how they prevent bugs in if-statements.",
    answer: "!(A && B) === (!A || !B) and !(A || B) === (!A && !B). When inverting an authorization guard like (isActive && hasPaid), forgetting to flip && to || lets unpaid active users bypass the guard."
  },
  {
    id: 3,
    topic: "Discrete Logic",
    question: "What is 'vacuous truth' and how does it cause bugs in JavaScript's Array.prototype.every()?",
    answer: "A universal statement over an empty set is automatically true because no counterexample exists. Therefore [].every(fn) returns true! If you check approvals.every(a => a.ok) without checking approvals.length > 0, zero approvals passes."
  },
  {
    id: 4,
    topic: "Discrete Logic",
    question: "What is the contrapositive of an implication P -> Q, and why is it useful?",
    answer: "The contrapositive is !Q -> !P, and it is ALWAYS logically equivalent to P -> Q. In debugging, if 'cached => fast' is true, then 'slow => not cached' is guaranteed true, whereas the converse ('fast => cached') is not."
  },
  {
    id: 5,
    topic: "Discrete Logic",
    question: "How is logical implication (P -> Q) rewritten using only NOT and OR?",
    answer: "P -> Q is logically identical to (!P || Q). It is false ONLY when P is true and Q is false."
  },
  {
    id: 6,
    topic: "Sets & SQL",
    question: "What is set cardinality and how does the inclusion-exclusion principle compute |A ∪ B|?",
    answer: "Cardinality |A| is the count of unique elements in set A. Inclusion-exclusion states |A ∪ B| = |A| + |B| - |A ∩ B|, subtracting the overlap so shared items are not counted twice."
  },
  {
    id: 7,
    topic: "Sets & SQL",
    question: "How do set intersection, union, and difference map to SQL JOINs?",
    answer: "Intersection (A ∩ B) maps to INNER JOIN; Union (A ∪ B) maps to FULL OUTER JOIN or UNION; Set Difference (A \\ B) maps to LEFT JOIN ... WHERE B.id IS NULL (or EXCEPT)."
  },
  {
    id: 8,
    topic: "Sets & SQL",
    question: "What is a Cartesian product (A x B) and why is it dangerous in SQL?",
    answer: "A x B pairs every element of A with every element of B, producing |A| * |B| rows. An accidental CROSS JOIN or non-unique join key on two 10,000-row tables explodes into 100 million rows and can OOM the database."
  },
  {
    id: 9,
    topic: "Relations",
    question: "What three properties define an equivalence relation, and where do engineers use it?",
    answer: "Reflexive (a ~ a), Symmetric (a ~ b implies b ~ a), and Transitive (a ~ b and b ~ c implies a ~ c). Equivalence relations partition datasets into disjoint buckets — the foundation of SQL GROUP BY and Union-Find."
  },
  {
    id: 10,
    topic: "Relations & Graphs",
    question: "What is a partial order and how does it relate to a Directed Acyclic Graph (DAG)?",
    answer: "A partial order is reflexive, antisymmetric (no cycles), and transitive, where some elements need not be comparable. Dependency graphs like npm packages, Git commits, and CI pipelines are modeled as DAGs."
  },
  {
    id: 11,
    topic: "Graphs",
    question: "What is a topological sort and when does one exist?",
    answer: "A topological sort lists graph vertices in a linear order such that for every directed edge U -> V, U appears before V. A valid topological sort exists if and only if the directed graph is acyclic (a DAG)."
  },
  {
    id: 12,
    topic: "Discrete Math",
    question: "State the Pigeonhole Principle in plain English.",
    answer: "If you put more than N items (pigeons) into N containers (pigeonholes), at least one container must hold at least two items."
  },
  {
    id: 13,
    topic: "Discrete Math",
    question: "How does the Pigeonhole Principle prove that hash collisions are unavoidable?",
    answer: "Any fixed-length hash (like 256-bit SHA-256) has a finite number of outputs (2^256), while possible input messages are infinite. Mapping an infinite set into a finite set guarantees multiple inputs share a hash."
  },
  {
    id: 14,
    topic: "Discrete Math",
    question: "Why does the Pigeonhole Principle prove no lossless compressor can shrink EVERY possible file?",
    answer: "There are 2^N distinct N-bit files, but only 2^N - 1 shorter bit strings of length 0 to N - 1. Because there aren't enough shorter outputs to uniquely represent every N-bit file, some files must stay the same size or grow."
  },

  // --- Logarithms, Exponentials, Modulo & Combinatorics (15–28) ---
  {
    id: 15,
    topic: "Logarithms",
    question: "What does log2(N) mean intuitively in computer science?",
    answer: "log2(N) is the number of times you can divide N in half until you reach 1 — equivalently, the number of binary bits needed to uniquely address N items, or the worst-case steps of binary search."
  },
  {
    id: 16,
    topic: "Logarithms",
    question: "Roughly how many binary search comparisons are needed for 1 million and 1 billion sorted items?",
    answer: "About 20 steps for 1 million (2^20 ≈ 1.05M) and about 30 steps for 1 billion (2^30 ≈ 1.07B). Multiplying data by 1,000x adds only ~10 extra steps."
  },
  {
    id: 17,
    topic: "Logarithms",
    question: "Why do relational database indexes use B-Trees instead of binary search trees?",
    answer: "B-Trees store hundreds of keys per disk page (high branching factor B), changing tree height from log2(N) (~30 hops for 1B rows) to log_B(N) (~3–4 disk page reads)."
  },
  {
    id: 18,
    topic: "Exponentials",
    question: "Why is exponential growth O(2^n) devastating for algorithms yet great for cryptographic keys?",
    answer: "Each +1 to n doubles the work. For an algorithm, n=50 becomes ~10^15 operations (unusable). For symmetric keys, adding 1 bit doubles brute-force effort, making 128-bit and 256-bit keys infeasible to crack."
  },
  {
    id: 19,
    topic: "Exponentials",
    question: "What is exponential backoff with jitter and why do retries need jitter?",
    answer: "Exponential backoff doubles wait time after each failed attempt (capped at a maximum). Adding random jitter spreads client retries across time so thousands of clients don't slam a recovering server simultaneously (thundering herd)."
  },
  {
    id: 20,
    topic: "Modular Arithmetic",
    question: "List three common uses of modular arithmetic (a mod n) in software systems.",
    answer: "Mapping hash values to array/shard buckets (hash % buckets), wrapping indices in circular ring buffers ((i + 1) % cap), and round-robin scheduling across worker pools."
  },
  {
    id: 21,
    topic: "Modular Arithmetic",
    question: "What is the negative modulo pitfall in JavaScript, Java, C, and Go?",
    answer: "In those languages, % computes truncated remainder rather than Euclidean modulo, so -1 % 8 returns -1 instead of 7. Indexing an array or shard with a negative hash crashes or returns undefined."
  },
  {
    id: 22,
    topic: "Modular Arithmetic",
    question: "How do you compute a guaranteed non-negative modulo in JavaScript?",
    answer: "Use ((a % n) + n) % n, which always wraps any negative or positive integer a into the safe range 0 .. n - 1."
  },
  {
    id: 23,
    topic: "Combinatorics",
    question: "What is the difference between permutations (nPr) and combinations (nCr)?",
    answer: "Permutations count ordered arrangements (1st, 2nd, 3rd place: order matters). Combinations count unordered subsets (picking 3 servers out of 10 for a quorum: order does not matter)."
  },
  {
    id: 24,
    topic: "Combinatorics",
    question: "How many unique unordered pairs exist among k items?",
    answer: "C(k, 2) = k * (k - 1) / 2. For example, 10 microservices talking pairwise have 10 * 9 / 2 = 45 distinct network edges."
  },
  {
    id: 25,
    topic: "Combinatorics",
    question: "What is the Birthday Paradox in plain English?",
    answer: "In a group of just 23 people, there is a >50% chance two share a birthday — because you compare all 253 pairs of people against each other, not just against one fixed date."
  },
  {
    id: 26,
    topic: "Combinatorics",
    question: "For a b-bit random ID space (N = 2^b), roughly when does a 50% collision risk occur?",
    answer: "Around k ≈ 1.177 * sqrt(N) = 1.177 * 2^(b/2). Because of the square root, collision resistance has half the bit strength of the raw bit length."
  },
  {
    id: 27,
    topic: "Combinatorics",
    question: "Why is a 32-bit random integer unsafe as a primary key for a 100,000-row table?",
    answer: "A 32-bit space holds ~4.29 billion values, so its 50% Birthday Paradox collision point is only ~77,163 records. At 100,000 rows, a collision is already more likely than not!"
  },
  {
    id: 28,
    topic: "Combinatorics",
    question: "How many random bits does UUIDv4 contain, and why is it safe against accidental collisions?",
    answer: "UUIDv4 has 122 random bits (6 bits are reserved for version/variant). A 50% collision requires generating roughly 2.7 x 10^18 IDs — astronomically larger than typical application lifetimes."
  },

  // --- Probability, Statistics, Distributions & A/B Testing (29–42) ---
  {
    id: 29,
    topic: "Probability",
    question: "What does conditional probability P(A | B) mean?",
    answer: "It is the probability that event A occurs given that event B is already known to have occurred. Note that P(A | B) is generally NOT equal to P(B | A)."
  },
  {
    id: 30,
    topic: "Probability",
    question: "State Bayes' Theorem and explain what 'base rate' (prior) means.",
    answer: "P(A | B) = [P(B | A) * P(A)] / P(B). The base rate P(A) is how frequently event A happens overall before observing the signal B."
  },
  {
    id: 31,
    topic: "Probability",
    question: "Why can a 99%-accurate anomaly alert still produce mostly false alarms?",
    answer: "If real incidents are rare (e.g., 0.1% base rate), a 1% false-positive rate applied to the 99.9% healthy traffic generates roughly 10x more false alarms than real catches — causing severe alert fatigue."
  },
  {
    id: 32,
    topic: "Statistics",
    question: "What is the difference between Mean (average) and Median (p50)?",
    answer: "Mean sums all values and divides by count, making it highly sensitive to extreme outliers. Median is the exact middle value (50% faster, 50% slower) and reflects the typical user experience."
  },
  {
    id: 33,
    topic: "Statistics",
    question: "What do p95 and p99 latency metrics tell an engineer?",
    answer: "p95 means 95% of requests completed within that duration (5% were slower); p99 means 99% completed within that duration (the slowest 1% exceeded it). They reveal tail latency pain hidden by averages."
  },
  {
    id: 34,
    topic: "Statistics",
    question: "Why do web request latencies follow a heavy-tailed (log-normal) distribution instead of a bell curve?",
    answer: "Latency has a hard floor at 0 ms (cannot be negative), while cache misses, lock contention, GC pauses, and TCP retransmits produce infrequent but massive slowdowns stretching the right tail."
  },
  {
    id: 35,
    topic: "Statistics",
    question: "What do variance and standard deviation measure?",
    answer: "Variance is the average squared distance from the mean; standard deviation (sigma) is the square root of variance, returning spread to the original units (like milliseconds) to quantify jitter/predictability."
  },
  {
    id: 36,
    topic: "Statistics",
    question: "Why should you never average p99 latencies across multiple servers?",
    answer: "Percentiles are non-additive. Averaging per-server p99s ignores traffic imbalance and tail distribution shape, producing a mathematically meaningless number. Aggregate histograms or sketches (HDR/DDSketch) instead."
  },
  {
    id: 37,
    topic: "A/B Testing",
    question: "What is a p-value in an A/B test, in plain English?",
    answer: "Assuming there is truly NO difference between Control and Treatment (the null hypothesis), the p-value is the probability of observing a difference at least as extreme as yours purely by random luck."
  },
  {
    id: 38,
    topic: "A/B Testing",
    question: "What is the 'peeking problem' in A/B testing?",
    answer: "Checking p-values repeatedly during an experiment and stopping the moment p < 0.05 drastically inflates your false-positive rate (often to 25–40%) because random fluctuations naturally cross 0.05 temporarily."
  },
  {
    id: 39,
    topic: "A/B Testing",
    question: "Why must you calculate required sample size before launching an A/B test?",
    answer: "Without enough users for your target Minimum Detectable Effect (MDE), the test is underpowered: you either miss genuine improvements (false negatives) or react to noisy statistical flukes."
  },
  {
    id: 40,
    topic: "A/B Testing",
    question: "What is Simpson's Paradox in product analytics?",
    answer: "A trend that appears in every individual subgroup (e.g., Variant B wins on both Mobile and Desktop) can reverse when combined into a single aggregate if traffic weights differ unevenly across subgroups."
  },
  {
    id: 41,
    topic: "A/B Testing",
    question: "What is a Sample Ratio Mismatch (SRM) and what does it indicate?",
    answer: "SRM occurs when observed traffic split (e.g., 53% A / 47% B) significantly deviates from the intended 50/50 split. It signals a serious instrumentation, bot, redirect, or caching bug that invalidates the test."
  },
  {
    id: 42,
    topic: "Probability",
    question: "If one page makes 20 parallel API calls and each has a 1% chance of being slow (p99), what is the chance the user sees at least one slow call?",
    answer: "1 - (0.99)^20 ≈ 18.2%! Fan-out architectures amplify tail latency dramatically, which is why p99 matters far more than p50 in microservices."
  },

  // --- Linear Algebra in Modern Software (43–54) ---
  {
    id: 43,
    topic: "Linear Algebra",
    question: "What is the difference between a scalar and a vector in software engineering?",
    answer: "A scalar is a single number (e.g., temperature = 22). A vector is an ordered array of numbers representing spatial coordinates ([x, y, z]) or numerical features (like a 1,536-dim AI text embedding)."
  },
  {
    id: 44,
    topic: "Linear Algebra",
    question: "How is the L2 norm (magnitude/length) of a vector calculated?",
    answer: "Square every component, sum them up, and take the square root: ||v|| = sqrt(v1^2 + v2^2 + ... + vn^2). It is the multi-dimensional Pythagorean theorem."
  },
  {
    id: 45,
    topic: "Linear Algebra",
    question: "How do you compute the dot product of two vectors A and B?",
    answer: "Multiply matching indices and sum the products: A · B = A1*B1 + A2*B2 + ... + An*Bn. Both vectors must have the exact same dimension."
  },
  {
    id: 46,
    topic: "Linear Algebra",
    question: "What is Cosine Similarity and what range of values can it return?",
    answer: "Cosine similarity is (A · B) / (||A|| * ||B||), returning values from -1 (exact opposite direction), through 0 (orthogonal/unrelated), to +1 (identical direction)."
  },
  {
    id: 47,
    topic: "Linear Algebra",
    question: "Why is Cosine Similarity widely used in AI embeddings and RAG semantic search?",
    answer: "It compares the angle (direction of meaning) between query and document embeddings while ignoring magnitude differences caused by document length or word repetition."
  },
  {
    id: 48,
    topic: "Linear Algebra",
    question: "What performance optimization happens when all embeddings are pre-normalized to unit length (||v|| = 1)?",
    answer: "When ||A|| = 1 and ||B|| = 1, the denominator ||A|| * ||B|| becomes 1, so Cosine Similarity equals the raw dot product — avoiding expensive square roots and divisions at query time."
  },
  {
    id: 49,
    topic: "Linear Algebra",
    question: "What are orthogonal vectors and what is their dot product?",
    answer: "Orthogonal vectors sit at a 90-degree angle to each other (completely independent directions). Their dot product and cosine similarity are both exactly 0."
  },
  {
    id: 50,
    topic: "Linear Algebra",
    question: "What is the dimension rule for multiplying two matrices A and B?",
    answer: "If A has shape (M x K) and B has shape (K x N), the inner dimensions (K) must match, and the resulting matrix has shape (M x N)."
  },
  {
    id: 51,
    topic: "Linear Algebra",
    question: "Is matrix multiplication commutative (does A * B always equal B * A)?",
    answer: "No! In general A * B != B * A. In 2D/3D graphics and CSS transforms, rotating first then translating lands an element in a completely different position than translating first then rotating."
  },
  {
    id: 52,
    topic: "Linear Algebra",
    question: "How does CSS use matrices under the hood?",
    answer: "Every CSS transform (translate, scale, rotate, skew) composes into a 3x3 homogeneous affine transformation matrix (exposed as transform: matrix(a, b, c, d, tx, ty) or matrix3d() for 4x4 3D transforms)."
  },
  {
    id: 53,
    topic: "Linear Algebra",
    question: "Why are GPUs so much faster than CPUs for training and running neural networks?",
    answer: "Neural network layers consist primarily of massive parallel matrix multiplications (W * x + b). GPUs have thousands of tiny cores built specifically to run parallel multiply-accumulate math simultaneously."
  },
  {
    id: 54,
    topic: "Linear Algebra",
    question: "Why do vector databases use Approximate Nearest Neighbor (ANN) indexes like HNSW instead of exact k-d trees?",
    answer: "Due to the curse of dimensionality, classical spatial trees degrade to brute-force scans above ~20 dimensions. ANN algorithms like HNSW navigate proximity graphs to achieve >95% recall in milliseconds."
  },

  // --- Testing Foundations (55–66) ---
  {
    id: 55,
    topic: "Testing Foundations",
    question: "What are the three layers of the classic Testing Pyramid?",
    answer: "A large base of fast Unit tests, a medium middle layer of Integration tests, and a small top cap of End-to-End (E2E) tests."
  },
  {
    id: 56,
    topic: "Testing Foundations",
    question: "How does the Testing Trophy differ from the Testing Pyramid?",
    answer: "The Testing Trophy adds Static Analysis (TypeScript/linters) as the base and allocates the largest share of tests to Integration tests, which often deliver the highest bug-catching ROI in modern web/API apps."
  },
  {
    id: 57,
    topic: "Testing Foundations",
    question: "What does the AAA pattern stand for in structuring a test?",
    answer: "Arrange (set up inputs and state), Act (invoke the single behavior under test), and Assert (verify the observable outcome). It makes tests immediately readable and focused."
  },
  {
    id: 58,
    topic: "Testing Foundations",
    question: "Why should tests verify behavior rather than implementation details?",
    answer: "Behavior tests verify observable inputs/outputs/state so safe internal refactors stay green. Implementation-detail tests break on harmless rewrites, creating maintenance drag and false alarms."
  },
  {
    id: 59,
    topic: "Testing Foundations",
    question: "What is Equivalence Partitioning?",
    answer: "Dividing an input domain into classes where the system should behave identically (e.g., valid ages 18–120, under-18 invalid, over-120 invalid) so you pick one representative value per class instead of redundant inputs."
  },
  {
    id: 60,
    topic: "Testing Foundations",
    question: "What is Boundary-Value Analysis and why is it so effective?",
    answer: "Testing right at and just adjacent to partition edges (min-1, min, min+1, max-1, max, max+1). Off-by-one errors (< vs <=) hide almost exclusively on these boundaries."
  },
  {
    id: 61,
    topic: "Testing Foundations",
    question: "Why does 100% line coverage NOT guarantee your code is bug-free?",
    answer: "Line coverage only measures execution, not assertion quality. A test with no assertions still yields 100% coverage, and coverage never detects missing edge-case branches or forgotten auth checks."
  },
  {
    id: 62,
    topic: "Testing Foundations",
    question: "What is the difference between line coverage and branch coverage?",
    answer: "Line coverage checks whether a line ran at least once. Branch coverage checks whether BOTH the true and false paths of every if/ternary/switch condition were exercised."
  },
  {
    id: 63,
    topic: "Testing Foundations",
    question: "When is an End-to-End (E2E) test worth its slower execution time?",
    answer: "For revenue-critical or safety-critical full user flows (like signup -> checkout -> entitlement) where wiring between browser, auth, API, database, and third-party redirect must work seamlessly."
  },
  {
    id: 64,
    topic: "Testing Foundations",
    question: "What makes a good unit test candidate vs. an integration test candidate?",
    answer: "Pure functions (pricing math, parsers, validators, state machines) are ideal for unit tests. SQL queries, transactions, auth middleware, and API serialization belong in integration tests."
  },
  {
    id: 65,
    topic: "Testing Foundations",
    question: "Why should UI tests query elements by accessible role or label rather than CSS class names?",
    answer: "Querying by role/label (getByRole, getByLabelText) tests the app the way real users and screen readers experience it — and doesn't break when styling classes change."
  },
  {
    id: 66,
    topic: "Testing Foundations",
    question: "Why should every important API or UI feature explicitly test error and empty states?",
    answer: "Happy-path-only tests miss crashes on null data, empty arrays, 403 unauthorized responses, network timeouts, and duplicate button clicks — which are where real production outages happen."
  },

  // --- Test Doubles, Determinism & Property Testing (67–76) ---
  {
    id: 67,
    topic: "Test Doubles",
    question: "Name the five standard types of test doubles.",
    answer: "Dummy, Stub, Spy, Mock, and Fake (defined by Gerard Meszaros)."
  },
  {
    id: 68,
    topic: "Test Doubles",
    question: "What is the difference between a Stub and a Mock?",
    answer: "A Stub provides canned responses to indirect inputs (state verification). A Mock pre-defines strict interaction expectations (exact methods, arguments, call counts) and fails the test if calls differ."
  },
  {
    id: 69,
    topic: "Test Doubles",
    question: "What is a Fake and why do senior engineers prefer Fakes over Mocks for repositories?",
    answer: "A Fake is a lightweight working implementation (like an in-memory Map repository or SQLite DB). It tests real state behavior rather than brittle internal method signatures, surviving refactors cleanly."
  },
  {
    id: 70,
    topic: "Test Doubles",
    question: "What is a Spy in automated testing?",
    answer: "A Spy wraps or replaces a collaborator and records calls (arguments, count, order) so the test can assert on outbound side effects like emails or analytics events after the Act phase."
  },
  {
    id: 71,
    topic: "Determinism",
    question: "What is a flaky test and why is it dangerous to team velocity?",
    answer: "A flaky test passes and fails intermittently without code changes. Teams stop trusting red builds, reflexively click 'Re-run CI', and eventually merge genuine production bugs."
  },
  {
    id: 72,
    topic: "Determinism",
    question: "How do you make time-dependent code (like token expiration or billing cycles) 100% deterministic in tests?",
    answer: "Inject a clock dependency (e.g., now = () => Date.now()) or use controlled fake timers in UTC instead of reading wall-clock time directly or using sleep()."
  },
  {
    id: 73,
    topic: "Determinism",
    question: "Why is calling sleep(500) inside an async test an anti-pattern?",
    answer: "Arbitrary sleeps slow down the entire suite and still flake whenever a CI machine experiences CPU load spikes. Await explicit completion signals or poll readiness conditions with a bounded timeout instead."
  },
  {
    id: 74,
    topic: "Property-Based Testing",
    question: "How does Property-Based Testing differ from normal example-based unit tests?",
    answer: "Instead of hardcoding 2–3 examples, you declare a universal invariant (e.g., decode(encode(x)) === x), and the framework generates hundreds of adversarial inputs to try to break it."
  },
  {
    id: 75,
    topic: "Property-Based Testing",
    question: "What is 'shrinking' in property-based testing tools like fast-check or Hypothesis?",
    answer: "When a random input fails a property, the tool automatically simplifies it step-by-step to the smallest minimal counterexample (e.g., shrinking a 30-item array down to [10, 2])."
  },
  {
    id: 76,
    topic: "Mutation Testing",
    question: "What is Mutation Testing and what does a 'survived mutant' tell you?",
    answer: "Mutation testing injects tiny deliberate bugs (mutants like flipping >= to >) into production code and re-runs tests. A survived mutant means all tests still passed — revealing a weak assertion or missing edge-case test."
  },

  // --- Contract Testing, Regression & CI Gates (77–84) ---
  {
    id: 77,
    topic: "Contract Testing",
    question: "What problem does API Contract Testing solve?",
    answer: "It catches breaking schema/payload mismatches between independently deployed services (like renaming a JSON field or changing a type) in seconds without needing a fragile full-company staging environment."
  },
  {
    id: 78,
    topic: "Contract Testing",
    question: "How does Consumer-Driven Contract Testing (like Pact) work?",
    answer: "Each consumer generates a contract listing only the endpoints and fields it relies on. The provider runs those contracts in its own CI to immediately verify it hasn't broken any consumer."
  },
  {
    id: 79,
    topic: "Regression Testing",
    question: "Why must you watch a regression test FAIL before writing the bug fix?",
    answer: "Watching it fail for the exact expected reason proves the test actually reproduces the bug and isn't a broken test that would pass even when the bug still exists."
  },
  {
    id: 80,
    topic: "Legacy Testing",
    question: "What is a Characterization Test and when do you write one?",
    answer: "A test written against untested legacy code that captures its current observable behavior (including quirks) before refactoring, acting as a safety net so your refactor doesn't accidentally change outputs."
  },
  {
    id: 81,
    topic: "Verification",
    question: "What is a post-deploy Smoke Test?",
    answer: "A tiny, fast set of read-only/synthetic checks executed immediately after deployment against live infrastructure (health endpoint, DB connectivity, TLS cert, critical login/API 200 OK) to catch config/env failures."
  },
  {
    id: 82,
    topic: "CI/CD Verification",
    question: "What is CI test sharding?",
    answer: "Splitting a test suite across N parallel CI runners (e.g., shard 1/4 through 4/4) so total wall-clock PR wait time stays under ~5–10 minutes even as test counts grow."
  },
  {
    id: 83,
    topic: "Verification",
    question: "What is the Expand-and-Contract pattern for zero-downtime database migrations?",
    answer: "First expand (add new column/table while keeping old one active and dual-writing), then backfill and switch reads, and only in a later release contract (drop the old column once old app versions are gone)."
  },
  {
    id: 84,
    topic: "Verification",
    question: "Why is 'compilation succeeded' never sufficient proof of correctness?",
    answer: "A compiler checks syntax and static types, not business logic, authorization rules, SQL constraints, concurrency races, or failure handling. Only executed behavioral verification proves runtime correctness."
  },

  // --- Technical Writing, RFCs, Design Docs & ADRs (85–90) ---
  {
    id: 85,
    topic: "Technical Writing",
    question: "What is the Pyramid Principle in engineering writing?",
    answer: "Start with the conclusion, decision, or ask in the very first paragraph, then layer supporting arguments, trade-offs, and detailed data underneath — never bury the point at the end."
  },
  {
    id: 86,
    topic: "Technical Writing",
    question: "What is the difference between a Design Doc / RFC and an Architecture Decision Record (ADR)?",
    answer: "An RFC/Design Doc is a thorough proposal (2–6 pages) exploring architecture, options, and rollout before building. An ADR is a concise (0.5–1 page), permanent repo record capturing one key decision and its rationale."
  },
  {
    id: 87,
    topic: "Technical Writing",
    question: "Why is an explicit 'Non-Goals' section essential in every Technical Design Doc?",
    answer: "Non-Goals draw clear scope boundaries upfront, preventing review meetings from derailing into unrelated future features or gold-plating."
  },
  {
    id: 88,
    topic: "Technical Writing",
    question: "Why must a good Design Doc include at least 2–3 'Options Considered' (including doing nothing)?",
    answer: "Showing serious alternatives and their trade-offs proves you evaluated the design space objectively rather than cherry-picking your favorite technology."
  },
  {
    id: 89,
    topic: "Technical Writing",
    question: "Why should ADRs live in Git (e.g., docs/adr/) and never be overwritten when a decision changes?",
    answer: "Keeping ADRs in Git versions them alongside code, and marking old ADRs as 'Superseded by ADR-012' preserves institutional history of why past constraints led to past designs."
  },
  {
    id: 90,
    topic: "Technical Writing",
    question: "Why does every production Design Doc require a Rollout and Rollback plan?",
    answer: "Shipping safely requires knowing how to release incrementally (feature flags, canary traffic) and how to abort within minutes if latency, errors, or data integrity degrade."
  },

  // --- Code Reviews, PRs & Async Communication (91–95) ---
  {
    id: 91,
    topic: "Code Reviews",
    question: "Why are small, single-purpose Pull Requests reviewed faster and safer than 1,500-line PRs?",
    answer: "Reviewers suffer cognitive overload on huge diffs and rubber-stamp them ('LGTM'), missing subtle bugs. Small scoped PRs (<300–400 lines) get deep, fast feedback and cleaner rollbacks."
  },
  {
    id: 92,
    topic: "Code Reviews",
    question: "What should a Pull Request description focus on?",
    answer: "Focus on WHY the change exists, key trade-offs, areas needing extra review scrutiny, and concrete verification proof (test commands run, edge cases checked, screenshots) — not merely restating file names."
  },
  {
    id: 93,
    topic: "Code Reviews",
    question: "What are Conventional Comments in code reviews?",
    answer: "Prefixing review feedback with clear intent labels like 'issue (blocking):', 'suggestion (non-blocking):', 'nit (non-blocking):', 'question:', and 'praise:' so authors immediately know severity and tone."
  },
  {
    id: 94,
    topic: "Async Communication",
    question: "Why is sending just 'Hey' in team chat an async communication anti-pattern?",
    answer: "It forces an unnecessary back-and-forth delay. Instead, bundle context, what you already tried, your specific question, and urgency into a single self-contained message."
  },
  {
    id: 95,
    topic: "Bug Reports",
    question: "What five elements make a high-signal bug report?",
    answer: "Environment/version, minimal step-by-step reproduction, expected behavior, actual behavior (with exact error/stack trace/request ID), and customer impact or workaround."
  },

  // --- Incident Communication, Postmortems & Diagrams (96–100) ---
  {
    id: 96,
    topic: "Incident Comms",
    question: "Why should an Incident Commander assign a separate Communications Lead during a major outage?",
    answer: "Separating communications lets engineers stay focused on diagnosing and mitigating the outage while stakeholders and customers still receive timely, calm, structured updates."
  },
  {
    id: 97,
    topic: "Incident Comms",
    question: "During an active outage, why is committing to a 'next update time' better than guessing a fix ETA?",
    answer: "Guessing an ETA and missing it erodes trust immediately. Sharing current blast radius, active mitigation, and a guaranteed next UTC update timestamp keeps stakeholders calm and informed."
  },
  {
    id: 98,
    topic: "Postmortems",
    question: "What is the core philosophy of a Blameless Postmortem?",
    answer: "Assume engineers acted reasonably given available information and tools; treat human error as a symptom of missing system guardrails, and harden the system rather than punishing individuals."
  },
  {
    id: 99,
    topic: "Diagrams",
    question: "What are the four zoom levels of the C4 architecture diagram model?",
    answer: "Level 1: System Context (users & external systems), Level 2: Containers (deployable apps/DBs/queues), Level 3: Components (modules inside a container), and Level 4: Code."
  },
  {
    id: 100,
    topic: "Stakeholder Alignment",
    question: "How should engineers frame technical debt or reliability work for non-technical stakeholders?",
    answer: "Translate jargon into business outcomes: customer risk, outage impact, delivery velocity gained, cost savings, and explicit scope/timeline trade-off options."
  }
];

module.exports = mathTestingCommsBasic;
