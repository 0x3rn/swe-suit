/**
 * Module 12 — Performance, Complexity & Capacity Reasoning: Advanced Interview Prep (Q101–Q200)
 * Senior & Staff engineering deep-dive Q&As covering HDR Histograms, Hedged Requests, NUMA & False Sharing,
 * M/G/1 Variance & Kingman's Formula, CoDel/Little's Law Control, Singleflight/Probabilistic Early Expiration,
 * B-Tree Page Splits & MVCC Vacuum, USL Parameter Fitting, Telemetry Cardinality, and Multi-Window Burn Alerts.
 */

const performanceCapacityAdvanced = [
  // Lesson 1 Advanced: Tail Latency, Histograms & Hedging (Q101–Q110)
  {
    id: 101,
    topic: "Advanced Tail Latency & Histograms",
    question: "How do HDR Histograms and DDSketch achieve bounded relative error across wide latency ranges without storing every raw sample?",
    answer: "Instead of uniform linear buckets (which either waste RAM or lose precision at small values), HDR Histograms and DDSketch use logarithmically spaced buckets so relative precision (e.g., 1% error) holds accurately from 1 microsecond up to 10 minutes using only a few kilobytes of memory."
  },
  {
    id: 102,
    topic: "Advanced Tail Latency & Histograms",
    question: "Why can Prometheus linear/coarse histogram buckets misestimate p99, and how do Prometheus Native Histograms fix this?",
    answer: "Classic Prometheus histograms interpolate linearly inside wide static buckets (e.g., 100 ms to 500 ms), causing huge estimation error if traffic shifts. Native Histograms use dynamic exponential buckets with bounded relative error and zero manual bucket tuning."
  },
  {
    id: 103,
    topic: "Advanced Tail Latency & Histograms",
    question: "When are Hedged Requests dangerous, and what safeguards make them production-safe?",
    answer: "Hedging non-idempotent writes (like charging a card) causes duplicate mutations, and hedging during overload adds extra traffic that accelerates a meltdown. Safeguards: hedge ONLY idempotent reads, wait until p95 before hedging (caps overhead at ~5%), enforce a fleet-wide token bucket/retry budget, and cancel losing requests."
  },
  {
    id: 104,
    topic: "Advanced Tail Latency & Histograms",
    question: "How do Tied Requests improve on simple Hedged Requests?",
    answer: "With Tied Requests (from 'The Tail at Scale'), the client sends the request to two replicas simultaneously and includes the other replica's ID. The first replica to start executing immediately sends a fast cancellation message to the other replica's queue, slashing redundant work."
  },
  {
    id: 105,
    topic: "Advanced Tail Latency & Histograms",
    question: "Why do multimodal latency distributions (e.g., cache hit = 2 ms, cache miss = 90 ms) fool single-number summaries?",
    answer: "A bimodal distribution has two peaks; mean (say 11 ms) falls in an empty valley where no real request lands, and p95 might flip violently from 2 ms to 90 ms when hit rate moves from 96% to 94%. Always segment latency histograms by cache hit/miss status and route."
  },
  {
    id: 106,
    topic: "Advanced Tail Latency & Histograms",
    question: "How do you distinguish true server-side tail latency from client-side network/browser jitter?",
    answer: "Compare edge/load-balancer server-processing duration (`upstream_response_time`) against Real User Monitoring (RUM) Navigation/Resource Timing and trace spans. High client duration with low LB duration points to mobile networks, DNS, TLS, or main-thread JS blocking."
  },
  {
    id: 107,
    topic: "Advanced Tail Latency & Histograms",
    question: "Why does deadline propagation across microservice chains beat hardcoded per-hop timeouts?",
    answer: "If Service A gives up after 500 ms but Service B has a 2-second timeout calling Service C, B and C keep doing zombie work for 1.5 seconds after the user left. Passing an absolute remaining deadline (`grpc-timeout` / context deadline) lets every downstream hop abort immediately once time expires."
  },
  {
    id: 108,
    topic: "Advanced Tail Latency & Histograms",
    question: "Why can garbage collection (GC) pauses synchronize across stateless replicas and amplify tail latency?",
    answer: "If all pods boot simultaneously and serve identical traffic rates, their heaps fill at the same pace and trigger major GC stops nearly together. Staggering deployments, tuning generational/low-pause collectors (ZGC/Shenandoah), and reducing short-lived allocations break synchronized pauses."
  },
  {
    id: 109,
    topic: "Advanced Tail Latency & Histograms",
    question: "How does open-loop vs. closed-loop workload modeling differ for real user populations?",
    answer: "A huge public website (millions of independent visitors) behaves like an open-loop arrival process—new users arrive regardless of slowdowns. A small fixed batch of 20 warehouse workers scanning barcodes behaves closer to closed-loop (bounded concurrency). Choosing the wrong model invalidates capacity conclusions."
  },
  {
    id: 110,
    topic: "Advanced Tail Latency & Histograms",
    question: "How does tail latency interact with TCP packet loss and RTO (Retransmission Timeout)?",
    answer: "A single dropped packet that cannot trigger Fast Retransmit (e.g., tail packet of a small HTTP response) waits for the OS TCP RTO (often 200 ms on Linux, up to 1s on some stacks), injecting an instant 200 ms+ cliff into p99.9. Tail Loss Probe (TLP) and HTTP/3 QUIC help mitigate this."
  },

  // Lesson 2 Advanced: Hardware, NUMA, Kernel Bypass & Network Physics (Q111–Q120)
  {
    id: 111,
    topic: "Advanced Hardware & Systems",
    question: "What is False Sharing across CPU cores, and how can it destroy multi-threaded throughput?",
    answer: "When two threads on different cores frequently write to DIFFERENT variables that happen to sit on the SAME 64-byte cache line, MESI cache-coherency invalidates and bounces that line between cores on every write—making parallel code slower than single-threaded code. Fix by padding/aligning hot counters to 64-byte boundaries."
  },
  {
    id: 112,
    topic: "Advanced Hardware & Systems",
    question: "What is NUMA (Non-Uniform Memory Access), and why does it matter on large cloud instances?",
    answer: "Multi-socket servers attach chunks of RAM locally to each CPU socket. Accessing remote-socket RAM crosses an interconnect (UPI/Infinity Fabric), adding 1.5x–2x memory latency and lowering bandwidth. Pinning database/Redis processes to a single NUMA node or using `numactl --interleave=all` prevents unexpected stalls."
  },
  {
    id: 113,
    topic: "Advanced Hardware & Systems",
    question: "Why can a single `fsync()` call take milliseconds on an NVMe SSD even though read latency is 100 us?",
    answer: "`fsync()` forces dirty pages out of OS RAM and volatile drive cache onto durable non-volatile flash (and updates filesystem journal metadata). Group commit (batching multiple transactions into a single WAL `fsync()`) lets databases sustain tens of thousands of durable TPS."
  },
  {
    id: 114,
    topic: "Advanced Hardware & Systems",
    question: "What is the Bandwidth-Delay Product (BDP), and why can a 10 Gbps cross-ocean link feel slow on a single TCP flow?",
    answer: "BDP = Bandwidth * RTT (bytes in flight needed to fill the pipe). For 1 Gbps over 100 ms RTT, BDP = 12.5 MB. If TCP receive/send buffers or congestion windows cap out at 256 KB, throughput stalls at ~20 Mbps regardless of link speed!"
  },
  {
    id: 115,
    topic: "Advanced Hardware & Systems",
    question: "Why does HTTP/2 multiplexing over a single TCP connection still suffer transport-level Head-of-Line blocking, and how does HTTP/3 (QUIC) solve it?",
    answer: "TCP guarantees strict in-order byte delivery for the entire connection; one lost packet stalls ALL multiplexed HTTP/2 streams until retransmitted. HTTP/3 runs over UDP-based QUIC with independent per-stream delivery, so loss in Stream A never blocks Stream B."
  },
  {
    id: 116,
    topic: "Advanced Hardware & Systems",
    question: "What is Zero-Copy I/O (`sendfile` / `splice`), and why do web servers and Kafka rely on it?",
    answer: "Normal file-to-socket serving copies bytes 4 times (disk -> kernel page cache -> user buffer -> kernel socket buffer -> NIC) with 4 context switches. `sendfile()` transfers directly from kernel page cache to NIC via DMA, slashing CPU usage and memory bandwidth."
  },
  {
    id: 117,
    topic: "Advanced Hardware & Systems",
    question: "How do CPU branch mispredictions impact tight data-processing loops?",
    answer: "Modern pipelined CPUs speculatively execute instructions ahead of `if` branches. When an unpredictable data-dependent branch mispredicts, the entire 15–20 stage pipeline flushes (~5 ns penalty per miss). Sorting data or using branchless arithmetic (`cmov`) can yield 3x–5x speedups on hot loops."
  },
  {
    id: 118,
    topic: "Advanced Hardware & Systems",
    question: "Why does virtualized cloud 'CPU steal time' or noisy-neighbor IOPS throttling cause mysterious p99 spikes?",
    answer: "On shared hypervisors or burstable instance classes (like AWS T-series or gp3 burst credits), exhausting CPU/IOPS credits or competing with a noisy neighbor pauses your VM unpredictably. Monitor `%steal` and EBS/NVMe credit balances, and use dedicated/non-burstable compute for strict SLOs."
  },
  {
    id: 119,
    topic: "Advanced Hardware & Systems",
    question: "What is TLS 1.3 0-RTT resumption, and what security trade-off prevents enabling it blindly?",
    answer: "0-RTT allows returning clients to send application data alongside the first TLS ClientHello packet (saving 1 full RTT). However, 0-RTT data is vulnerable to network replay attacks—so it must ONLY be permitted for strictly idempotent GET endpoints, never for mutations."
  },
  {
    id: 120,
    topic: "Advanced Hardware & Systems",
    question: "Why does `io_uring` outperform traditional epoll + thread-pool file I/O on Linux?",
    answer: "`io_uring` uses lock-free shared ring buffers between user space and the kernel to batch hundreds of async storage/network operations with minimal or zero syscalls, cutting syscall and context-switch overhead dramatically at high IOPS."
  },

  // Lesson 3 Advanced: Data-Oriented Design, Memory Layouts & Complexity Attacks (Q121–Q130)
  {
    id: 121,
    topic: "Advanced Complexity & Memory Layout",
    question: "Contrast Array-of-Structs (AoS) vs. Struct-of-Arrays (SoA) memory layouts for analytical scans.",
    answer: "In AoS, scanning one field (e.g., `price`) loads unused neighbor fields into every 64-byte cache line, wasting bandwidth. In SoA (columnar storage like Parquet/DuckDB), all `price` values are packed contiguously, maximizing cache density and enabling SIMD vectorization."
  },
  {
    id: 122,
    topic: "Advanced Complexity & Memory Layout",
    question: "Why do dynamic arrays (`std::vector`, Go slices, JS arrays) have amortized O(1) append even though resizing copies O(N) elements?",
    answer: "Geometric capacity growth (typically 1.5x or 2x on resize) ensures that across N appends, total copied elements form a geometric series bounded by ~2N—so average work per append is O(1). However, a single resize step still causes an O(N) tail-latency spike unless capacity is pre-allocated."
  },
  {
    id: 123,
    topic: "Advanced Complexity & Memory Layout",
    question: "What is Hash-Flooding (Algorithmic Complexity DoS), and how do modern runtimes prevent it?",
    answer: "An attacker sends thousands of HTTP params or JSON keys crafted to collide into the exact same hash bucket, degrading O(1) hash table inserts into O(N^2) CPU exhaustion. Runtimes prevent this with per-process randomized keyed hash functions (such as SipHash)."
  },
  {
    id: 124,
    topic: "Advanced Complexity & Memory Layout",
    question: "Why do B-Trees outperform Red-Black Trees or AVL Trees in RAM-resident and disk-resident databases alike?",
    answer: "Binary search trees store 1 key per heap-allocated node, causing O(log2 N) pointer-chasing cache misses (~20 misses for 1M items). B-Trees pack dozens of keys per cache line/page, slashing cache misses and memory allocation overhead by 4x–10x."
  },
  {
    id: 125,
    topic: "Advanced Complexity & Memory Layout",
    question: "Why can linear-probing (open addressing) hash tables like SwissTable beat separate-chaining hash tables?",
    answer: "Separate chaining follows linked-list pointers on collisions (cache misses). Open-addressing tables like Abseil SwissTable inspect 16 control bytes simultaneously using a single SIMD instruction inside contiguous memory, minimizing cache misses."
  },
  {
    id: 126,
    topic: "Advanced Complexity & Memory Layout",
    question: "How do V8 'Hidden Classes' (Shapes) and polymorphic call sites impact JavaScript performance?",
    answer: "V8 optimizes property reads via inline caches assuming consistent object shapes. Mutating object shapes dynamically (adding keys in different orders or using `delete`) degrades monomorphic inline caches into megamorphic hash lookups, slowing hot code by 5x–20x."
  },
  {
    id: 127,
    topic: "Advanced Complexity & Memory Layout",
    question: "What is a Zip-Bomb / Billion-Laughs (amplification) payload attack, and how do you guard against it?",
    answer: "A tiny compressed file (e.g., 42 KB gzip) or nested XML entity reference expands to gigabytes in memory, triggering OOM crashes. Always stream decompression with a strict maximum decompressed byte cap and disable XML external/nested entity expansion."
  },
  {
    id: 128,
    topic: "Advanced Complexity & Memory Layout",
    question: "How does Thompson's NFA algorithm (used in Go `regexp` and Google RE2) eliminate ReDoS completely?",
    answer: "Instead of recursively backtracking through exponential branch choices, Thompson's NFA tracks the set of all active automaton states in parallel for each input character, guaranteeing worst-case O(N * M) linear time in input length N."
  },
  {
    id: 129,
    topic: "Advanced Complexity & Memory Layout",
    question: "Why does JSON serialization/deserialization often dominate CPU profiles in Node.js/Python microservices?",
    answer: "Text parsing allocates thousands of temporary string/object heap nodes, converts UTF-8/numbers character by character, and triggers heavy GC pressure. Switching hot internal RPCs to binary schemas (Protobuf/FlatBuffers) or pre-serialized caches cuts CPU dramatically."
  },
  {
    id: 130,
    topic: "Advanced Complexity & Memory Layout",
    question: "When does an O(N) streaming algorithm beat an O(N) in-memory algorithm even if CPU time is identical?",
    answer: "When N is huge (e.g., exporting a 10 GB CSV). Buffering everything in RAM causes O(N) memory usage and OOM crashes under concurrent requests; streaming maintains O(1) bounded memory regardless of file size."
  },

  // Lesson 4 Advanced: M/G/1 Variance, Kingman's Formula & Adaptive Concurrency (Q131–Q140)
  {
    id: 131,
    topic: "Advanced Queueing & Overload Control",
    question: "What does Kingman's Formula (G/G/1 approximation) reveal about variance that M/M/1 hides?",
    answer: "Wait time scales proportionally to `(c_a^2 + c_s^2) / 2 * (rho / (1 - rho)) * S`, where c_a and c_s are arrival burstiness and service-time variance. Even at moderate utilization (60%), high service-time variance (mixing 5 ms reads with 2,000 ms reports) explodes queue wait time!"
  },
  {
    id: 132,
    topic: "Advanced Queueing & Overload Control",
    question: "Why do M/M/c multi-server pools (1 shared queue feeding c workers) beat c separate M/M/1 queues?",
    answer: "With separate queues, Worker 1 can sit idle while requests wait behind a slow job in Worker 2's queue. A shared work-conserving queue achieves significantly lower wait time at the same total utilization—provided queue lock contention stays low."
  },
  {
    id: 133,
    topic: "Advanced Queueing & Overload Control",
    question: "Why does LIFO (Last-In, First-Out) queueing with CoDel (Controlled Delay) outperform FIFO during overload?",
    answer: "During sustained overload, FIFO makes EVERY request wait until it times out (0% goodput!). LIFO serves the freshest arrivals quickly (high goodput) while shedding/expiring stale requests stuck at the back of the queue via CoDel sojourn-time limits."
  },
  {
    id: 134,
    topic: "Advanced Queueing & Overload Control",
    question: "How does Adaptive Concurrency Limiting (e.g., Netflix concurrency-limits / TCP Vegas / AIMD) work?",
    answer: "Instead of hardcoding a static concurrency limit that becomes wrong whenever downstream latency changes, the limiter continuously tracks baseline min-RTT vs. current RTT via Little's Law. When queueing latency rises, it shrinks the concurrency limit; when latency stays flat, it gently probes upward."
  },
  {
    id: 135,
    topic: "Advanced Queueing & Overload Control",
    question: "What is Metastable Failure in distributed systems?",
    answer: "A vicious feedback loop where a temporary trigger (like a brief traffic spike or cache flush) pushes a system into an overloaded state (retry storms, slow GC, cold caches) that SUSTAINS ITSELF even after the original trigger disappears—requiring manual traffic shedding or restart to recover."
  },
  {
    id: 136,
    topic: "Advanced Queueing & Overload Control",
    question: "Why should load shedding prioritize critical traffic tiers (Priority Shedding) instead of random dropping?",
    answer: "When shedding 30% of load, dropping background analytics, search autocomplete, and bots first preserves 100% availability for revenue-critical paths like checkout, login, and health checks."
  },
  {
    id: 137,
    topic: "Advanced Queueing & Overload Control",
    question: "Why do 'Retry Budgets' (e.g., cap retries at 10% of normal traffic) beat per-request retry counts like 'retry 3 times'?",
    answer: "Per-request 'retry 3 times' multiplies traffic by 4x during an outage across every client simultaneously. A fleet-wide retry budget caps extra load at +10% total, allowing recoveries from single-packet blips without causing a cascading retry storm."
  },
  {
    id: 138,
    topic: "Advanced Queueing & Overload Control",
    question: "Explain the difference between Token Bucket, Leaky Bucket, and Sliding Window Log rate limiters.",
    answer: "Token Bucket allows short controlled bursts up to bucket capacity while enforcing average rate. Leaky Bucket smooths output to a strict constant drain rate. Sliding Window Log/Counter avoids boundary burst spikes (where Fixed Window allows 2x rate across the minute boundary)."
  },
  {
    id: 139,
    topic: "Advanced Queueing & Overload Control",
    question: "Why can health-check endpoints themselves cause outages during overload?",
    answer: "If `/healthz` shares the saturated app thread pool or executes a heavy DB query, load balancers mark overloaded pods unhealthy and kill them—dumping their traffic onto the remaining pods in a cascading collapse. Keep liveness probes lightweight and isolated from slow dependencies."
  },
  {
    id: 140,
    topic: "Advanced Queueing & Overload Control",
    question: "How does 'Power of Two Choices' load balancing improve over Round-Robin or Random?",
    answer: "Random assignment occasionally stacks multiple heavy jobs on one unlucky node. Picking two random backend servers and routing to whichever currently has fewer active in-flight requests reduces max queue depth exponentially from O(log N / log log N) to O(log log N) with almost zero coordination."
  },

  // Lesson 5 Advanced: Caching Internals, Coherency & Probabilistic Refresh (Q141–Q150)
  {
    id: 141,
    topic: "Advanced Caching Engineering",
    question: "Explain Probabilistic Early Expiration (XFetch) for preventing cache stampedes without locks.",
    answer: "Each reader checks `now - delta * beta * log(random()) >= expiry`, where `delta` is the key's recomputation time. As a key approaches expiry, one probabilistic reader refreshes it slightly early in the background—avoiding synchronized expiry with zero distributed lock overhead."
  },
  {
    id: 142,
    topic: "Advanced Caching Engineering",
    question: "Why is 'Update DB, then DELETE cache key' preferred over 'Update DB, then SET cache key' in Cache-Aside?",
    answer: "Under concurrent writes (Write A then Write B), a delayed SET from Write A can overwrite Write B's newer value in cache permanently until TTL expires. Deleting the key is idempotent and dramatically narrows the stale-data race window."
  },
  {
    id: 143,
    topic: "Advanced Caching Engineering",
    question: "Even with 'Update DB, then DELETE cache', what subtle race condition can still leave stale data in cache, and how do you mitigate it?",
    answer: "Reader 1 misses cache and reads old DB value V1 -> Writer 2 commits V2 and deletes cache -> Reader 1 finally writes stale V1 into cache! Mitigate with short TTLs, delayed double-delete, lease tokens (Memcached leases / Facebook TAO), or CDC-driven invalidation (Debezium -> Redis)."
  },
  {
    id: 144,
    topic: "Advanced Caching Engineering",
    question: "How does W-TinyLFU (used in Java Caffeine cache) beat classic LRU?",
    answer: "Classic LRU suffers from scan pollution (a one-time sequential scan evicts genuinely hot items). W-TinyLFU combines a small admission window with a compact Count-Min Sketch frequency filter, admitting new items to the main cache only if their estimated frequency exceeds the eviction victim's."
  },
  {
    id: 145,
    topic: "Advanced Caching Engineering",
    question: "How does Consistent Hashing minimize cache misses when adding or removing Redis/Memcached nodes?",
    answer: "Naive `hash(key) % N` remaps nearly 100% of keys when N changes, causing a massive cache flush and DB meltdown. Consistent hashing with virtual nodes (vnodes) remaps only ~1/N of keys when a node joins or leaves."
  },
  {
    id: 146,
    topic: "Advanced Caching Engineering",
    question: "What is the 'Hot Key' problem in a sharded Redis cluster, and how do you solve it?",
    answer: "Even across 20 Redis shards, one viral key hashes to ONE shard, saturating its single CPU thread/NIC. Fixes: add a short-TTL (1–5s) local in-process L1 cache in app pods, replicate the key across K suffixed copies (`hot_key#0..9`) with random read fan-out, or offload to CDN."
  },
  {
    id: 147,
    topic: "Advanced Caching Engineering",
    question: "Explain HTTP `Cache-Control: public, max-age=60, stale-while-revalidate=300, stale-if-error=86400`.",
    answer: "For 60s the CDN/browser serves fresh cache with zero origin hits. From 60s–360s, it serves the cached copy instantaneously while refreshing asynchronously in the background. If the origin is down, it keeps serving the cached copy up to 24 hours instead of showing 502 errors."
  },
  {
    id: 148,
    topic: "Advanced Caching Engineering",
    question: "Why can caching personalized or authenticated responses at a CDN cause a catastrophic security breach?",
    answer: "If a shared CDN ignores `Authorization`/`Cookie` or lacks `Cache-Control: private, no-store` (or misconfigures `Vary`), User A's private profile or billing page gets cached at the edge and served to User B."
  },
  {
    id: 149,
    topic: "Advanced Caching Engineering",
    question: "What is 'Cache Warmup' and why must you never cut over a cold cache directly into 100% peak traffic?",
    answer: "A brand-new or restarted cache starts at 0% hit rate, immediately sending 100% of traffic (potentially 50x–100x normal DB load) to the origin. Warm caches via dark-traffic mirroring, gradual weighted canary ramp-up, or preloading top hot keys."
  },
  {
    id: 150,
    topic: "Advanced Caching Engineering",
    question: "Why does Redis memory fragmentation happen, and how do you prevent OOM crashes?",
    answer: "Variable-sized keys and heavy churn leave unusable gaps in jemalloc pages (`mem_fragmentation_ratio > 1.5`), and Redis BGSAVE/AOF rewrite forks can trigger Linux copy-on-write memory doubling. Reserve ~30%–50% RAM headroom, set `maxmemory` + eviction policy explicitly, and enable `activedefrag` when needed."
  },

  // Lesson 6 Advanced: Storage Engines, B-Tree Internals, MVCC & Query Planners (Q151–Q160)
  {
    id: 151,
    topic: "Advanced Database Internals",
    question: "Why do random UUIDv4 primary keys hurt B-Tree insert performance compared to UUIDv7 or ULID?",
    answer: "UUIDv4 keys insert into random leaf pages across the entire B-Tree, causing constant random page reads/evictions (buffer pool thrashing), frequent 50% B-Tree page splits, and index bloat. Time-ordered UUIDv7/ULID appends sequentially at the right edge of the B-Tree."
  },
  {
    id: 152,
    topic: "Advanced Database Internals",
    question: "Compare B-Tree storage engines (PostgreSQL, MySQL InnoDB) vs. LSM-Tree storage engines (RocksDB, Cassandra).",
    answer: "B-Trees update pages in place (great point/range read speed, random write amplification). LSM-Trees append writes sequentially into memory (MemTable) and flush immutable sorted files (SSTables) compacted in the background—delivering huge write throughput at the cost of read amplification (mitigated by Bloom filters) and compaction I/O spikes."
  },
  {
    id: 153,
    topic: "Advanced Database Internals",
    question: "Why does PostgreSQL MVCC require AUTOVACUUM, and what happens to query performance if VACUUM falls behind?",
    answer: "Postgres updates/deletes leave behind dead tuple versions so concurrent snapshots stay consistent. If autovacuum lags, table/index bloat swells disk and RAM usage, index-only scans degrade (stale visibility map), and eventually transaction ID wraparound halts writes."
  },
  {
    id: 154,
    topic: "Advanced Database Internals",
    question: "What is HOT (Heap-Only Tuple) update optimization in PostgreSQL?",
    answer: "When an UPDATE modifies only non-indexed columns and free space exists on the same 8 KB heap page (tuned via `fillfactor < 100`), Postgres chains the new row version on the same page without updating ANY indexes—slashing write amplification dramatically."
  },
  {
    id: 155,
    topic: "Advanced Database Internals",
    question: "When does the query planner choose Nested Loop Join vs. Hash Join vs. Merge Join?",
    answer: "Nested Loop is fastest when the outer set is tiny and the inner join key is indexed. Hash Join shines for medium/large unsorted equality joins that fit in `work_mem`. Merge Join excels when both inputs are already sorted by index on the join key."
  },
  {
    id: 156,
    topic: "Advanced Database Internals",
    question: "What is Selectivity / Cardinality, and why does an index on a boolean column (`is_active`) often go unused?",
    answer: "Selectivity is the fraction of rows matching a predicate. If `is_active = true` matches 60% of the table, jumping randomly via an index to fetch 60% of heap pages is slower than a fast sequential scan! A **partial index** (`WHERE is_active = false`) for the rare 2% case works brilliantly."
  },
  {
    id: 157,
    topic: "Advanced Database Internals",
    question: "What is the operational catch with PgBouncer transaction pooling mode?",
    answer: "Because a client may get a different backend Postgres session on each transaction, session-level state breaks: temporary tables, `SET` session variables, advisory session locks, `LISTEN/NOTIFY`, and classic unnamed/session prepared statements (PgBouncer 1.21+ adds protocol-level prepared statement support)."
  },
  {
    id: 158,
    topic: "Advanced Database Internals",
    question: "Why can running `CREATE INDEX` without `CONCURRENTLY` (Postgres) cause a full production outage?",
    answer: "A standard `CREATE INDEX` acquires a `SHARE` lock that blocks all INSERT/UPDATE/DELETE statements on the table for minutes or hours, causing app connection pools to pile up and fail. `CREATE INDEX CONCURRENTLY` builds the index without blocking writes (taking slightly longer and two scans)."
  },
  {
    id: 159,
    topic: "Advanced Database Internals",
    question: "How do BRIN (Block Range Index) indexes differ from B-Tree indexes for huge time-series tables?",
    answer: "Instead of indexing every single row, BRIN stores only the min/max values for every 128-page block range. For append-only timestamp tables, a BRIN index is ~1,000x smaller than a B-Tree while still skipping 99%+ of blocks on date-range queries."
  },
  {
    id: 160,
    topic: "Advanced Database Internals",
    question: "Why can long-running read transactions (`IDLE IN TRANSACTION`) degrade the entire database?",
    answer: "They hold open an MVCC snapshot that prevents VACUUM from reclaiming any dead rows created anywhere since the transaction began, hold locks that block migrations/writes, and occupy scarce connection pool slots. Always set `idle_in_transaction_session_timeout` and `statement_timeout`."
  },

  // Lesson 7 Advanced: Scaling Architectures, Sharding & Distributed Coordination (Q161–Q170)
  {
    id: 161,
    topic: "Advanced Scaling Laws & Architecture",
    question: "How does Gustafson's Law complement Amdahl's Law?",
    answer: "Amdahl's Law assumes fixed problem size (strong scaling) and hits a hard ceiling 1/s. Gustafson's Law models weak scaling—where adding more servers lets you process proportionally larger workloads in the same wall-clock time, explaining why big-data analytics clusters scale to thousands of nodes."
  },
  {
    id: 162,
    topic: "Advanced Scaling Laws & Architecture",
    question: "How do you identify Amdahl's alpha (contention) vs. USL's beta (coherency) from real load-test data?",
    answer: "Measure throughput C(N) across multiple cluster sizes (e.g., N = 1, 2, 4, 8, 16) and fit the USL curve via nonlinear regression. High alpha points to serialized queues/locks/single DB primary; non-zero beta points to cross-node cache invalidations, consensus chat, or distributed lock storms."
  },
  {
    id: 163,
    topic: "Advanced Scaling Laws & Architecture",
    question: "How do you solve the 'read-your-own-writes' consistency bug when using asynchronous Read Replicas?",
    answer: "1) Route a user's reads to the primary for a short window (e.g., 5 seconds) after they write. 2) Pass a monotonic write LSN/watermark token and only read from replicas caught up to that LSN. 3) Keep critical read-after-write flows on the primary."
  },
  {
    id: 164,
    topic: "Advanced Scaling Laws & Architecture",
    question: "Compare Range-Based Sharding vs. Hash-Based Sharding vs. Directory-Based Sharding.",
    answer: "Range sharding supports efficient range queries but suffers hot shards on sequential keys. Hash sharding spreads writes evenly but breaks range scans. Directory (lookup-table) sharding offers maximum flexibility (moving giant tenants to dedicated shards) at the cost of a routing lookup hop."
  },
  {
    id: 165,
    topic: "Advanced Scaling Laws & Architecture",
    question: "What is Cell-Based Architecture, and why do hyperscalers (AWS, Slack, Shopify) prefer it over giant monolithic clusters?",
    answer: "Cell-based architecture partitions customers into completely independent, fixed-size 'cells' (each with its own app tier, cache, and DB). It caps USL coherency overhead, limits blast radius (a bad deploy or outage hits only 1 cell, e.g., 5% of tenants), and makes capacity scaling repeatable."
  },
  {
    id: 166,
    topic: "Advanced Scaling Laws & Architecture",
    question: "Why does Two-Phase Commit (2PC) across sharded databases destroy tail latency and availability?",
    answer: "2PC holds row locks across multiple network round trips and blocks if the coordinator crashes between prepare and commit. High-scale systems prefer single-shard transactions, idempotent Saga workflows, or the Transactional Outbox pattern for cross-service consistency."
  },
  {
    id: 167,
    topic: "Advanced Scaling Laws & Architecture",
    question: "How do you handle a 'celebrity fan-out' problem (e.g., 1 user with 50M followers posts an update)?",
    answer: "Use a hybrid fan-out: for normal users (<10k followers), fan-out-on-write pushes posts to followers' precomputed feeds for instant reads. For celebrities, skip fan-out-on-write and merge their recent posts dynamically on read (fan-out-on-read) from a hot cache."
  },
  {
    id: 168,
    topic: "Advanced Scaling Laws & Architecture",
    question: "Why can Autoscaling (HPA) fail to save you during a steep traffic spike?",
    answer: "Metrics scrape delay (15–30s) + scaling evaluation window + container image pull + runtime boot/JIT warmup often takes 2–4 minutes—plenty of time for existing pods to OOM or saturate. Combine predictive/scheduled scaling, warm buffer headroom, fast boot images, and load shedding."
  },
  {
    id: 169,
    topic: "Advanced Scaling Laws & Architecture",
    question: "What is CQRS (Command Query Responsibility Segregation), and when does it pay off for scale?",
    answer: "Separating the write model (normalized OLTP primary optimized for ACID transactions) from specialized read projections (Elasticsearch, denormalized read tables, Redis views) updated asynchronously via CDC/events. Pays off when complex search/reporting queries starve transactional writes."
  },
  {
    id: 170,
    topic: "Advanced Scaling Laws & Architecture",
    question: "What is 'Zero-Downtime Resharding' via Dual-Write + Backfill + Shadow-Read?",
    answer: "To split a hot shard safely: 1) Dual-write new changes to old + new shards (or stream via CDC), 2) Backfill historical rows, 3) Shadow-read and diff results to verify 100% parity, 4) Cut over reads, 5) Cut over writes and retire old shard."
  },

  // Lesson 8 Advanced: Capacity Modeling, Multi-AZ Failure & Bottleneck Sizing (Q171–Q180)
  {
    id: 171,
    topic: "Advanced Capacity Planning",
    question: "Explain N+1 vs. N+2 vs. Active-Active Multi-AZ failover capacity math.",
    answer: "If peak load requires 12 nodes across 3 AZs (4 per AZ) at 65% target utilization, losing an entire AZ drops you to 8 nodes—forcing utilization to 97.5% (meltdown!). To survive losing 1 full AZ safely, provision 6 nodes per AZ (18 total) so the surviving 12 nodes stay right at 65%."
  },
  {
    id: 172,
    topic: "Advanced Capacity Planning",
    question: "Why do IOPS and storage throughput often become the bottleneck BEFORE disk capacity (GB/TB) runs out?",
    answer: "A 200 GB database easily fits on a small SSD, yet 15,000 random write IOPS will completely saturate a default 3,000 IOPS cloud volume! Always size storage along three independent axes: Capacity (TB), Random IOPS, and Sequential Throughput (MB/s)."
  },
  {
    id: 173,
    topic: "Advanced Capacity Planning",
    question: "How do you estimate Kafka / Message Queue retention disk sizing?",
    answer: "Disk = Peak_or_Avg_Ingress_MB_per_sec * 86,400 * Retention_Days * Replication_Factor (typically 3) * Safety_Margin (1.3x). Example: 50 MB/s * 86,400 * 7 days * 3 replicas ~= 90.7 TB raw -> provision ~120 TB."
  },
  {
    id: 174,
    topic: "Advanced Capacity Planning",
    question: "What hidden cloud cost frequently dominates bandwidth bills in multi-AZ microservice architectures?",
    answer: "Cross-AZ data transfer fees (~$0.01/GB each direction in major clouds)! Chatty microservices bouncing large JSON payloads randomly across AZs can rack up tens of thousands of dollars per month. Enable topology-aware routing (keep traffic inside the same AZ when healthy)."
  },
  {
    id: 175,
    topic: "Advanced Capacity Planning",
    question: "Why can high-cardinality metrics or verbose debug logging silently double your infrastructure bill and degrade latency?",
    answer: "Putting unbounded labels (like `user_id` or `request_id`) into Prometheus/Datadog metric tags explodes time-series cardinality from thousands to millions, crashing collectors and blowing up observability bills. Keep metric labels low-cardinality; put high-cardinality IDs in sampled traces and structured logs."
  },
  {
    id: 176,
    topic: "Advanced Capacity Planning",
    question: "How do you estimate thread-pool or async worker concurrency for an I/O-heavy vs. CPU-bound service?",
    answer: "For pure CPU-bound work, optimal active threads ~= number of physical CPU cores (extra threads just add context switching). For I/O-bound work, Little's Law governs concurrency (`L = lambda * W`), or event loops (Node.js/Go goroutines/Netty) multiplex thousands of waiting sockets on a few OS threads."
  },
  {
    id: 177,
    topic: "Advanced Capacity Planning",
    question: "What is 'Write Amplification' in capacity planning, and where does it appear?",
    answer: "When 1 logical user write triggers many physical disk/network writes—such as updating 6 secondary indexes, writing WAL logs, replicating to 2 standbys, and SSD flash garbage collection. A 1 KB logical write can easily become 10–30 KB of physical I/O."
  },
  {
    id: 178,
    topic: "Advanced Capacity Planning",
    question: "How does Brotli/Zstd compression change the CPU vs. Bandwidth capacity trade-off?",
    answer: "Compressing JSON/HTML payloads by 70%–85% slashes egress bandwidth bills and speeds up mobile downloads at the cost of a small CPU increment. Pre-compressing static assets at build time gives maximum compression with zero runtime CPU cost."
  },
  {
    id: 179,
    topic: "Advanced Capacity Planning",
    question: "How do you factor 'cold-start / rebuild time' into disaster recovery capacity planning?",
    answer: "Compute `Dataset_Size / Restore_Throughput`. Restoring a 10 TB backup at 200 MB/s takes ~14 hours—violating a 1-hour RTO! Meeting strict RTO requires warm standbys, incremental volume snapshots, or multi-region replication."
  },
  {
    id: 180,
    topic: "Advanced Capacity Planning",
    question: "Why should capacity plans model 'growth cliffs' (non-linear thresholds) rather than just linear extrapolations?",
    answer: "Systems run smoothly until hitting a discrete cliff: working set exceeds RAM (cache hit drops, SSD IOPS explodes 100x), integer IDs overflow 32-bit `INT` (2.1B), table outgrows a single primary's write ceiling, or VPC subnet runs out of IP addresses."
  },

  // Lesson 9 Advanced: Continuous Profiling, eBPF, Tracing & Statistical Rigor (Q181–Q190)
  {
    id: 181,
    topic: "Advanced Profiling & Observability",
    question: "How do low-overhead Continuous Profilers (eBPF, `perf`, Pyroscope, Go pprof) work safely in production?",
    answer: "Instead of instrumenting every function call (which adds 20%–200% overhead), sampling profilers interrupt the CPU at a low frequency (e.g., 19–99 Hz) to capture stack traces, keeping CPU overhead under ~1% while building statistically accurate flamegraphs 24/7."
  },
  {
    id: 182,
    topic: "Advanced Profiling & Observability",
    question: "What is 'Safepoint Bias' in JVM/managed-runtime profilers, and how do async profilers avoid it?",
    answer: "Traditional JVM profilers only capture stack traces at GC safepoints, completely missing hot loops without safepoint polls. Profilers like `async-profiler` use Linux `perf_events` + `AsyncGetCallTrace` to sample accurately at any instruction."
  },
  {
    id: 183,
    topic: "Advanced Profiling & Observability",
    question: "What is a Differential Flamegraph, and why is it gold for catching performance regressions?",
    answer: "A differential flamegraph subtracts a baseline release's profile from a new release's profile, coloring newly hotter code paths bright red and faster paths blue—immediately pinpointing which PR introduced a CPU or allocation regression."
  },
  {
    id: 184,
    topic: "Advanced Profiling & Observability",
    question: "Compare Head-Based Sampling vs. Tail-Based Sampling in Distributed Tracing (OpenTelemetry).",
    answer: "Head-based sampling decides whether to record a trace at request start (e.g., 1% random)—cheap, but misses 99% of rare p99.9 errors. Tail-based sampling buffers traces briefly at the collector and keeps 100% of slow/error traces plus a small % of fast ones."
  },
  {
    id: 185,
    topic: "Advanced Profiling & Observability",
    question: "Why can staging load tests give falsely optimistic results compared to production?",
    answer: "Staging often has 100x smaller databases (fitting 100% in RAM), synthetic uniform keys (no Zipfian hot-key skew), no background cron/analytics jobs, fewer noisy neighbors, and shorter network paths. Mirror realistic data sizes, skew, and traffic mix."
  },
  {
    id: 186,
    topic: "Advanced Profiling & Observability",
    question: "How do you validate that a micro-benchmark improvement is statistically real and not OS jitter?",
    answer: "Run multiple independent trials interleaved across versions (A/B/A/B), report median + p95 + confidence intervals (or Mann-Whitney U / Welch's t-test via `benchstat`), pin CPU governor/frequency, and verify end-to-end macro-benchmark impact."
  },
  {
    id: 187,
    topic: "Advanced Profiling & Observability",
    question: "How do you diagnose Node.js Event Loop Lag in production?",
    answer: "Measure `monitorEventLoopDelay()` histograms. Rising event loop lag (>50 ms) proves synchronous JavaScript work (huge JSON parse, regex ReDoS, sync crypto/fs, heavy loops) is blocking all concurrent I/O callbacks on the single main thread."
  },
  {
    id: 188,
    topic: "Advanced Profiling & Observability",
    question: "What is Linux PSI (Pressure Stall Information), and why is it superior to raw CPU/RAM percentages?",
    answer: "Exposed in `/proc/pressure/{cpu,memory,io}`, PSI directly measures the exact percentage of time runnable tasks are stalled waiting for CPU, memory reclaim, or I/O—giving a direct, unambiguous saturation metric."
  },
  {
    id: 189,
    topic: "Advanced Profiling & Observability",
    question: "What is eBPF, and why has it revolutionized production performance debugging?",
    answer: "eBPF lets engineers safely run sandboxed, verified bytecode inside the Linux kernel to trace syscalls, TCP retransmits, disk I/O latency histograms, and off-CPU scheduler waits dynamically with negligible overhead and zero app restarts."
  },
  {
    id: 190,
    topic: "Advanced Profiling & Observability",
    question: "Why should load generators always be monitored alongside the System Under Test (SUT)?",
    answer: "If the load generator itself hits CPU saturation, ephemeral port exhaustion (65k sockets), or NIC limits, throughput plateaus and latency spikes appear to come from the server when the test harness itself is the bottleneck!"
  },

  // Lesson 10 Advanced: Multi-Window Burn Rates, FinOps Unit Economics & Staff Judgment (Q191–Q200)
  {
    id: 191,
    topic: "Advanced SLOs, SRE & FinOps",
    question: "Why do Google SRE teams alert on Multi-Window, Multi-Burn-Rate Error Budgets instead of static error-rate thresholds?",
    answer: "Alerting on 'error rate > 1% for 5 min' either spams pages on harmless blips or misses a slow 0.3% leak that drains the whole monthly budget. Multi-window burn-rate alerts (e.g., 14.4x burn over 1h AND 5m -> page immediately; 3x burn over 6h -> ticket) guarantee fast detection with low false positives."
  },
  {
    id: 192,
    topic: "Advanced SLOs, SRE & FinOps",
    question: "What does a '14.4x error budget burn rate' mean for a 30-day SLO?",
    answer: "At 14.4x burn rate, you consume 2% of your entire 30-day error budget in 1 hour—and if left unfixed, you will exhaust 100% of the monthly budget in just 50 hours (30 days / 14.4 = 2.08 days)."
  },
  {
    id: 193,
    topic: "Advanced SLOs, SRE & FinOps",
    question: "Why are request-based SLIs (`good requests / total requests`) usually better than time-based SLIs (`up minutes / total minutes`)?",
    answer: "A 10-minute outage at 3 AM (100 users) hurts far fewer customers than a 10-minute outage during peak lunch rush (500,000 users), and partial degradation (failing 20% of requests) is invisible to binary 'up/down' pings. Request-based SLIs accurately weight real user impact."
  },
  {
    id: 194,
    topic: "Advanced SLOs, SRE & FinOps",
    question: "How does Parallel Redundancy mathematically improve composite availability compared to Serial Dependencies?",
    answer: "In series, `A_total = A1 * A2` (always worse than the weakest link). In active-active parallel redundancy with automated failover, `A_total = 1 - (1 - A1) * (1 - A2)`. Two independent 99.9% components in parallel achieve `1 - 0.001^2 = 99.9999%`—provided they share NO common failure mode!"
  },
  {
    id: 195,
    topic: "Advanced SLOs, SRE & FinOps",
    question: "What is 'Common-Mode Failure,' and why does it break theoretical parallel availability math?",
    answer: "When two supposedly redundant systems fail simultaneously from the same shared cause—like a bad config push deployed to all regions at once, an expired TLS certificate, a shared DNS provider outage, or a bug triggered by a poison-pill request."
  },
  {
    id: 196,
    topic: "Advanced SLOs, SRE & FinOps",
    question: "How do Spot/Preemptible instances, Graviton/ARM CPUs, and Savings Plans fit into FinOps engineering?",
    answer: "Stateless fault-tolerant workers and batch jobs can run on Spot instances (60%–80% cheaper) with graceful SIGTERM draining; ARM/Graviton chips often deliver 20%–40% better price-performance; and Commitment/Savings Plans discount steady baseline load after right-sizing waste."
  },
  {
    id: 197,
    topic: "Advanced SLOs, SRE & FinOps",
    question: "How do you build a business ROI case for a performance optimization project?",
    answer: "Quantify both sides: Engineering time cost vs. (1) Direct FinOps savings (e.g., cutting DB tier & egress saves $18k/month = $216k/year) plus (2) Revenue/SLO impact (e.g., faster checkout p95 lifts conversion or prevents SLA penalty credits)."
  },
  {
    id: 198,
    topic: "Advanced SLOs, SRE & FinOps",
    question: "What is 'Performance Budgeting' in CI/CD, and why does it prevent gradual rot?",
    answer: "Setting automated regression gates in CI—such as max JS bundle KB, max SQL queries per endpoint, and automated k6 latency/allocation thresholds—so performance stays fast continuously instead of requiring heroic quarterly firefights."
  },
  {
    id: 199,
    topic: "Advanced SLOs, SRE & FinOps",
    question: "Why can over-optimizing a non-bottleneck service actually worsen system-wide performance?",
    answer: "Making an upstream service 5x faster can flood a fragile downstream database faster than before (pushing it over its saturation knee), and adding complex caching or micro-optimizations increases code complexity, memory footprint, and bug risk without speeding up the true critical path."
  },
  {
    id: 200,
    topic: "Advanced SLOs, SRE & FinOps",
    question: "As a Staff Engineer reviewing a new system design, what five performance & capacity questions do you ask first?",
    answer: "1) What are the expected avg/peak read & write QPS, data growth, and SLOs? 2) Where are the serial bottlenecks and network round trips on the critical path? 3) What happens at 10x traffic (where is the first saturation knee)? 4) How do caches, pools, and retries behave on failure or cold start? 5) How will we measure RED/USE metrics and unit cost on day one?"
  }
];

module.exports = performanceCapacityAdvanced;
