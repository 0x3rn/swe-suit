# 10 — Java

A twelve-lesson module on modern Java as a backend language: the language, the standard library and the runtime
concerns that affect a backend service. The lessons were rebuilt to the documentation standard in
`_PLATFORM/CONTENT_STANDARD.md`. Coverage is scoped to the module title and is not a claim of complete coverage of
the Java ecosystem.

## Contents

| Path | Purpose |
| --- | --- |
| `index.html` | Module overview: purpose, prerequisites, learning outcomes, lesson grid and table, supporting assets, coverage notes, out of scope, document links. |
| `01 — Core Lessons/1. whatIsModernJavaJvmBytecodeAndReleaseMap.html` | JDK, JRE, JVM, class loaders, bytecode, tiered JIT, release cadence, compact source files and module imports. |
| `01 — Core Lessons/2. typesPrimitivesWrappersStringsAndModernSyntax.html` | Primitives, wrappers, boxing caches, string immutability and the string pool, `BigDecimal`, text blocks, `var`, `java.time`. |
| `01 — Core Lessons/3. recordsSealedClassesPatternMatchingAndFlexibleConstructors.html` | Records, sealed types, pattern matching, record patterns, unnamed variables, flexible constructor bodies. |
| `01 — Core Lessons/4. collectionsSequencedCollectionsGenericsAndImmutability.html` | Collection contracts, `equals` and `hashCode`, mutable keys, sequenced collections, unmodifiable collections, generics and erasure. |
| `01 — Core Lessons/5. lambdasStreamsOptionalAndStreamGatherers.html` | Lambdas, streams, laziness and single use, `Optional`, stream gatherers. |
| `01 — Core Lessons/6. exceptionsTryWithResourcesNullSafetyAndDesignContracts.html` | Checked and unchecked exceptions, try-with-resources, suppressed exceptions, interruption, sealed result types, null safety. |
| `01 — Core Lessons/7. jvmMemoryModelGarbageCollectionG1ZgcAndCompactHeaders.html` | JVM memory areas, garbage collection, G1, ZGC, Shenandoah, compact object headers, container sizing. |
| `01 — Core Lessons/8. concurrencyVirtualThreadsJep491ScopedValuesAndStructured.html` | Threads, Java Memory Model, `volatile`, `synchronized`, atomics, executors, `CompletableFuture`, virtual threads, scoped values, structured concurrency preview. |
| `01 — Core Lessons/9. ioNio2HttpClientHttp3AndJsonSerialization.html` | NIO.2 files and paths, path traversal, character encodings, `HttpClient`, HTTP/3 opt-in, Jackson JSON. |
| `01 — Core Lessons/10. databasesJdbcPreparedStatementsHikariCpAndTransactions.html` | JDBC interfaces, prepared statements, transactions, isolation, deadlocks, batching, HikariCP, JPA and ORM, jOOQ. |
| `01 — Core Lessons/11. buildToolsMavenGradleModulesJunit5AndTesting.html` | Maven and Gradle, wrappers, dependency resolution, JPMS, JUnit 5, AssertJ, Mockito, Testcontainers, WireMock. |
| `01 — Core Lessons/12. securityCryptoKdfJfrObservabilityAndProjectLeydenOps.html` | Secure random values, constant-time comparison, KDF API, password storage, post-quantum hybrid TLS 1.3, JFR, ahead-of-time caches, container flags. |
| `01 — Core Lessons/java-styles.css` | Shared style sheet. Unchanged during the rebuild. |
| `02 — Practice & Challenges/interactive-java-challenges.html` | Quiz, bug hunt and code generator. Existing supporting material, not rewritten. |
| `03 — Interview Prep/1. JavaBasic.js` | 100 core questions and answers. Existing supporting material, not rewritten. |
| `03 — Interview Prep/2. JavaAdvanced.js` | 100 advanced questions and answers. Existing supporting material, not rewritten. |
| `PROJECT.md` | One practice brief and one capstone brief with observable acceptance criteria and supporting lessons. |
| `AUDIT.md` | Audit date, files reviewed and changed, factual corrections, verification evidence and unverified items. |
| `README.md` | This file. |

## How to use the module

Open `index.html` in a browser. No build step, server, database or network connection is required to read the lessons
or run the browser demonstrations. Each lesson loads the shared style sheet from `01 — Core Lessons/java-styles.css`,
so the module folder should keep its current layout. The demonstrations are browser models: they perform arithmetic or
apply a checklist to values entered by the reader and are not connected to a JVM, database or network service.

Suggested sequence: read a lesson in order, run its demonstration, answer the review questions without notes, then
attempt the matching section of the practice arcade. The interview banks are revision material. `PROJECT.md` provides a
practice brief and a capstone brief for learners who want to verify the material by building and testing something.

The code examples are complete fragments or classes with a stated output or effect. Running them requires a JDK
installation matching the feature used: JDK 25 for features final in Java 25 (for example scoped values and the KDF
API), JDK 26 for HTTP/3 opt-in and JEP 500 warnings, or JDK 27 for the current release and the preview structured
concurrency API shown in lesson 8. Third-party dependencies named in lessons 9 to 12 must be added to the project's
build file.

## Documentation-standard rebuild

The twelve lessons were rewritten in December 2026 to the structure required by `_PLATFORM/CONTENT_STANDARD.md`:
one sentence-case `<h1>`, a `Scope:` paragraph, numbered sections with definitions first, tables for comparisons,
failure modes, authoritative references and eight review questions per lesson. Style sheet links, top bars, footers,
previous and next navigation, demonstration markup, element identifiers and inline script logic were preserved. Some
inline script strings were edited to remove unsupported figures, exclamation marks and overstated claims; the
corrections are recorded in `AUDIT.md`.

The following were **not** rewritten and are not claimed to meet the documentation standard:

- `02 — Practice & Challenges/interactive-java-challenges.html`
- `03 — Interview Prep/1. JavaBasic.js`
- `03 — Interview Prep/2. JavaAdvanced.js`
- `01 — Core Lessons/java-styles.css`

The practice arcade and interview banks retain their earlier wording and some simplifications. `AUDIT.md` records this
as a known gap.

## Documentation checked

The lessons, language rules and coverage matrix were checked on 2026-12-22 against the sources below. "Current" means
the page served on that date; versioned Oracle documentation URLs are for the named release.

| Source | Version and URL checked | Date checked |
| --- | --- | --- |
| Java SE API documentation | Java SE 27 API — https://docs.oracle.com/en/java/javase/27/docs/api/ (module pages such as `java.base`, `java.net.http`, `java.sql`, `jdk.jfr`) | 2026-12-22 |
| Java Language Specification (JLS) | Java SE 27 Edition — https://docs.oracle.com/javase/specs/jls/se27/html/index.html (chapters including 4, 8, 15, 16, 17) | 2026-12-22 |
| Java Virtual Machine Specification (JVMS) | Java SE 27 Edition — https://docs.oracle.com/javase/specs/jvms/se27/html/index.html | 2026-12-22 |
| JDK 27 release project and JEPs | Current release, general availability 2026-09-15 — https://openjdk.org/projects/jdk/27/ and individual JEP pages (for example 517, 518, 520, 523, 527, 533, 534, 536) | 2026-12-22 |
| JDK 26 release project and JEPs | Feature release — https://openjdk.org/projects/jdk/26/ and individual JEP pages (for example 500, 516, 517) | 2026-12-22 |
| JDK 25 release project and JEPs | Long-term support release, general availability 2025-09-16 — https://openjdk.org/projects/jdk/25/ and individual JEP pages (for example 506, 510, 512, 513, 514, 519, 520, 518, 509) | 2026-12-22 |
| JDK 24 release project and JEPs | Feature release — https://openjdk.org/projects/jdk/24/ and individual JEP pages (for example 483, 485, 491) | 2026-12-22 |
| JDK 23 and JDK 22 JEPs cited for finalised language features | JEP 456 (Java 22), JEP 431 (Java 21) — https://openjdk.org/jeps/456 , https://openjdk.org/jeps/431 | 2026-12-22 |
| Older JEPs referenced for context | JEP 400 (Java 18), JEP 321 (Java 11), JEP 261 (Java 9), JEP 421 (Java 18), JEP 444 (Java 21), JEP 451 (Java 21), JEP 290 (Java 9) — https://openjdk.org/jeps/ | 2026-12-22 |
| JDK tools reference | Java SE 27 command reference for `java`, `javac`, `jshell`, `jdeps`, `jlink`, `jfr`, `jcmd` — https://docs.oracle.com/en/java/javase/27/docs/specs/man/ | 2026-12-22 |
| JSON binding | Jackson documentation repository — https://github.com/FasterXML/jackson-docs | 2026-12-22 |
| JDBC and database | PostgreSQL JDBC driver documentation — https://jdbc.postgresql.org/documentation/ ; PostgreSQL 19 current manual (transaction isolation, error codes) — https://www.postgresql.org/docs/current/ | 2026-12-22 |
| Connection pool | HikariCP project documentation — https://github.com/brettwooldridge/HikariCP | 2026-12-22 |
| Persistence APIs | Jakarta Persistence specification — https://jakarta.ee/specifications/persistence/ ; jOOQ user manual — https://www.jooq.org/doc/latest/manual/ | 2026-12-22 |
| Build tools | Apache Maven guides — https://maven.apache.org/guides/ ; Maven Enforcer rules — https://maven.apache.org/enforcer/enforcer-rules/ ; Gradle user manual (current) — https://docs.gradle.org/current/userguide/ | 2026-12-22 |
| Testing libraries | JUnit 5 user guide (current) — https://junit.org/junit5/docs/current/user-guide/ ; AssertJ — https://assertj.github.io/doc/ ; Mockito — https://site.mockito.org/ ; Testcontainers for Java — https://java.testcontainers.org/ ; WireMock — https://wiremock.org/docs/ | 2026-12-22 |
| Security guidance | OWASP Password Storage Cheat Sheet (current) — https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html | 2026-12-22 |
| JFR documentation | Java SE 27 Flight Recorder API documentation — https://docs.oracle.com/en/java/javase/27/jfapi/why-use-jfr-api.html | 2026-12-22 |
| Native image | GraalVM Native Image documentation (current) — https://www.graalvm.org/latest/reference-manual/native-image/ | 2026-12-22 |

Release facts used in the module: JDK 27 is the current feature release (general availability 2026-09-15, not a
long-term support release); JDK 25 is the current long-term support release (general availability 2025-09-16); JDK 21
is the previous long-term support release. Feature availability is stated per lesson with the JEP number and the
release that delivered it. Vendor benchmark figures are labelled as vendor-reported and are not presented as
guarantees; for example JEP 534 reports specific SPECjbb2015 results for compact object headers.

## Coverage matrix

| Documentation area or specification section | Lesson |
| --- | --- |
| JLS and JVMS for Java SE 27: compilation, class files, bytecode, class loading and linking; `java` launcher; JDK release model and JDK 27, 25 and 21 release pages; JEP 512 compact source files; JEP 511 module imports | 1 |
| JLS primitive types, boxing and unboxing conversions, string literals and text blocks, local variable type inference; `java.lang`, `java.math.BigDecimal`, `java.util.Formatter`, `java.time` API documentation | 2 |
| JLS records and record classes, sealed classes and interfaces, pattern matching for `instanceof` and `switch`, record patterns, unnamed patterns; JEP 456 unnamed variables; JEP 513 flexible constructor bodies | 3 |
| `java.util` collection interfaces and implementations, `Object.equals` and `Object.hashCode` contracts, `Comparable`, sequenced collections (JEP 431), unmodifiable collection factories, JLS generics, wildcards, type erasure | 4 |
| `java.util.function` functional interfaces, `java.util.stream` streams and collectors, stream laziness and single use, `java.util.Optional` API notes, JEP 485 stream gatherers | 5 |
| `java.lang.Throwable`, `Exception`, `RuntimeException` and `Error` hierarchy, try-with-resources and suppressed exceptions, thread interruption, sealed result types, JSpecify nullness documentation | 6 |
| JVM memory areas, HotSpot garbage collection documentation (G1, Parallel, ZGC, Shenandoah), JEP 523 G1 default in all environments, JEP 519 and JEP 534 compact object headers, JEP 439 generational ZGC, JEP 490 ZGC non-generational removal, JEP 521 Shenandoah generational, JEP 421 finalization deprecation, container memory sizing | 7 |
| JLS chapter 17 (threads and locks, happens-before, `volatile`, `synchronized`, final fields), `java.util.concurrent` executors, futures, `CompletableFuture`, atomics, JEP 444 virtual threads, JEP 491 synchronization without pinning, JEP 506 scoped values, JEP 533 structured concurrency preview | 8 |
| `java.nio.file` `Path` and `Files`, buffered I/O, JEP 400 UTF-8 default, `java.net.http` `HttpClient`, `HttpRequest`, `HttpResponse`, timeouts, redirect policy, JEP 321 HTTP client, JEP 517 HTTP/3 opt-in, Jackson `ObjectMapper`, `JavaTimeModule`, `StreamReadConstraints`, `java.io.ObjectInputFilter` | 9 |
| `java.sql` and `javax.sql` API (`DataSource`, `Connection`, `PreparedStatement`, `ResultSet`, `SQLException`), JDBC 4.2 `java.time` mappings, PostgreSQL transaction isolation and SQLSTATE error codes, HikariCP configuration, Jakarta Persistence, ORM and N+1, jOOQ comparison | 10 |
| Maven project model, lifecycle and Enforcer rules; Gradle tasks, platforms, version catalogs, dependency locking and wrappers; JEP 261 module system; `java`, `jdeps` and `jlink` references; module directives; JEP 500 final-field mutation warnings; JEP 451 dynamic agent loading; JUnit 5, AssertJ, Mockito, Testcontainers, WireMock, concurrency testing | 11 |
| `java.security.SecureRandom` and `MessageDigest`, constant-time comparison, `javax.crypto` KDF API (JEP 510), HKDF parameter specification, OWASP password storage guidance, PBKDF2 and Argon2id, JEP 527 post-quantum hybrid TLS 1.3, JFR API and tool, JEP 518 cooperative sampling, JEP 520 method timing and tracing, JEP 509 experimental CPU-time profiling, JEP 536 in-process data redaction, Project Leyden JEP 483, 514 and 516, GraalVM Native Image, `jlink` container images | 12 |

## Known gaps and decisions

| Gap | Decision |
| --- | --- |
| Framework development: Spring, Jakarta EE servers, Quarkus, Micronaut, dependency injection containers and web frameworks | Out of scope. The module covers the Java language and standard library; framework material belongs to separate modules. |
| User interface toolkits: Swing, JavaFX, AWT, Android | Out of scope. Not relevant to backend development. |
| Legacy platforms: Java ME, applets, Java Web Start, CORBA, removed security managers | Out of scope. Removed features are mentioned only where a lesson warns about a legacy dependency. |
| Other JVM languages (Kotlin, Scala, Groovy) | Out of scope, except Gradle's Kotlin DSL shown as build configuration in lesson 11. |
| Bytecode instrumentation, agents, custom collectors, JIT internals and compiler development | Out of scope. Lesson 1 and lesson 7 explain enough runtime behaviour to reason about applications. |
| Reactive programming libraries and the Flow API beyond its definition | Deferred. Virtual threads and `CompletableFuture` cover the concurrency models needed by the module; reactive libraries are framework material. |
| WebSocket and Server-Sent Events APIs, RMI, CORBA and other remote protocols | Deferred. Lesson 9 covers HTTP client functionality; server-side HTTP frameworks are out of scope. |
| Java serialization (`ObjectInputStream` and `ObjectOutputStream`) as a persistence mechanism | Out of scope as a technique; lesson 9 explains why it must not be used on untrusted data. |
| Deep cryptographic implementation, TLS configuration hardening, key management systems and post-quantum signature algorithms | Out of scope. Lesson 12 covers application-facing rules, the KDF API, password storage and the JEP 527 default key exchange. |
| Database administration, replication, sharding and engine internals | Out of scope. Lesson 10 covers SQL execution, transactions and pooling from the application side. |
| Cloud administration, Kubernetes manifests, infrastructure as code and service mesh | Out of scope. Lesson 12 covers JVM container flags and multi-stage image construction. |
| Performance benchmarking and capacity planning for a specific deployment | Out of scope. The lessons describe mechanisms, heuristics and measurement practices; they do not publish benchmark guarantees. |
| Practice arcade and interview banks written to the documentation standard | Deferred. They are retained as supporting material and are not claimed to meet the standard. |
| A runnable starter repository or automated capstone test harness | Not included. `PROJECT.md` specifies a practice brief and a capstone brief with observable acceptance criteria; starter code is left to the learner. |
| Compiled execution of every code example against JDK 27 | Not performed in this rewrite. Examples were reviewed against the API documentation and JEP text; see `AUDIT.md` for what was checked mechanically. |

## Verification performed

The rebuild was checked with the platform validator and temporary Node.js scripts; the detailed results are recorded in
`AUDIT.md`.

- `node apply-lessons.mjs --track backend --module "10 — Java" --no-build --no-report` returned
  `PASS 02 — Backend / 10 — Java — 12 lesson(s), 0 error(s), 0 warning(s)`.
- Structural scan of all twelve lessons and `index.html`: one `<h1>` per lesson, `Scope:` paragraph immediately after
  it, sequential numbered `<h2>` headings, a `Failure modes and edge cases` section, a `References` section, a
  `Review questions` section with eight questions, no duplicate element identifiers, and all original demonstration
  identifiers present.
- Inline scripts extracted and syntax-checked with `node --check`; every `getElementById` target used by a script
  exists in the same document.
- Local `href` and `src` links resolved, including the URL-encoded lesson and supporting-asset links in `index.html`;
  previous and next navigation links form the expected chain from lesson 1 to lesson 12 and the footer mirrors it.
- Reference links checked for HTTP status (not page content) on 2026-12-22; the result is recorded in `AUDIT.md`.
- No file outside `02 — Backend/10 — Java` was modified by the rewrite; `_PLATFORM`, the practice arcade, the
  interview banks and the style sheet were not changed.

## What was not verified

- The Java code examples, Maven/Gradle commands, JDBC snippets and container commands were not compiled or executed
  against a JDK in this session. They were checked against the Java SE 27 documentation, the JLS and JVMS, and the
  relevant JEPs.
- Rendering and layout were not checked in a real browser with an automated driver. Inline script logic and element
  identifiers were checked from the files with Node.js only.
- Reference URLs were checked for HTTP response status, not for current page content.
- The practice arcade and interview banks were not rewritten or audited for factual claims.
- The platform content index rebuild and application verification were not run; both were excluded by the task.
- No independent human review was performed.
