/**
 * Milestone 14 — Foundations Capstone (EdgePulse)
 * Advanced & Senior Trade-Off Interview Prep (Questions 101–200)
 *
 * Deep dives: DNS Rebinding & IPv6 SSRF, Multi-Worker Concurrency,
 * Little's Law Cascades, Outbox & Idempotency, Zero-Downtime Secret Rotation,
 * Distributed Consensus on Alerts, Postmortem Engineering & Principal Trade-Offs.
 */

const foundationsCapstoneAdvanced = [
  {
    id: 101,
    topic: 'Advanced SSRF & Network Defense',
    question: 'Explain a DNS Rebinding attack against EdgePulse step-by-step and how DNS pinning defeats it.',
    answer: 'An attacker controls evil.example with TTL=0. Lookup #1 (during SSRF validation) returns public IP 93.184.216.34, so validation passes. Lookup #2 (milliseconds later inside fetch()) returns 169.254.169.254. EdgePulse defeats this by resolving DNS once, validating every returned IP against CIDR blocklists, and passing that exact validated IP into a custom socket lookup hook so no second DNS query occurs.'
  },
  {
    id: 102,
    topic: 'Advanced SSRF & Network Defense',
    question: 'How do IPv4-mapped IPv6 addresses like ::ffff:169.254.169.254 bypass naive IPv4 SSRF filters?',
    answer: 'On dual-stack Linux hosts, connecting to ::ffff:169.254.169.254 routes directly to IPv4 169.254.169.254. If your validator only parses dotted-quad IPv4 strings, it lets the IPv6 literal through. EdgePulse must normalize IPv4-mapped IPv6 addresses and block IPv6 ::1/128, fc00::/7, and fe80::/10 as well.'
  },
  {
    id: 103,
    topic: 'Advanced SSRF & Network Defense',
    question: 'Why must EdgePulse preserve the original Host header and TLS SNI when connecting to a pinned IP address?',
    answer: 'If you replace the URL hostname with the pinned IP directly (https://93.184.216.34/), virtual-hosted servers return 404 and TLS certificate validation fails because the cert matches example.com, not the IP. Passing a custom DNS lookup callback preserves both the HTTP Host header and TLS SNI.'
  },
  {
    id: 104,
    topic: 'Advanced SSRF & Network Defense',
    question: 'Why is application-layer SSRF filtering alone still insufficient without VPC egress firewalling?',
    answer: 'Defense in depth assumes a parser bug or third-party HTTP library quirk could someday slip past app validation. Running EdgePulse probers in an isolated egress subnet whose firewall denies RFC 1918 and 169.254.169.254 ensures even an app-layer bypass hits a network brick wall.'
  },
  {
    id: 105,
    topic: 'Advanced SSRF & Network Defense',
    question: 'How can alternative IP encodings like http://2130706433/ or http://0x7f000001/ trick naive URL validators?',
    answer: 'Decimal (2130706433), octal (0177.0.0.1), and hex (0x7f000001) notations all resolve to 127.0.0.1 in many OS resolvers. Validating only AFTER canonical URL parsing and DNS resolution into numeric IP octets defeats every textual obfuscation trick automatically.'
  },
  {
    id: 106,
    topic: 'Advanced SSRF & Network Defense',
    question: 'Why does EdgePulse also block 100.64.0.0/10 (RFC 6598) and 0.0.0.0/8?',
    answer: '100.64.0.0/10 is Carrier-Grade NAT often used for internal Kubernetes/cloud overlay networks (like Tailscale or cloud internal meshes), and 0.0.0.0 on Linux routes straight to localhost (127.0.0.1).'
  },
  {
    id: 107,
    topic: 'Advanced SSRF & Network Defense',
    question: 'Why must EdgePulse re-run SSRF validation on webhook destination URLs, not just monitored target URLs?',
    answer: 'Webhook delivery workers also make outbound HTTP POST requests to customer-supplied URLs! Blocking SSRF only on health probes leaves webhook workers wide open to internal network probing.'
  },
  {
    id: 108,
    topic: 'Advanced SSRF & Network Defense',
    question: 'What happens if a DNS A/AAAA record returns both one public IP and one private IP (10.0.0.5)?',
    answer: 'EdgePulse must reject the request if ANY returned address in the DNS answer set falls inside a blocked CIDR — or strictly filter out blocked IPs before selecting a pinned connect IP. Rejecting mixed public/private records is safer and simpler to audit.'
  },
  {
    id: 109,
    topic: 'Advanced Cryptography & Webhook Design',
    question: 'How do you design zero-downtime webhook secret rotation in EdgePulse?',
    answer: 'Support two active secrets per customer during a transition window (e.g. 24 hours). EdgePulse signs outgoing headers with both keys (v1=<newSig>,v1=<oldSig>) or receivers check against both active secrets using timingSafeEqual until the old secret expires.'
  },
  {
    id: 110,
    topic: 'Advanced Cryptography & Webhook Design',
    question: 'Why should EdgePulse check buffer lengths before calling crypto.timingSafeEqual(a, b)?',
    answer: 'Node\'s crypto.timingSafeEqual throws a RangeError if the two Buffers have different byte lengths. Validating hex format and matching byte lengths first avoids unhandled crashes on malformed attacker headers.'
  },
  {
    id: 111,
    topic: 'Advanced Cryptography & Webhook Design',
    question: 'Why is HMAC-SHA256 preferred over naive SHA256(secret + message) for signing webhooks?',
    answer: 'SHA-256 uses the Merkle-Damgard construction and is vulnerable to length-extension attacks when keyed as H(secret || message). HMAC uses a double-hashed inner/outer pad construction proven resistant to length-extension attacks.'
  },
  {
    id: 112,
    topic: 'Advanced Cryptography & Webhook Design',
    question: 'What clock-skew trade-off determines EdgePulse\'s 300-second webhook replay window?',
    answer: 'Too tight (e.g. 5 seconds) causes legitimate deliveries to fail due to minor NTP clock skew or brief queuing delays. Too wide (e.g. 24 hours) enlarges the window for captured replay attacks. 300 seconds balances reliability and security.'
  },
  {
    id: 113,
    topic: 'Advanced Cryptography & Webhook Design',
    question: 'How can a webhook receiver protect against replays even WITHIN the 300-second tolerance window?',
    answer: 'Store each processed delivery\'s unique eventId in a Redis set or database unique constraint with a TTL slightly longer than 300 seconds (e.g. 10 minutes), rejecting or idempotently acknowledging duplicates.'
  },
  {
    id: 114,
    topic: 'Advanced Cryptography & Webhook Design',
    question: 'Why should EdgePulse encrypt customer webhook secrets at rest rather than hashing them?',
    answer: 'Unlike user passwords (which only need verification via Argon2/bcrypt), EdgePulse must recover the plaintext webhook secret on every outbound alert to compute the HMAC signature — requiring authenticated encryption (AES-256-GCM) with a KMS-managed key.'
  },
  {
    id: 115,
    topic: 'Advanced Cryptography & Webhook Design',
    question: 'Why should EdgePulse never reuse an initialization vector (IV/nonce) when encrypting secrets with AES-256-GCM?',
    answer: 'Nonce reuse in GCM catastrophically leaks the XOR of plaintexts and breaks authentication tag forgery protection. Always generate a fresh 96-bit cryptographically random IV per encryption.'
  },
  {
    id: 116,
    topic: 'Advanced Data Contracts & Concurrency',
    question: 'How do two EdgePulse webhook workers avoid claiming and sending the exact same PENDING delivery concurrently?',
    answer: 'Use an atomic database claim such as PostgreSQL `SELECT ... FROM deliveries WHERE state = \'PENDING\' AND next_attempt_at <= NOW() FOR UPDATE SKIP LOCKED LIMIT 50` wrapped in a transaction that flips claimed rows to DELIVERING.'
  },
  {
    id: 117,
    topic: 'Advanced Data Contracts & Concurrency',
    question: 'What happens if a worker claims a WebhookDelivery (state = DELIVERING) and then crashes via OOMKilled before updating the database?',
    answer: 'Without a lease timeout, the row would stay stuck in DELIVERING forever. EdgePulse records `lease_expires_at` (e.g. now + 60s) so a sweeper can safely transition expired DELIVERING leases to RETRYING.'
  },
  {
    id: 118,
    topic: 'Advanced Data Contracts & Concurrency',
    question: 'What is the Transactional Outbox pattern and how does it prevent lost EdgePulse alerts?',
    answer: 'When a probe detects UP -> DOWN, EdgePulse writes the CheckResult update and inserts the PENDING WebhookDelivery row inside the SAME database transaction, guaranteeing an alert is never lost if the process crashes right after saving the result.'
  },
  {
    id: 119,
    topic: 'Advanced Data Contracts & Concurrency',
    question: 'How do you avoid false-positive DOWN alerts caused by a brief single-region internet blip?',
    answer: 'Require N consecutive failures (e.g. 2 checks in a row) or multi-region quorum confirmation (2 of 3 geographic PoPs report DOWN) before transitioning the monitor state to DOWN and firing a webhook.'
  },
  {
    id: 120,
    topic: 'Advanced Data Contracts & Concurrency',
    question: 'How should EdgePulse handle "flapping" monitors that oscillate UP/DOWN every 60 seconds?',
    answer: 'Use hysteresis (different thresholds for entering DOWN vs. recovering to UP, e.g. 2 failures to go DOWN and 3 consecutive passes to mark UP) plus a per-monitor alert cooldown window.'
  },
  {
    id: 121,
    topic: 'Advanced Data Contracts & Concurrency',
    question: 'Why should database CHECK constraints mirror EdgePulse\'s application-level FSM states?',
    answer: 'Application code is not the only writer over a system\'s lifetime (migrations, scripts, other services). Enforcing allowed enum values and positive intervals in DB constraints protects invariants even when app code has a bug.'
  },
  {
    id: 122,
    topic: 'Advanced Data Contracts & Concurrency',
    question: 'What concurrency risk arises when updating a monitor\'s schedule while a probe is currently in flight?',
    answer: 'A stale worker finishing an old probe could overwrite a newer monitor interval or re-enqueue a deleted monitor. Attach a monotonic config `version` (optimistic locking) so workers discard stale completions.'
  },
  {
    id: 123,
    topic: 'Advanced Algorithms & Scale',
    question: 'How do you handle removing or updating a monitor sitting in the middle of a Binary Min-Heap?',
    answer: 'Either maintain a secondary Map<monitorId, heapIndex> for O(log n) arbitrary removal/re-sift, or use lazy deletion: mark the monitor ID as deleted/versioned in a Map and skip stale entries when they reach the top of the heap.'
  },
  {
    id: 124,
    topic: 'Advanced Algorithms & Scale',
    question: 'Compare a Binary Min-Heap scheduler against a Hashed Timing Wheel for 500,000+ monitors.',
    answer: 'A Min-Heap gives O(log n) push/pop and exact millisecond flexibility. A Hashed Timing Wheel gives O(1) amortized insert/tick for coarse fixed-bucket intervals, making it ideal when monitor counts scale into the millions.'
  },
  {
    id: 125,
    topic: 'Advanced Algorithms & Scale',
    question: 'Why can an LRU cache suffer from "scan thrashing" and how can EdgePulse mitigate it?',
    answer: 'A single bulk export scanning 50,000 cold monitors can evict all hot entries from an LRU cache. Mitigations include bypassing cache for bulk reads, using segmented LRU (SLRU), or W-TinyLFU frequency admission.'
  },
  {
    id: 126,
    topic: 'Advanced Algorithms & Scale',
    question: 'Compare Token Bucket vs. Sliding Window Log vs. Fixed Window Counter rate limiting.',
    answer: 'Fixed Window is O(1) memory but allows 2x bursts across window edges. Sliding Window Log is exact but stores every request timestamp (high memory). Token Bucket uses O(1) memory, enforces steady average rate, and cleanly bounds burst size.'
  },
  {
    id: 127,
    topic: 'Advanced Algorithms & Scale',
    question: 'What happens if a customer constructs a deep dependency chain of 500 monitors in EdgePulse?',
    answer: 'Even without a cycle, a 500-deep serial chain takes too long to evaluate inside a 60s interval. Enforce a strict max DAG depth (e.g. depth <= 5) and max fan-out during Kahn\'s validation.'
  },
  {
    id: 128,
    topic: 'Advanced Algorithms & Scale',
    question: 'How does EdgePulse partition 50,000+ monitors across multiple scheduler workers without duplicate checks?',
    answer: 'Use consistent hashing (or hash-ring shard leasing by monitorId % shardCount) backed by a coordinator lease so each shard is owned by exactly one active scheduler at a time and rebalances cleanly if a node dies.'
  },
  {
    id: 129,
    topic: 'Advanced Algorithms & Scale',
    question: 'Why does EdgePulse stagger initial nextRunMs offsets when 10,000 monitors are imported via bulk CSV?',
    answer: 'If all 10,000 imported monitors start at nextRunMs = now + 60,000ms, they fire as a giant synchronized cliff every minute. Adding deterministic hash-based phase jitter spreads them evenly across the 60-second window.'
  },
  {
    id: 130,
    topic: 'Advanced Algorithms & Scale',
    question: 'How does backpressure work when CheckResult writes to the database slow down?',
    answer: 'Instead of growing an unbounded in-memory result array until OOMKilled, EdgePulse caps its internal write queue, sheds or batches non-critical metric writes, flips /health/ready to 503 if saturated, and emits saturation alerts.'
  },
  {
    id: 131,
    topic: 'Advanced Networking & OS Internals',
    question: 'Explain how TIME_WAIT sockets can exhaust ephemeral ports on an EdgePulse prober node.',
    answer: 'Each short-lived outbound TCP connection closing actively enters TIME_WAIT for ~60s on Linux, tying up one ephemeral port (often ~28,000 ports by default). At 2,500 new connections/sec without keep-alive or port tuning, 2,500 * 60 = 150,000 ports needed -> EADDRNOTAVAIL!'
  },
  {
    id: 132,
    topic: 'Advanced Networking & OS Internals',
    question: 'How do you mitigate ephemeral port exhaustion on high-QPS prober nodes?',
    answer: 'Widen net.ipv4.ip_local_port_range, distribute QPS across multiple prober nodes (and/or multiple source IPs), reuse keep-alive connections where appropriate for webhook sinks, and enforce strict concurrency caps.'
  },
  {
    id: 133,
    topic: 'Advanced Networking & OS Internals',
    question: 'Why might HTTP keep-alive be GOOD for webhook sinks yet MISLEADING for cold-start health probes?',
    answer: 'For high-volume webhook sinks, keep-alive skips repeated TCP/TLS handshakes and cuts latency/port churn. For external availability probes, reusing a pooled connection skips measuring fresh DNS/TCP/TLS health — so probes often opt for fresh connections or track reuse explicitly.'
  },
  {
    id: 134,
    topic: 'Advanced Networking & OS Internals',
    question: 'How does TCP Head-of-Line (HoL) blocking differ between HTTP/1.1, HTTP/2, and HTTP/3 (QUIC)?',
    answer: 'HTTP/1.1 suffers application-layer HoL blocking per connection. HTTP/2 multiplexes streams over one TCP connection, eliminating HTTP HoL but still stalling all streams on one lost TCP packet. HTTP/3 runs over UDP/QUIC with independent stream recovery.'
  },
  {
    id: 135,
    topic: 'Advanced Networking & OS Internals',
    question: 'Why can a slow DNS resolver inside a Node.js worker block unrelated work if you use dns.lookup()?',
    answer: 'dns.lookup() uses the OS getaddrinfo() C call on libuv\'s default 4-thread pool. Four hung DNS lookups can starve file I/O and other lookups! Using async c-ares dns.resolve4()/resolve6() or tuning UV_THREADPOOL_SIZE avoids thread-pool starvation.'
  },
  {
    id: 136,
    topic: 'Advanced Networking & OS Internals',
    question: 'Why does raising HTTP timeouts during a slow outage usually make the outage WORSE?',
    answer: 'By Little\'s Law (L = lambda * W), raising W from 5s to 60s multiplies open sockets L by 12x, accelerating EMFILE exhaustion, RAM growth, and cascading timeouts across healthy monitors.'
  },
  {
    id: 137,
    topic: 'Advanced Networking & OS Internals',
    question: 'How does EdgePulse handle HTTP 429 with a Retry-After header from a customer\'s webhook endpoint?',
    answer: 'Parse Retry-After (supporting both delta-seconds and HTTP-date), clamp it between a sensible minimum and maximum cap (so a hostile server cannot send Retry-After: 999999999), and schedule nextAttemptAtUtc accordingly.'
  },
  {
    id: 138,
    topic: 'Advanced Networking & OS Internals',
    question: 'What happens if a TLS certificate expires on a monitored HTTPS endpoint?',
    answer: 'EdgePulse\'s TLS validator rejects the handshake by default (never set rejectUnauthorized: false globally!), records outcome=DOWN with reason=CERT_EXPIRED, and proactively alerts even days earlier by inspecting cert.valid_to.'
  },
  {
    id: 139,
    topic: 'Advanced Networking & OS Internals',
    question: 'What is "tail latency amplification" when EdgePulse checks a dependent graph of 5 services?',
    answer: 'Even if each independent check has a 1% chance of slow p99 latency, the probability that at least one of 5 checks hits p99 is 1 - 0.99^5 ≈ 4.9% — nearly 5x higher!'
  },
  {
    id: 140,
    topic: 'Advanced Networking & OS Internals',
    question: 'Why is Equal Jitter or Decorrelated Jitter sometimes chosen over Full Jitter?',
    answer: 'Full Jitter can occasionally pick delays very close to 0ms (retrying immediately). Equal Jitter guarantees at least half the backoff ceiling (`ceiling/2 + random(0, ceiling/2)`), preventing near-zero instant retries while still breaking synchronization.'
  },
  {
    id: 141,
    topic: 'Advanced Capacity, Math & SLOs',
    question: 'What happens to EdgePulse\'s yearly storage math if you include 2x database replication and 50% index overhead?',
    answer: '13.45 TB/yr raw * 1.5 (indexes) * 2 (primary + replica) = ~40.35 TB/yr! Back-of-the-envelope storage math should always account for replication factor, WAL/backups, and index amplification.'
  },
  {
    id: 142,
    topic: 'Advanced Capacity, Math & SLOs',
    question: 'How do you design multi-window, multi-burn-rate SLO alerts for EdgePulse\'s 99.9% target?',
    answer: 'Page immediately if a fast burn consumes 2% of the 30-day budget in 1 hour (14.4x burn rate) AND confirmed over a 5-minute window, while creating a low-priority ticket for slow burns (e.g. 5% budget over 6 hours).'
  },
  {
    id: 143,
    topic: 'Advanced Capacity, Math & SLOs',
    question: 'Why are burn-rate alerts superior to naive "error rate > 1% for 5 minutes" alerts?',
    answer: 'Static error-rate alerts either page too late on severe 50% outages or page noisily on tiny spikes that barely touch the error budget. Burn-rate alerts directly tie paging urgency to how fast you are depleting your SLO.'
  },
  {
    id: 144,
    topic: 'Advanced Capacity, Math & SLOs',
    question: 'Why is chasing 99.999% (five nines = 26 sec/month) usually an anti-pattern for a startup monitoring tool?',
    answer: 'Each extra nine roughly 10x\'s architectural complexity and cost (active-active multi-region, zero-lock migrations, automated failover). If customers\' own apps are 99.9%, 99.9%–99.95% is the optimal cost-to-reliability sweet spot.'
  },
  {
    id: 145,
    topic: 'Advanced Capacity, Math & SLOs',
    question: 'How do you estimate RAM required by EdgePulse\'s 50,000-monitor Min-Heap and metadata cache?',
    answer: 'If each monitor object in JS takes ~500 bytes (including V8 object headers and strings), 50,000 monitors use ~25 MB, plus ~10 MB for a 10,000-entry LRU cache — well under 100 MB, proving CPU/sockets (not monitor metadata RAM) are the primary bottleneck.'
  },
  {
    id: 146,
    topic: 'Advanced Capacity, Math & SLOs',
    question: 'What is Amdahl\'s Law and how does it apply to scaling EdgePulse workers?',
    answer: 'Amdahl\'s Law states that speedup from adding parallel workers is limited by the serial fraction of work. If 10% of every probe contends on a single locked database row, even 100 prober workers can never achieve more than a 10x total speedup.'
  },
  {
    id: 147,
    topic: 'Advanced Capacity, Math & SLOs',
    question: 'Why should histograms (like HdrHistogram or Prometheus buckets) be used to aggregate p99 across multiple EdgePulse workers?',
    answer: 'You can NEVER average p99 values across 4 servers (`avg(p99_1..p99_4)` is mathematically wrong!). Merging bucketed histograms across workers produces an accurate fleet-wide p99.'
  },
  {
    id: 148,
    topic: 'Advanced Capacity, Math & SLOs',
    question: 'How do you calculate the probability that two independent prober regions fail simultaneously if each has 99.9% availability?',
    answer: 'Assuming independence: P(both fail) = 0.001 * 0.001 = 0.000001 (99.9999% combined). However, shared dependencies like the same DNS provider or bad config deploy create correlated failures that violate independence!'
  },
  {
    id: 149,
    topic: 'Advanced Capacity, Math & SLOs',
    question: 'What is a "correlated failure" in EdgePulse and give a concrete example?',
    answer: 'A failure that hits all redundant replicas simultaneously — such as deploying a bad regex or broken migration to all 4 prober nodes at once, or all nodes sharing one single-region control-plane database.'
  },
  {
    id: 150,
    topic: 'Advanced Capacity, Math & SLOs',
    question: 'Why should EdgePulse batch CheckResult inserts (e.g. 200 rows per batch every 500ms) instead of 2,500 individual INSERTs/sec?',
    answer: 'Batching amortizes network round-trips, SQL parsing, and WAL fsync overhead, boosting PostgreSQL write throughput by 10x–20x while keeping dashboard freshness within half a second.'
  },
  {
    id: 151,
    topic: 'Advanced Testing & Fault Injection',
    question: 'How would you test EdgePulse\'s SIGTERM graceful drain automatically in CI?',
    answer: 'Spawn the worker child process pointing at a local mock HTTP server with 400ms responses, verify probes are active, send child.kill("SIGTERM"), assert /health/ready immediately returns 503, verify all started probes complete, and assert exit code === 0.'
  },
  {
    id: 152,
    topic: 'Advanced Testing & Fault Injection',
    question: 'What is mutation testing and what value would it add to EdgePulse\'s SSRF CIDR blocker?',
    answer: 'Mutation testing flips operators in your code (e.g. changing `<` to `<=` or `>>>` to `>>` in bitmask math) and verifies your test suite fails. Surviving mutants expose missing boundary test cases.'
  },
  {
    id: 153,
    topic: 'Advanced Testing & Fault Injection',
    question: 'Why is testing with a fake local HTTP server superior to mocking fetch() globally for prober tests?',
    answer: 'Mocking fetch() skips real TCP sockets, redirects, chunked streaming, AbortSignal cancellation, and TLS errors. A local loopback HTTP server tests the real networking stack deterministically in milliseconds.'
  },
  {
    id: 154,
    topic: 'Advanced Testing & Fault Injection',
    question: 'How do you test that EdgePulse\'s log scrubber never mutates the caller\'s original object?',
    answer: 'Pass a frozen or inspected object containing webhook_secret into scrubLogObject(), assert the returned copy has "[REDACTED]", and assert the original object still retains its untouched value (just like Capstone Lab Test #10).'
  },
  {
    id: 155,
    topic: 'Advanced Testing & Fault Injection',
    question: 'What is a "canary deployment" for EdgePulse prober workers?',
    answer: 'Rolling a new EdgePulse build to 1 worker (e.g. 5–10% of traffic) first, comparing its RED/USE metrics (error rate, dispatch lag, open FDs, memory) against baseline workers for 15 minutes before rolling out to 100%.'
  },
  {
    id: 156,
    topic: 'Advanced Testing & Fault Injection',
    question: 'Why should negative security tests for SSRF and HMAC run on EVERY pull request instead of only nightly?',
    answer: 'Security regressions are cheapest to catch before merge. Because EdgePulse\'s SSRF and HMAC unit proofs run in <50ms, gating every PR has virtually zero developer friction and blocks regressions immediately.'
  },
  {
    id: 157,
    topic: 'Advanced Testing & Fault Injection',
    question: 'How do you test Kahn\'s Topological Sort deterministically when multiple nodes have in-degree 0?',
    answer: 'Sort newly ready zero-in-degree nodes lexicographically (or use a priority queue) so the output order is 100% deterministic across JavaScript engines and test assertions.'
  },
  {
    id: 158,
    topic: 'Advanced Testing & Fault Injection',
    question: 'What invariant should a property test verify for EdgePulse\'s Token-Bucket limiter?',
    answer: 'Across any random sequence of requests and positive clock steps: (1) tokens always stay in [0, capacity], (2) total allowed requests never exceed capacity + floor(totalElapsedSec * refillPerSec), and (3) negative clock skew never produces NaN.'
  },
  {
    id: 159,
    topic: 'Advanced Testing & Fault Injection',
    question: 'Why should load tests run with realistic slow-target distributions (including 5% slow/timeout targets) rather than 100% fast 10ms mocks?',
    answer: '100% fast mocks hide Little\'s Law socket pileups, timeout cancellation leaks, and retry storms. Realistic tail-latency profiles reveal real concurrency ceilings before production.'
  },
  {
    id: 160,
    topic: 'Advanced Testing & Fault Injection',
    question: 'What is contract testing between EdgePulse\'s webhook sender and customer SDK verifiers?',
    answer: 'Sharing deterministic JSON test vectors (fixed secret, timestamp, raw UTF-8 body, expected X-EdgePulse-Signature header) across Node, Python, and Go SDKs to prove every language computes byte-identical HMAC digests.'
  },
  {
    id: 161,
    topic: 'Advanced Operations & Incident Response',
    question: 'During an EdgePulse EMFILE outage, why is raising ulimit -n alone without capping maxSockets only half a fix?',
    answer: 'Raising ulimit -n to 65,536 delays EMFILE, but without an explicit worker maxSockets cap and strict timeouts, an unbounded slowdown will still consume all RAM or ephemeral ports. Both OS limits and app-level caps are required.'
  },
  {
    id: 162,
    topic: 'Advanced Operations & Incident Response',
    question: 'How do you detect a subtle memory leak in an EdgePulse prober running in production?',
    answer: 'Watch resident set size (RSS) and V8 heapUsed over 24–72 hours for a steady sawtooth-upward trend that never drops after GC, then capture two heap snapshots spaced apart and diff retained objects (often unclosed AbortListeners or unbounded caches).'
  },
  {
    id: 163,
    topic: 'Advanced Operations & Incident Response',
    question: 'What is "log cardinality explosion" in metrics like Prometheus, and how could EdgePulse accidentally cause it?',
    answer: 'Adding an unbounded label like `monitor_url` or `monitor_id` (50,000+ unique values) to Prometheus metric labels explodes time-series memory and crashes your metrics server. Keep metric labels low-cardinality (`region`, `outcome`, `error_class`) and put `monitor_id` in structured logs/traces.'
  },
  {
    id: 164,
    topic: 'Advanced Operations & Incident Response',
    question: 'How should EdgePulse handle a Dead-Letter Queue (DLQ) of failed webhook deliveries?',
    answer: 'Persist dead-lettered deliveries with failure reason and HTTP status, alert the customer via dashboard/email, and provide a manual or rate-limited "replay from DLQ" button once the customer fixes their endpoint.'
  },
  {
    id: 165,
    topic: 'Advanced Operations & Incident Response',
    question: 'Why must structured JSON logs never interpolate untrusted user input directly into log format strings?',
    answer: 'Passing untrusted strings into printf-style logs or raw newline-delimited text enables log forging (injecting fake newline log entries) or format-string bugs. Serializing a clean JSON object safely escapes control characters.'
  },
  {
    id: 166,
    topic: 'Advanced Operations & Incident Response',
    question: 'What is the role of an Incident Commander vs. Communications Lead during a major EdgePulse outage?',
    answer: 'The Incident Commander coordinates technical triage and mitigation decisions without getting bogged down in status pages, while the Communications Lead posts clear, regular customer updates so engineers can stay focused.'
  },
  {
    id: 167,
    topic: 'Advanced Operations & Incident Response',
    question: 'Why should postmortem action items distinguish between "mitigate symptoms" and "prevent class of failure"?',
    answer: 'Restarting a crashed node mitigates today\'s symptom; adding a hard maxSockets cap, 70% FD alert, and CI chaos test prevents the entire class of EMFILE outages permanently.'
  },
  {
    id: 168,
    topic: 'Advanced Operations & Incident Response',
    question: 'How does OpenTelemetry trace propagation help debug a slow EdgePulse alert end-to-end?',
    answer: 'A single traceId spans Monitor Scheduled -> Probe Executed -> State Transition -> Webhook Enqueued -> Signed POST Sent, showing exact wall-clock spans and pinpointing which queue or service introduced delay.'
  },
  {
    id: 169,
    topic: 'Advanced Operations & Incident Response',
    question: 'What is "gray failure" in a URL monitoring system?',
    answer: 'A partial failure where EdgePulse\'s own health checks look green, yet probes to a subset of targets fail silently due to a single ISP route drop, broken IPv6 path, or stale DNS cache.'
  },
  {
    id: 170,
    topic: 'Advanced Operations & Incident Response',
    question: 'How do you monitor the monitor ("who watches EdgePulse")?',
    answer: 'Run an external "dead man\'s switch" heartbeat (on an independent cloud provider): EdgePulse pings an external watchdog every 60 seconds; if the watchdog stops hearing from EdgePulse for 3 minutes, it pages on-call directly.'
  },
  {
    id: 171,
    topic: 'Supply Chain, CI/CD & Reproducibility',
    question: 'What is an SBOM (Software Bill of Materials) and why do enterprise customers ask EdgePulse for one?',
    answer: 'An SBOM (e.g. CycloneDX or SPDX JSON) lists every exact library and version shipped in your build so security teams can instantly determine exposure when a zero-day CVE hits.'
  },
  {
    id: 172,
    topic: 'Supply Chain, CI/CD & Reproducibility',
    question: 'Why should EdgePulse containers run as a non-root user with a read-only root filesystem?',
    answer: 'Even if an attacker exploits a remote code execution bug inside a worker, non-root + read-only rootfs blocks modifying binaries, installing persistence tools, or accessing privileged host files.'
  },
  {
    id: 173,
    topic: 'Supply Chain, CI/CD & Reproducibility',
    question: 'Why should Docker base images be pinned by digest (`node:22.14.0-alpine@sha256:...`) in production?',
    answer: 'Even specific image tags can be rebuilt upstream; pinning by SHA-256 digest guarantees reproducible, tamper-evident container builds.'
  },
  {
    id: 174,
    topic: 'Supply Chain, CI/CD & Reproducibility',
    question: 'What is the "expand and contract" pattern for zero-downtime EdgePulse database migrations?',
    answer: 'Step 1 (Expand): add new nullable column/table while old code still runs. Step 2 (Migrate/Dual-write): backfill and deploy code reading/writing new schema. Step 3 (Contract): drop old column in a later deploy once no running worker references it.'
  },
  {
    id: 175,
    topic: 'Supply Chain, CI/CD & Reproducibility',
    question: 'Why should CI fail if someone modifies a dependency in package.json without updating package-lock.json?',
    answer: 'Allowing unreviewed lockfile regeneration in CI breaks reproducibility and lets arbitrary unvetted transitive versions slip into production.'
  },
  {
    id: 176,
    topic: 'Supply Chain, CI/CD & Reproducibility',
    question: 'How does OIDC workload identity improve CI/CD deployment security over long-lived cloud API keys?',
    answer: 'GitHub Actions exchanges a short-lived signed OIDC JWT scoped to a specific repo and branch for temporary cloud credentials, eliminating static secrets that can be stolen and reused indefinitely.'
  },
  {
    id: 177,
    topic: 'Supply Chain, CI/CD & Reproducibility',
    question: 'Why should feature flags or dynamic kill switches exist for EdgePulse\'s webhook delivery engine?',
    answer: 'If a buggy webhook format or retry loop starts hammering customers, flipping a kill switch pauses webhook dispatch in seconds without waiting for a full code rebuild and deploy.'
  },
  {
    id: 178,
    topic: 'Supply Chain, CI/CD & Reproducibility',
    question: 'What is the difference between rollback and roll-forward during a failed EdgePulse deploy?',
    answer: 'Rollback redeploys the previous known-good immutable artifact immediately (fastest MTTR, requires backward-compatible DB schemas). Roll-forward pushes a new code fix when rollback is impossible or trivial to patch cleanly.'
  },
  {
    id: 179,
    topic: 'Supply Chain, CI/CD & Reproducibility',
    question: 'Why should secrets NEVER be passed as Docker build ARGs or baked into container layers?',
    answer: 'Build ARGs and deleted files remain visible in image layer history (`docker history`), leaking secrets to anyone who can pull the image.'
  },
  {
    id: 180,
    topic: 'Supply Chain, CI/CD & Reproducibility',
    question: 'How do you keep git bisect effective on the EdgePulse repository?',
    answer: 'Keep pull requests small, logical, and green-tested (squash noisy WIP commits) so every commit on main builds and passes tests, allowing `git bisect` to isolate regressions in O(log n) commits.'
  },
  {
    id: 181,
    topic: 'Principal Architecture & Scaling Trade-Offs',
    question: 'How would you scale EdgePulse from 50,000 monitors to 5,000,000 monitors?',
    answer: 'Shard monitors across regional scheduler partitions via consistent hashing, separate probing PoPs globally, switch hot raw storage to time-partitioned PostgreSQL/ClickHouse with aggressive rollups, decouple webhook delivery via durable partitioned queues (Kafka/SQS), and move to Timing-Wheel schedulers.'
  },
  {
    id: 182,
    topic: 'Principal Architecture & Scaling Trade-Offs',
    question: 'What trade-off did EdgePulse make by choosing PostgreSQL + partitioned tables over a specialized time-series DB at 50,000 monitors?',
    answer: 'At 833 avg QPS (batched to ~4–10 batch writes/sec), partitioned PostgreSQL handles both transactional monitor configs/outbox AND 30-day check results with one database to operate, deferring specialized TSDB complexity until scale truly demands it.'
  },
  {
    id: 183,
    topic: 'Principal Architecture & Scaling Trade-Offs',
    question: 'How do you prevent a single "noisy neighbor" customer from degrading probes for all other EdgePulse tenants?',
    answer: 'Apply per-tenant Token-Bucket quotas, per-destination concurrency caps & circuit breakers, fair-queued webhook partitions, and strict per-probe timeout/body limits.'
  },
  {
    id: 184,
    topic: 'Principal Architecture & Scaling Trade-Offs',
    question: 'Why is "exactly-once webhook delivery" across the public internet mathematically impossible, and how does EdgePulse solve it practically?',
    answer: 'The Two Generals Problem proves you cannot guarantee a sender knows whether the receiver processed a message if the ACK drops. EdgePulse solves it practically with at-least-once delivery + immutable eventId so receivers achieve effectively-once idempotent processing.'
  },
  {
    id: 185,
    topic: 'Principal Architecture & Scaling Trade-Offs',
    question: 'What is the trade-off between polling health checks from a single region vs. 3 geographic regions?',
    answer: 'Single region is cheaper and simpler, but suffers false positives from regional ISP drops. Multi-region cuts false alarms via 2-of-3 consensus and measures regional latency, at 3x probe cost and cross-region coordination complexity.'
  },
  {
    id: 186,
    topic: 'Principal Architecture & Scaling Trade-Offs',
    question: 'If EdgePulse adds custom HTTP request headers for monitors, what new security risks emerge?',
    answer: 'CRLF header injection (if newlines aren\'t stripped), leaking customer auth headers in error logs (solved by log redaction), and letting attackers spoof internal proxy headers like X-Forwarded-For.'
  },
  {
    id: 187,
    topic: 'Principal Architecture & Scaling Trade-Offs',
    question: 'Why should EdgePulse avoid storing full raw HTML error pages from every failed probe?',
    answer: 'Error pages can be megabytes long, bloat storage 100x, and accidentally capture sensitive PII or stack traces from customer apps. Store only status code, phase timings, error class, and an optional truncated safe snippet (e.g. 256 bytes).'
  },
  {
    id: 188,
    topic: 'Principal Architecture & Scaling Trade-Offs',
    question: 'How do you defend ADR-001 (zero-dependency core algorithms) when a teammate suggests installing 10 npm packages instead?',
    answer: 'Point out that LRU, Min-Heap, CIDR masking, HMAC, Token Bucket, and Kahn\'s sort are each 30–60 lines of clear, audited code backed by 100% unit test coverage — avoiding transitive CVE churn and supply-chain attacks for trivial logic, while still using battle-tested libraries for heavy protocols like PostgreSQL drivers or TLS.'
  },
  {
    id: 189,
    topic: 'Principal Architecture & Scaling Trade-Offs',
    question: 'When SHOULD EdgePulse use a mature library instead of rolling its own?',
    answer: 'Never roll your own cryptographic primitives (use Node\'s OpenSSL-backed node:crypto), TLS stack, SQL driver, or HTTP/2 parser. Write your own small domain logic; rely on audited standard libraries for crypto and wire protocols.'
  },
  {
    id: 190,
    topic: 'Principal Architecture & Scaling Trade-Offs',
    question: 'How does separating pure domain logic from I/O (hexagonal / ports-and-adapters style) benefit EdgePulse?',
    answer: 'Core engines (SSRF, HMAC, FSM, Heap, Bucket, DAG, Backoff, Capacity, Scrubber) accept plain data and injected clocks/RNG, enabling sub-second unit tests without booting databases or real networks.'
  },
  {
    id: 191,
    topic: 'Principal Architecture & Scaling Trade-Offs',
    question: 'What happens to EdgePulse\'s scheduler accuracy during a Node.js garbage collection pause or event-loop stall?',
    answer: 'Synchronous CPU loops or giant JSON parses block the single JS event loop, causing dispatch lag to spike. Monitoring event-loop lag (monitorEventLoopDelay) and avoiding synchronous work keeps p99 dispatch lag below 250ms.'
  },
  {
    id: 192,
    topic: 'Principal Architecture & Scaling Trade-Offs',
    question: 'Why should EdgePulse enforce monotonic probe result ordering on the UI even if two probes arrive slightly out of order?',
    answer: 'Network delays or multi-worker writes can deliver Probe B before Probe A. Sorting by startedAtUtc / UUIDv7 ensures timeline charts and state transition evaluations never revert to an older status.'
  },
  {
    id: 193,
    topic: 'Principal Architecture & Scaling Trade-Offs',
    question: 'How do you design idempotency keys on EdgePulse\'s Control Plane `POST /v1/monitors` endpoint?',
    answer: 'Accept an `Idempotency-Key` header, store `(tenant_id, idempotency_key) -> response_snapshot` with a unique DB constraint for 24 hours, so client network retries never create duplicate monitors.'
  },
  {
    id: 194,
    topic: 'Principal Architecture & Scaling Trade-Offs',
    question: 'What data privacy / GDPR considerations apply to EdgePulse even though it monitors URLs?',
    answer: 'Customer account emails, webhook URLs containing embedded tokens (like Slack/Teams hooks), and monitor URLs with query-string PII must be treated as sensitive, redacted from logs, encrypted at rest, and deleted cleanly on tenant offboarding.'
  },
  {
    id: 195,
    topic: 'Principal Architecture & Scaling Trade-Offs',
    question: 'Why should EdgePulse set a clear User-Agent header (e.g. `EdgePulse-Prober/1.0 (+https://edgepulse.example/bot)`) on every probe?',
    answer: 'Transparent identification lets customers whitelist EdgePulse in their WAF/rate-limiters and helps third-party ops teams contact you instead of treating probes as hostile scraping bots.'
  },
  {
    id: 196,
    topic: 'Principal Architecture & Scaling Trade-Offs',
    question: 'How would you structure a 3-minute senior interview walkthrough of EdgePulse?',
    answer: '1) State scale & SLO numbers (50k monitors/60s, 2,500 peak QPS, 99.9% = 43.2m budget); 2) Walk Control vs Data Plane + DSA (Min-Heap, LRU, Kahn\'s DAG, FSM); 3) Deep-dive the top risk (SSRF + DNS rebinding + HMAC); 4) Close with Little\'s Law sizing, deterministic testing, and EMFILE/SIGTERM operations.'
  },
  {
    id: 197,
    topic: 'Principal Architecture & Scaling Trade-Offs',
    question: 'What is the single most common mistake engineers make when presenting a capstone project in interviews?',
    answer: 'Listing framework buzzwords ("I used X and Y") without explaining constraints, numbers, failure modes, or why they rejected alternative designs. Lead with requirements, bottlenecks, and measurable trade-offs.'
  },
  {
    id: 198,
    topic: 'Principal Architecture & Scaling Trade-Offs',
    question: 'Why is proving 10 foundation algorithms in `node --test` stronger portfolio evidence than a static architecture diagram?',
    answer: 'Diagrams are easy to draw and hide edge-case bugs. A runnable, zero-dependency test suite proves you can actually implement bitmasking, constant-time HMAC, heap sifting, DAG cycle detection, and clock-injected testing cleanly.'
  },
  {
    id: 199,
    topic: 'Principal Architecture & Scaling Trade-Offs',
    question: 'If an interviewer asks "What would break first in EdgePulse at 10x traffic (500,000 monitors)?", how do you answer?',
    answer: 'Walk systematically through the bottlenecks: (1) Single-node Min-Heap & socket pool (8,333 avg / 25,000 peak QPS -> must shard across ~15+ prober nodes), (2) Raw CheckResult write IOPS & 134 TB/yr storage (-> partition & batch aggressively, shorten hot retention), (3) Ephemeral ports & DNS resolver limits (-> c-ares + keep-alive webhook pools).'
  },
  {
    id: 200,
    topic: 'Principal Architecture & Scaling Trade-Offs',
    question: 'What defines a true "Foundations Graduate" ready to move into Frontend, Backend, Databases, and System Design?',
    answer: 'Someone who reasons from first principles — OS limits, bytes, networks, complexity, security threats, capacity math, deterministic verification, and clear written RFCs — so any new language or framework is just syntax over solid engineering judgment.'
  }
];

module.exports = foundationsCapstoneAdvanced;
