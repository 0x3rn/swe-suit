/**
 * 09 — Programming Models, Data Representation & Problem Solving
 * Interview Prep (Advanced, Q101–Q200)
 * Topics:
 *   101–120: Money, Identifiers (UUIDv7/ULID), Base64 & Endianness
 *   121–140: Error Handling Models, Nullability, Parse Don't Validate & Invariants
 *   141–160: State Machines, Event-Driven Architecture & Concurrency Abstractions
 *   161–180: Structured Problem Solving, Decomposition & Specification
 *   181–200: Clean Code, Cohesion, Coupling, Pragmatic SOLID, DRY/WET & Safe Refactoring
 */

const programmingModelsAdvanced = [
  // === MONEY, IDENTIFIERS, BASE64 & ENDIANNESS (101–120) ===
  {
    id: 101,
    topic: "Money Representation",
    question: "Why does `0.1 + 0.2 === 0.3` evaluate to `false` in IEEE 754 binary floating-point?",
    answer: "Base-2 binary floats cannot represent decimal tenths (`1/10`) finitely—just as base-10 cannot represent `1/3` finitely. Tiny binary rounding errors accumulate into `0.30000000000000004`, corrupting financial totals."
  },
  {
    id: 102,
    topic: "Money Representation",
    question: "What are the two gold-standard ways to represent money in production systems?",
    answer: "1) 64-bit integer minor units (e.g., `$19.99` -> `1999` cents) paired with the 3-letter ISO 4217 currency code (`USD`). 2) Exact base-10 `Decimal` / SQL `NUMERIC(18, 4)` when handling tax rates, FX conversions, or sub-cent metering."
  },
  {
    id: 103,
    topic: "ISO 4217 Currency Decimals",
    question: "Why is assuming 'every currency divides by 100' a serious international bug?",
    answer: "Because ISO 4217 defines different minor-unit exponents per currency: Japanese Yen (`JPY`) and Korean Won (`KRW`) have 0 decimal places, USD/EUR/GBP have 2, and Kuwaiti Dinar (`KWD`) and Bahraini Dinar (`BHD`) have 3!"
  },
  {
    id: 104,
    topic: "Money Type Safety",
    question: "Why must a `Money` value ALWAYS pair an amount with its currency code?",
    answer: "Without an explicit currency attached, code can accidentally add `1000 USD cents` to `1000 EUR cents` or `1000 JPY`—silently producing financial nonsense. A `Money` value object rejects mismatched-currency addition immediately."
  },
  {
    id: 105,
    topic: "Banker's Rounding",
    question: "What is Banker's Rounding (Round Half to Even), and why do financial systems prefer it over always rounding `.5` up?",
    answer: "Always rounding `.5` upward introduces a systematic positive bias across millions of transactions. Round Half to Even rounds exact `.5` midpoints to the nearest even integer (`2.5 -> 2`, `3.5 -> 4`), canceling statistical bias over time."
  },
  {
    id: 106,
    topic: "Penny Allocation",
    question: "How do you split `$10.00` (1000 cents) evenly across 3 people without losing or inventing a penny?",
    answer: "Use the largest-remainder / remainder-distribution algorithm: divide `1000 / 3 = 333` with remainder `1`, giving `[334, 333, 333]` cents so the sum is guaranteed to equal `1000` cents exactly."
  },
  {
    id: 107,
    topic: "Auto-Increment IDs",
    question: "What are the pros and cons of sequential auto-increment integer primary keys?",
    answer: "Pros: compact (8 bytes), blazing-fast B-tree append locality and joins. Cons: leaks business volume in URLs (`/invoices/1042`), enables easy scraping/IDOR enumeration, and requires central coordination across distributed writers."
  },
  {
    id: 108,
    topic: "UUIDv4 B-Tree Fragmentation",
    question: "Why can random UUIDv4 primary keys severely degrade write performance in large PostgreSQL or MySQL InnoDB tables?",
    answer: "Because UUIDv4 values are uniformly random, every INSERT lands on a random B-tree leaf page across the entire index—causing frequent page splits, high write amplification, bloated index pages, and constant RAM cache misses once the index exceeds memory."
  },
  {
    id: 109,
    topic: "UUIDv7 (RFC 9562)",
    question: "How does RFC 9562 UUIDv7 solve UUIDv4's B-tree problem?",
    answer: "UUIDv7 packs a 48-bit big-endian Unix millisecond timestamp into its leading bits followed by 74 random bits. New IDs increase monotonically over time, appending cleanly to the rightmost B-tree pages while remaining globally unique 128-bit UUIDs."
  },
  {
    id: 110,
    topic: "ULID vs UUIDv7",
    question: "How does ULID compare to UUIDv7?",
    answer: "Both embed a 48-bit millisecond timestamp plus randomness for k-sortable B-tree locality. ULID uses a shorter 26-character URL-safe Crockford Base32 string (80 random bits), while UUIDv7 is an official IETF standard (RFC 9562) compatible with native 16-byte SQL `UUID` columns."
  },
  {
    id: 111,
    topic: "UUIDv7 Security Nuance",
    question: "Does UUIDv7 expose any metadata that UUIDv4 hides?",
    answer: "Yes—UUIDv7's first 48 bits reveal the millisecond creation timestamp of the record. For order/event IDs that is usually helpful, but for secret session tokens, password reset links, or bearer API keys you MUST still use cryptographically random tokens (CSPRNG)."
  },
  {
    id: 112,
    topic: "Dual-Key Pattern",
    question: "What is the 'internal BIGINT + external public ID' database pattern?",
    answer: "Keep an internal 64-bit integer PK for compact foreign keys and fast internal joins, while exposing a separate indexed UUIDv7/ULID/NanoID `public_id` in APIs and URLs so external callers never see sequential counts."
  },
  {
    id: 113,
    topic: "Base64 Encoding",
    question: "How does Base64 work mechanically, and why does it increase payload size by ~33%?",
    answer: "Base64 groups every 3 raw bytes (24 bits) into four 6-bit indices mapped onto 64 printable ASCII characters (`A-Z, a-z, 0-9, +, /`), padded with `=`. Turning 3 bytes into 4 characters adds 1/3 (~33%) size overhead."
  },
  {
    id: 114,
    topic: "Base64URL",
    question: "How does Base64URL differ from standard Base64, and where is it used?",
    answer: "Base64URL replaces `+` with `-`, replaces `/` with `_`, and typically omits `=` padding so encoded tokens never break URL paths or query strings. It is standard in JWTs (JSON Web Tokens) and PKCE OAuth challenges."
  },
  {
    id: 115,
    topic: "Hex vs Base64",
    question: "When should you choose Hex (Base16) over Base64?",
    answer: "Hex doubles byte size (+100% overhead vs Base64's +33%), so Base64 is better for bandwidth. Hex is preferred for short hashes (SHA-256), color codes, UUIDs, and binary debugging because every 2 hex chars map cleanly to 1 exact byte."
  },
  {
    id: 116,
    topic: "Encoding vs Encryption vs Hashing",
    question: "State the one-sentence difference between encoding, encryption, and hashing.",
    answer: "Encoding (Base64/Hex) converts format for safe transport with NO secret (reversible by anyone); Encryption (AES-GCM) hides data using a secret key (reversible only with the key); Hashing (SHA-256/Argon2) creates a one-way fixed fingerprint (not reversible)."
  },
  {
    id: 117,
    topic: "Endianness",
    question: "How is the 32-bit hex value `0x12345678` laid out in memory under Big-Endian vs. Little-Endian?",
    answer: "Big-Endian places the most significant byte first: `[12, 34, 56, 78]`. Little-Endian places the least significant byte first: `[78, 56, 34, 12]`."
  },
  {
    id: 118,
    topic: "Network Byte Order",
    question: "What is 'Network Byte Order', and why does it exist?",
    answer: "Network Byte Order is Big-Endian, standardized by IETF RFCs for IP, TCP, UDP, and DNS headers so machines with different CPU architectures always agree on multi-byte numbers sent across the wire."
  },
  {
    id: 119,
    topic: "UTF-8 & Endianness",
    question: "Why does UTF-8 avoid endianness issues completely, whereas UTF-16 requires a Byte Order Mark (BOM)?",
    answer: "UTF-8 is encoded as a sequence of single 8-bit bytes (order of bytes is fixed by the UTF-8 spec), whereas UTF-16 uses 16-bit code units that can be stored either Big-Endian (UTF-16BE) or Little-Endian (UTF-16LE)."
  },
  {
    id: 120,
    topic: "Bit-Level Endianness in JS",
    question: "In JavaScript `DataView`, why must you explicitly pass `littleEndian` (true/false) to `view.getUint32(0, false)`?",
    answer: "Because typed arrays like `Uint32Array` use the host CPU's native endianness (usually little-endian), whereas binary protocols and file headers (PNG, TCP) require explicit Big-Endian (`false`) or Little-Endian (`true`) reads."
  },

  // === ERROR HANDLING MODELS, NULLABILITY & INVARIANTS (121–140) ===
  {
    id: 121,
    topic: "Error Models",
    question: "What is the biggest drawback of unchecked exceptions for expected business errors?",
    answer: "Unchecked exceptions create invisible control flow—a function's type signature does not tell callers what errors can be thrown, making it easy to miss handling cases and crash in production."
  },
  {
    id: 122,
    topic: "Checked Exceptions",
    question: "Why did modern languages (Kotlin, Go, Rust, C#) largely reject Java-style checked exceptions?",
    answer: "Checked exceptions clash poorly with higher-order functions/lambdas, force tedious `throws` signatures through intermediate layers, and often tempt developers into writing dangerous empty `catch` blocks just to make code compile."
  },
  {
    id: 123,
    topic: "Result<T, E> Type",
    question: "How does `Result<T, E>` (Rust, Swift, TS libraries) improve on exceptions?",
    answer: "`Result<T, E>` makes recoverable errors explicit first-class values in the return type (`Ok(value) | Err(error)`). Callers cannot touch `T` without handling `E`, and operators like Rust's `?` keep propagation ergonomic."
  },
  {
    id: 124,
    topic: "Go Error Handling",
    question: "How does Go handle errors, and what is the purpose of `%w` in `fmt.Errorf`?",
    answer: "Go returns explicit `(value, error)` tuples checked with `if err != nil`. Wrapping with `fmt.Errorf(\"load user %s: %w\", id, err)` adds operational context while preserving the original error chain for `errors.Is` / `errors.As`."
  },
  {
    id: 125,
    topic: "Domain Failures vs Panics",
    question: "How do you decide between returning a `Result` / error value vs. throwing a panic/crash?",
    answer: "Return an explicit error for expected, recoverable conditions (invalid input, insufficient balance, network timeout). Crash/panic fast for violated internal programmer invariants (impossible state, broken memory/config) that cannot safely proceed."
  },
  {
    id: 126,
    topic: "Billion-Dollar Mistake",
    question: "Why did Tony Hoare call `null` his 'billion-dollar mistake'?",
    answer: "Because allowing `null` to inhabit every reference type by default means any variable might silently be null at runtime, causing decades of `NullPointerException` crashes and security flaws."
  },
  {
    id: 127,
    topic: "Option / Maybe Type",
    question: "How does `Option<T>` (`Some(v) | None`) or strict `T | null` fix the null problem?",
    answer: "Normal types like `User` are guaranteed non-null by the compiler. Absence must be explicitly opted into (`Option<User>` / `User | null`), forcing callers to handle the missing case before accessing fields."
  },
  {
    id: 128,
    topic: "Parse, Don't Validate",
    question: "Explain Alexis King's principle 'Parse, Don't Validate' with a concrete example.",
    answer: "A validator `validatePort(n: number): void` checks `1 <= n <= 65535` and throws away the proof. A parser `parsePort(raw): Result<Port, Err>` returns a stricter `Port` type so every downstream function accepting `Port` knows the invariant already holds!"
  },
  {
    id: 129,
    topic: "Fail-Fast Boundary Validation",
    question: "Why should untrusted input be parsed and rejected as close to the system boundary as possible?",
    answer: "Failing fast at the HTTP/CLI/queue boundary returns clean 400 validation messages immediately, prevents corrupted state from reaching your database, and keeps internal domain code clean and free of redundant defensive checks."
  },
  {
    id: 130,
    topic: "Swallowing Errors",
    question: "Why is `try { return await db.get(id); } catch { return null; }` a severe production anti-pattern?",
    answer: "It silently swallows infrastructure failures (DB down, timeout, auth error) and disguises them as 'Record Not Found', causing destructive downstream decisions and hiding outages from monitoring."
  },
  {
    id: 131,
    topic: "Retryable vs Non-Retryable Errors",
    question: "Why must error types distinguish transient (retryable) failures from permanent (non-retryable) failures?",
    answer: "Retrying a transient network timeout or HTTP 503 with exponential backoff + jitter helps recover. Retrying a permanent HTTP 400 validation error or 401 unauthorized wastes resources and can trigger account lockouts or cascading load."
  },
  {
    id: 132,
    topic: "Error Context & Security",
    question: "What should you log internally on an error vs. return to an external API client?",
    answer: "Log structured internal details (correlation/request ID, error class, resource ID—NEVER secrets/passwords/tokens). Return a safe, actionable public error code and message to the client without leaking stack traces or SQL queries."
  },
  {
    id: 133,
    topic: "Invariants",
    question: "What is a software invariant, and where should critical data invariants be enforced?",
    answer: "An invariant is a condition that must ALWAYS remain true (e.g., `balance >= 0`, `startDate <= endDate`). Enforce critical invariants in BOTH domain types/code AND database constraints (`CHECK`, `UNIQUE`, `NOT NULL`, foreign keys)."
  },
  {
    id: 134,
    topic: "Accumulating vs Fail-Fast Validation",
    question: "When should a parser return ALL validation errors at once vs. stop at the first error?",
    answer: "For user-facing forms and API payloads, accumulate all field errors (`[{ field: 'email', ... }, { field: 'age', ... }]`) so the user can fix everything in one round-trip. For binary parsers or sequential I/O steps, fail fast on the first error."
  },
  {
    id: 135,
    topic: "Partial Failure & Atomicity",
    question: "What happens if an exception is thrown halfway through debiting Account A and crediting Account B?",
    answer: "Without an ACID database transaction (or rollback/compensating action), the system is left in a corrupted partial state where money vanished! Wrap multi-step state mutations in atomic transactions."
  },
  {
    id: 136,
    topic: "Sentinel Values Trap",
    question: "Why are magic sentinel return values like `-1`, `0`, or `\"\"` for errors inferior to `Option` / `Result`?",
    answer: "Because `-1` or `\"\"` has the exact same type as a valid number or string! If a caller forgets to check `if (idx === -1)`, `-1` silently flows into array arithmetic or database queries."
  },
  {
    id: 137,
    topic: "Resource Cleanup",
    question: "How do languages guarantee files, sockets, and DB locks are released even when an error occurs?",
    answer: "Via `try / finally` (JS/Java), `with` context managers (Python), `defer` (Go), `using` (C#/TS), or RAII deterministic destructors (`Drop` trait in Rust)."
  },
  {
    id: 138,
    topic: "Uncaught Promise Rejections",
    question: "What happens in modern Node.js if an `async` function throws inside an un-awaited Promise with no `.catch()` handler?",
    answer: "It triggers an `unhandledRejection` error, which by default terminates the Node.js process to prevent silent zombie state—always `await` or attach explicit error handling."
  },
  {
    id: 139,
    topic: "Design by Contract",
    question: "What are preconditions, postconditions, and class invariants in Design by Contract?",
    answer: "Preconditions are what a caller must guarantee before calling a function; postconditions are what the function guarantees upon returning; invariants are properties that remain true before and after every public operation."
  },
  {
    id: 140,
    topic: "Error Boundaries",
    question: "What is an error boundary in a backend server or React UI?",
    answer: "A top-level isolation layer that catches unexpected failures from a single request or UI widget, logs full telemetry, and renders a safe fallback response (HTTP 500 JSON / error card) without crashing the entire server or blanking the whole app."
  },

  // === STATE MACHINES, EVENT-DRIVEN MODELS & CONCURRENCY (141–160) ===
  {
    id: 141,
    topic: "Finite State Machines",
    question: "What three components define a Finite State Machine (FSM)?",
    answer: "1) A finite set of mutually exclusive States. 2) A finite set of Events/Inputs. 3) A deterministic Transition Table mapping `(currentState, event) -> nextState` (rejecting all unlisted transitions)."
  },
  {
    id: 142,
    topic: "Boolean Flag Explosion",
    question: "Why is modeling an order with `isPaid`, `isShipped`, `isCancelled`, and `isRefunded` booleans an anti-pattern?",
    answer: "4 booleans permit 16 combinations—including nonsensical ones like `isShipped && isCancelled`. A single explicit `status` enum + FSM transition guard makes illegal combinations impossible."
  },
  {
    id: 143,
    topic: "State-Specific Data",
    question: "How do you combine a Finite State Machine with Discriminated Unions?",
    answer: "Attach state-specific fields ONLY to the variant where they exist—for example, `trackingNumber` only exists on `{ state: 'SHIPPED', trackingNumber: string }`, never as a nullable field on `DRAFT`!"
  },
  {
    id: 144,
    topic: "Optimistic Concurrency on FSMs",
    question: "How do you prevent two concurrent HTTP requests from executing conflicting state transitions on the same order in SQL?",
    answer: "Use a conditional atomic update or optimistic version check: `UPDATE orders SET status='SHIPPED', version=version+1 WHERE id=$1 AND status='PAID' AND version=$2`. If 0 rows are updated, reject with HTTP 409 Conflict!"
  },
  {
    id: 145,
    topic: "Event-Driven Architecture",
    question: "What is the main architectural advantage of Publish-Subscribe (Pub/Sub) over direct synchronous service-to-service calls?",
    answer: "Temporal and structural decoupling: the producer emits a domain fact (`OrderPaid`) without knowing or waiting for every downstream consumer (email, analytics, warehouse), so an email outage never breaks checkout."
  },
  {
    id: 146,
    topic: "Idempotency",
    question: "What does 'idempotent' mean, and why is it mandatory for message queues and payment APIs?",
    answer: "An operation is idempotent if executing it multiple times with the same input/key produces the exact same outcome as executing it once. Because networks retry and queues deliver at-least-once, idempotency prevents double charges and duplicate shipments."
  },
  {
    id: 147,
    topic: "Transactional Outbox Pattern",
    question: "What happens if your service commits an order to PostgreSQL and then crashes 1 millisecond before publishing `OrderPaid` to Kafka?",
    answer: "You get a dual-write inconsistency: the DB says paid, but downstream services never hear about it! The Transactional Outbox pattern writes the event to an `outbox` table inside the SAME DB transaction, and a relay publishes it reliably."
  },
  {
    id: 148,
    topic: "Dead Letter Queue (DLQ)",
    question: "What is a Dead Letter Queue (DLQ) in event-driven systems?",
    answer: "A separate queue where poison-pill messages that fail processing after N retries are moved so they don't block healthy traffic forever, allowing engineers to inspect, fix, and replay them later."
  },
  {
    id: 149,
    topic: "Concurrency vs Parallelism",
    question: "What is the exact difference between concurrency and parallelism?",
    answer: "Concurrency is structuring a program to manage multiple overlapping tasks in progress (even on 1 CPU core via interleaving). Parallelism is literally executing multiple computations at the exact same instant across multiple CPU cores."
  },
  {
    id: 150,
    topic: "Async/Await & Event Loops",
    question: "Why does running a heavy 500ms synchronous CPU loop inside a Node.js HTTP handler stall ALL other connected users?",
    answer: "Because JavaScript runs application code on a single event-loop thread. While synchronous CPU code hogs that thread, the event loop cannot process any other pending I/O callbacks or HTTP requests. Offload heavy CPU work to worker threads/queues."
  },
  {
    id: 151,
    topic: "Async Waterfalls",
    question: "How do you fix an accidental `async/await` waterfall when fetching two independent resources (`user` and `orders`)?",
    answer: "Instead of awaiting them sequentially (`const u = await getUser(); const o = await getOrders();`), fire them concurrently with `const [u, o] = await Promise.all([getUser(), getOrders()])`."
  },
  {
    id: 152,
    topic: "Structured Concurrency",
    question: "What is Structured Concurrency (e.g., Go `errgroup`, Python `TaskGroup`, Swift task groups)?",
    answer: "A discipline ensuring child background tasks never outlive the lexical scope that spawned them—automatically cancelling sibling tasks and propagating errors cleanly so orphaned background tasks never leak."
  },
  {
    id: 153,
    topic: "Actor Model",
    question: "How does the Actor Model (Erlang/Elixir, Akka, Cloudflare Durable Objects) avoid mutex locks?",
    answer: "Each Actor encapsulates private mutable state and processes messages from its own mailbox strictly one at a time. Because no two actors share memory directly, there are no locks and no shared-memory data races."
  },
  {
    id: 154,
    topic: "CSP Channels",
    question: "Explain Go's motto: 'Don't communicate by sharing memory; share memory by communicating.'",
    answer: "In Communicating Sequential Processes (CSP), lightweight goroutines hand ownership of data values through typed channels instead of multiple threads concurrently locking and mutating the same shared memory."
  },
  {
    id: 155,
    topic: "Deadlocks",
    question: "How does a classic two-lock deadlock occur, and what is the simplest way to prevent it?",
    answer: "Thread 1 locks A then waits for B, while Thread 2 locks B then waits for A—both freeze forever. Prevent it by always acquiring locks in a globally consistent canonical order (e.g., lock lowest `accountId` first)."
  },
  {
    id: 156,
    topic: "Backpressure",
    question: "What is backpressure in streaming and concurrent pipelines?",
    answer: "A feedback mechanism allowing a slower consumer to signal a faster producer to slow down (e.g., bounded channels/queues) instead of buffering unbounded messages until the process crashes with Out-Of-Memory (OOM)."
  },
  {
    id: 157,
    topic: "Eventual Consistency",
    question: "Why are event-driven microservices typically 'eventually consistent' rather than immediately consistent?",
    answer: "Because downstream subscribers process events asynchronously milliseconds or seconds after the producer commits. UIs and APIs must account for brief replication lag (e.g., showing 'Processing...' or optimistic UI)."
  },
  {
    id: 158,
    topic: "Out-of-Order Events",
    question: "How should a consumer handle receiving `OrderShipped` before `OrderPaid` due to network reordering?",
    answer: "Include monotonic version/sequence numbers or timestamps on domain events, enforce valid FSM state transitions, and either buffer/re-queue premature events or ignore stale out-of-order updates."
  },
  {
    id: 159,
    topic: "Saga Pattern",
    question: "How does a Saga coordinate a multi-service workflow (Reserve Inventory -> Charge Card -> Ship) when you cannot use a single SQL transaction?",
    answer: "A Saga breaks the workflow into local transactions paired with compensating actions (e.g., if Charge Card fails, run `ReleaseInventory`) managed via an orchestrator state machine or event choreography."
  },
  {
    id: 160,
    topic: "Cancellation Propagation",
    question: "Why should long-running async operations accept a cancellation token (`AbortSignal` in JS, `context.Context` in Go)?",
    answer: "When a client disconnects or an outer timeout expires, propagating cancellation aborts downstream DB queries and HTTP calls immediately instead of wasting CPU and database connections on abandoned work."
  },

  // === STRUCTURED PROBLEM SOLVING, DECOMPOSITION & SPECIFICATION (161–180) ===
  {
    id: 161,
    topic: "Polya's Loop",
    question: "What are the 4 steps of Polya's problem-solving framework applied to software engineering?",
    answer: "1) Understand the problem (clarify goals, constraints, edge cases). 2) Devise a plan (decompose modules, contracts, invariants). 3) Carry out the plan (build and verify incrementally). 4) Look back (test boundaries, simplify, confirm it solves the real problem)."
  },
  {
    id: 162,
    topic: "Clarifying Ambiguity",
    question: "Before writing code for a vague ticket like 'Add search to orders', what five questions should an engineer ask?",
    answer: "1) Which fields are searchable (ID, email, SKU)? 2) Exact match vs prefix vs fuzzy? 3) Expected row count & latency SLA? 4) Authorization scope (only the caller's own orders)? 5) Pagination & sorting rules?"
  },
  {
    id: 163,
    topic: "Decomposition",
    question: "What makes a problem decomposition 'good' vs. 'bad'?",
    answer: "Good decomposition splits a system into cohesive sub-problems with narrow, explicit contracts that can be understood and tested independently. Bad decomposition splits arbitrarily along code size, forcing constant back-and-forth across tangled dependencies."
  },
  {
    id: 164,
    topic: "Specification Contracts",
    question: "What four elements belong in a lightweight pre-code specification for any non-trivial feature?",
    answer: "1) Exact Inputs & Types. 2) Exact Outputs (both success and every error variant). 3) Non-negotiable Invariants. 4) Edge cases, concurrency/retry behavior, and failure modes."
  },
  {
    id: 165,
    topic: "Edge-Case Checklist",
    question: "Name eight universal edge cases you should mentally test against every function or API you design.",
    answer: "Empty/null input, zero/negative numbers, max/huge input, duplicate requests/retries, concurrent race conditions, Unicode/emoji/RTL text, timezone/DST boundaries, and partial dependency timeouts."
  },
  {
    id: 166,
    topic: "Vertical Slices",
    question: "Why is building by vertical slices usually safer than building horizontal layers (all DB -> all API -> all UI)?",
    answer: "Each vertical slice delivers a working, testable end-to-end capability early, exposing integration, schema, and UX misunderstandings on Day 1 instead of Week 4."
  },
  {
    id: 167,
    topic: "Tracer Bullets",
    question: "What is the 'Tracer Bullet' (or Walking Skeleton) approach from The Pragmatic Programmer?",
    answer: "Build the thinnest complete path from UI/CLI through domain logic to persistence and tests first—not as throwaway code, but as real production scaffolding that proves end-to-end integration before fleshing out full features."
  },
  {
    id: 168,
    topic: "Prototype vs Tracer Bullet",
    question: "How does a throwaway Prototype differ from a Tracer Bullet?",
    answer: "A prototype is a quick, disposable experiment built solely to answer one risky question (and then deleted). A tracer bullet is clean, tested skeleton production code that you keep and expand."
  },
  {
    id: 169,
    topic: "Simplifying Assumptions",
    question: "How do simplifying assumptions help you solve a complex engineering problem without getting stuck?",
    answer: "Solve a smaller, concrete version first (e.g., 1 currency, single-node in-memory store, synchronous flow) to verify your core algorithm and contracts, then relax one assumption at a time (multi-currency, distributed locks, async retries)."
  },
  {
    id: 170,
    topic: "Rubber Duck Debugging",
    question: "Why does explaining a bug or design out loud step-by-step (rubber ducking / writing a short design doc) uncover flaws so reliably?",
    answer: "Forcing tacit mental assumptions into explicit plain English immediately exposes hidden leaps of logic, missing invariants, and unverified beliefs."
  },
  {
    id: 171,
    topic: "Scientific Debugging",
    question: "Outline the disciplined scientific method for debugging a mysterious production bug.",
    answer: "1) Reproduce reliably with a minimal test case. 2) Observe actual evidence (logs/metrics/traces). 3) Form a falsifiable hypothesis. 4) Test the hypothesis with a targeted experiment (bisect/inspect). 5) Fix the root cause (not just the symptom) and add a regression test."
  },
  {
    id: 172,
    topic: "Binary Search Debugging",
    question: "How does `git bisect` apply binary search to problem solving?",
    answer: "Given a known-good older commit and a broken HEAD across 1,000 commits, `git bisect` finds the exact commit that introduced the regression in at most ~10 steps (`log2(1000)`)."
  },
  {
    id: 173,
    topic: "Non-Goals",
    question: "Why do senior engineers explicitly write a 'Non-Goals' section in design documents?",
    answer: "Stating what you are intentionally NOT building prevents scope creep, aligns stakeholders, and stops engineers from over-engineering speculative abstractions."
  },
  {
    id: 174,
    topic: "Bottom-Up Verification",
    question: "Why should you verify core domain logic from the terminal before building polished UI around it?",
    answer: "Terminal tests exercise normal, invalid, and boundary cases in milliseconds. Building UI on top of unverified domain logic mixes presentation bugs with logic bugs and makes diagnosis 10x slower."
  },
  {
    id: 175,
    topic: "Working Backwards",
    question: "What does 'designing from the caller / consumer backwards' mean?",
    answer: "Write a small example of how you WISH callers would invoke your API or function first—this naturally reveals awkward signatures, leaky internals, and missing error cases before you write implementation code."
  },
  {
    id: 176,
    topic: "Back-of-the-Envelope Estimation",
    question: "Why do engineers do quick capacity math (QPS, payload bytes, storage per year) during specification?",
    answer: "A 2-minute calculation immediately tells you whether a simple SQLite/PostgreSQL table handles the workload effortlessly (10 QPS) or whether you need partitioning, caching, or binary formats (100,000 QPS)."
  },
  {
    id: 177,
    topic: "Explicit Trade-Offs",
    question: "Why is 'there is no free lunch in architecture' a core problem-solving mindset?",
    answer: "Every design choice trades one property for another—consistency vs availability, readability vs raw throughput, flexibility vs simplicity. Great engineers name the trade-off explicitly in an ADR (Architecture Decision Record)."
  },
  {
    id: 178,
    topic: "Separating Spec From Implementation",
    question: "Why should you separate 'WHAT the system must guarantee' from 'HOW it stores or computes it'?",
    answer: "Because requirements/invariants change slowly while implementation tools (caches, SQL queries, libraries) evolve frequently. Clean boundaries let you swap the implementation without breaking callers."
  },
  {
    id: 179,
    topic: "Minimal Reproducible Example",
    question: "Why is reducing a failing bug to a 15-line Minimal Reproducible Example (MRE) one of the highest-leverage engineering skills?",
    answer: "Stripping away unrelated frameworks, network layers, and UI state isolates the exact interacting components—often revealing the fix before you even finish writing the MRE."
  },
  {
    id: 180,
    topic: "Post-Incident Learning",
    question: "After fixing a production bug, what two follow-ups turn a one-off fix into permanent engineering leverage?",
    answer: "1) Add an automated regression test that fails without the fix and passes with it. 2) Ask how to make that entire class of bug impossible structurally (via types, linters, DB constraints, or FSM guards)."
  },

  // === CLEAN CODE, COHESION, COUPLING & MAINTAINABILITY (181–200) ===
  {
    id: 181,
    topic: "Cohesion vs Coupling",
    question: "Define High Cohesion and Low Coupling in plain English.",
    answer: "High Cohesion means everything inside a module works closely together toward one clear purpose. Low Coupling means modules depend on each other only through small, stable interfaces so changing one rarely breaks others."
  },
  {
    id: 182,
    topic: "Connascence / Hidden Coupling",
    question: "Give an example of hidden (implicit) coupling that breaks systems unexpectedly.",
    answer: "Two separate services silently relying on the same undocumented magic string, positional CSV column index, or shared database table schema—changing one breaks the other with no compiler warning."
  },
  {
    id: 183,
    topic: "Single Responsibility Principle (SRP)",
    question: "What does SRP actually mean—and how do developers commonly misapply it?",
    answer: "SRP means a module should have one cohesive reason to change (e.g., tax rules vs HTML rendering). Misapplying it means over-shredding a clear 30-line function into 10 tiny indirection files that are harder to read."
  },
  {
    id: 184,
    topic: "Open/Closed Principle (OCP)",
    question: "How does OCP look in clean, everyday code?",
    answer: "Passing a strategy function or polymorphic interface (e.g., `DiscountPolicy` or `ShippingCarrier`) so adding a new carrier means adding a new small module instead of editing a 300-line central switch statement."
  },
  {
    id: 185,
    topic: "Liskov Substitution Principle (LSP)",
    question: "Explain the classic `Square extends Rectangle` LSP violation.",
    answer: "Callers of `Rectangle` expect `setWidth(5); setHeight(4)` to yield area `20`. If `Square` overrides `setHeight(4)` to also force `width = 4` (area `16`), substituting a `Square` silently breaks callers' expectations!"
  },
  {
    id: 186,
    topic: "Interface Segregation Principle (ISP)",
    question: "Why is accepting `{ log(msg) }` better than accepting the entire 40-method `ApplicationContainer` object?",
    answer: "Small, role-specific interfaces shrink coupling, document exact dependencies clearly, and let unit tests pass a 1-line stub instead of mocking 40 unrelated services."
  },
  {
    id: 187,
    topic: "Dependency Inversion Principle (DIP)",
    question: "How does Dependency Injection (DIP) make business logic dramatically easier to test?",
    answer: "By passing external collaborators (clock, email sender, payment gateway, repository) into your domain module via interfaces/parameters instead of hardcoding `new StripeClient()` or `Date.now()` inside it."
  },
  {
    id: 188,
    topic: "DRY Principle Nuance",
    question: "What is the difference between duplicating 'knowledge' vs. duplicating two code snippets that currently look similar?",
    answer: "Duplicating a single business rule (like tax rate calculation) violates DRY because changing it requires hunting multiple files. Two unrelated forms that happen to share 5 lines of JSX today will diverge tomorrow—forcing them together creates bad coupling."
  },
  {
    id: 189,
    topic: "Rule of Three / WET / AHA",
    question: "Explain Sandi Metz's Rule of Three ('duplication is far cheaper than the wrong abstraction').",
    answer: "Write code directly the first time, tolerate similar code the second time (WET: Write Everything Twice), and extract a shared abstraction on the third real use case—once you actually see what stays constant vs. what varies."
  },
  {
    id: 190,
    topic: "Fixing a Wrong Abstraction",
    question: "When an existing shared helper has accumulated 6 boolean flags (`isAdmin, skipTax, isCsv, ...`), what is the fastest way to clean it up?",
    answer: "Inline the abstraction back into each caller, delete the unused branches in each copy, and let each caller stand clearly on its own—breaking the sunken-cost trap!"
  },
  {
    id: 191,
    topic: "YAGNI",
    question: "What does YAGNI ('You Aren't Gonna Need It') protect a codebase from?",
    answer: "Speculative complexity—building elaborate plugin engines, generic multi-DB layers, or unused config flags for hypothetical future requirements that never arrive, while slowing down every real change today."
  },
  {
    id: 192,
    topic: "KISS Principle",
    question: "Why does 'boring, obvious code' beat 'clever one-liners' in professional teams?",
    answer: "Code is read, debugged, and modified 10x more than it is written—often at 2:00 AM during an outage. Clear, predictable code minimizes cognitive load and defects."
  },
  {
    id: 193,
    topic: "Separation of Concerns",
    question: "Why should business rules (pricing, authorization, state machines) stay completely outside React UI components?",
    answer: "Mixing domain logic into UI components ties tests to a browser DOM, causes duplicate rules across web/mobile/API, and makes logic impossible to reuse or audit cleanly."
  },
  {
    id: 194,
    topic: "Guard Clauses",
    question: "How do guard clauses (early returns) improve code readability?",
    answer: "They handle error and edge conditions immediately at the top of a function and return early, flattening deep pyramid-of-doom `if/else` nesting so the happy path reads cleanly down the left margin."
  },
  {
    id: 195,
    topic: "Meaningful Naming & Comments",
    question: "What is the difference between a useless comment and a high-value comment?",
    answer: "Useless comments restate WHAT obvious code does (`// increment i by 1`). High-value comments explain WHY a non-obvious constraint, workaround, invariant, or RFC requirement exists."
  },
  {
    id: 196,
    topic: "Law of Demeter",
    question: "What does the Law of Demeter ('Don't talk to strangers') warn against?",
    answer: "Long train-wreck chains like `order.getCustomer().getWallet().getDefaultCard().charge(500)`—they tightly couple the caller to 4 internal object shapes. Prefer asking the immediate collaborator (`order.chargeDefaultPayment(500)`)."
  },
  {
    id: 197,
    topic: "Safe Refactoring",
    question: "What is the strict definition of refactoring, and why shouldn't you mix a big refactor with a feature change in the same commit?",
    answer: "Refactoring improves internal structure WITHOUT changing observable external behavior. Keeping refactor commits separate from feature commits makes code reviews clear and lets automated tests prove the refactor broke nothing."
  },
  {
    id: 198,
    topic: "Characterization Tests",
    question: "How do you safely refactor legacy code that currently has zero unit tests?",
    answer: "First write characterization tests that capture the legacy code's existing inputs and outputs as a safety net, verify they pass, refactor in small green steps, and only then add new behavior."
  },
  {
    id: 199,
    topic: "Code Smell: Primitive Obsession",
    question: "What is 'Primitive Obsession', and how do you fix it?",
    answer: "Using raw `string`, `number`, or `boolean` everywhere for rich domain concepts (email, money, duration, user ID). Fix it by introducing small focused value objects or branded types that enforce their own invariants."
  },
  {
    id: 200,
    topic: "Deleteability",
    question: "Why do senior engineers say 'Good architecture is easy to delete'?",
    answer: "Because when features are cohesive, decoupled, and have narrow boundaries, retiring or replacing an outdated feature takes minutes instead of untangling a web of global side effects across 50 files."
  }
];

module.exports = programmingModelsAdvanced;
