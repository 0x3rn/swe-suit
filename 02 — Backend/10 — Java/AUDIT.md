# Audit — 10 Java

Audit date: 2026-12-18 (module rewrite); documentation checks and final validation completed 2026-12-22
Auditor: agent-led documentation rebuild; no independent human review
Scope: the twelve core lessons, `index.html`, `README.md`, `AUDIT.md` and `PROJECT.md` in this module directory
Standard: `_PLATFORM/CONTENT_STANDARD.md`
Out of scope: `_PLATFORM`, `_PLATFORM/scripts/build-content-index.mjs`, the platform application build and tests, `02 — Practice & Challenges`, `03 — Interview Prep`, `01 — Core Lessons/java-styles.css`

This audit records what was changed, which claims were checked against specifications and official documentation, what
was verified by execution, and what remains unverified. It does not claim complete coverage of the Java language or
ecosystem.

## 1. Files reviewed and changed

| File | State | Notes |
| --- | --- | --- |
| `index.html` | Rewritten | Head metadata and inline style preserved; top bar, hero, stats row, lesson grid, lesson links, arcade links and interview links preserved in location and shape. Added purpose, prerequisites, learning outcomes, lesson table, supporting assets, coverage notes, out of scope and document links. Lesson links remain URL-encoded. |
| `01 — Core Lessons/1. whatIsModernJavaJvmBytecodeAndReleaseMap.html` | Rewritten | Prose, headings, tables, code comments and final state of the demonstration copy. Top bar, footer, navigation, demonstration markup, element identifiers and script logic preserved. |
| `01 — Core Lessons/2. typesPrimitivesWrappersStringsAndModernSyntax.html` | Rewritten | As lesson 1. |
| `01 — Core Lessons/3. recordsSealedClassesPatternMatchingAndFlexibleConstructors.html` | Rewritten | As lesson 1; builder preserved top bar, lab panel, script element and footer verbatim. |
| `01 — Core Lessons/4. collectionsSequencedCollectionsGenericsAndImmutability.html` | Rewritten | As lesson 3. |
| `01 — Core Lessons/5. lambdasStreamsOptionalAndStreamGatherers.html` | Rewritten | As lesson 3. |
| `01 — Core Lessons/6. exceptionsTryWithResourcesNullSafetyAndDesignContracts.html` | Rewritten | As lesson 3. |
| `01 — Core Lessons/7. jvmMemoryModelGarbageCollectionG1ZgcAndCompactHeaders.html` | Rewritten | As lesson 3. |
| `01 — Core Lessons/8. concurrencyVirtualThreadsJep491ScopedValuesAndStructured.html` | Rewritten | As lesson 3. |
| `01 — Core Lessons/9. ioNio2HttpClientHttp3AndJsonSerialization.html` | Rewritten | As lesson 3. |
| `01 — Core Lessons/10. databasesJdbcPreparedStatementsHikariCpAndTransactions.html` | Rewritten | As lesson 3. |
| `01 — Core Lessons/11. buildToolsMavenGradleModulesJunit5AndTesting.html` | Rewritten | As lesson 3. |
| `01 — Core Lessons/12. securityCryptoKdfJfrObservabilityAndProjectLeydenOps.html` | Rewritten | As lesson 3. |
| `README.md` | Rewritten | Contents, usage, documentation checked with versions and URLs, coverage matrix, gaps with decisions, verification performed, what was not verified. |
| `AUDIT.md` | Rewritten | This file. |
| `PROJECT.md` | Added | One practice brief and one capstone brief with context, functional requirements, constraints, observable acceptance criteria and supporting lessons per criterion. |
| `01 — Core Lessons/java-styles.css` | Unchanged | Visual design preserved. |
| `02 — Practice & Challenges/interactive-java-challenges.html` | Unchanged | Existing supporting material; not rewritten or audited for claims. |
| `03 — Interview Prep/1. JavaBasic.js` | Unchanged | Existing supporting material; not rewritten or audited for claims. |
| `03 — Interview Prep/2. JavaAdvanced.js` | Unchanged | Existing supporting material; not rewritten or audited for claims. |

No write operation was issued outside the module directory. Temporary build and verification scripts were created
only under `C:\Users\ernes\AppData\Local\Temp\opencode` and were removed after the checks.

## 2. Claims checked and corrected

The table records the main corrections. A correction means the previous text was inaccurate, imprecise, unsupported or
contradicted the cited source, not merely reworded. Lesson text was rebuilt from the documentation; the old claims below
are taken from the previous lesson files in version control.

| Lesson | Verified area | Previous claim and correction |
| --- | --- | --- |
| 1 | JVM, releases, Leyden, virtual threads | Previous: "Since Java 11+, Oracle and OpenJDK vendors stopped shipping a standalone JRE." Corrected: the JDK includes the runtime and development tools, while JRE distributions still exist from vendors such as Eclipse Temurin; a runtime image can also be built with `jlink`. Previous: Project Leyden uses `-XX:AOTMode=record` / `-XX:AOTMode=on` and "AOT method profiling". Corrected: JDK 24 introduced two-step ahead-of-time class loading and linking (JEP 483); JDK 25 added the single-step `-XX:AOTCacheOutput=app.aot` training flag and `-XX:AOTCache=app.aot` runtime flag (JEP 514); the lesson no longer claims AOT method profiling. Previous: JEP 491 "eliminates" virtual-thread pinning. Corrected: JEP 491 removes pinning for blocking inside `synchronized`, while native or JNI frames and some JDK-internal operations can still pin a carrier. Previous: compact object headers give "10–20% smaller heap" as a general figure. Corrected: JEP 534 enables compact headers by default in JDK 27; JEP-reported SPECjbb2015 measurements (22% less heap, about 8% less CPU, about 15% fewer GC collections) are labelled as JEP-reported results, not guarantees. |
| 2 | Wrappers, strings, decimals, time | Previous script copy: `==` on `Integer` is "ONLY true by accident" inside the cache. Corrected: the Java Language Specification requires boxing to reuse instances for values in `-128..127` (and this range is minimum; upper bound can be configured), so the equality is specified behaviour for those values and unreliable outside them. Previous script labels described floating-point results as "BINARY DRIFT" and BigDecimal as "EXACT"; corrected to state binary rounding difference and exact decimal arithmetic. Text now states that `BigDecimal` has no single fixed rounding rule unless a `RoundingMode` is supplied, and `equals` includes scale. |
| 3 | Records, sealed types, patterns, constructors | Previous script copy: "WHY THIS IS GOLD" and a fraud-audit instruction. Corrected to neutral descriptions and compile-time exhaustiveness statements. Prose and tables now state that record equality is shallow, records are not deep-immutable, and flexible constructor bodies (JEP 513, final in Java 25) allow statements and field initialisation before an explicit `super(...)` or `this(...)` call while still prohibiting access to `this` and instance members before that call. |
| 4 | Collections, generics, equality | Previous script copy: unmodifiable factory collections have "Null-safe fail-fast and zero defensive-copy cost." Corrected: `List.of`, `Set.of` and `Map.of` are unmodifiable and reject null elements or keys; `List.copyOf` and `Map.copyOf` copy mutable inputs, while collections of mutable elements remain shallow, so defensive copying is still required for mutable contents. Previous copy said `ArrayDeque` is "faster & lower memory than LinkedList" as an absolute; corrected to "generally faster and lower memory for stack and queue use" and notes the recommended deque interface. Previous prose called `ConcurrentHashMap` reads "lock-free O(1)"; corrected to describe it as a concurrent map with lock-free reads for many operations and per-bin synchronization for writes, not a general lock-free guarantee. Added the `equals`/`hashCode` contract, mutable-key failure, tree-bin thresholds (8 entries and table capacity 64) and sequenced collection behaviour. |
| 5 | Streams, Optional, gatherers | Previous prose presented `Optional` avoidance as an absolute style rule and described stream laziness loosely. Corrected: `Optional` is specified primarily as a method return type for a possibly absent result; it is not recommended for fields, parameters or collection elements, and `orElse` evaluates its argument eagerly while `orElseGet` is lazy. Streams are single-use and lazy; a stream without a terminal operation performs no work. Gatherers (JEP 485, final in Java 24) are described with the API documentation's behaviour: `windowFixed` allows a shorter final window, `windowSliding` can emit a large window for a short stream, and `mapConcurrent` executes the mapper concurrently with virtual threads up to the limit and preserves encounter order. |
| 6 | Exceptions and contracts | Previous script copy mapped insufficient funds to "422 Unprocessable Entity" and claimed catching `OutOfMemoryError` leaves a "zombie state". Corrected: 422 was renamed "Unprocessable Content" in RFC 9110 and is a client-error example rather than a required mapping; an out-of-memory error can leave the JVM in an inconsistent state, so the process should exit with `-XX:+ExitOnOutOfMemoryError`, with heap dumps for diagnosis. Previous text said exceptions are simply "expensive to construct"; corrected to note that expected business failures can be modelled as sealed result types to make handling explicit, without presenting exception construction cost as a universal performance claim. Added suppressed exceptions and reverse close order, interruption restoration and the checked/unchecked hierarchy. |
| 7 | JVM memory, GC, compact headers | Previous: ZGC has "sub-millisecond (0.2 ms) pauses regardless of heap size (even 1 TB heaps)" and uses "~10–15% extra CPU/RAM headroom"; G1 has a "predictable ~10–200 ms target". Corrected: pause times are workload-, heap- and configuration-dependent; G1's `MaxGCPauseMillis` is a target, not a guarantee, and ZGC is described as a low-pause collector with pauses that must be measured. Previous: JEP 534 gives "10–22% smaller heap usage, ~8% less CPU time, ~15% fewer GC cycles for free". Corrected: those are JEP-reported SPECjbb2015 benchmark figures for the JEP, not universal savings; compact object headers become default in JDK 27 (opt-in via `-XX:+UseCompactObjectHeaders` in JDK 25, JEP 519) and can be disabled with `-XX:-UseCompactObjectHeaders`. Previous: virtual-thread stacks "start at only a few hundred bytes"; corrected to state that virtual-thread stack frames are stored on the heap and grow as needed, without a fixed starting size. Previous: generational claim "95%+ die instantly"; corrected to the weak generational hypothesis without invented percentages. Added that garbage collection is not deterministic and that `finalize` is deprecated (JEP 421) and is not a cleanup hook. |
| 8 | Concurrency, virtual threads, scoped values | Previous: virtual threads are "completely free of synchronized pinning" and "only native JNI calls still pin". Corrected: JEP 491 (JDK 24 and later) removes pinning for blocking inside `synchronized`; native calls, class loading and some JDK-internal operations can still pin a carrier, and `jdk.VirtualThreadPinned` events record remaining cases. Previous: sibling task cancellation in structured concurrency is automatic in all cases. Corrected: structured concurrency remains a preview API in JDK 27 (JEP 533, seventh preview), requires `--enable-preview`, and joiner policies determine failure handling. Previous: `ThreadLocal` with "1 million Virtual Threads causes huge memory overhead" and scoped values give "zero-copy sharing". Corrected: scoped values (JEP 506, final in Java 25) are immutable bindings for a bounded scope, inherited by child threads created inside the scope, and remove the pooled-thread leak caused by a missed `ThreadLocal.remove()`. Previous script copy said "zero synchronized pinning" and "UNMOUNTS CLEANLY"; corrected to the JEP 491 scope with native pinning caveat. Added the Java Memory Model happens-before rules, that `volatile` does not make `count++` atomic, unbounded pool risks and interruption handling. |
| 9 | Files, HTTP client, JSON | Previous: "UTF-8 has been Java's default charset everywhere since Java 18 (JEP 400)". Corrected: JEP 400 made UTF-8 the default charset for standard file, console and stream APIs that previously used the platform default; code should still pass `StandardCharsets.UTF_8` explicitly, and some APIs or data formats specify another charset. Previous script copy: the path check output "BLOCKED" with an exclamation mark and a `SecurityException` claim; corrected to state that the lexical check rejects the path, and the prose explains that `normalize()` plus `startsWith(base)` does not resolve symbolic links, so `toRealPath()` is required for existing targets. Previous: HTTP/3 provides "zero TCP head-of-line blocking, faster 0-RTT/1-RTT handshakes, and connection migration". Corrected: HTTP/3 runs over QUIC on UDP and removes TCP-level head-of-line blocking between streams; the lesson describes the JDK 26 opt-in (`HttpClient.Version.HTTP_3`, JEP 517), which prefers HTTP/3 and transparently downgrades to HTTP/2 or HTTP/1.1, while the default remains HTTP/2, and notes that UDP must be permitted on the network path. Previous script copy called `Redirect.NEVER` "SSRF-safe"; corrected to state it is the safer default but not complete server-side request forgery protection, and redirects need allowlist validation. Added Jackson default-typing and `ObjectInputStream` risks. |
| 10 | JDBC, transactions, HikariCP | Previous: batching in chunks of 500–1,000 "cuts latency by 20–50x" and inserting 10,000 rows "incurs 10,000 network round trips". Corrected: batching reduces round trips for bulk statements, the actual reduction depends on driver, database and batch size, and no multiplier is claimed. Previous script copy: "HikariCP Formula Baseline" and "Safe DB Connection Budget (80%)"; corrected to "Pool Sizing Heuristic" and "Assumed DB Budget (80%)" with explanatory text that `(cores * 2) + effective_spindle_count` is a documented starting heuristic, not a law, and must be multiplied across application instances when checking database limits. Previous: formula presentation without clarifying that the result is total connections across instances; corrected. Added explicit rollback with suppressed rollback failures, `setAutoCommit(false)`, deadlock SQLSTATE `40P01` and serialization failure `40001` retries with idempotency, JDBC 4.2 `OffsetDateTime` mappings, the warning against resetting `setAutoCommit(true)` in `finally`, and the distinction between JDBC, JPA/ORM and jOOQ. Previous script copy had exclamation marks in the high pod count and healthy direct pooling messages; both were replaced with neutral advisory text. |
| 11 | Build tools, JPMS, testing | Previous: BOMs "eliminating transitive version clashes (NoSuchMethodError)"; corrected: a bill of materials aligns versions of a curated library family, but conflicts still require graph inspection and convergence checks because other dependencies can override or diverge from the BOM. Previous: Maven "Good" versus Gradle "Fastest" on large monorepos; removed as an unsourced speed comparison. Previous: JEP 500 "prevents JIT optimizations"; corrected to state what JEP 500 specifies: deep reflection that mutates final fields warns in JDK 26 under `--illegal-final-field-mutation=warn` (default), with `allow`, `debug` and `deny` modes and an intended future default of `deny`. Previous script copy gave invented runtimes ("< 5 ms", "~1-2s container startup", "~15 ms", "~30-80 ms", "~50-200 ms") and "Launch 50-100 tasks"; corrected to say runtimes depend on hardware, image, host and test data and to describe latch/barrier tests without fixed counts. Added wrapper, version catalog, dependency locking limits (not bit-for-bit reproducibility), JPMS directives, Testcontainers and H2 limitations, and Mockito/JEP 451 agent guidance. |
| 12 | Security, JFR, Leyden, containers | Previous: JFR has "zero-overhead" or "1% CPU overhead" and can run continuously in production. Corrected: JFR is built into HotSpot, and recording overhead depends on enabled events and must be measured; no fixed percentage is claimed. Previous: JEP 536 "scrubs PII, secrets, or environment tokens automatically before recordings leave the server". Corrected: JEP 536 (JDK 27) redacts command-line arguments and initial environment variable and system property values before a recording leaves the process; custom application events that record secrets or personal data are not scrubbed automatically. Previous: JEP 527 makes HTTPS "quantum-resistant" in JSSE. Corrected: JEP 527 enables three post-quantum hybrid key exchange groups for TLS 1.3 in `javax.net.ssl`, preferring `X25519MLKEM768` by default with fallback for non-supporting peers; it does not make authentication, symmetric ciphers or application secrets quantum-safe. Previous: Argon2id or bcrypt as a short rule; corrected to OWASP Password Storage Cheat Sheet guidance (Argon2id first, PBKDF2-HMAC-SHA256/SHA-512 fallback, unique salt, calibrated cost) and notes that HKDF is not a password hash function. Previous script copy: "100% JVM compatibility", "~20-50 ms cold start, tiny RSS", "sub-ms pauses", "zero synchronized pinning" and "SSRF-safe" removed or scoped as described above. Added the KDF API example, password storage guidance and container deployment flags; removed the unverified CRaC checkpoint/restore suggestion from the deployment script and the single-step AOT flags from JEP 514 are used. |

The inline scripts in lessons 3 to 12 were preserved in structure, element identifiers, event wiring and calculation
logic. Their output strings were edited in place where they contained the unsupported figures, exclamation marks or
claims listed above. Lesson 1 and lesson 2 scripts were edited the same way. No script logic was replaced.

## 3. Verification performed

### 3.1 Platform validator

Command, run from the project root on 2026-12-22 after the final edits:

```text
node apply-lessons.mjs --track backend --module "10 — Java" --no-build --no-report
```

Result: `PASS 02 — Backend / 10 — Java — 12 lesson(s), 0 error(s), 0 warning(s)`.

### 3.2 Structural check

A temporary Node.js script parsed all twelve lessons and `index.html`. It checked:

- title format `Lesson NN — ...`, UTF-8 meta tag, `lang="en"`, unchanged style sheet link;
- exactly one `<h1>` per lesson and a `Scope:` paragraph immediately after it;
- numbered `<h2>` headings with no gaps and no unnumbered `<h2>` headings; each lesson has a `Failure modes and edge
  cases` section, a `References` section and a `Review questions` section;
- `<ol>` review questions with 5 to 8 items: all twelve lessons have 8 items;
- reference links: 8 to 16 per lesson, each absolute `https`, with `target="_blank"` and `rel="noopener noreferrer"`
  (counts by lesson: 13, 13, 10, 10, 8, 8, 11, 11, 10, 11, 14, 16);
- no duplicate element identifiers and every `getElementById` target used by a script exists in the same document;
- every inline script extracted and syntax-checked with `node --check`: 12 of 12 parse;
- every local `href` and `src` resolves to an existing file, including the URL-encoded links in `index.html`;
- top-bar previous and next links form the expected chain from lesson 1 to lesson 12, and footers mirror the chain;
- `index.html` links all twelve lessons (grid and table), the practice arcade, both interview banks, `README.md`,
  `AUDIT.md` and `PROJECT.md`, and contains the required overview headings.

Result: 0 failures.

### 3.3 Prohibited-language check

Visible prose was extracted by stripping `<script>`, `<style>`, `<pre>` and `<code>` content and tags, then scanned for
exclamation marks, the contraction "let us", marketing adjectives from the standard and complete-coverage claims. The
platform validator additionally strips markup before its checks. Inline script strings were inspected separately after
the script copy edits.

Result: 0 findings in lesson prose and `index.html`. Script copy was corrected in lessons 1, 2, 3, 4, 6, 7, 8, 9, 10,
11 and 12; the remaining exclamation-mark characters in lesson 5 are JavaScript negation operators, not prose.

### 3.4 Reference URL status

The 125 unique `https` URLs in the lesson references were requested with a Node.js `fetch` (redirects followed,
30-second timeout, browser user agent). Result: 125 of 125 returned HTTP `200`. This checks HTTP status only, not page
content, and links can change after 2026-12-22.

### 3.5 Documentation and index checks

- `index.html` contains the required sections: purpose, prerequisites, learning outcomes, lesson table, practice and
  supporting assets, coverage notes versus the official documentation, out of scope, and document links.
- `README.md` lists the documentation checked with versions, URLs and dates, a coverage matrix, gaps with decisions,
  verification performed and what was not verified.
- `PROJECT.md` contains one practice brief and one capstone brief; every brief has context, functional requirements,
  constraints, observable acceptance criteria and a supporting-lessons mapping.
- No file in the module claims complete coverage of Java or of the module's out-of-scope topics.

### 3.6 Supporting material counts

Counted from the unchanged files: the practice arcade is one HTML file; `1. JavaBasic.js` and `2. JavaAdvanced.js`
are the two existing interview banks. They were not modified or audited for claims in this pass.

## 4. Commands used

The checks used commands equivalent to the following. The temporary scripts were removed after the runs, so these are
descriptions rather than preserved harnesses.

```text
node apply-lessons.mjs --track backend --module "10 — Java" --no-build --no-report
node --check <extracted inline script>
node verify.mjs        (temporary: structure, identifiers, local links, script syntax, URL status)
curl.exe -sS -L --max-time 30 https://docs.oracle.com/en/java/javase/27/docs/api/...
```

## 5. Not verified

The following are explicitly unverified. They should not be inferred from the checks above.

| Item | Why it is unverified | What would verify it |
| --- | --- | --- |
| Compilation and execution of the Java code examples | No JDK 25, 26 or 27 was used to compile or run the examples in this session; the examples and commands were reviewed against the Java SE 27 API documentation, JLS, JVMS and JEP text. | Compile and run each example on JDK 25, 26 and 27 as appropriate; run the SQL examples against PostgreSQL; run Maven/Gradle commands with network access. |
| Rendering and browser interaction | No browser driver or installed browser automation was available. Inline scripts were syntax-checked and their element identifiers verified from the files; the demonstration logic was not executed. | Open every lesson and `index.html` in Chromium, Firefox and WebKit; exercise each demonstration and check layout, focus states, responsive table overflow and navigation. |
| Behaviour of inline demonstrations | Script logic was preserved and checked only statically; no DOM harness was run for this module. | Execute each script in a DOM harness or browser and assert initial and updated output for representative inputs. |
| Content of external reference pages at audit time | Only HTTP status was checked, not the current text of each linked page. | Re-read the cited sections; official documentation and third-party sites change over time. |
| Exact JFR redaction output in a live JVM | JEP 536 was checked from its JEP text, not by printing a recording from a running JDK 27 application. | Start a JDK 27 application with JFR, export a recording and inspect the redacted events with `jfr print`. |
| Preview structured concurrency API stability | JEP 533 is a preview in JDK 27; the API may change in a later release and was not compiled here. | Compile and run the example with `--enable-preview` on JDK 27 and re-check against the current API documentation. |
| Validity under the W3C / Nu HTML checker | The structural script checks tags, identifiers and local links, not every HTML conformance rule. | Run the Nu HTML Checker against all HTML files. |
| Claims in the practice arcade and interview banks | These files were deliberately left untouched. They retain the earlier voice and some simplifications. | A separate documentation-standard pass over those files. |
| Platform content index and application rendering | `build-content-index.mjs` and the platform build/tests were excluded by the task. | Run the platform index build and verification after the module is accepted, and confirm lesson discovery and titles. |
| Independent human review | A single agent performed the rewrite and the checks. | A second reviewer should read each lesson against the standard and the cited specifications. |

## 6. Known limitations and decisions

- **Practice and interview assets are not standards-compliant.** They are retained as supporting material; the
  index and README state this explicitly. No claim is made that they follow the documentation standard.
- **No runnable capstone or starter code.** The module has no `04 — Runnable Capstone` directory. `PROJECT.md`
  provides two briefs with observable acceptance criteria, but no starter files or test harness.
- **Demonstrations are models.** The JVM release explorer, integer-money trap simulator, pattern-match simulator,
  collection advisor, gatherer pipeline, failure advisor, container/GC sizer, thread-capacity model, path/client
  checker, pool sizer, testing advisor and deployment planner apply arithmetic or checklists to reader-supplied
  values. They do not measure a JVM, database, network or container. Where legacy script copy implied benchmark
  precision, it was replaced with illustrative language.
- **Version facts are dated.** Release status and JEP content were checked on 2026-12-22. JDK 27 is the current
  feature release and JDK 25 the current long-term support release on that date; preview features may change.
- **Coverage is scoped.** The module teaches the Java language, standard library and runtime concerns needed by a
  backend service; frameworks, user interfaces, JVM implementation and administration are out of scope as listed in
  `README.md` and `index.html`.
- **Script copy edits.** Some inline scripts contained unsupported benchmark figures or promotional strings in
  output messages. Those strings were reworded in place while preserving element identifiers and logic. The
  demonstrations remain simplified models, not evidence about a deployment.

## 7. Sign-off

The twelve lessons, `index.html`, `README.md`, `AUDIT.md` and `PROJECT.md` meet the structural and voice requirements
of the content standard as measured by the checks in sections 3.1 to 3.5. All reference URLs returned HTTP 200 on the
audit date. The items in section 5 remain unverified, and the supporting assets in section 6 were not brought to the
standard.
