# 10 — Modern Java Learning Hub (Java 21 LTS · Java 25 LTS · Java 26 & 27)

Welcome to the plain-English, production-grade **Modern Java** learning hub. Every lesson is checked against the official OpenJDK (`openjdk.org`) and `dev.java` documentation spanning **Java 21 LTS, Java 24, Java 25 LTS (Sept 2025), Java 26 (Mar 2026), and Java 27 (Sept 2026)**—leaving verbose Java 8 boilerplate firmly in the past.

---

## What Is Inside

- **`index.html`** — Visual dashboard linking all 12 interactive lessons, the Offline Arcade, and 200 Interview Q&As.
- **`AUDIT.md`** — Full syllabus audit mapped against official OpenJDK JEPs (21–27).
- **`01 — Core Lessons/`** — Shared clean stylesheet (`java-styles.css`) + **12 interactive plain-English lessons**:
  1. What Is Modern Java? JVM, Tiered JIT, Release Map (21–27) & Compact Source Files (JEP 512)
  2. Primitives, Wrapper Traps, Text Blocks, `BigDecimal` & `java.time`
  3. Data-Oriented Java: Records, Sealed Classes, Pattern Matching & Flexible Constructors (JEP 513)
  4. Collections, `HashMap` Internals, Sequenced Collections & Generics (PECS)
  5. Lambdas, Streams, `Optional` & Stream Gatherers (JEP 485)
  6. Exceptions, `try-with-resources` & Algebraic `Result` Contracts
  7. JVM Memory, G1GC (Default Everywhere — JEP 523), Generational ZGC & Compact Object Headers (JEP 534)
  8. Virtual Threads (JEP 444 + JEP 491 No Pinning!), Scoped Values (JEP 506) & Structured Concurrency
  9. Modern NIO.2 I/O, `HttpClient` + HTTP/3 (JEP 517) & Jackson Records JSON
  10. Databases: Hardened JDBC, HikariCP Pool Sizing & ACID Transactions
  11. Build Tools (Maven/Gradle), JUnit 5, AssertJ, Mockito & Testcontainers
  12. Security (KDF API JEP 510, Post-Quantum TLS 1.3 JEP 527), JFR + Redaction (JEP 536) & Project Leyden AOT
- **`02 — Practice & Challenges/interactive-java-challenges.html`** — Offline Arcade with a **20-Question Modern Java 21–27 Quiz**, **10-Level Production Bug Hunt**, and **Live Java 25 LTS Code Generator**.
- **`03 — Interview Prep/`** — 200 structured Node-loadable Q&As (`1. JavaBasic.js` Q1–100 and `2. JavaAdvanced.js` Q101–200).

---

## Quick Start

### 1. Study Offline in Your Browser
Open **`index.html`** directly in any browser — every lesson, simulator, and arcade works 100% offline.

### 2. Run Modern Java 25 LTS Locally (SDKMAN! / Temurin / Docker)
```bash
# Run a Java 25 compact source file with zero boilerplate:
# Hello.java:  void main() { IO.println("Hello Java 25 LTS!"); }
java Hello.java

# Or via Docker without installing a local JDK:
docker run --rm -it eclipse-temurin:25-jdk jshell
```
