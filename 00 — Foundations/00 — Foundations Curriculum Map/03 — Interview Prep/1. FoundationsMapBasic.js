/**
 * Module 00 — Foundations Curriculum Map
 * Interview & Active Recall Prep — Basic (Questions 1–100)
 * Plain-English foundational mental models, stack layers, clusters, and study systems.
 */

const foundationsMapBasicQuestions = [
  {
    id: 1,
    topic: "Why Foundations Matter",
    question: "Why do software engineering foundations stay valuable much longer than individual web frameworks?",
    answer: "Foundations follow the Lindy Effect: operating systems, TCP/IP, HTTP, Git DAGs, Big-O complexity, UTF-8, and security principles have survived for 20 to 50+ years because they describe how computers and networks actually work. Frameworks change every few years, but every new framework is still built directly on top of these timeless layers."
  },
  {
    id: 2,
    topic: "Why Foundations Matter",
    question: "What is Joel Spolsky's Law of Leaky Abstractions in plain English?",
    answer: "An abstraction hides lower-level details while everything runs smoothly, but leaks those hidden details the moment something breaks. For example, an ORM hides SQL until an unindexed query times out, and Docker hides Linux until a container gets OOMKilled with exit code 137."
  },
  {
    id: 3,
    topic: "Why Foundations Matter",
    question: "Why do AI coding assistants make core foundations MORE important rather than obsolete?",
    answer: "AI tools make generating syntax cheap and fast, which shifts the engineer's core job from typing boilerplate to verifying correctness, security, performance, and system design. Without foundations, you cannot spot an O(n^2) loop, an injection vulnerability, a race condition, or a UTF-8 bug in generated code."
  },
  {
    id: 4,
    topic: "Why Foundations Matter",
    question: "How many modules are in the 00 — Foundations curriculum and what is their span?",
    answer: "There are 15 modules numbered 00 through 14: starting with 00 — Foundations Curriculum Map, progressing through 13 core foundational pillars (01 through 13), and concluding with 14 — Foundations Capstone."
  },
  {
    id: 5,
    topic: "Why Foundations Matter",
    question: "What are the 6 conceptual layers in the Foundations Full-Stack Map?",
    answer: "Layer 1: Navigation & Mental Models (00); Layer 2: Machine & System Bedrock (01–03); Layer 3: Daily Web & Collaboration Workflow (04–06); Layer 4: Algorithms, Networking & Data Representation (07–09); Layer 5: Production Engineering Discipline (10–13); Layer 6: Integration & Mastery (14 Capstone)."
  },
  {
    id: 6,
    topic: "Why Foundations Matter",
    question: "What does a single 'Buy Now' button click trigger across the Foundations layers?",
    answer: "It triggers DNS/TLS/HTTP in the browser (05), TCP socket routing and server processes (08), authentication/authorization and input validation (11), exact cent-level math and UTF-8 encoding (09), O(log n) database index and O(1) idempotency lookups (07), and disk write-ahead log flushing within latency budgets (01, 12)."
  },
  {
    id: 7,
    topic: "Why Foundations Matter",
    question: "What is the 'Works on my machine' problem and which Foundations modules solve it?",
    answer: "It occurs when code behaves differently on a developer's laptop than in CI or production due to OS differences like case-sensitive filesystems (01), unpinned dependency lockfiles (04), or mismatched runtime versions and environment variables (10)."
  },
  {
    id: 8,
    topic: "Why Foundations Matter",
    question: "Why is memorizing framework tutorials compared to following instructions on a microwave dinner box?",
    answer: "If you only memorize specific steps for one tool, you get completely stuck when the API changes or an unexpected error occurs. Learning foundations is like learning heat, seasoning, and knife skills—you can adapt to any language, framework, or production problem."
  },
  {
    id: 9,
    topic: "Why Foundations Matter",
    question: "What does it mean to know 'one or two layers below' your daily work?",
    answer: "If you write React, knowing browser DOM/HTTP/JS engine behavior makes you far faster at debugging. If you write Node/Python APIs, knowing Linux processes, TCP sockets, and disk I/O prevents mysterious outages. You don't need to build silicon chips, just understand the layers directly supporting your tools."
  },
  {
    id: 10,
    topic: "Why Foundations Matter",
    question: "What is the role of Module 00 (Foundations Curriculum Map) before starting Module 01?",
    answer: "Module 00 gives you the big-picture map, exact prerequisite order, learning science system, debugging loop, and mastery criteria so you study intentionally instead of wandering randomly between disconnected topics."
  },
  {
    id: 11,
    topic: "Dependency Graph & Learning Order",
    question: "What is a Directed Acyclic Graph (DAG) and why does it model the Foundations curriculum?",
    answer: "A DAG is a network of nodes connected by one-way arrows with no circular loops. In a curriculum, an arrow A -> B means 'learn A before B.' Because there are no cycles, you can topologically sort the graph into a smooth, frustration-free study order."
  },
  {
    id: 12,
    topic: "Dependency Graph & Learning Order",
    question: "Why should Module 01 (Computer & OS) and Module 03 (Command Line) come before Module 08 (Networking & Processes) and Docker/DevOps?",
    answer: "Containers are built on Linux kernel features (namespaces and cgroups) and managed through shell commands, exit codes, and process signals. Studying DevOps or networking before OS and CLI basics forces you to memorize commands without understanding what the machine is doing."
  },
  {
    id: 13,
    topic: "Dependency Graph & Learning Order",
    question: "Which modules are hard prerequisites for Module 04 (Package Managers) and Module 06 (Git & GitHub)?",
    answer: "Module 03 (Command Line & Shell) is the core prerequisite because both package managers (npm/pnpm/pip) and Git are fundamentally CLI tools that manipulate files, paths, exit codes, and environment variables."
  },
  {
    id: 14,
    topic: "Dependency Graph & Learning Order",
    question: "Which modules can reasonably be studied in parallel once Modules 01–03 are complete?",
    answer: "Module 04 (Package Managers) and Module 06 (Git & GitHub) pair very well in parallel, as do Module 07 (DSA) and Module 09 (Programming Models & Data Representation), or Module 12 (Performance) and Module 13 (Math, Testing & Communication)."
  },
  {
    id: 15,
    topic: "Dependency Graph & Learning Order",
    question: "What is the difference between the Fast-Track, Balanced, and Deep Mastery paths through Foundations?",
    answer: "Fast-Track (~6–8 weeks) covers the essential minimum viable core (00, 01, 03, 05, 06, 04, 10) before starting frontend/backend projects and circling back. Balanced (~12–16 weeks) completes all 15 modules sequentially with lessons and arcades. Deep Mastery (~20–24 weeks) adds all 200 Q&As per module, RFC reading, and custom verification projects."
  },
  {
    id: 16,
    topic: "Dependency Graph & Learning Order",
    question: "Why is jumping straight into Module 12 (Performance & Capacity) or System Design a common trap?",
    answer: "Without OS hardware hierarchy (01), Big-O complexity (07), and TCP/process concurrency (08), terms like p99 latency, cache miss penalty, and connection pool saturation remain hollow buzzwords you cannot actually measure or fix."
  },
  {
    id: 17,
    topic: "Dependency Graph & Learning Order",
    question: "What are the prerequisites for Module 11 (Security, Privacy & Threat Foundations)?",
    answer: "Modules 04 (supply-chain dependencies), 05 (HTTP/TLS/CORS/cookies), 08 (network boundaries & sockets), and 09 (encoding & parsing edge cases), because real-world vulnerabilities exploit interactions across all four layers."
  },
  {
    id: 18,
    topic: "Dependency Graph & Learning Order",
    question: "What are the prerequisites for Module 14 (Foundations Capstone)?",
    answer: "All 13 core Foundations modules (01 through 13). The Capstone intentionally tests whether you can combine CLI, Git, HTTP, DSA, data accuracy, security, benchmarks, tests, and written RFCs into one real project."
  },
  {
    id: 19,
    topic: "Dependency Graph & Learning Order",
    question: "What is a topological sort in the context of planning your studies?",
    answer: "A topological sort is any linear ordering of a DAG's modules such that for every prerequisite arrow A -> B, module A appears before module B. It guarantees you never hit a concept whose building blocks you haven't learned yet."
  },
  {
    id: 20,
    topic: "Dependency Graph & Learning Order",
    question: "Why should a complete beginner still skim Module 00 before writing their first line of code?",
    answer: "Spending a couple of hours on Module 00 saves months of confusion later by giving you a mental filing cabinet: whenever you encounter an unfamiliar term like 'lockfile', 'UTF-8', or 'exit code', you immediately know which module owns it."
  },
  {
    id: 21,
    topic: "Cluster 1: Hardware, OS, CS & CLI",
    question: "Which three modules form Cluster 1 (The Bedrock Cluster)?",
    answer: "Module 01 (Computer & Operating System Fundamentals), Module 02 (Computer Science Fundamentals), and Module 03 (Command Line & Shell)."
  },
  {
    id: 22,
    topic: "Cluster 1: Hardware, OS, CS & CLI",
    question: "How do Module 01, Module 02, and Module 03 connect as a single pipeline?",
    answer: "You issue commands via the Shell (03), which asks the Operating System kernel (01) to spawn processes, allocate virtual memory, and read files, while the CPU executes compiled/interpreted instructions based on binary logic, stack/heap layouts, and state machines (02)."
  },
  {
    id: 23,
    topic: "Cluster 1: Hardware, OS, CS & CLI",
    question: "What is the approximate speed hierarchy between L1 CPU cache, RAM, NVMe SSD, and cross-continent networks?",
    answer: "L1 cache is roughly 1 nanosecond; main RAM is ~100 nanoseconds (100x slower); NVMe SSD is ~100,000 nanoseconds or 0.1ms (1,000x slower than RAM); cross-continent network round trips are ~150 milliseconds (over 1 million times slower than RAM)."
  },
  {
    id: 24,
    topic: "Cluster 1: Hardware, OS, CS & CLI",
    question: "What is the basic difference between a process and a thread in Module 01?",
    answer: "A process is an isolated running program with its own virtual memory space and process ID (PID). Threads live inside a process and share the same heap memory, making communication fast but introducing concurrency risks like race conditions."
  },
  {
    id: 25,
    topic: "Cluster 1: Hardware, OS, CS & CLI",
    question: "What does exit code 137 mean when a Linux process or container terminates?",
    answer: "Unix signals add 128 to the signal number. 137 = 128 + 9, meaning signal 9 (SIGKILL). In containers, exit code 137 usually means the Linux OOM (Out-Of-Memory) killer forcibly terminated the process for exceeding its RAM limit."
  },
  {
    id: 26,
    topic: "Cluster 1: Hardware, OS, CS & CLI",
    question: "What is the difference between SIGTERM (kill -15) and SIGKILL (kill -9)?",
    answer: "SIGTERM politely asks a process to shut down so it can finish in-flight HTTP requests, flush logs, and close database connections cleanly. SIGKILL tells the OS kernel to destroy the process immediately with zero cleanup."
  },
  {
    id: 27,
    topic: "Cluster 1: Hardware, OS, CS & CLI",
    question: "What is the difference between stack memory and heap memory in Module 02?",
    answer: "The stack stores tightly ordered function call frames and fixed-size local variables (very fast, automatic cleanup when functions return). The heap stores dynamically sized or long-lived objects allocated at runtime and reclaimed manually or by a garbage collector."
  },
  {
    id: 28,
    topic: "Cluster 1: Hardware, OS, CS & CLI",
    question: "Why does the shell pipeline `cat app.log | grep ERROR | wc -l` use very little RAM even on a 500MB file?",
    answer: "The shell connects stdout of one process to stdin of the next through small fixed-size kernel pipe buffers (~64KB). Data streams chunk by chunk concurrently instead of loading all 500MB into memory at once."
  },
  {
    id: 29,
    topic: "Cluster 1: Hardware, OS, CS & CLI",
    question: "What is the PATH environment variable in Module 03?",
    answer: "PATH is an ordered list of directories your shell searches whenever you type a command like `node` or `git` without typing its full file path. If a binary is missing from PATH, the shell reports 'command not found'."
  },
  {
    id: 30,
    topic: "Cluster 1: Hardware, OS, CS & CLI",
    question: "Why are exit codes (0 vs. non-zero) critical for automation and CI/CD?",
    answer: "By POSIX convention, exit code 0 means success and any non-zero code (1–255) means failure. CI systems like GitHub Actions stop a broken build automatically whenever a test or linter command returns a non-zero exit code."
  },
  {
    id: 31,
    topic: "Cluster 2: Packages, Web & Git",
    question: "Which three modules form Cluster 2 (The Daily Delivery Cluster)?",
    answer: "Module 04 (Package Managers & Dependency Management), Module 05 (How the Web Works), and Module 06 (Git & GitHub)."
  },
  {
    id: 32,
    topic: "Cluster 2: Packages, Web & Git",
    question: "How do Semantic Versioning (SemVer) numbers MAJOR.MINOR.PATCH communicate risk?",
    answer: "MAJOR increments mean breaking API changes; MINOR increments add backwards-compatible features; PATCH increments deliver backwards-compatible bug or security fixes."
  },
  {
    id: 33,
    topic: "Cluster 2: Packages, Web & Git",
    question: "Why is committing your lockfile (package-lock.json / pnpm-lock.yaml) essential for applications?",
    answer: "Manifest files like package.json often allow version ranges (^1.2.0). The lockfile records the exact resolved version and cryptographic integrity hash of every direct and transitive package so every developer and CI runner builds identical code."
  },
  {
    id: 34,
    topic: "Cluster 2: Packages, Web & Git",
    question: "Why should CI pipelines run `npm ci` (or `--frozen-lockfile`) instead of plain `npm install`?",
    answer: "Frozen installs strictly obey the committed lockfile and fail immediately if package.json and the lockfile are out of sync, guaranteeing deterministic builds and preventing unreviewed dependency upgrades."
  },
  {
    id: 35,
    topic: "Cluster 2: Packages, Web & Git",
    question: "What are the major stages of an HTTPS request in Module 05 (How the Web Works)?",
    answer: "URL parsing -> DNS resolution (domain to IP) -> Transport connection (TCP handshake or QUIC over UDP) -> TLS 1.3 handshake (encryption & certificate verification) -> HTTP request/response (method, headers, status code, body) -> Browser parsing and rendering."
  },
  {
    id: 36,
    topic: "Cluster 2: Packages, Web & Git",
    question: "What is the difference between HTTP 401 Unauthorized and HTTP 403 Forbidden?",
    answer: "401 means 'Authentication required or failed—we do not know who you are.' 403 means 'We know who you are, but you do not have permission (authorization) to access this resource.'"
  },
  {
    id: 37,
    topic: "Cluster 2: Packages, Web & Git",
    question: "Why is CORS enforced by the browser rather than by curl or Postman?",
    answer: "Cross-Origin Resource Sharing (CORS) is a browser security relaxation of the Same-Origin Policy designed to protect a user's ambient cookies/sessions from malicious websites. CLI tools like curl don't run untrusted third-party web pages, so they don't enforce browser CORS."
  },
  {
    id: 38,
    topic: "Cluster 2: Packages, Web & Git",
    question: "What is the core mental model of Git in Module 06?",
    answer: "Git stores commits as immutable snapshots of your repository pointing backward to parent commit hashes—forming a Directed Acyclic Graph (DAG). A branch is simply a lightweight movable pointer to a single commit hash."
  },
  {
    id: 39,
    topic: "Cluster 2: Packages, Web & Git",
    question: "Why is `git push --force` dangerous on a shared branch like `main`?",
    answer: "Force-pushing rewrites published commit history, potentially deleting teammates' merged commits and breaking every collaborator's local repository sync. On shared branches, use branch protection and `git revert` to safely undo changes."
  },
  {
    id: 40,
    topic: "Cluster 2: Packages, Web & Git",
    question: "If you accidentally commit an API key to a public GitHub repo and then delete it in a second commit, is the key safe?",
    answer: "No! Git commits are immutable snapshots—the secret still lives in the earlier commit history and automated bots scrape public pushes within seconds. You must revoke and rotate the secret immediately, then clean history if needed."
  },
  {
    id: 41,
    topic: "Cluster 3: DSA, Networking & Data Models",
    question: "Which three modules form Cluster 3 (Core Problem Solving)?",
    answer: "Module 07 (Data Structures & Algorithms), Module 08 (Networking, Processes & Resource Reasoning), and Module 09 (Programming Models, Data Representation & Problem Solving)."
  },
  {
    id: 42,
    topic: "Cluster 3: DSA, Networking & Data Models",
    question: "What does Big-O notation measure in plain English?",
    answer: "Big-O describes how an algorithm's runtime or memory usage grows relative to input size n as n becomes large—helping you predict whether code that takes 5ms on 100 rows will take 50ms (O(n)) or 50 seconds (O(n^2)) on 100,000 rows."
  },
  {
    id: 43,
    topic: "Cluster 3: DSA, Networking & Data Models",
    question: "Why does replacing a nested `Array.find()` loop with a Hash Map (`Map`/`Set`) dramatically speed up matching two lists?",
    answer: "Searching an array linearly inside another loop takes O(n * m) time (billions of operations on large lists). Pre-indexing one list into a Hash Map takes O(m) time and makes each lookup O(1), reducing total complexity to O(n + m)."
  },
  {
    id: 44,
    topic: "Cluster 3: DSA, Networking & Data Models",
    question: "Where do data structures from Module 07 appear in everyday production web engineering?",
    answer: "B+ trees power SQL database indexes, hash tables power caches and deduplication, DAGs power Git and package dependency resolution, queues power background jobs, tries power autocomplete, and trees power the browser DOM."
  },
  {
    id: 45,
    topic: "Cluster 3: DSA, Networking & Data Models",
    question: "In Module 08, what is a network socket and why can a server hit 'EMFILE: too many open files'?",
    answer: "A socket is an OS endpoint for sending/receiving network bytes over IP and a port. On Unix/Linux systems, sockets use the exact same file descriptor table as disk files—so leaking connections or skipping connection pooling exhausts the OS open-file limit (`ulimit -n`)."
  },
  {
    id: 46,
    topic: "Cluster 3: DSA, Networking & Data Models",
    question: "Why does a single heavy synchronous CPU loop freeze all users on a Node.js server?",
    answer: "Node.js handles high I/O concurrency via a single-threaded event loop that delegates network/disk waits to the OS. Blocking that single JavaScript thread with synchronous CPU computation prevents the event loop from responding to any other waiting socket."
  },
  {
    id: 47,
    topic: "Cluster 3: DSA, Networking & Data Models",
    question: "Why does `0.1 + 0.2 === 0.30000000000000004` happen in JavaScript, Python, and Java?",
    answer: "They use IEEE 754 binary64 floating-point numbers. Just as 1/3 cannot be written cleanly in base-10 (0.3333...), 1/10 (0.1) is an infinitely repeating fraction in base-2 binary and must be rounded at 53 bits of significand precision."
  },
  {
    id: 48,
    topic: "Cluster 3: DSA, Networking & Data Models",
    question: "How should production systems store and calculate monetary values?",
    answer: "Store money in exact integer minor units (like cents: $19.99 -> 1999) alongside an ISO currency code, or use fixed-point decimal types (like PostgreSQL NUMERIC/DECIMAL)—never raw binary floats."
  },
  {
    id: 49,
    topic: "Cluster 3: DSA, Networking & Data Models",
    question: "What causes 'mojibake' like displaying 'JosÃ©' instead of 'José'?",
    answer: "Mojibake happens when text encoded as UTF-8 bytes is decoded using the wrong character encoding (like ISO-8859-1 / Latin-1). Enforcing UTF-8 consistently across HTML, HTTP Content-Type headers, APIs, and databases prevents it."
  },
  {
    id: 50,
    topic: "Cluster 3: DSA, Networking & Data Models",
    question: "Why should timestamps be stored in UTC and converted to local timezones only when displaying to users?",
    answer: "Local timezones change rules politically and jump forward or backward during Daylight Saving Time (skipping or repeating local hours). UTC is a continuous, monotonic global reference without DST ambiguity."
  },
  {
    id: 51,
    topic: "Cluster 4: Production Engineering Discipline",
    question: "Which four modules form Cluster 4 (Production Engineering Discipline)?",
    answer: "Module 10 (Development Environments, Reproducibility & Tooling), Module 11 (Security, Privacy & Threat Foundations), Module 12 (Performance, Complexity & Capacity Reasoning), and Module 13 (Engineering Mathematics, Testing & Technical Communication)."
  },
  {
    id: 52,
    topic: "Cluster 4: Production Engineering Discipline",
    question: "What does 'reproducible development environment' mean in Module 10?",
    answer: "It means any teammate or CI machine can clone the repo and run one documented setup sequence—using pinned runtime versions, committed lockfiles, `.env.example`, and automated linters/formatters—and get identical behavior."
  },
  {
    id: 53,
    topic: "Cluster 4: Production Engineering Discipline",
    question: "Why is stepping through code with an interactive debugger often faster than scattering `console.log` statements?",
    answer: "A debugger lets you pause execution live, inspect the full call stack and every variable in scope, test expressions interactively, and step line by line without repeatedly editing, recompiling, and re-running your app."
  },
  {
    id: 54,
    topic: "Cluster 4: Production Engineering Discipline",
    question: "What is the difference between Authentication (AuthN) and Authorization (AuthZ) in Module 11?",
    answer: "Authentication proves WHO the caller is (identity, e.g., logging in with a password or passkey). Authorization determines WHAT that verified identity is allowed to read or modify (permissions and resource ownership)."
  },
  {
    id: 55,
    topic: "Cluster 4: Production Engineering Discipline",
    question: "What is the difference between Hashing, Encryption, and Encoding?",
    answer: "Encoding (like Base64) transforms data for safe transport with NO secrecy—anyone can reverse it. Encryption transforms data with a secret key so authorized parties can decrypt it later. Cryptographic Hashing (like Argon2id or SHA-256) is a one-way fingerprint that cannot be reversed—used for passwords and integrity checks."
  },
  {
    id: 56,
    topic: "Cluster 4: Production Engineering Discipline",
    question: "What is the Principle of Least Privilege?",
    answer: "Every user, process, API token, and database account should receive only the minimal permissions strictly required to perform its job—shrinking the blast radius if a credential or service is ever compromised."
  },
  {
    id: 57,
    topic: "Cluster 4: Production Engineering Discipline",
    question: "Why can average (mean) response latency be misleading in production systems (Module 12)?",
    answer: "A fast majority can mask severe tail latency: if 98 requests take 20ms and 2 requests take 10,000ms, the average looks acceptable (~220ms), even though 2% of requests are timing out. Tracking p50, p95, and p99 exposes real user pain."
  },
  {
    id: 58,
    topic: "Cluster 4: Production Engineering Discipline",
    question: "What is Little's Law (`L = lambda * W`) in plain English?",
    answer: "The average number of in-flight requests inside a system (L) equals the arrival rate (lambda, requests per second) multiplied by the average time each request spends inside the system (W). If latency doubles while traffic stays constant, concurrency doubles—which can quickly exhaust connection pools or RAM."
  },
  {
    id: 59,
    topic: "Cluster 4: Production Engineering Discipline",
    question: "How much total downtime per year does a 99.9% ('three nines') availability SLA allow?",
    answer: "0.1% of 365 days (8,760 hours) is 8.76 hours of downtime per year (about 43.8 minutes per month). Knowing basic SLA math in Module 13 helps you evaluate realistic reliability targets."
  },
  {
    id: 60,
    topic: "Cluster 4: Production Engineering Discipline",
    question: "Why does Module 13 pair Engineering Mathematics and Testing with Technical Communication?",
    answer: "Logic and set theory sharpen code correctness, automated testing proves invariants hold across changes, and clear written RFCs, ADRs, PR descriptions, and incident reports align teams so systems remain maintainable over years."
  },
  {
    id: 61,
    topic: "Mapping to Upper Tracks",
    question: "Which Foundations modules directly unlock `01 — Frontend` (HTML, CSS, JS, TS, React, Next.js)?",
    answer: "Modules 02 (JS engine/stack/heap), 04 (npm/lockfiles/bundlers), 05 (HTTP, CORS, cookies, browser rendering), 06 (Git), 07 (DOM trees & reconciliation), 09 (UTF-8, Intl, JSON), and 10 (linters/DevTools)."
  },
  {
    id: 62,
    topic: "Mapping to Upper Tracks",
    question: "Which Foundations modules directly unlock `02 — Backend`?",
    answer: "Modules 01 (processes & signals), 03 (CLI/Linux ops), 05 (HTTP methods/status codes/TLS), 08 (TCP sockets, concurrency, event loops), 09 (exact money & UTC), 11 (authz & validation), and 12 (latency & timeouts)."
  },
  {
    id: 63,
    topic: "Mapping to Upper Tracks",
    question: "How do Foundations unlock `03 — Databases & Data`?",
    answer: "Module 01 explains disk pages and fsync durability; Module 07 explains B+ trees and hash indexes; Module 09 explains UTF-8 collation and decimal storage; Module 12 explains caching and query latency; Module 13 explains set theory behind SQL joins."
  },
  {
    id: 64,
    topic: "Mapping to Upper Tracks",
    question: "How do Foundations unlock `05 — Authentication & Security`?",
    answer: "Module 05 covers TLS 1.3, cookies, SameSite, and CORS; Module 04 covers supply-chain dependencies; Module 08 covers network trust boundaries; Module 11 establishes threat modeling, authn vs. authz, hashing vs. encryption, and OWASP basics."
  },
  {
    id: 65,
    topic: "Mapping to Upper Tracks",
    question: "How do Foundations unlock `07 — DevOps & Cloud`?",
    answer: "Module 01 explains Linux processes, namespaces, and cgroups (how containers work); Module 03 gives shell scripting and exit codes; Module 06 enables GitOps/CI; Module 08 explains IP/CIDR, DNS, ports, and load balancing; Module 10 & 12 cover reproducible builds and capacity sizing."
  },
  {
    id: 66,
    topic: "Mapping to Upper Tracks",
    question: "How do Foundations unlock `08 — Architecture & System Design`?",
    answer: "Hardware latency numbers (01), CDN/HTTP caching (05), trees/graphs/hashing (07), sockets/concurrency (08), Little's Law & tail latency (12), and SLA math & RFC design docs (13) are the literal vocabulary of system design."
  },
  {
    id: 67,
    topic: "Mapping to Upper Tracks",
    question: "How do Foundations even support `10 — AI Application Engineering`?",
    answer: "AI apps rely on HTTP streaming/SSE (05), JSON Schema validation (09), prompt-injection threat modeling and least-privilege tool authorization (11), token latency/cost capacity math (12), and automated evaluation harnesses (13)."
  },
  {
    id: 68,
    topic: "Mapping to Upper Tracks",
    question: "What is a 'T-shaped engineer'?",
    answer: "A T-shaped engineer combines deep specialization in one or two tracks (the vertical stem, such as Frontend or Databases) with broad, solid foundational fluency across OS, networking, security, Git, and performance (the horizontal bar)."
  },
  {
    id: 69,
    topic: "Mapping to Upper Tracks",
    question: "Why does a Frontend engineer benefit massively from knowing Module 05 and Module 08?",
    answer: "Because frontend performance and reliability depend on DNS/TLS handshakes, HTTP/2 multiplexing, CDN caching headers, CORS preflight behavior, and diagnosing slow network waterfalls without guessing."
  },
  {
    id: 70,
    topic: "Mapping to Upper Tracks",
    question: "Why does a Backend engineer benefit from knowing Module 13 (Technical Communication)?",
    answer: "Backend systems affect every downstream client and team. Clear API contracts, Architecture Decision Records (ADRs), and crisp incident summaries prevent integration misunderstandings and speed up onboarding."
  },
  {
    id: 71,
    topic: "Debugging & First Principles",
    question: "What are the 6 steps of the Scientific Debugging Loop?",
    answer: "1) Reproduce reliably; 2) Observe actual errors, logs, and status codes; 3) Form one specific, falsifiable hypothesis; 4) Run a minimal isolated experiment changing one variable; 5) Verify the fix and add a regression test; 6) Generalize to find similar weak spots."
  },
  {
    id: 72,
    topic: "Debugging & First Principles",
    question: "What is 'shotgun debugging' and why is it harmful?",
    answer: "Shotgun debugging is randomly changing multiple files, flags, or dependencies at once hoping the error goes away. It destroys cause-and-effect visibility, wastes time, and often hides the true bug while creating new ones."
  },
  {
    id: 73,
    topic: "Debugging & First Principles",
    question: "How does binary search (bisecting) accelerate debugging?",
    answer: "Instead of checking 1,024 commits or 1,000 lines sequentially in O(n), you test the midpoint and discard half the search space each step—finding the exact failure in O(log n), or at most 10 steps for 1,024 commits."
  },
  {
    id: 74,
    topic: "Debugging & First Principles",
    question: "What is `git bisect`?",
    answer: "A built-in Git command that automates binary search across commit history: you mark one known 'good' commit and one 'bad' commit, and Git checks out midpoints until it pinpoints the exact commit that introduced a regression."
  },
  {
    id: 75,
    topic: "Debugging & First Principles",
    question: "What is Rubber-Duck Debugging and why does it work?",
    answer: "Explaining your code and assumptions line-by-line out loud (or in writing) to an inanimate object like a rubber duck. Translating mental shortcuts into explicit plain English forces you to notice gaps between what you intended and what the code actually does."
  },
  {
    id: 76,
    topic: "Debugging & First Principles",
    question: "What is 'cargo-cult programming'?",
    answer: "Copying code patterns, flags, or rituals (like `chmod 777`, `setTimeout(fn, 0)`, or random CORS headers) because they seemed to silence an error elsewhere, without understanding the underlying mechanism."
  },
  {
    id: 77,
    topic: "Debugging & First Principles",
    question: "Why should engineers verify tricky behavior against primary specs and RFCs instead of only random blog posts?",
    answer: "Blog posts frequently contain outdated simplifications or subtle myths. Primary references like MDN, IETF RFCs (e.g., RFC 9110 for HTTP, RFC 8446 for TLS 1.3), POSIX man pages, and official language specs define the authoritative truth."
  },
  {
    id: 78,
    topic: "Debugging & First Principles",
    question: "If a browser shows an HTTP 400 response in 45ms, what layers have you ALREADY ruled out?",
    answer: "You immediately proved DNS resolution, TCP connectivity, TLS handshake, routing, and server reachability all succeeded. The problem is specifically client request format/validation or how the frontend handles a 400 response."
  },
  {
    id: 79,
    topic: "Debugging & First Principles",
    question: "Why is writing an automated regression test part of finishing a bug fix?",
    answer: "A regression test locks in proof that the exact failing input now passes—and ensures no future refactor or teammate can accidentally reintroduce the same bug months later."
  },
  {
    id: 80,
    topic: "Debugging & First Principles",
    question: "What does 'first-principles thinking' mean in software engineering?",
    answer: "Breaking a complex problem down to undeniable physical or specification truths (bytes, latency, memory limits, protocol rules, invariants) and reasoning upward, rather than blindly copying what other projects did."
  },
  {
    id: 81,
    topic: "Study Systems & Retention",
    question: "What is 'tutorial hell' and what causes it?",
    answer: "Tutorial hell is feeling stuck watching endless courses without being able to build independently. It happens because passive watching creates an 'illusion of competence' without exercising memory retrieval or real debugging."
  },
  {
    id: 82,
    topic: "Study Systems & Retention",
    question: "What is Active Recall?",
    answer: "Intentionally testing yourself to pull concepts from memory without looking at the source—such as answering interview questions aloud, sketching a diagram on blank paper, or solving a terminal challenge from scratch."
  },
  {
    id: 83,
    topic: "Study Systems & Retention",
    question: "How does Spaced Repetition (e.g., Day 1, 3, 7, 21) beat cramming?",
    answer: "Human memory decays rapidly after a single exposure (the forgetting curve). Reviewing a concept right as it begins to fade strengthens long-term neural storage far better than studying the same hours in one marathon session."
  },
  {
    id: 84,
    topic: "Study Systems & Retention",
    question: "What is the Feynman Technique?",
    answer: "Explaining a technical concept in plain, jargon-free English as if teaching a curious beginner. Any moment you stall or fall back on vague buzzwords instantly reveals what you need to re-study."
  },
  {
    id: 85,
    topic: "Study Systems & Retention",
    question: "What is the recommended 40 / 40 / 20 weekly study split for Foundations?",
    answer: "Spend 40% of time learning core concepts and running lesson labs, 40% building tiny terminal-verified code artifacts, and 20% doing active recall via the Arcade and Interview Prep Q&As."
  },
  {
    id: 86,
    topic: "Study Systems & Retention",
    question: "What is a 'tiny verifiable artifact'?",
    answer: "A small, self-contained experiment you run and prove in your terminal or browser—such as analyzing a log file with shell pipes, inspecting real headers with `curl -v`, or benchmarking O(n^2) vs O(n) in Node."
  },
  {
    id: 87,
    topic: "Study Systems & Retention",
    question: "Why is studying 1.5 hours five days a week much better than 7.5 hours once every Sunday?",
    answer: "Sleep consolidates technical memory and daily spaced exposure keeps mental models warm, reducing context-switching re-learning time and preventing burnout."
  },
  {
    id: 88,
    topic: "Study Systems & Retention",
    question: "How should you use the 200 Interview Prep questions inside each Foundations module?",
    answer: "Do not read them like a textbook in one sitting. Use 10–15 questions at a time as active-recall drills: read the question, speak or write your answer first, then compare against the reference answer and mark misses for Day 3/7 review."
  },
  {
    id: 89,
    topic: "Study Systems & Retention",
    question: "How does deliberately inducing errors (like a Git merge conflict or a broken lockfile) accelerate learning?",
    answer: "Breaking things safely in a local sandbox teaches you what real error messages look like and builds calm muscle memory for fixing them under pressure."
  },
  {
    id: 90,
    topic: "Study Systems & Retention",
    question: "Why should you treat 'feeling slightly stretched' during practice as a positive signal?",
    answer: "Cognitive psychology calls this 'desirable difficulty': effortless re-reading feels comfortable but builds weak memory, whereas mild retrieval effort builds durable engineering fluency."
  },
  {
    id: 91,
    topic: "Readiness Rubrics & Capstone",
    question: "How should you judge whether you have truly mastered a Foundations module?",
    answer: "By demonstrable behavior—not by ticking off 'read all pages.' You have mastered a module when you can explain its core mental models in plain English AND execute its 'Prove It' terminal/code milestone without copying a tutorial."
  },
  {
    id: 92,
    topic: "Readiness Rubrics & Capstone",
    question: "What is the 'Prove It' readiness milestone for Module 05 (How the Web Works)?",
    answer: "Tracing a real HTTPS request from URL -> DNS -> TCP/QUIC -> TLS 1.3 -> HTTP headers/status/caching/CORS -> browser render, and inspecting real headers via `curl -I` or DevTools."
  },
  {
    id: 93,
    topic: "Readiness Rubrics & Capstone",
    question: "What is the 'Prove It' readiness milestone for Module 06 (Git & GitHub)?",
    answer: "Explaining commits as a DAG, managing branches/merges/rebases cleanly, intentionally creating and resolving a merge conflict, and using `git bisect` to isolate a regression."
  },
  {
    id: 94,
    topic: "Readiness Rubrics & Capstone",
    question: "What is the 'Prove It' readiness milestone for Module 09 (Data Representation)?",
    answer: "Preventing IEEE 754 float drift on money using integer minor units, handling UTF-8 accents/emoji safely without corrupting graphemes, and storing UTC timestamps cleanly across DST boundaries."
  },
  {
    id: 95,
    topic: "Readiness Rubrics & Capstone",
    question: "What is the 'Prove It' readiness milestone for Module 11 (Security & Threat Foundations)?",
    answer: "Running a lightweight threat model on a feature, enforcing server-side authn/authz, validating untrusted input, distinguishing hashing from encryption, and keeping zero secrets in Git."
  },
  {
    id: 96,
    topic: "Readiness Rubrics & Capstone",
    question: "What is the 'Prove It' readiness milestone for Module 12 (Performance & Capacity)?",
    answer: "Measuring p50/p95/p99 latency rather than only averages, applying Little's Law, reasoning about cache hit rates, and performing a back-of-the-envelope storage and bandwidth sizing estimate."
  },
  {
    id: 97,
    topic: "Readiness Rubrics & Capstone",
    question: "What is the overarching goal of Module 14 (Foundations Capstone)?",
    answer: "To unite all 13 Foundations modules into one reproducible, version-controlled, secure, benchmarked, tested, and documented engineering project—proving you are ready for upper tracks."
  },
  {
    id: 98,
    topic: "Readiness Rubrics & Capstone",
    question: "Why does the Foundations Capstone require a 1-page RFC / Architecture Decision Record alongside working code?",
    answer: "Because real software engineering requires communicating invariants, failure modes, capacity limits, and trade-offs clearly to teammates—not just producing code that compiles."
  },
  {
    id: 99,
    topic: "Readiness Rubrics & Capstone",
    question: "What should a learner do if their baseline Self-Assessment Readiness Audit in Lesson 10 is 0% or 15%?",
    answer: "Celebrate having an honest baseline! Starting with an accurate map of what you don't know yet lets you follow the DAG order cleanly from Module 01 upward and measure concrete progress after every cluster."
  },
  {
    id: 100,
    topic: "Readiness Rubrics & Capstone",
    question: "Once you complete Module 00, what is the immediate next step in the curriculum?",
    answer: "Complete the Module 00 Interactive Arcade (Quiz, Mistake Hunt, and Custom Roadmap Generator) to generate your personal plan, then begin `01 — Computer & Operating System Fundamentals`."
  }
];

module.exports = foundationsMapBasicQuestions;
