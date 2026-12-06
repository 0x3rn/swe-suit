/**
 * Milestone 14 — Foundations Capstone (EdgePulse)
 * Basic & Core Interview Prep (Questions 1–100)
 *
 * Covers: System Brief, Workspace/Git/CI, Data Contracts & FSM,
 * Core Algorithms (Heap, LRU, Token Bucket, DAG), HTTP Probing & Backoff,
 * Security/SSRF/HMAC Basics, Capacity & SLO Fundamentals, Testing & Runbooks.
 */

const foundationsCapstoneBasic = [
  {
    id: 1,
    topic: 'Capstone Brief & Architecture',
    question: 'What problem does EdgePulse solve in plain English?',
    answer: 'EdgePulse continuously probes external customer URLs on a schedule, measures exact phase latencies (DNS, TCP, TLS, TTFB, total), detects UP/DOWN transitions, and delivers cryptographically signed webhook alerts with safe retries.'
  },
  {
    id: 2,
    topic: 'Capstone Brief & Architecture',
    question: 'What is the difference between EdgePulse\'s Control Plane and Data Plane?',
    answer: 'The Control Plane handles human/API actions like creating, validating, and deleting monitors. The Data Plane executes the high-throughput scheduling loop, outbound HTTP probes, and signed webhook deliveries.'
  },
  {
    id: 3,
    topic: 'Capstone Brief & Architecture',
    question: 'Why should EdgePulse isolate prober worker processes from the customer REST API process?',
    answer: 'If slow external sites or a socket leak (EMFILE) overwhelm the prober pool, isolating the API process ensures customers can still log in, view incident status, and adjust monitors during an outage.'
  },
  {
    id: 4,
    topic: 'Capstone Brief & Architecture',
    question: 'What is the difference between a functional requirement and a non-functional requirement?',
    answer: 'Functional requirements describe what EdgePulse does (schedule probes, detect state changes, sign webhooks). Non-functional requirements describe how well it operates (50,000 monitors/60s, 99.9% SLO, SSRF immunity, graceful SIGTERM shutdown).'
  },
  {
    id: 5,
    topic: 'Capstone Brief & Architecture',
    question: 'Why is a URL health checker considered a high-risk security surface?',
    answer: 'Because it takes untrusted URLs from external users and issues outbound network requests from inside your infrastructure, making it a prime target for Server-Side Request Forgery (SSRF) and resource exhaustion.'
  },
  {
    id: 6,
    topic: 'Capstone Brief & Architecture',
    question: 'What does "zero-dependency core domain logic" mean in EdgePulse?',
    answer: 'Pure algorithms like SSRF CIDR bitmasking, HMAC-SHA256 signing, LRU caching, Min-Heap scheduling, Kahn\'s topological sort, and the Delivery FSM are written using only built-in runtime APIs so they have zero third-party supply-chain risk and run deterministically.'
  },
  {
    id: 7,
    topic: 'Capstone Brief & Architecture',
    question: 'Why should EdgePulse never trust client-supplied monitor ownership IDs without server-side checks?',
    answer: 'Trusting a caller-supplied tenantId or monitorId without verifying it against the authenticated session creates an Insecure Direct Object Reference (IDOR), allowing Tenant A to edit or steal Tenant B\'s monitors and webhook secrets.'
  },
  {
    id: 8,
    topic: 'Capstone Brief & Architecture',
    question: 'What does "at-least-once delivery" mean for EdgePulse webhooks?',
    answer: 'EdgePulse retries failed deliveries until the receiver returns HTTP 2xx or retries exhaust to DEAD_LETTER. Because network acknowledgments can be lost, a receiver might occasionally receive the same event twice and should deduplicate using the unique eventId.'
  },
  {
    id: 9,
    topic: 'Capstone Brief & Architecture',
    question: 'Why does EdgePulse store raw check results hot for 30 days and roll them up afterward?',
    answer: 'At 50,000 monitors every 60 seconds (~833 QPS), raw 512-byte rows grow to ~13.45 TB/year before indexes. Keeping 30 days hot (~1.1 TB) and compacting older data into hourly aggregates cuts storage cost by over 90%.'
  },
  {
    id: 10,
    topic: 'Capstone Brief & Architecture',
    question: 'How does EdgePulse connect all 13 earlier Foundations modules?',
    answer: 'It combines OS signals/FDs (01), binary bitmasks & UTF-8 (02), CLI/jq triage (03), lockfiles (04), HTTP/DNS/TLS (05), Git/CI (06), Heap/LRU/DAGs (07), CIDR/timeouts/backoff (08), UTC/FSM/schemas (09), reproducible workspaces (10), STRIDE/SSRF/HMAC (11), Little\'s Law/SLOs (12), and deterministic testing/RFCs/postmortems (13).'
  },
  {
    id: 11,
    topic: 'Workspace, Git & CI',
    question: 'What problem does mise.toml solve in the EdgePulse repository?',
    answer: 'mise.toml pins exact runtime and tool versions (like Node 22.14.0) across macOS, Linux, Windows, and CI so every engineer runs identical binaries instead of hitting "works on my machine" drift.'
  },
  {
    id: 12,
    topic: 'Workspace, Git & CI',
    question: 'Why does EdgePulse commit .gitattributes with "* text=auto eol=lf"?',
    answer: 'It forces Unix LF line endings across all operating systems so Windows CRLF conversions do not break Linux shell scripts, Docker builds, or exact-byte HMAC test fixtures.'
  },
  {
    id: 13,
    topic: 'Workspace, Git & CI',
    question: 'What is the role of .editorconfig in a team project?',
    answer: 'It tells every developer\'s IDE (VS Code, JetBrains, Vim) the repo\'s indentation style, UTF-8 charset, trailing newline rules, and LF endings automatically.'
  },
  {
    id: 14,
    topic: 'Workspace, Git & CI',
    question: 'Why must CI run "npm ci" instead of "npm install"?',
    answer: 'npm ci performs a clean install strictly from package-lock.json, verifies cryptographic integrity hashes, and fails immediately if package.json and the lockfile are out of sync.'
  },
  {
    id: 15,
    topic: 'Workspace, Git & CI',
    question: 'Why should third-party GitHub Actions be pinned to a full 40-character commit SHA?',
    answer: 'Version tags like @v4 are mutable Git references that a compromised upstream account can silently move to malicious code. A 40-character commit SHA points to an immutable snapshot.'
  },
  {
    id: 16,
    topic: 'Workspace, Git & CI',
    question: 'Why should GitHub Actions workflows declare top-level "permissions: { contents: read }"?',
    answer: 'It enforces the principle of least privilege so a compromised test or build step cannot push code, rewrite releases, or modify repository settings using the default GITHUB_TOKEN.'
  },
  {
    id: 17,
    topic: 'Workspace, Git & CI',
    question: 'Why should .env files always appear in .gitignore?',
    answer: 'Local .env files often hold API keys, database passwords, and webhook secrets. Ignoring them prevents accidental secret leaks into Git history where they persist even after deletion.'
  },
  {
    id: 18,
    topic: 'Workspace, Git & CI',
    question: 'What is the benefit of using compose.yaml for EdgePulse local development?',
    answer: 'It lets any engineer boot pinned versions of local dependencies (like Postgres, Redis, and a local webhook test sink) with one command, matching production topology.'
  },
  {
    id: 19,
    topic: 'Workspace, Git & CI',
    question: 'Why do teams protect the main branch with required status checks?',
    answer: 'Branch protection guarantees no pull request can merge unless automated tests (including SSRF, FSM, and HMAC checks), linting, and code review pass.'
  },
  {
    id: 20,
    topic: 'Workspace, Git & CI',
    question: 'What does "--ignore-scripts" protect against during dependency installation?',
    answer: 'It blocks malicious or unexpected preinstall/postinstall lifecycle scripts inside third-party packages from executing arbitrary code on developer laptops or CI runners.'
  },
  {
    id: 21,
    topic: 'Data Contracts, FSM & Time',
    question: 'What are the three core domain entities in EdgePulse?',
    answer: 'Monitor (configuration of what/when to probe), CheckResult (measured latency and UP/DOWN outcome of one probe), and WebhookDelivery (stateful alert dispatch tracking).'
  },
  {
    id: 22,
    topic: 'Data Contracts, FSM & Time',
    question: 'Why must EdgePulse store all timestamps in UTC ISO 8601 format?',
    answer: 'UTC eliminates daylight saving time ambiguities and local timezone drift across globally distributed servers, while ISO 8601 strings (ending in Z) sort lexicographically and parse unambiguously.'
  },
  {
    id: 23,
    topic: 'Data Contracts, FSM & Time',
    question: 'Why is Date.now() unsafe for measuring HTTP probe duration?',
    answer: 'Date.now() reads the system wall clock, which can jump backward or forward during NTP time adjustments, causing negative or wildly wrong durations.'
  },
  {
    id: 24,
    topic: 'Data Contracts, FSM & Time',
    question: 'What clock should EdgePulse use to measure DNS, TCP, TLS, and total probe durations?',
    answer: 'A monotonic clock such as process.hrtime.bigint() or performance.now(), which is guaranteed by the OS to only ever move forward at a steady tick.'
  },
  {
    id: 25,
    topic: 'Data Contracts, FSM & Time',
    question: 'Why does EdgePulse prefer UUIDv7 over UUIDv4 for CheckResult primary keys?',
    answer: 'UUIDv7 embeds a 48-bit Unix millisecond timestamp before random bits, so newly inserted rows append sequentially in database B-tree indexes instead of causing random page splits like UUIDv4.'
  },
  {
    id: 26,
    topic: 'Data Contracts, FSM & Time',
    question: 'What is a Finite State Machine (FSM) in plain English?',
    answer: 'An FSM is a model where a record can only be in one explicitly named state at a time and may only move to allowed next states defined in a strict transition table.'
  },
  {
    id: 27,
    topic: 'Data Contracts, FSM & Time',
    question: 'What are the five states of EdgePulse\'s WebhookDelivery FSM?',
    answer: 'PENDING, DELIVERING, SUCCEEDED, RETRYING, and DEAD_LETTER.'
  },
  {
    id: 28,
    topic: 'Data Contracts, FSM & Time',
    question: 'Which states in the WebhookDelivery FSM are terminal, and what does terminal mean?',
    answer: 'SUCCEEDED and DEAD_LETTER are terminal states, meaning their allowed next-state list is empty and any attempted transition out of them throws an error.'
  },
  {
    id: 29,
    topic: 'Data Contracts, FSM & Time',
    question: 'Why is an explicit FSM safer than tracking webhook status with booleans like isSent and isRetrying?',
    answer: 'Independent booleans allow nonsensical combinations (such as isSent=true and isRetrying=true simultaneously). An FSM makes invalid states unrepresentable.'
  },
  {
    id: 30,
    topic: 'Data Contracts, FSM & Time',
    question: 'Why should EdgePulse validate monitor input schemas at runtime even if written in TypeScript?',
    answer: 'TypeScript types are erased at compile time and do not inspect live HTTP JSON payloads. Runtime schema validation defends system boundaries against malformed or malicious client inputs.'
  },
  {
    id: 31,
    topic: 'Data Contracts, FSM & Time',
    question: 'Why should EdgePulse store latencies as integer milliseconds instead of floating-point seconds?',
    answer: 'Integer milliseconds avoid IEEE 754 binary floating-point representation quirks (like 0.1 + 0.2 !== 0.3), serialize compactly, and simplify threshold comparisons.'
  },
  {
    id: 32,
    topic: 'Data Contracts, FSM & Time',
    question: 'What is the difference between JS string .length and UTF-8 byte length?',
    answer: 'JavaScript string .length counts UTF-16 code units, whereas network limits and cryptographic signatures operate on UTF-8 bytes (where emojis or accented characters take 2–4 bytes). Always measure with Buffer.byteLength or TextEncoder.'
  },
  {
    id: 33,
    topic: 'Core Algorithms (DSA)',
    question: 'Why does EdgePulse use a Binary Min-Heap for its monitor scheduler?',
    answer: 'A Min-Heap keeps the monitor with the smallest nextRunMs at index 0, giving O(1) peek and O(log n) pop/push instead of scanning all 50,000 monitors in O(n) on every tick.'
  },
  {
    id: 34,
    topic: 'Core Algorithms (DSA)',
    question: 'Roughly how many comparisons does a Binary Min-Heap need to pop from 50,000 monitors?',
    answer: 'About log2(50,000) ≈ 16 levels — orders of magnitude faster than scanning 50,000 array items.'
  },
  {
    id: 35,
    topic: 'Core Algorithms (DSA)',
    question: 'In an array-backed Binary Min-Heap, what are the parent and child index formulas for index i?',
    answer: 'Parent is Math.floor((i - 1) / 2), left child is 2 * i + 1, and right child is 2 * i + 2.'
  },
  {
    id: 36,
    topic: 'Core Algorithms (DSA)',
    question: 'What problem does an O(1) LRU Cache solve in EdgePulse?',
    answer: 'It caches frequently accessed monitor metadata or DNS entries for instant lookups while enforcing a strict maximum entry count so memory never grows unbounded.'
  },
  {
    id: 37,
    topic: 'Core Algorithms (DSA)',
    question: 'How does LRU eviction work when a cache is full?',
    answer: 'Every read or write promotes a key to the most-recently-used end. When inserting a new key at capacity, the cache evicts the key sitting at the least-recently-used end.'
  },
  {
    id: 38,
    topic: 'Core Algorithms (DSA)',
    question: 'Why can JavaScript\'s built-in Map implement an O(1) LRU Cache cleanly?',
    answer: 'ES6 Map preserves insertion order internally via a linked hash table, so deleting and re-inserting a key promotes it to the newest end in O(1), and map.keys().next().value retrieves the oldest key in O(1).'
  },
  {
    id: 39,
    topic: 'Core Algorithms (DSA)',
    question: 'How does a Token-Bucket rate limiter work in plain English?',
    answer: 'A bucket holds up to capacity tokens and refills at a constant refillPerSec rate. Each request spends 1 token; bursts up to capacity pass immediately, and excess requests are rejected with HTTP 429 until tokens refill.'
  },
  {
    id: 40,
    topic: 'Core Algorithms (DSA)',
    question: 'Why does EdgePulse calculate Token-Bucket refills lazily instead of using a background timer per tenant?',
    answer: 'Lazy refill computes added tokens from (nowMs - lastRefillMs) * refillPerSec on the next request in O(1) time and zero background timer overhead, easily scaling to tens of thousands of tenants.'
  },
  {
    id: 41,
    topic: 'Core Algorithms (DSA)',
    question: 'What is a DAG (Directed Acyclic Graph) in EdgePulse?',
    answer: 'A dependency graph of health checks (such as DNS -> TLS -> Auth -> Checkout) where edges point from prerequisite to dependent check and no loops exist.'
  },
  {
    id: 42,
    topic: 'Core Algorithms (DSA)',
    question: 'What does Kahn\'s Topological Sort accomplish for dependent health checks?',
    answer: 'In O(V + E) time, it produces a valid execution order where every prerequisite runs before its dependents, and it automatically detects illegal circular dependencies.'
  },
  {
    id: 43,
    topic: 'Core Algorithms (DSA)',
    question: 'How does Kahn\'s algorithm know that a check dependency graph contains a cycle?',
    answer: 'Nodes inside a cycle never reach an in-degree of 0, so when the queue empties, the count of sorted output nodes is smaller than the total number of graph nodes.'
  },
  {
    id: 44,
    topic: 'Core Algorithms (DSA)',
    question: 'What HTTP status code should EdgePulse return when a customer submits cyclic monitor dependencies?',
    answer: 'HTTP 422 Unprocessable Entity (or 400 Bad Request) with a clear error message explaining that circular check dependencies are not allowed.'
  },
  {
    id: 45,
    topic: 'Core Algorithms (DSA)',
    question: 'What HTTP status code and header should EdgePulse return when a caller exceeds their Token Bucket?',
    answer: 'HTTP 429 Too Many Requests along with a Retry-After header telling the client how many seconds to wait before retrying.'
  },
  {
    id: 46,
    topic: 'Networking, HTTP & Probing',
    question: 'What are the three timeout layers every EdgePulse HTTP probe must enforce?',
    answer: 'Connect timeout (DNS + TCP + TLS, e.g. 3s), header/read idle timeout (e.g. 5s), and a hard total request deadline (e.g. 10s) enforced via AbortSignal.'
  },
  {
    id: 47,
    topic: 'Networking, HTTP & Probing',
    question: 'Why must EdgePulse cap response body size (e.g., 64 KiB) during health probes?',
    answer: 'If a customer points a monitor at a 4 GB file download or an infinite response stream, reading the full body into memory will crash the worker with an Out-Of-Memory (OOM) error.'
  },
  {
    id: 48,
    topic: 'Networking, HTTP & Probing',
    question: 'What does breaking probe latency into DNS, TCP, TLS, and TTFB reveal to operators?',
    answer: 'It pinpoints the exact layer failing: high dnsMs indicates resolver issues, high tcpMs indicates network/firewall drops, high tlsMs indicates certificate/handshake trouble, and high ttfbMs indicates a slow origin app or database.'
  },
  {
    id: 49,
    topic: 'Networking, HTTP & Probing',
    question: 'What does TTFB stand for in HTTP monitoring?',
    answer: 'Time To First Byte — the elapsed time from sending the HTTP request until the first byte of the HTTP response arrives from the target server.'
  },
  {
    id: 50,
    topic: 'Networking, HTTP & Probing',
    question: 'Why should EdgePulse retry HTTP 503 and network timeouts, but NOT HTTP 400 or 404 on webhooks?',
    answer: '503 and timeouts are transient failures that often succeed shortly later, whereas 400/401/403/404/422 are permanent client or configuration errors that will fail identically on every retry.'
  },
  {
    id: 51,
    topic: 'Networking, HTTP & Probing',
    question: 'What is exponential backoff in webhook retries?',
    answer: 'Doubling the wait ceiling after each failed attempt (e.g. 500ms, 1s, 2s, 4s, 8s) up to a hard cap so a struggling receiver gets breathing room to recover.'
  },
  {
    id: 52,
    topic: 'Networking, HTTP & Probing',
    question: 'Why is an uncapped exponential backoff formula dangerous?',
    answer: 'Without a maximum cap (like 30s), powers of 2 explode rapidly (2^20 seconds is over 12 days), leaving deliveries stuck indefinitely or overflowing integer timers.'
  },
  {
    id: 53,
    topic: 'Networking, HTTP & Probing',
    question: 'What is Full Jitter and why is it paired with exponential backoff?',
    answer: 'Full Jitter picks a random delay uniformly between 0 and the capped exponential ceiling. It prevents thousands of failed deliveries from retrying in synchronized thundering-herd spikes.'
  },
  {
    id: 54,
    topic: 'Networking, HTTP & Probing',
    question: 'What is a Circuit Breaker in EdgePulse webhook delivery?',
    answer: 'A safety switch that tracks consecutive failures per destination host. After a threshold (e.g. 10 failures), it opens to fast-fail requests for a cooldown window, then allows one half-open test probe to check recovery.'
  },
  {
    id: 55,
    topic: 'Networking, HTTP & Probing',
    question: 'What OS error occurs when an EdgePulse worker opens more sockets than ulimit -n allows?',
    answer: 'EMFILE (Too many open files), which causes new sockets, DNS lookups, and even log file writes to fail across the entire process.'
  },
  {
    id: 56,
    topic: 'Networking, HTTP & Probing',
    question: 'What is the proper sequence when an EdgePulse worker receives SIGTERM?',
    answer: 'Flip /health/ready to 503, stop popping new scheduler jobs, wait up to the grace window (e.g. 15s) for in-flight probes and webhooks to finish, close pools, flush logs, and exit(0).'
  },
  {
    id: 57,
    topic: 'Networking, HTTP & Probing',
    question: 'Why should HTTP redirect hops be capped (e.g., max 5) during URL health checks?',
    answer: 'To prevent infinite redirect loops (A -> B -> A) from tying up worker sockets and CPU.'
  },
  {
    id: 58,
    topic: 'Networking, HTTP & Probing',
    question: 'What does TLS 1.3 improve compared to older TLS 1.2 handshakes for EdgePulse?',
    answer: 'TLS 1.3 removes legacy insecure ciphers and cuts the standard handshake from 2 network round-trips down to 1 round-trip (1-RTT), lowering probe latency.'
  },
  {
    id: 59,
    topic: 'Security, STRIDE, SSRF & HMAC',
    question: 'What does the STRIDE threat modeling acronym stand for?',
    answer: 'Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, and Elevation of Privilege.'
  },
  {
    id: 60,
    topic: 'Security, STRIDE, SSRF & HMAC',
    question: 'What is SSRF (Server-Side Request Forgery) in the context of EdgePulse?',
    answer: 'An attack where a user supplies a monitor URL that tricks EdgePulse\'s prober into making requests to internal private services (like 127.0.0.1, 10.0.0.0/8) or cloud metadata (169.254.169.254).'
  },
  {
    id: 61,
    topic: 'Security, STRIDE, SSRF & HMAC',
    question: 'Why is 169.254.169.254 one of the most dangerous IPs to block in cloud environments?',
    answer: 'It is the link-local Instance Metadata Service (IMDS) IP used by AWS, GCP, and Azure to expose temporary IAM credentials and instance configuration to workloads running on that VM.'
  },
  {
    id: 62,
    topic: 'Security, STRIDE, SSRF & HMAC',
    question: 'Which IPv4 CIDR ranges are RFC 1918 private networks?',
    answer: '10.0.0.0/8, 172.16.0.0/12 (172.16.0.0–172.31.255.255), and 192.168.0.0/16.'
  },
  {
    id: 63,
    topic: 'Security, STRIDE, SSRF & HMAC',
    question: 'Which IPv4 CIDR blocks loopback and link-local addresses?',
    answer: '127.0.0.0/8 blocks all loopback addresses (127.0.0.1 through 127.255.255.254) and 169.254.0.0/16 blocks link-local / cloud metadata addresses.'
  },
  {
    id: 64,
    topic: 'Security, STRIDE, SSRF & HMAC',
    question: 'Why should EdgePulse reject URLs using schemes like file://, gopher://, or ftp://?',
    answer: 'Only http:// and https:// are valid web health targets. Other schemes can read local files or smuggle commands into internal Redis/SMTP ports.'
  },
  {
    id: 65,
    topic: 'Security, STRIDE, SSRF & HMAC',
    question: 'Why does EdgePulse sign outbound webhooks with HMAC-SHA256?',
    answer: 'HMAC-SHA256 proves both authenticity (the message came from EdgePulse, which holds the shared secret) and integrity (nobody altered the payload in transit).'
  },
  {
    id: 66,
    topic: 'Security, STRIDE, SSRF & HMAC',
    question: 'Why does EdgePulse include a Unix timestamp inside the HMAC signed input (`${ts}.${rawBody}`)?',
    answer: 'Signing the timestamp binds it cryptographically to the payload so an attacker cannot modify the timestamp to bypass the receiver\'s 5-minute replay protection window.'
  },
  {
    id: 67,
    topic: 'Security, STRIDE, SSRF & HMAC',
    question: 'What is a webhook replay attack?',
    answer: 'An attacker intercepts a genuine signed webhook (e.g. a downtime alert) and re-sends it hours later to trigger fake incident pages or duplicate automated actions.'
  },
  {
    id: 68,
    topic: 'Security, STRIDE, SSRF & HMAC',
    question: 'Why must webhook signatures be compared with crypto.timingSafeEqual instead of ===?',
    answer: 'Standard string equality (===) stops at the first differing character, creating tiny timing differences that attackers can measure statistically to guess valid signatures.'
  },
  {
    id: 69,
    topic: 'Security, STRIDE, SSRF & HMAC',
    question: 'Why must HMAC verification run against the exact raw UTF-8 request body instead of re-stringified JSON?',
    answer: 'Parsing JSON into an object and calling JSON.stringify() can change whitespace, Unicode escapes, or key ordering, causing a completely different HMAC digest even for an untouched message.'
  },
  {
    id: 70,
    topic: 'Security, STRIDE, SSRF & HMAC',
    question: 'What is the purpose of EdgePulse\'s structured JSON log scrubber?',
    answer: 'It recursively replaces sensitive fields like authorization, password, webhook_secret, api_key, token, and cookie with "[REDACTED]" before writing logs, without mutating the caller\'s original object.'
  },
  {
    id: 71,
    topic: 'Security, STRIDE, SSRF & HMAC',
    question: 'What is the difference between authentication and authorization in EdgePulse\'s Control Plane?',
    answer: 'Authentication verifies who the caller is (valid API key or session), while authorization verifies whether that caller owns or has permission to access the specific monitor resource.'
  },
  {
    id: 72,
    topic: 'Capacity Planning & SLOs',
    question: 'How do you calculate EdgePulse\'s average probe QPS for 50,000 monitors checked every 60 seconds?',
    answer: 'Avg QPS = 50,000 / 60 = 833.33 probes per second.'
  },
  {
    id: 73,
    topic: 'Capacity Planning & SLOs',
    question: 'Why do capacity plans multiply average QPS by a peak burst factor (like 3x)?',
    answer: 'Real traffic is never perfectly smooth — retry waves, scheduled cron alignments, and regional recoveries create spikes. Designing for 3x peak (2,500 QPS) keeps latency healthy under stress.'
  },
  {
    id: 74,
    topic: 'Capacity Planning & SLOs',
    question: 'What is Little\'s Law, and what do L, lambda, and W represent in EdgePulse?',
    answer: 'L = lambda * W. L is average concurrent in-flight probes (open sockets), lambda is probe arrival rate (QPS), and W is average probe duration in seconds.'
  },
  {
    id: 75,
    topic: 'Capacity Planning & SLOs',
    question: 'Using Little\'s Law, how many concurrent sockets are open at 2,500 QPS if W = 0.25 seconds?',
    answer: 'L = 2,500 * 0.25 = 625 concurrent in-flight sockets.'
  },
  {
    id: 76,
    topic: 'Capacity Planning & SLOs',
    question: 'Why is p99 latency much more revealing than average latency for EdgePulse?',
    answer: 'Averages hide tail slowness: 99 fast 20ms probes and 1 hanging 10,000ms probe average to ~120ms, masking the fact that 1% of checks are timing out.'
  },
  {
    id: 77,
    topic: 'Capacity Planning & SLOs',
    question: 'What is the difference between an SLI, an SLO, and an Error Budget?',
    answer: 'An SLI is the measured metric (e.g. % of probes dispatched on time), an SLO is the target reliability (e.g. 99.9% over 30 days), and the Error Budget is the allowed unreliability (100% - SLO = 43.2 minutes/30 days).'
  },
  {
    id: 78,
    topic: 'Capacity Planning & SLOs',
    question: 'How many minutes of downtime does a 99.9% SLO allow in a 30-day window?',
    answer: '30 days * 24 hours * 60 minutes = 43,200 minutes. 0.1% (0.001) of 43,200 is 43.2 minutes.'
  },
  {
    id: 79,
    topic: 'Capacity Planning & SLOs',
    question: 'How many minutes of downtime does a 99.99% (four nines) SLO allow in 30 days?',
    answer: '0.01% (0.0001) of 43,200 minutes = 4.32 minutes per 30 days.'
  },
  {
    id: 80,
    topic: 'Capacity Planning & SLOs',
    question: 'What does N+1 redundancy mean when sizing EdgePulse prober nodes?',
    answer: 'If peak workload requires N active prober nodes, you deploy N + 1 nodes so a single server crash or rolling deployment does not overload the remaining fleet.'
  },
  {
    id: 81,
    topic: 'Testing & Verification',
    question: 'Why is "it compiles" never proof that an EdgePulse module works?',
    answer: 'Compilation only checks syntax/types; it does not prove CIDR edge boundaries, HMAC tamper rejection, FSM state invariants, or backoff caps behave correctly at runtime.'
  },
  {
    id: 82,
    topic: 'Testing & Verification',
    question: 'How do you test a Token-Bucket rate limiter without slow sleep() calls?',
    answer: 'Inject a virtual clock callback (nowMs) into the limiter so tests can advance time by 2,000ms instantly and assert exact refill counts in under 1 millisecond.'
  },
  {
    id: 83,
    topic: 'Testing & Verification',
    question: 'How do you write deterministic unit tests for Full-Jitter exponential backoff?',
    answer: 'Inject a controllable rng function (such as () => 0.5) instead of calling Math.random() directly, so the output is 100% reproducible on every run.'
  },
  {
    id: 84,
    topic: 'Testing & Verification',
    question: 'What is boundary-value testing, with an EdgePulse CIDR example?',
    answer: 'Testing inputs right at and just outside legal edges — for 172.16.0.0/12, testing 172.15.255.255 (allowed), 172.16.0.0 (blocked), 172.31.255.255 (blocked), and 172.32.0.0 (allowed).'
  },
  {
    id: 85,
    topic: 'Testing & Verification',
    question: 'What is a negative security test?',
    answer: 'An automated test that intentionally feeds hostile inputs (private IPs, tampered HMAC bodies, expired timestamps, circular DAGs) and proves the system rejects them cleanly.'
  },
  {
    id: 86,
    topic: 'Testing & Verification',
    question: 'What is property-based testing?',
    answer: 'Generating hundreds of random valid inputs to verify universal invariants — such as proving a Min-Heap always pops jobs in non-decreasing nextRunMs order regardless of insertion sequence.'
  },
  {
    id: 87,
    topic: 'Testing & Verification',
    question: 'What is fault injection testing in EdgePulse?',
    answer: 'Using a local fake HTTP server to simulate real network chaos — TCP resets, slow-drip headers, 302 redirects to 169.254.169.254, 100MB bodies, and SIGTERM signals — to prove resilience.'
  },
  {
    id: 88,
    topic: 'Testing & Verification',
    question: 'How do you run the zero-dependency EdgePulse Capstone Lab from the terminal?',
    answer: 'Run `node --test "04 — Runnable Capstone Lab/capstone.test.mjs"` using Node\'s built-in test runner to execute all 10 algorithm and security proofs.'
  },
  {
    id: 89,
    topic: 'Operations, Runbooks & RFCs',
    question: 'What do the RED monitoring metrics stand for?',
    answer: 'Rate (requests/probes per second), Errors (failed probes/deliveries), and Duration (latency distributions like p50/p95/p99).'
  },
  {
    id: 90,
    topic: 'Operations, Runbooks & RFCs',
    question: 'What do the USE monitoring metrics stand for?',
    answer: 'Utilization (CPU/RAM/FD % used), Saturation (queue depth/backlog waiting), and Errors (OS errors like EMFILE or OOM kills).'
  },
  {
    id: 91,
    topic: 'Operations, Runbooks & RFCs',
    question: 'What is the difference between /health/live and /health/ready?',
    answer: '/health/live checks only if the process itself is alive and responsive (failure triggers restart). /health/ready checks if it should receive new traffic (failure removes it from load balancing without killing it).'
  },
  {
    id: 92,
    topic: 'Operations, Runbooks & RFCs',
    question: 'Why should /health/live NEVER query an external database?',
    answer: 'A brief database hiccup would fail /health/live on every worker simultaneously, causing the orchestrator to restart the entire fleet in a cascading crash loop.'
  },
  {
    id: 93,
    topic: 'Operations, Runbooks & RFCs',
    question: 'What is a correlation ID in structured JSON logs?',
    answer: 'A unique identifier attached to every log line across a probe or webhook lifecycle so operators can trace one request across scheduler, prober, and delivery worker logs instantly.'
  },
  {
    id: 94,
    topic: 'Operations, Runbooks & RFCs',
    question: 'Which Linux command inspects TCP socket states like ESTABLISHED, SYN_SENT, and TIME_WAIT?',
    answer: 'ss -tan (Socket Statistics), often piped to awk/sort/uniq -c to spot socket leaks or backlog buildup during outages.'
  },
  {
    id: 95,
    topic: 'Operations, Runbooks & RFCs',
    question: 'What is the core philosophy of a Blameless Postmortem?',
    answer: 'Assume engineers acted in good faith with the information available and focus on systemic fixes (alerts, caps, defaults, CI gates) rather than punishing individuals.'
  },
  {
    id: 96,
    topic: 'Operations, Runbooks & RFCs',
    question: 'What is an RFC (Request for Comments) in software engineering?',
    answer: 'A structured design document written before implementation to align teammates on problem scope, architecture, capacity math, security risks, and alternatives considered.'
  },
  {
    id: 97,
    topic: 'Operations, Runbooks & RFCs',
    question: 'What is an ADR (Architecture Decision Record)?',
    answer: 'A short, permanent markdown record capturing one significant technical decision, the context, rejected alternatives, and the resulting trade-offs.'
  },
  {
    id: 98,
    topic: 'Operations, Runbooks & RFCs',
    question: 'Why should an EdgePulse runbook exist BEFORE an outage happens?',
    answer: 'At 2:14 AM under stress, clear pre-tested diagnostic commands and stabilization steps cut Mean Time To Recovery (MTTR) and prevent panic mistakes like running kill -9 across the fleet.'
  },
  {
    id: 99,
    topic: 'Operations, Runbooks & RFCs',
    question: 'What should happen when a team burns through 100% of its monthly 99.9% error budget?',
    answer: 'Pause non-critical feature launches and prioritize reliability engineering (fixing root causes, raising test coverage, tightening limits) until the rolling error budget recovers.'
  },
  {
    id: 100,
    topic: 'Operations, Runbooks & RFCs',
    question: 'How does graduating from EdgePulse prepare you for Frontend, Backend, Databases, and System Design tracks?',
    answer: 'You now understand the OS, network, security, data, algorithm, and capacity fundamentals underneath every framework, ready to build EdgePulse\'s UI, APIs, partitioned time-series storage, and multi-region scale.'
  }
];

module.exports = foundationsCapstoneBasic;
