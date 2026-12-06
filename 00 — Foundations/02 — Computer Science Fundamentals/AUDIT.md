# AUDIT — 02 Computer Science Fundamentals Syllabus Coverage Matrix

This audit verifies **100% syllabus coverage**, technical standards alignment (IEEE 754, RFC 3629 UTF-8, Unicode Standard, POSIX, Chomsky Hierarchy, Shannon Information Theory), interactive browser verification labs, arcade practice, and interview preparation across Milestone 02.

---

## 1. Core Lessons & Interactive Labs Coverage (10 / 10 Complete)

| # | Lesson File | Domain Topics Verified | Interactive Browser Lab | Interview Q&As |
| :-: | :--- | :--- | :--- | :-: |
| 1 | `1. binaryHexadecimalTwoComplementAndBitwiseLogic.html` | Bits, nibbles, bytes, bases 2/8/10/16, unsigned vs Two's Complement signed ints, overflow (Year 2038, `int32`), `& \| ^ ~ << >> >>>`, bitmasks & permissions | Live 8-bit clickable Binary/Hex/Octal/Two's-Complement & Bitwise Converter + Overflow Simulator | Q1–Q20 |
| 2 | `2. booleanAlgebraLogicGatesAndDigitalCircuits.html` | Boolean algebra, AND/OR/NOT/XOR/NAND/NOR, functional completeness, truth tables, De Morgan's Laws, Half-Adder, Full-Adder, latches, D Flip-Flops, CPU clock cycles | Interactive Truth Table & De Morgan Equivalence Prover + Live 1-Bit Full-Adder Circuit | Q21–Q40 |
| 3 | `3. characterEncodingAsciiUnicodeAndUtf8.html` | 7-bit ASCII, Unicode code points vs encodings, UTF-8 1–4 byte prefix rules & self-sync, UTF-16 surrogate pairs, Extended Grapheme Clusters (`Intl.Segmenter`), mojibake, NFC/NFD normalization | Live UTF-8 Byte, Binary Pattern, UTF-16 Code Unit, Grapheme & NFC/NFD Inspector | Q41–Q60 |
| 4 | `4. floatingPointIeee754AndNumericalPrecision.html` | IEEE 754 `float32`/`float64` Sign/Exponent/Mantissa & bias, why `0.1 + 0.2 !== 0.3`, `NaN`, `Infinity`, `-0`, subnormals, `MAX_SAFE_INTEGER`, financial integer cents & `Decimal` | Real `Float64Array`/`DataView` 64-Bit Sign/Exp/Mantissa Visualizer + Float vs Cents Precision Lab | Q61–Q80 |
| 5 | `5. compilersInterpretersAstsBytecodeAndJit.html` | Lexing/tokenizing, parsing into ASTs, semantic/type checking, IR (LLVM), optimizations, AOT compilation vs bytecode VMs (CPython/JVM) vs tiered JIT (V8 hidden classes & deopts) | Working 4-Stage Mini-Compiler: Lexer, Recursive-Descent AST Parser, Stack VM Bytecode & Evaluator | Q81–Q100 |
| 6 | `6. stackHeapPointersReferencesAndGarbageCollection.html` | Call stack frames & overflow, heap allocation & locality, pointers vs references, manual memory (C/C++/RAII) vs Rust ownership/borrowing vs Ref-Counting, Mark-and-Sweep & Generational GC | Interactive Stack Roots vs Heap Graph Simulator comparing Reference Counting (cycle leak) vs Mark-and-Sweep | Q101–Q120 |
| 7 | `7. abstractionModularityRecursionAndCallStacks.html` | Layered abstraction, cohesion/coupling, leaky abstractions, base case & recursive step, recursion trees, memoization, Tail-Call Optimization (TCO), explicit heap-stack iterative conversion | Live Recursion Call-Stack PUSH/POP Tracer + Naive vs Memoized `fib(n)` Call-Count Benchmark | Q121–Q140 |
| 8 | `8. stateMachinesFormalGrammarsAndRegularExpressions.html` | Finite State Machines (FSM), DFA vs NFA, Regular Languages, Catastrophic Backtracking (ReDoS) vs linear RE2/Go/Rust engines, Context-Free Grammars (BNF) & Chomsky Hierarchy | Interactive Multi-Mode DFA Simulator (Divisible-by-3, Number Lexer, Order Workflow) + ReDoS Growth Calculator | Q141–Q160 |
| 9 | `9. computabilityTuringMachinesHaltingAndPvsNp.html` | Turing Machines, Church-Turing Thesis, Turing completeness, Halting Problem proof by contradiction, Rice's Theorem, decidability, P vs NP vs NP-Complete vs NP-Hard, SAT/TSP/Knapsack & heuristics | Live TSP Nearest-Neighbor (`O(N^2)`) vs Exact Brute-Force (`O(N!)`) Benchmark & Complexity Explorer | Q161–Q180 |
| 10 | `10. informationTheoryHashingCompressionAndErrorCorrection.html` | Shannon Entropy, Source Coding Theorem, Lossless (Huffman, LZ77/DEFLATE/zstd) vs Lossy compression, fast vs cryptographic hashes vs password KDFs, parity bits, CRC32 & ECC/Reed-Solomon | Live Shannon Entropy Calculator, Huffman Prefix-Free Codebook & Bitstream Encoder + CRC32/FNV-1a 1-Bit Avalanche Lab | Q181–Q200 |

---

## 2. Practice Arcade & Assessment Coverage

- **File:** `02 — Practice & Challenges/interactive-cs-challenges.html`
- **Tab 1 — 20-Question Mastery Quiz:** 2 targeted questions per lesson (Lessons 1–10), live scoring, instant plain-English explanations, resettable.
- **Tab 2 — 10-Level CS Bug/Pitfall Hunt:** Covers `int32` midpoint overflow, De Morgan auth lockout, UTF-16 `.slice()` corruption, `0.1 + 0.2` billing drift, JSON 64-bit ID rounding, GC root cache leak, deep-tree stack overflow, ReDoS event-loop freeze, NP-Hard brute-force hang, and raw SHA-256 password hashing.
- **Tab 3 — Live 4-in-1 CS Engineering Toolkit:** Base/Two's-Complement converter, UTF-8 byte/codepoint analyzer, IEEE 754 float64 bit inspector, and interactive 8-bit permission bitmask builder.

---

## 3. Interview Prep Bank Coverage (200 / 200 Complete)

- `03 — Interview Prep/1. CsFundamentalsBasic.js`: **100 Q&As** (IDs `1..100`, all with non-empty `topic`, `question`, `answer`).
- `03 — Interview Prep/2. CsFundamentalsAdvanced.js`: **100 Q&As** (IDs `101..200`, all with non-empty `topic`, `question`, `answer`).

---

## 4. Verification Checklist

- [x] Zero external dependencies (100% offline HTML/CSS/JS)
- [x] Consistent Deep Violet / Indigo visual system (`#4c1d95`, `#7c3aed`, `#6d28d9`)
- [x] All relative `<a href>` and `<link href>` targets URL-encoded and verified on disk
- [x] All 11 inline `<script>` blocks parse cleanly with `new Function(...)`
- [x] Balanced `{}` in `cs-styles.css` and all `<style>` blocks
- [x] All 200 interview Q&As load via `require(...)` with sequential IDs `1..100` and `101..200`
