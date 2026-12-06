# 02 — Computer Science Fundamentals

A 100% self-contained, zero-setup, plain-English learning hub covering the core computer science principles behind every modern language, runtime, database, and CPU.

---

## What Is Inside This Module

| Folder / File | Purpose |
| :--- | :--- |
| `index.html` | Visual Learning Hub Dashboard (Deep Violet / Indigo theme) linking every lesson, simulator, arcade, and interview prep file |
| `01 — Core Lessons/cs-styles.css` | Shared responsive offline stylesheet |
| `01 — Core Lessons/1. ...` – `10. ...` | 10 deep, plain-English lessons, each featuring analogies, comparison tables, production pitfalls, and a live interactive browser lab |
| `02 — Practice & Challenges/interactive-cs-challenges.html` | Offline Interactive CS Arcade: 20-Question Mastery Quiz + 10-Level Production Bug Hunt + 4-in-1 Base / UTF-8 / IEEE-754 / Bitmask Toolkit |
| `03 — Interview Prep/1. CsFundamentalsBasic.js` | 100 structured Basic Interview Q&As (IDs 1–100) exported via CommonJS (`module.exports`) |
| `03 — Interview Prep/2. CsFundamentalsAdvanced.js` | 100 structured Advanced Interview Q&As (IDs 101–200) exported via CommonJS (`module.exports`) |
| `AUDIT.md` | Full syllabus coverage matrix proving 100% domain coverage |

---

## Recommended Learning Path

1. **Lesson 1 — Binary, Hexadecimal, Two's Complement & Bitwise Logic:** Learn how bits represent unsigned & signed integers, why overflow bugs happen, and how bitmasks pack flags.
2. **Lesson 2 — Boolean Algebra, Logic Gates & Digital Circuits:** Connect everyday `if` conditions and De Morgan's Laws to physical logic gates, adders, flip-flops, and GHz CPU clocks.
3. **Lesson 3 — Character Encoding: ASCII, Unicode & UTF-8:** Separate code points from byte encodings, inspect UTF-8 1–4 byte rules, UTF-16 surrogate pairs, grapheme clusters, and NFC/NFD normalization.
4. **Lesson 4 — Floating Point, IEEE 754 & Numerical Precision:** Inspect real 64-bit IEEE 754 memory layouts, understand `0.1 + 0.2 !== 0.3`, safe integer ceilings, and exact financial arithmetic.
5. **Lesson 5 — Compilers, Interpreters, ASTs, Bytecode & JIT:** Trace source code through a real live Lexer, Recursive-Descent AST Parser, and Stack Bytecode VM, and understand AOT vs V8 JIT.
6. **Lesson 6 — Stack, Heap, Pointers, References & Garbage Collection:** Compare Stack frames vs Heap allocation, manual C memory vs Rust ownership vs Reference Counting and Mark-and-Sweep GC.
7. **Lesson 7 — Abstraction, Modularity, Recursion & Call Stacks:** Master base cases, recursion trees, memoization, tail-call optimization, and converting deep recursion into explicit heap-stack loops.
8. **Lesson 8 — State Machines, Formal Grammars & Regular Expressions:** Build bug-free DFAs, see why catastrophic backtracking (ReDoS) freezes servers, and learn why Context-Free Grammars (BNF) are needed for nested syntax.
9. **Lesson 9 — Computability, Turing Machines, Halting & P vs NP:** Follow the 6-line Halting Problem proof, distinguish P / NP / NP-Complete / NP-Hard, and benchmark TSP heuristics vs brute force.
10. **Lesson 10 — Information Theory, Hashing, Compression & Error Correction:** Measure Shannon entropy, watch Huffman prefix-free coding compress text live, compare fast vs cryptographic hashes, and understand CRC32 & ECC.
11. **CS Practice Arcade:** Complete the 20-question quiz, diagnose all 10 production bug traps, and keep the 4-in-1 toolkit bookmarked.
12. **200 Interview Q&As:** Review both JS banks or quiz yourself from the terminal with Node.js.

---

## How to Study Offline (Zero Setup)

- **Open in Any Browser:** Double-click `index.html` directly in Chrome, Edge, Firefox, or Safari. No build step, npm install, or internet connection required.
- **Query the Interview Q&A Banks in Node.js:**

```powershell
node -e "const b = require('./03 — Interview Prep/1. CsFundamentalsBasic.js'); console.log(b.length, b[0]);"
node -e "const a = require('./03 — Interview Prep/2. CsFundamentalsAdvanced.js'); console.log(a.length, a[0]);"
```
