# AUDIT — Computer Science Fundamentals

This document records what was checked in the current rewrite, what was corrected, and what remains unverified. It does not claim complete syllabus coverage.

## 1. Scope of the rewrite

The rewrite covers:

- `index.html`
- the ten lesson files in `01 — Core Lessons/`
- `README.md`
- `AUDIT.md`
- `PROJECT.md` (new)

It does not cover:

- `02 — Practice & Challenges/interactive-cs-challenges.html`
- `03 — Interview Prep/1. CsFundamentalsBasic.js`
- `03 — Interview Prep/2. CsFundamentalsAdvanced.js`
- `01 — Core Lessons/cs-styles.css`

The practice page, the two question banks, and the stylesheet were left unchanged. Their links from the index and from the lessons still resolve to the same paths.

## 2. Structural verification

The following check was run locally against all ten lessons:

- Each file has a `<title>`, a scope statement, at least six numbered section headings, a References section, and a review-questions section.
- Each review-questions section contains exactly eight questions.
- Every element ID that existed in the original lesson is still present. This covers all lab inputs, buttons, outputs, and the `main` landmark.
- The inline demonstration script in each lesson is byte-for-byte identical to the original script.
- Each inline script passed `node --check`.
- The original lab markup was retained in the lesson body; only surrounding instructional text and section numbering changed.

The check did not validate rendering, computed styles, browser behavior, or accessibility in a real browser.

## 3. Claims corrected or qualified

The rewrite corrected or qualified the following claims, among others:

| Lesson | Previous statement or implication | Correction |
| :--- | :--- | :--- |
| 1 | Signed integer overflow wraps in every language. | C and C++ make signed overflow undefined behavior; Java, C#, Go, and Rust have defined or explicitly selectable behavior; Python integers are arbitrary precision; JavaScript bitwise operators use 32-bit signed operands. |
| 1 | Bitwise operators operate on mathematical integers in JavaScript. | They convert operands to 32-bit signed integers, and `>>>` returns an unsigned 32-bit result. Ordinary `+` is binary64 floating point. |
| 1 | A byte is always 8 bits. | Current usage is 8 bits, but historical formats and some DSPs differ; use "octet" when the width must be exact. |
| 2 | Every CPU circuit and SSD flash cell is built from NAND gates. | NAND flash is named for its internal NAND-like connection of cells, not because it is built from NAND logic gates. |
| 2 | Light travels about 10 cm in a 0.333 ns clock cycle. | That is the vacuum figure; in copper it is about 6.7 cm and in silicon about 3 cm, which is why the material matters for clock budgets. |
| 3 | Latin-1 and Windows-1252 are interchangeable. | They differ in the 0x80 through 0x9F range; Windows-1252 places printable characters such as the euro sign there. |
| 3 | A lone surrogate always makes JSON invalid. | `JSON.stringify` since ECMAScript 2019 escapes lone surrogates, so the JSON can remain syntactically valid, but the string is still ill-formed Unicode and encoders replace it with U+FFFD. |
| 3 | Normalization is a security fix. | Normalization handles canonical equivalence, not confusables or homoglyphs; use normalization plus UTS #39-style confusable policy and explicit identifier rules. |
| 3 | macOS filenames are NFD. | HFS+ normalized to a variant of NFD; APFS is normalization-insensitive but preserves the stored form. The lesson no longer states a universal rule. |
| 4 | Floating-point error is a JavaScript bug. | It is specified binary64 behavior shared by implementations; printing algorithms differ, not the stored values. |
| 4 | A fixed epsilon is a general equality tolerance. | `Number.EPSILON` is the ulp at 1; a relative tolerance must scale with the operands and is still a heuristic. |
| 4 | Safe integers extend to `2^53`. | The largest safe integer is `2^53 - 1`; at `2^53` the spacing is already 2. |
| 5 | CPython is a tree-walk interpreter. | CPython compiles source to bytecode and interprets the bytecode; CPython 3.13 added an experimental JIT. |
| 5 | A JIT optimizes a function after exactly 1,000 calls. | Hotness uses counters and heuristics that vary by runtime and version; there is no universal threshold. |
| 5 | Compilation and interpretation are exclusive. | They are stages in a spectrum; the same runtime can interpret, baseline-compile, and optimize. |
| 6 | Stack allocation is always one CPU instruction. | It is typically a pointer adjustment, but alignment, probing, and frame setup add work; the statement is an approximation. |
| 6 | All pointers support arithmetic. | Go typed pointers do not; Rust raw pointers require `unsafe`; C and C++ pointers do. |
| 6 | Reference counting is a garbage collector in the tracing sense. | It is a distinct reclamation strategy; it does not collect cycles without a cycle detector or weak references. |
| 7 | Memoized `fib(40)` makes exactly 40 calls. | It computes each value from 0 through 40 once (41 computed values); the exact invocation count including cache hits is larger. The naive count, 331,160,281 calls, is correct. |
| 7 | JavaScript, Python, Java, Go, and V8 all lack tail-call optimization without qualification. | ECMAScript specifies proper tail calls, but major engines do not implement them in practice; C and Rust compilers may perform sibling-call optimization without a language guarantee. |
| 8 | All regular-expression engines are exponential. | DFA and NFA-simulation engines are linear or polynomial; backtracking engines are the ones with exponential worst cases. |
| 8 | Lookaround makes a regular expression non-regular. | Backreferences and recursion can exceed regular languages; lookaround alone often can be expressed with regular operations. The lesson qualifies the statement. |
| 8 | HTML is a context-free language. | HTML's parsing algorithm includes error recovery and optional-tag behavior; nested tag structure needs a stack, but "context-free" is an oversimplification in practice. |
| 9 | The halting problem is NP-hard. | It is undecidable and outside NP; it is not the standard example of an NP-hard decision problem. Optimization TSP is NP-hard, while TSP decision is NP-complete. |
| 9 | Integer factoring is NP-complete. | It is in NP and co-NP but is not known to be NP-complete. |
| 9 | Nearest neighbor is a constant-factor approximation. | It is a heuristic; in general graphs it can be arbitrarily bad, and in metric spaces it has only a logarithmic-type bound. Christofides gives the 3/2 guarantee for metric TSP. |
| 10 | No lossless compressor can compress any data below its entropy. | The source coding theorem bounds expected code length for a source distribution; individual-string compressibility is a different (Kolmogorov) notion. |
| 10 | "English text has entropy 3.5–4.8 bits/char." | Estimates depend on the model and corpus; a zero-order character model is often around 4–4.5 bits/char, and context models give lower values. |
| 10 | CRC-32 can be used for integrity against an attacker. | CRC detects accidental errors; an attacker can recompute it. Use a MAC or signature for adversarial integrity. |
| 10 | FNV-1a demonstrates a cryptographic avalanche effect. | FNV-1a is non-cryptographic. A one-bit change producing a different digest illustrates sensitivity, not a cryptographic guarantee. |

## 4. Checks not run

The following were intentionally not run:

- Browser automation, screenshots, or visual regression tests. The task excluded them.
- An external link sweep. Reference URLs were selected from primary sources, but redirects and dead links were not fetched.
- The platform build, `content-index.json` regeneration, and platform tests. The task excluded them.
- A full HTML validation pass. The local structure check verifies presence and balance at a coarse level; it is not an HTML conformance validator.

## 5. Known gaps

- The module has no runnable capstone directory. `PROJECT.md` defines the project and acceptance criteria, but no starter code or automated browser test harness is included.
- The practice page and interview banks retain their previous content. They were not rewritten, so their wording may differ from the neutral voice of the lessons.
- The lessons use inline scripts for demonstrations. They were syntax-checked and byte-compared to the originals, but they were not executed in a browser during this pass.
- Unicode, IEEE 754, and the RFCs are versioned. The lessons cite the standard or version where a claim depends on it, but later revisions can change assignments, recommendations, or limits.
- The coverage statement in the index is scoped to the module title. It is not a claim that the module covers all of computer science or all of any one standard.

## 6. Status

The rewrite is complete for the requested files. The structural check and the script syntax check pass. The browser behavior of the labs is preserved by retaining the original scripts and original element IDs, but it has not been re-verified interactively in this session.
