/**
 * Module 12 — Performance, Complexity & Capacity Reasoning: Basic Interview Prep (Q1–Q100)
 * Structured Q&A bank covering Latency & Percentiles, Hardware Latencies, Algorithmic Complexity
 * & Cache Locality, Queueing Theory & Little's Law, Caching Hierarchies, Database Performance,
 * Scaling Laws, Back-of-the-Envelope Capacity Planning, Profiling & Load Testing, and SLIs/SLOs/FinOps.
 */

const performanceCapacityBasic = [
  // Lesson 1: Latency, Throughput, Percentiles & Tail Latency Amplification (Q1–Q10)
  {
    id: 1,
    topic: "Latency, Throughput & Percentiles",
    question: "What is the difference between latency, throughput, and concurrency?",
    answer: "Latency is how long a single request takes from start to finish (e.g., 45 ms). Throughput is the rate of completed requests per unit of time (e.g., 1,200 QPS). Concurrency is how many requests are actively in flight inside the system at the same instant."
  },
  {
    id: 2,
    topic: "Latency, Throughput & Percentiles",
    question: "How is response time different from service time?",
    answer: "Service time is only the time spent actively processing the request on the server. Response time is the full duration the user waits: queue waiting time plus service time (plus network travel time)."
  },
  {
    id: 3,
    topic: "Latency, Throughput & Percentiles",
    question: "Why is arithmetic mean (average) latency misleading for web APIs?",
    answer: "Latency distributions are heavily right-skewed. A handful of multi-second stalls can be masked by hundreds of fast responses, producing an average that looks healthy while real users suffer severe timeouts or freezes."
  },
  {
    id: 4,
    topic: "Latency, Throughput & Percentiles",
    question: "What do p50, p95, p99, and p99.9 latency percentiles mean?",
    answer: "p50 (median) means 50% of requests finished at or below that duration. p95 means 95% were at or below it (1 in 20 slower). p99 means 99% were at or below it (1 in 100 slower). p99.9 means 1 in 1,000 was slower."
  },
  {
    id: 5,
    topic: "Latency, Throughput & Percentiles",
    question: "Why do your highest-value customers often suffer from p99 tail latency the most?",
    answer: "Slow requests are rarely purely random—power users and enterprise customers usually have the largest carts, most rows, and longest histories, so unoptimized queries or large payloads disproportionately hit them in the tail."
  },
  {
    id: 6,
    topic: "Latency, Throughput & Percentiles",
    question: "What is Tail Latency Amplification across microservices?",
    answer: "When one user request fans out in parallel to N backend calls and waits for all of them, the user experiences the slowest single call. If each call has slow probability p, the chance the user hits a slow call is 1 - (1 - p)^N."
  },
  {
    id: 7,
    topic: "Latency, Throughput & Percentiles",
    question: "If a page makes 50 parallel backend calls and each call has a 1% chance of stalling, roughly what percentage of users hit a stall?",
    answer: "1 - (0.99)^50 is approximately 39.5%. Nearly 4 out of 10 users experience the 1% backend tail!"
  },
  {
    id: 8,
    topic: "Latency, Throughput & Percentiles",
    question: "Why can you never average p99 latencies across multiple servers to get a global p99?",
    answer: "Percentiles are non-additive across different traffic volumes and distributions. You must record latency histograms (such as HDR Histogram, Prometheus histogram buckets, or DDSketch) and compute global percentiles from the merged bucket counts."
  },
  {
    id: 9,
    topic: "Latency, Throughput & Percentiles",
    question: "What is Coordinated Omission in load testing?",
    answer: "Coordinated Omission occurs when a closed-loop load generator waits for a slow response before issuing the next request. During a server freeze, the tester pauses instead of continuing to send scheduled traffic, drastically underreporting true tail latency."
  },
  {
    id: 10,
    topic: "Latency, Throughput & Percentiles",
    question: "Give two practical ways to reduce tail latency in a high-fan-out service.",
    answer: "1) Use hedged requests (issue a backup idempotent read to another replica if the first hasn't answered by p95). 2) Enforce tight timeouts with graceful partial degradation for non-critical widgets like recommendations."
  },

  // Lesson 2: Numbers Every Engineer Should Know & Hardware Latencies (Q11–Q20)
  {
    id: 11,
    topic: "Hardware Latencies",
    question: "How many nanoseconds are in 1 microsecond, 1 millisecond, and 1 second?",
    answer: "1 microsecond = 1,000 ns; 1 millisecond = 1,000,000 ns (1,000 us); 1 second = 1,000,000,000 ns (1,000 ms)."
  },
  {
    id: 12,
    topic: "Hardware Latencies",
    question: "What are the approximate latencies of an L1 CPU cache hit, L3 cache hit, and main RAM read?",
    answer: "L1 cache hit is ~1 ns, L3 cache hit is ~15–20 ns, and main memory (DRAM) random read is ~100 ns—roughly 100x slower than L1."
  },
  {
    id: 13,
    topic: "Hardware Latencies",
    question: "Approximately how fast is a random 4 KB read on a modern NVMe SSD compared to RAM?",
    answer: "An NVMe SSD random read takes ~50–100 microseconds (50,000–100,000 ns), making it roughly 500x–1,000x slower than RAM (~100 ns), though still ~100x faster than a spinning hard disk seek (~10 ms)."
  },
  {
    id: 14,
    topic: "Hardware Latencies",
    question: "What is the typical network round-trip time (RTT) within the same Availability Zone vs. across continents?",
    answer: "Same-AZ datacenter RTT is ~0.5 ms (500 us). Cross-AZ within a region is ~1–2 ms. US coast-to-coast RTT is ~65–75 ms, and intercontinental RTT (US to Europe or Asia) is ~100–150 ms."
  },
  {
    id: 15,
    topic: "Hardware Latencies",
    question: "Why does physics place a hard floor on cross-continent network latency?",
    answer: "Light in fiber-optic glass travels at roughly 200 km per millisecond (about 2/3 the vacuum speed of light). Even with zero router delay, a 10,000 km round trip physically requires at least 50 ms."
  },
  {
    id: 16,
    topic: "Hardware Latencies",
    question: "If we scale 1 nanosecond (L1 cache hit) to 1 human second, roughly how long is a RAM read and a Same-AZ network call?",
    answer: "RAM (~100 ns) scales to ~1 minute 40 seconds, NVMe SSD (~100 us) scales to ~1.16 days, Same-AZ network (~0.5 ms) scales to ~5.8 days, and a 150 ms intercontinental RTT scales to ~4.75 years."
  },
  {
    id: 17,
    topic: "Hardware Latencies",
    question: "Why does eliminating one unnecessary network round trip usually beat micro-optimizing CPU code?",
    answer: "A single 1 ms same-AZ network call takes 1,000,000 ns—equivalent to hundreds of thousands of CPU instructions. Removing chatty sequential RPCs saves milliseconds, whereas loop tweaks often save microseconds."
  },
  {
    id: 18,
    topic: "Hardware Latencies",
    question: "Why is sequential reading from RAM or SSD dramatically faster than random pointer chasing?",
    answer: "Sequential reads stream continuously at gigabytes per second and let CPU prefetchers and SSD controllers read ahead in bulk. Random reads stall every access waiting for full memory or flash lookup latency."
  },
  {
    id: 19,
    topic: "Hardware Latencies",
    question: "How many network round trips does a cold TCP + TLS 1.3 connection take before the first HTTP response arrives?",
    answer: "Typically 3 RTTs total to receive the response: 1 RTT for the TCP 3-way handshake, 1 RTT for the TLS 1.3 handshake, and 1 RTT for the HTTP request/response. Persistent keep-alive pools eliminate the first 2 RTTs."
  },
  {
    id: 20,
    topic: "Hardware Latencies",
    question: "What is the single best architectural way to cut latency for global users reading static or cacheable content?",
    answer: "Serve content from an Edge CDN close to the user (cutting 150 ms origin RTT down to 10–25 ms) and co-locate compute services in the same region/AZ as their primary database."
  },

  // Lesson 3: Algorithmic Complexity vs. Constant Factors & Cache Locality (Q21–Q30)
  {
    id: 21,
    topic: "Complexity & Cache Locality",
    question: "Why can an O(N^2) algorithm like Insertion Sort beat an O(N log N) algorithm like Merge Sort on small arrays?",
    answer: "Big-O hides constant factors and memory allocation overhead. For tiny arrays (N <= 16–32), Insertion Sort has zero recursion or heap allocation and stays entirely inside L1 CPU cache."
  },
  {
    id: 22,
    topic: "Complexity & Cache Locality",
    question: "What is a CPU cache line, and what is its typical size on modern x86/ARM processors?",
    answer: "A cache line is the fixed-size chunk of contiguous memory transferred between RAM and CPU caches on every memory access—typically 64 bytes (or 128 bytes on some Apple Silicon cores)."
  },
  {
    id: 23,
    topic: "Complexity & Cache Locality",
    question: "Why does iterating a contiguous array beat iterating a linked list by 5x–20x even though both are O(N)?",
    answer: "Contiguous arrays pack adjacent elements into the same 64-byte cache lines and enable hardware prefetching (high spatial locality). Linked lists jump to scattered heap pointers, causing frequent ~100 ns DRAM stalls."
  },
  {
    id: 24,
    topic: "Complexity & Cache Locality",
    question: "What is the difference between spatial locality and temporal locality?",
    answer: "Spatial locality means accessing memory addresses physically close to recently accessed addresses (like array elements). Temporal locality means accessing the exact same memory address repeatedly within a short window."
  },
  {
    id: 25,
    topic: "Complexity & Cache Locality",
    question: "What is an N+1 query problem?",
    answer: "Running 1 query to load N parent records (e.g., 100 orders) and then executing N separate queries inside a loop to fetch related child data (e.g., 100 customer queries), turning 1–2 round trips into N+1 round trips."
  },
  {
    id: 26,
    topic: "Complexity & Cache Locality",
    question: "How do you fix an N+1 query explosion?",
    answer: "Replace the loop queries with a SQL JOIN, a single batched query using WHERE id IN (...) / ANY($1), or a request-scoped batcher like DataLoader."
  },
  {
    id: 27,
    topic: "Complexity & Cache Locality",
    question: "How does accidental O(N^2) behavior commonly sneak into JavaScript/Python application code?",
    answer: "Calling linear array lookups like array.includes(), array.find(), or Python 'x in list' inside a loop over another list. Converting the lookup array into a Set or Map reduces total complexity from O(N^2) to O(N)."
  },
  {
    id: 28,
    topic: "Complexity & Cache Locality",
    question: "What is ReDoS (Regular Expression Denial of Service)?",
    answer: "A vulnerability where nested ambiguous quantifiers (like ^(a+)+$) cause backtracking regex engines to take exponential O(2^N) time on crafted inputs, freezing a CPU core or the entire Node.js event loop."
  },
  {
    id: 29,
    topic: "Complexity & Cache Locality",
    question: "How do you defend APIs against unbounded payload complexity?",
    answer: "Enforce strict hard limits on every untrusted input dimension: max page size (e.g., limit <= 100), max batch items, max HTTP body bytes, max JSON nesting depth, and max regex input length."
  },
  {
    id: 30,
    topic: "Complexity & Cache Locality",
    question: "When should you optimize Big-O first vs. constant factors first?",
    answer: "Fix bad asymptotic complexity (O(N^2), N+1, O(2^N)) first whenever N can grow large. Optimize constant factors and cache locality once your algorithm is already in the right Big-O class and profiling confirms it is a hot path."
  },

  // Lesson 4: Queueing Theory, Little's Law, Utilization & Saturation Knees (Q31–Q40)
  {
    id: 31,
    topic: "Queueing Theory & Little's Law",
    question: "State Little's Law and define every variable.",
    answer: "L = lambda * W, where L is average concurrency (items currently in the system), lambda is average arrival/throughput rate (items/sec), and W is average time an item spends in the system (seconds)."
  },
  {
    id: 32,
    topic: "Queueing Theory & Little's Law",
    question: "Using Little's Law, if an API serves 200 req/s with 250 ms average latency, what is the average concurrency?",
    answer: "L = 200 req/s * 0.25 s = 50 concurrent in-flight requests."
  },
  {
    id: 33,
    topic: "Queueing Theory & Little's Law",
    question: "What is the M/M/1 formula for total response time as a function of utilization rho?",
    answer: "R = S / (1 - rho), where S is base service time and rho (utilization) = arrival rate / service capacity (0 <= rho < 1)."
  },
  {
    id: 34,
    topic: "Queueing Theory & Little's Law",
    question: "Why does running latency-sensitive servers at 90%–95% CPU utilization cause severe latency spikes?",
    answer: "Because queueing wait grows nonlinearly as 1 / (1 - rho). At 50% utilization latency is 2x base service time; at 90% it jumps to 10x; at 95% it explodes to 20x—the 'hockey-stick' saturation knee."
  },
  {
    id: 35,
    topic: "Queueing Theory & Little's Law",
    question: "What happens mathematically when utilization reaches or exceeds 100% (arrival rate >= service capacity)?",
    answer: "The queue becomes unstable and grows without bound until memory exhausts (OOM) or requests exceed client timeouts."
  },
  {
    id: 36,
    topic: "Queueing Theory & Little's Law",
    question: "What is Head-of-Line (HoL) blocking?",
    answer: "When a slow, heavy request at the front of a shared FIFO queue stalls many tiny, fast requests waiting behind it. Isolating heavy workloads into dedicated queues/worker pools prevents HoL blocking."
  },
  {
    id: 37,
    topic: "Queueing Theory & Little's Law",
    question: "What is backpressure in distributed systems?",
    answer: "A flow-control mechanism where an overloaded downstream component signals upstream senders to slow down (via bounded queues, HTTP 429, or TCP window throttling) instead of buffering unbounded work and crashing."
  },
  {
    id: 38,
    topic: "Queueing Theory & Little's Law",
    question: "What is load shedding, and why is returning fast 503 errors better than letting queues grow?",
    answer: "Load shedding intentionally rejects excess requests immediately once safe concurrency is reached. Serving 80% of users quickly while rejecting 20% cleanly prevents 100% of users from timing out in a cascading meltdown."
  },
  {
    id: 39,
    topic: "Queueing Theory & Little's Law",
    question: "Why are unbounded in-memory queues dangerous in production servers?",
    answer: "Under overload, queues grow longer than client timeouts, causing the server to burn CPU computing answers for clients who already gave up—while also risking Out-Of-Memory crashes."
  },
  {
    id: 40,
    topic: "Queueing Theory & Little's Law",
    question: "How do retry storms worsen saturation, and how do you prevent them?",
    answer: "When overloaded servers time out, naive clients retry immediately, doubling or tripling arrival rate. Prevent retry storms with exponential backoff, randomized jitter, retry budgets, and circuit breakers."
  },

  // Lesson 5: Caching Hierarchies, Hit Rates, Eviction & Stampedes (Q41–Q50)
  {
    id: 41,
    topic: "Caching Hierarchies",
    question: "List the five main caching layers in a typical web architecture from closest to the user to deepest.",
    answer: "1) Browser cache, 2) Edge CDN cache, 3) Application in-process RAM cache, 4) Distributed cache (Redis/Memcached), and 5) Database buffer pool / OS page cache."
  },
  {
    id: 42,
    topic: "Caching Hierarchies",
    question: "What is the formula for effective average latency with cache hit ratio h?",
    answer: "Effective Latency = (h * T_hit) + ((1 - h) * T_miss), where T_hit is cache hit latency and T_miss is origin/miss latency."
  },
  {
    id: 43,
    topic: "Caching Hierarchies",
    question: "Why is a cache hit rate drop from 99% to 95% often an emergency for the database?",
    answer: "Database load depends on the MISS rate (1 - h). Going from 1% misses to 5% misses multiplies origin database traffic by 5x (500%)!"
  },
  {
    id: 44,
    topic: "Caching Hierarchies",
    question: "Compare LRU, LFU, FIFO, and TTL cache eviction policies.",
    answer: "LRU evicts the least recently accessed item; LFU evicts the item accessed fewest times; FIFO evicts the oldest inserted item; TTL enforces a maximum lifetime clock to bound staleness."
  },
  {
    id: 45,
    topic: "Caching Hierarchies",
    question: "Explain the Cache-Aside (Lazy Loading) pattern.",
    answer: "On read, the app checks the cache first; on a miss, it queries the DB, stores the result in cache, and returns it. On write, the app updates the DB and deletes (invalidates) the cache key."
  },
  {
    id: 46,
    topic: "Caching Hierarchies",
    question: "Compare Write-Through vs. Write-Behind (Write-Back) caching.",
    answer: "Write-Through writes synchronously to both cache and DB before acknowledging (strong freshness, slower writes). Write-Behind writes to cache immediately and flushes asynchronously to the DB (very fast writes, risk of data loss if cache crashes before flush)."
  },
  {
    id: 47,
    topic: "Caching Hierarchies",
    question: "What is a Cache Stampede (Thundering Herd)?",
    answer: "When a heavily requested hot key expires and hundreds or thousands of concurrent requests miss simultaneously, all launching identical expensive database queries at once and overwhelming the DB."
  },
  {
    id: 48,
    topic: "Caching Hierarchies",
    question: "How does Request Coalescing (Singleflight) stop a cache stampede?",
    answer: "Only one worker executes the database rebuild for a given missing key; all other concurrent requests for the same key wait on and share that single in-flight promise/result."
  },
  {
    id: 49,
    topic: "Caching Hierarchies",
    question: "What is a Cache Avalanche, and how does TTL jitter prevent it?",
    answer: "A Cache Avalanche happens when thousands of keys share the exact same expiration time and expire simultaneously. Adding random TTL jitter (e.g., 3600s +/- 10%) spreads expirations smoothly over time."
  },
  {
    id: 50,
    topic: "Caching Hierarchies",
    question: "What is Cache Penetration, and how do you stop it?",
    answer: "Repeated queries for non-existent keys (e.g., invalid IDs from bots) that always miss the cache and hit the DB. Stop it with short-TTL negative caching ('not found' sentinel) or a Bloom filter in front of the cache."
  },

  // Lesson 6: Database Performance: Indexes, Query Plans, Pagination & Pools (Q51–Q60)
  {
    id: 51,
    topic: "Database Performance",
    question: "Why is a B-Tree index lookup O(log N) so much faster than a full table scan O(N)?",
    answer: "A B-Tree packs hundreds of sorted keys per 8 KB page, so even 100 million rows sit in a tree only 3–4 levels deep—requiring ~4 page reads instead of reading millions of table pages."
  },
  {
    id: 52,
    topic: "Database Performance",
    question: "What are the downsides of adding too many indexes to a database table?",
    answer: "Every extra index slows down INSERT, UPDATE, and DELETE operations (extra tree maintenance and WAL writes), consumes disk space, and steals precious RAM from the database buffer pool."
  },
  {
    id: 53,
    topic: "Database Performance",
    question: "Explain the Composite Index Leftmost-Prefix Rule.",
    answer: "A composite index on (A, B, C) can efficiently serve queries filtering on (A), (A, B), or (A, B, C), but generally cannot seek efficiently on (B) or (C) alone because the sort order starts with A."
  },
  {
    id: 54,
    topic: "Database Performance",
    question: "When designing a composite index, should equality columns come before or after range/sort columns?",
    answer: "Put equality columns (=) BEFORE range (<, >, BETWEEN) or ORDER BY columns, because once a range is encountered, subsequent index columns are no longer globally contiguous."
  },
  {
    id: 55,
    topic: "Database Performance",
    question: "What is a Covering Index (Index-Only Scan)?",
    answer: "An index that includes every column needed by a query (via key columns or INCLUDE columns), allowing the database to return the answer straight from the index without touching the main table heap."
  },
  {
    id: 56,
    topic: "Database Performance",
    question: "What is the difference between EXPLAIN and EXPLAIN ANALYZE?",
    answer: "EXPLAIN only shows the query planner's estimated plan and costs without running the query. EXPLAIN ANALYZE actually executes the query and reports real timing, actual row counts, and buffer hits/reads."
  },
  {
    id: 57,
    topic: "Database Performance",
    question: "Why does WHERE LOWER(email) = 'a@b.com' often ignore a standard B-tree index on email?",
    answer: "Wrapping the indexed column in a function makes the predicate non-sargable—the DB cannot seek raw values in the B-tree unless you create a matching functional/expression index on LOWER(email) or normalize on write."
  },
  {
    id: 58,
    topic: "Database Performance",
    question: "Why does OFFSET 100000 LIMIT 20 get slower as users page deeper?",
    answer: "The database must still fetch, sort, and discard all 100,000 skipped rows (O(offset) work) before returning 20 rows, and concurrent inserts/deletes cause duplicate or skipped items across pages."
  },
  {
    id: 59,
    topic: "Database Performance",
    question: "How does Cursor (Keyset) Pagination work?",
    answer: "Instead of skipping N rows, the client passes the last seen indexed key (e.g., WHERE (created_at, id) < ($ts, $id) ORDER BY created_at DESC, id DESC LIMIT 20), achieving constant O(log N) speed at any depth."
  },
  {
    id: 60,
    topic: "Database Performance",
    question: "Why is setting a database connection pool to 500 connections per app server usually harmful?",
    answer: "Each DB connection consumes RAM (~5–10 MB in Postgres) and too many active connections cause OS context-switching and lock thrashing. Keep active DB connections near ~(2 * CPU cores + spindles) and multiplex app pods via PgBouncer."
  },

  // Lesson 7: Scaling Laws: Amdahl's Law, USL & Horizontal Scale (Q61–Q70)
  {
    id: 61,
    topic: "Scaling Laws",
    question: "What is the core difference between vertical scaling (scale up) and horizontal scaling (scale out)?",
    answer: "Vertical scaling upgrades a single server to more CPU/RAM/NVMe (simple, zero distributed complexity, hard ceiling and SPOF). Horizontal scaling adds more machines behind load balancers (high availability and elasticity, adds distributed state complexity)."
  },
  {
    id: 62,
    topic: "Scaling Laws",
    question: "State Amdahl's Law and its maximum theoretical speedup.",
    answer: "Speedup(N) = 1 / (s + (1 - s) / N), where s is the strictly serial fraction of work. Even with infinite nodes (N -> infinity), speedup can never exceed 1 / s."
  },
  {
    id: 63,
    topic: "Scaling Laws",
    question: "If 20% of a task is strictly serial, what is the maximum speedup possible with 1,000 servers under Amdahl's Law?",
    answer: "At most 1 / 0.20 = 5x (with 1,000 servers: 1 / (0.20 + 0.0008) = 4.98x)."
  },
  {
    id: 64,
    topic: "Scaling Laws",
    question: "What additional factor does Neil Gunther's Universal Scalability Law (USL) model beyond Amdahl's Law?",
    answer: "Coherency (cross-talk) overhead (beta), which scales quadratically as beta * N * (N - 1) due to nodes synchronizing caches, locks, or consensus state with one another."
  },
  {
    id: 65,
    topic: "Scaling Laws",
    question: "What is 'retrograde scaling' in USL?",
    answer: "The point past peak throughput where adding more nodes causes coherency overhead to outweigh added compute, making total system throughput actually DECREASE."
  },
  {
    id: 66,
    topic: "Scaling Laws",
    question: "What makes an application tier 'stateless,' and why does it enable easy horizontal scaling?",
    answer: "A stateless app server stores no user sessions or durable files in local RAM/disk (offloading state to Redis/DB/S3), so any load-balanced node can serve any request and autoscalers can add/remove pods freely."
  },
  {
    id: 67,
    topic: "Scaling Laws",
    question: "What workloads do Database Read Replicas scale well, and what is their main pitfall?",
    answer: "Read replicas scale read-heavy workloads (e.g., 90% reads / 10% writes). Their main pitfall is asynchronous replication lag, which can cause 'read-your-own-writes' inconsistency if a user immediately reads from a lagging replica."
  },
  {
    id: 68,
    topic: "Scaling Laws",
    question: "When do you actually need Database Sharding instead of Read Replicas?",
    answer: "When write throughput or total dataset size exceeds what a single vertically scaled primary database machine can handle—because read replicas do not scale write capacity."
  },
  {
    id: 69,
    topic: "Scaling Laws",
    question: "What is a 'hot shard' (or hot partition) problem?",
    answer: "When a poorly chosen shard key concentrates disproportionate traffic onto a single shard (e.g., a celebrity account or monotonically increasing timestamp), saturating one node while others sit idle."
  },
  {
    id: 70,
    topic: "Scaling Laws",
    question: "Why should teams usually optimize queries, add caching, and scale vertically before sharding a database?",
    answer: "Sharding introduces cross-shard join limitations, distributed transaction complexity, operational pain, and painful resharding—whereas indexes, caching, and modern big boxes solve 95% of real-world scale needs cheaply."
  },

  // Lesson 8: Back-of-the-Envelope Capacity Planning (Q71–Q80)
  {
    id: 71,
    topic: "Capacity Planning",
    question: "What is the mental math shortcut for converting daily requests into average QPS?",
    answer: "There are 86,400 seconds per day, which approximates cleanly to 100,000 (10^5). So 10 million requests/day is roughly 100 QPS average (exact: 115.7 QPS)."
  },
  {
    id: 72,
    topic: "Capacity Planning",
    question: "Why is sizing infrastructure for average QPS a guaranteed production outage?",
    answer: "Real traffic has sharp diurnal peaks and sudden spikes (marketing emails, business-hour starts, flash sales). Always multiply average QPS by a peak factor—typically 3x–5x for normal daily peaks and 10x for bursty workloads."
  },
  {
    id: 73,
    topic: "Capacity Planning",
    question: "Why must capacity estimates always separate Read QPS from Write QPS?",
    answer: "Reads and writes stress completely different subsystems: reads scale easily via CDNs, caches, and read replicas, whereas writes contend for locks, WAL disk IOPS, replication bandwidth, and primary DB CPU."
  },
  {
    id: 74,
    topic: "Capacity Planning",
    question: "What is the quick mental math for 1 billion rows at 1 KB each?",
    answer: "10^9 rows * 10^3 bytes = 10^12 bytes = 1 Terabyte (1 TB) of raw data."
  },
  {
    id: 75,
    topic: "Capacity Planning",
    question: "Besides raw row bytes, what two multipliers must you include in production storage sizing?",
    answer: "1) Index, metadata, and WAL overhead (typically +20% to +50%, e.g., 1.3x), and 2) Replication factor (typically 3x across availability zones for durability and failover)."
  },
  {
    id: 76,
    topic: "Capacity Planning",
    question: "What common unit mistake ruins network bandwidth capacity estimates?",
    answer: "Forgetting to convert Bytes/sec into bits/sec! Network links are rated in Mbps/Gbps (bits), so multiply MB/sec by 8 (or ~10 including TCP/TLS framing overhead)."
  },
  {
    id: 77,
    topic: "Capacity Planning",
    question: "Calculate peak egress bandwidth for 4,000 peak QPS serving 25 KB responses.",
    answer: "4,000 * 25 KB/s = 100,000 KB/s = 100 MB/s. Multiply by 8 bits/byte = 800 Mbps (0.8 Gbps)."
  },
  {
    id: 78,
    topic: "Capacity Planning",
    question: "How do you estimate RAM needed for a Redis cache or DB buffer pool?",
    answer: "Apply the 80/20 rule: estimate the size of the 'hot working set' (often the hottest ~20% of daily active records) and multiply by ~1.5x for data structure/serialization overhead and headroom."
  },
  {
    id: 79,
    topic: "Capacity Planning",
    question: "Why should you always leave 30%–40% headroom when computing required server count?",
    answer: "Because running above 65%–70% pushes queues onto the M/M/1 saturation knee, and you also need spare capacity to survive losing an entire Availability Zone or node during rolling deploys (N+1 / N+2 redundancy)."
  },
  {
    id: 80,
    topic: "Capacity Planning",
    question: "What is the primary goal of a back-of-the-envelope estimate?",
    answer: "Not 4-decimal precision—it is establishing the right order of magnitude (e.g., 10 QPS vs. 10,000 QPS, 50 GB vs. 50 TB) so you select an appropriately simple or distributed architecture early."
  },

  // Lesson 9: Profiling, Benchmarking, Load Testing & Observability (Q81–Q90)
  {
    id: 81,
    topic: "Profiling & Load Testing",
    question: "What is the golden rule before writing any performance optimization?",
    answer: "Measure first, never guess! Profile the real workload to verify the actual bottleneck, record a baseline metric, change one thing, and measure again to confirm improvement."
  },
  {
    id: 82,
    topic: "Profiling & Load Testing",
    question: "How do you read the X-axis and Y-axis of a CPU Flamegraph?",
    answer: "The Y-axis shows call stack depth (parent functions at bottom, child functions stacked on top). The X-axis width represents percentage of total sampled CPU time (sorted alphabetically, NOT chronological time). Wide flat plateaus at the top are CPU hotspots."
  },
  {
    id: 83,
    topic: "Profiling & Load Testing",
    question: "What does it mean if an API has 2,000 ms latency while server CPU utilization is only 10%?",
    answer: "The workload is I/O-bound or lock-bound (threads are blocked waiting on database queries, downstream RPCs, mutexes, or connection pools)—not CPU-bound. Inspect distributed traces and off-CPU profiles rather than on-CPU flamegraphs."
  },
  {
    id: 84,
    topic: "Profiling & Load Testing",
    question: "What is JIT warmup, and why does ignoring it ruin micro-benchmarks in Java or JavaScript?",
    answer: "Just-In-Time runtimes (V8, JVM) initially run functions in slower interpreted/baseline tiers before compiling hot loops into optimized machine code. Measuring before warmup measures startup overhead rather than steady-state speed."
  },
  {
    id: 85,
    topic: "Profiling & Load Testing",
    question: "What is Dead-Code Elimination (DCE) in benchmarking?",
    answer: "When an optimizing compiler detects that a benchmark loop computes a value that is never used or returned, so it deletes the entire computation and produces a fake near-zero runtime."
  },
  {
    id: 86,
    topic: "Profiling & Load Testing",
    question: "Compare Load Testing vs. Stress Testing.",
    answer: "Load testing verifies SLOs at normal and expected peak traffic. Stress testing ramps load beyond expected peak to discover the exact breaking point, saturation knee, and failure behavior."
  },
  {
    id: 87,
    topic: "Profiling & Load Testing",
    question: "What specific bugs do Soak (Endurance) Tests catch that short Load Tests miss?",
    answer: "Gradual resource leaks that accumulate over hours: memory leaks, unclosed DB/HTTP connections, file descriptor exhaustion, log disk filling, and heap fragmentation."
  },
  {
    id: 88,
    topic: "Profiling & Load Testing",
    question: "What does a Spike Test validate?",
    answer: "How a system reacts to a sudden, massive traffic step (e.g., 10x in seconds from a push notification)—testing autoscaler cold-start lag, connection storms, cache stampedes, and graceful load shedding."
  },
  {
    id: 89,
    topic: "Profiling & Load Testing",
    question: "What does the RED observability method stand for, and where is it used?",
    answer: "Rate (requests/sec), Errors (failed req/sec), and Duration (latency distribution). It is used on request-driven services/APIs to measure user-facing health."
  },
  {
    id: 90,
    topic: "Profiling & Load Testing",
    question: "What does Brendan Gregg's USE method stand for, and where is it used?",
    answer: "Utilization (% busy), Saturation (queued work waiting), and Errors (hardware/system errors). It is applied to every physical/virtual resource (CPU, RAM, disk, NIC, pools) to diagnose root causes."
  },

  // Lesson 10: SLIs, SLOs, Error Budgets, FinOps & Pragmatic Optimization (Q91–Q100)
  {
    id: 91,
    topic: "SLIs, SLOs & FinOps",
    question: "Define SLI, SLO, and SLA in plain English.",
    answer: "SLI (Indicator) is the measured metric (good events / total valid events). SLO (Objective) is the internal target for that SLI (e.g., 99.9% over 30 days). SLA (Agreement) is the legal contract with financial penalties if a looser external target is missed."
  },
  {
    id: 92,
    topic: "SLIs, SLOs & FinOps",
    question: "Why should an internal SLO always be stricter than an external customer SLA?",
    answer: "So engineering receives alerts and intervenes to fix reliability problems BEFORE breaching the legal SLA and owing customer credits or reputational damage."
  },
  {
    id: 93,
    topic: "SLIs, SLOs & FinOps",
    question: "How much downtime per 30-day month is allowed by 99.9% ('Three Nines') vs. 99.99% ('Four Nines')?",
    answer: "99.9% allows 43.2 minutes per 30-day month (~43.8 min avg month). 99.99% allows only 4.32 minutes (~4.38 min avg month)—10x tighter, requiring automated failover because humans cannot even wake up and diagnose in 4 minutes."
  },
  {
    id: 94,
    topic: "SLIs, SLOs & FinOps",
    question: "What is an Error Budget, and how do teams use it operationally?",
    answer: "Error Budget = 100% - SLO (e.g., 0.1% for 99.9%). While budget remains, teams ship features quickly; when the budget burns out, teams pause risky launches and prioritize reliability fixes until it recovers."
  },
  {
    id: 95,
    topic: "SLIs, SLOs & FinOps",
    question: "Why is aiming for 100% availability usually an anti-pattern?",
    answer: "Users cannot distinguish 99.999% from 100% due to their own phone/ISP drops, yet chasing the last fraction of a nine slows feature velocity to a crawl and multiplies infrastructure cost exponentially."
  },
  {
    id: 96,
    topic: "SLIs, SLOs & FinOps",
    question: "If a critical request depends serially on 4 independent services each at 99.9% availability, what is the composite availability?",
    answer: "0.999^4 = 0.9960 (99.6%), which corresponds to ~2.88 hours of downtime per 30-day month instead of 43 minutes."
  },
  {
    id: 97,
    topic: "SLIs, SLOs & FinOps",
    question: "What is FinOps in software engineering?",
    answer: "Cloud financial operations—treating infrastructure cost as a measurable engineering metric alongside latency and reliability so teams make conscious cost-vs-performance trade-offs."
  },
  {
    id: 98,
    topic: "SLIs, SLOs & FinOps",
    question: "Why is 'Cost per 1 Million Requests' (unit cost) better than tracking only total monthly cloud spend?",
    answer: "Total spend naturally rises when user growth succeeds. Unit cost (cost per 1M requests or per order) immediately reveals whether bills are growing from healthy revenue or from performance regressions and waste."
  },
  {
    id: 99,
    topic: "SLIs, SLOs & FinOps",
    question: "What did Donald Knuth mean by 'premature optimization is the root of all evil'—and what is the often-omitted second half of his quote?",
    answer: "Don't waste time micro-optimizing the non-critical 97% of code at the expense of readability—yet 'we should not pass up our opportunities in that critical 3%' (high-leverage architecture, data models, indexes, and measured bottlenecks)."
  },
  {
    id: 100,
    topic: "SLIs, SLOs & FinOps",
    question: "What are the highest-leverage performance optimizations that usually pay off first in web backends?",
    answer: "Eliminating N+1 queries, adding missing B-tree/composite indexes, caching hot reads (CDN/Redis), bounding payloads and pagination (cursor over offset), keeping services in the same region as their DB, and preventing queue saturation."
  }
];

module.exports = performanceCapacityBasic;
