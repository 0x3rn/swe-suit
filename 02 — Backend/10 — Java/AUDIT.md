# 10 — Java Coverage Audit

**Reference Baseline:** Official OpenJDK (`openjdk.org`) & `dev.java` Documentation spanning **Java 21 LTS**, **Java 24**, **Java 25 LTS** (Sept 2025), **Java 26** (Mar 2026), and **Java 27** (Sept 2026).

## Curriculum Coverage Matrix

| Area | Official Java JEPs & Core Topics Covered | Location | Status |
| :--- | :--- | :--- | :--- |
| **JVM & Releases** | Bytecode, HotSpot C1/C2 JIT, Java 21/25 LTS vs 26/27, Compact Source Files (JEP 512), `import module java.base;` (JEP 511) | Lesson 1, Q1–15 | Covered |
| **Types & Time** | Primitives vs wrappers (`Integer` cache trap), Text Blocks, `var`, `BigDecimal`, `java.time` (`Instant`, `ZonedDateTime`, `Duration`) | Lesson 2, Q16–30 | Covered |
| **Data-Oriented Java** | `record`, `sealed interface`, exhaustive `switch` Pattern Matching, Record Patterns, `_` unnamed vars, Flexible Constructor Bodies (JEP 513) | Lesson 3, Q31–45 | Covered |
| **Collections & Generics** | `ArrayList`/`HashMap` (`equals`/`hashCode` contract & treeified buckets), Sequenced Collections, `List.of()`/`Map.of()`, Type Erasure & PECS | Lesson 4, Q46–60 | Covered |
| **Streams & Gatherers** | Functional interfaces, lazy Streams, `Optional` discipline, Stream Gatherers (JEP 485: `windowFixed`, `windowSliding`, `fold`) | Lesson 5, Q61–75 | Covered |
| **Errors & Contracts** | Checked vs Unchecked exceptions, `try-with-resources`, suppressed exceptions, sealed `Result<T, E>` modeling | Lesson 6, Q76–90 | Covered |
| **JVM Memory & GC** | Heap/Metaspace/Stack, G1GC (Default Everywhere — JEP 523), Generational ZGC, Compact Object Headers (JEP 534), `-XX:MaxRAMPercentage` | Lesson 7, Q91–115 | Covered |
| **Modern Concurrency** | JMM (`volatile`, happens-before, `ConcurrentHashMap`), Virtual Threads (JEP 444) + JEP 491 (no `synchronized` pinning!), Scoped Values (JEP 506), Structured Concurrency | Lesson 8, Q116–145 | Covered |
| **I/O & HTTP/3** | NIO.2 `Path`/`Files`, `HttpClient` + HTTP/3 (JEP 517), timeouts/pooling, Jackson with Records | Lesson 9, Q146–160 | Covered |
| **JDBC & Pools** | `PreparedStatement`, `try-with-resources`, HikariCP sizing formula, ACID transactions, batching, JDBC vs jOOQ vs JPA | Lesson 10, Q161–175 | Covered |
| **Builds & Testing** | Maven vs Gradle, BOMs, JUnit 5, AssertJ, Mockito, Testcontainers, JEP 500 Final-Means-Final | Lesson 11, Q176–185 | Covered |
| **Security, JFR & Leyden** | KDF API (JEP 510), Post-Quantum Hybrid TLS 1.3 (JEP 527), `MessageDigest.isEqual()`, JFR + Redaction (JEP 536), Project Leyden AOT Caching, `jlink` | Lesson 12, Q186–200 | Covered |
