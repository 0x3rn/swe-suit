# 02 — Computer Science Fundamentals

A self-contained set of ten lessons and browser labs on the representation and execution models that programming languages, runtimes, databases, and processors rely on. Every lesson is a standalone HTML file with a local stylesheet and an inline script. No build step or network connection is required to read the lessons.

## 1. What the module contains

| Path | Purpose |
| :--- | :--- |
| `index.html` | Module overview: purpose, prerequisites, outcomes, lesson map, project brief, coverage limits, and links. |
| `01 — Core Lessons/cs-styles.css` | Shared stylesheet for the lessons, index, and practice page. |
| `01 — Core Lessons/1. …` through `10. …` | Ten numbered lessons. Each has a scope statement, numbered sections, an interactive lab, failure modes, references, and review questions. |
| `02 — Practice & Challenges/interactive-cs-challenges.html` | Offline practice page: a 20-question quiz, 10 defect scenarios, and a four-tool kit. This file was not rewritten in the current pass. |
| `03 — Interview Prep/1. CsFundamentalsBasic.js` | 100 questions with answers, exported through CommonJS. This file was not rewritten in the current pass. |
| `03 — Interview Prep/2. CsFundamentalsAdvanced.js` | 100 questions with answers, exported through CommonJS. This file was not rewritten in the current pass. |
| `README.md` | This document. |
| `AUDIT.md` | Verification record and known gaps. |
| `PROJECT.md` | Project brief, acceptance criteria, and rubric. |

## 2. Prerequisites

The lessons assume that the reader can write and run a small program in at least one language and is comfortable with variables, functions, loops, and arrays. No prior study of binary notation, formal languages, or complexity theory is assumed. Terms and acronyms are defined on first use in each lesson.

The lessons use JavaScript for most examples because it is available in every browser and demonstrates several of the discussed behaviors directly. When a claim is language-specific, the lesson names the language. When a behavior is specified by a standard, the lesson names the standard.

## 3. Study path

1. **Lesson 1 — Binary, hexadecimal, two's complement, and bitwise logic.** Fixed-width representation, overflow, and masks. The lab converts an 8-bit register and shows the signed interpretation.
2. **Lesson 2 — Boolean algebra, logic gates, and digital circuits.** Truth tables, functional completeness, De Morgan's laws, adders, latches, flip-flops, and clock timing.
3. **Lesson 3 — Character encoding: ASCII, Unicode, and UTF-8.** Code points, code units, encodings, grapheme clusters, normalization, and mojibake.
4. **Lesson 4 — Floating point, IEEE 754, and numerical precision.** Binary fractions, binary32 and binary64, rounding, special values, safe integers, and decimal money.
5. **Lesson 5 — Compilers, interpreters, ASTs, bytecode, and JIT.** The language-implementation pipeline and the trade-offs between AOT, bytecode, and tiered execution.
6. **Lesson 6 — Stack, heap, pointers, references, and garbage collection.** Memory regions, ownership, reference counting, tracing collectors, and leaks.
7. **Lesson 7 — Abstraction, modularity, recursion, and call stacks.** Interfaces and contracts, recursion trees, memoization, depth limits, and tail calls.
8. **Lesson 8 — State machines, formal grammars, and regular expressions.** DFA and NFA, ReDoS, context-free grammars, ambiguity, and parsing limits.
9. **Lesson 9 — Computability, Turing machines, halting, and P vs NP.** Decidability, Rice's theorem, the main complexity classes, and practical responses to intractability.
10. **Lesson 10 — Information theory, hashing, compression, and error correction.** Entropy, Huffman and LZ77, lossy codecs, hash properties, password KDFs, CRC, and error-correcting codes.

The practice page and the interview bank are intended for review after the corresponding lesson. The review questions at the end of each lesson are deliberately unanswered; the practice page provides checked answers for its own questions.

## 4. Running the module

Open `index.html` directly in a browser. The pages use only relative links and local files. There is no package installation, server, or build step.

To query the interview banks with Node.js from this directory:

```powershell
node -e "const b = require('./03 — Interview Prep/1. CsFundamentalsBasic.js'); console.log(b.length, b[0].id, b[b.length - 1].id);"
node -e "const a = require('./03 — Interview Prep/2. CsFundamentalsAdvanced.js'); console.log(a.length, a[0].id, a[a.length - 1].id);"
```

Expected output: `100 1 100` and `100 101 200`.

## 5. Verification status

The following checks were run in the current rewrite:

- A structural check confirmed that each of the ten lessons contains a title, a scope statement, numbered sections, a references section, and a review-questions section, and that the original lab element IDs are still present.
- `node --check` was run against the inline script extracted from each lesson. All ten scripts parsed without syntax errors.
- The numeric claims that are easy to get wrong were checked with Node.js: the stored values of `0.1`, `0.2`, `0.3`, and `0.1 + 0.2`; the naive and memoized call counts for Fibonacci; the UTF-16, code-point, UTF-8 byte, and grapheme counts for the family emoji; the NFC and NFD lengths of `é`; and the CRC-32 of `123456789`.
- The module index was checked for the presence of the ten lesson links, the practice link, both interview-bank links, and the three module-document links.

The following checks were not run, by instruction or because they require a browser:

- No browser automation, screenshot review, or visual regression test was run.
- No external link sweep was run. The reference URLs were selected from primary sources, but they were not fetched and checked for redirects or dead pages.
- The platform build, `content-index.json` regeneration, and platform test suite were not run; the task explicitly excluded them.
- The CSS was not changed, and no visual layout audit was performed.

## 6. Known gaps and limitations

- The module is introductory. It does not cover advanced algorithm design, compiler backend construction, operating-system virtual-memory internals, formal semantics, advanced coding theory, or cryptographic protocol design. The index lists these exclusions.
- The practice page and the two interview banks were outside the rewrite scope. They retain their previous content and may contain promotional wording that the lessons no longer use.
- The module has no `04 — Runnable Capstone` directory. The project brief and acceptance criteria are in `PROJECT.md`, and the practice arcade serves as the guided exercise. A runnable starter project is not included.
- The lessons are written for a reader who has a browser. The inline scripts are small and dependency-free, but they were not exercised through the browser during this rewrite.
- Unicode, IEEE 754, and the referenced RFCs are versioned documents. The lessons state the standard or version where a claim depends on it; a later revision can change an assigned character, a recommended practice, or a threshold.
