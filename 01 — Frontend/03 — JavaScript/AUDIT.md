# JavaScript Module — Content Audit

Scope: the JavaScript language as specified by ECMA-262, with the browser APIs
that the language is normally used with. This audit records what the module
teaches, what it references, and what it deliberately does not cover.

Reference documents:

- MDN JavaScript Guide: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide
- MDN JavaScript Reference: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference
- ECMA-262: https://tc39.es/ecma262/

## Coverage matrix

| Area (official documentation) | Status | Lessons | Notes |
| --- | --- | --- | --- |
| Grammar and types (ECMA-262 ch. 8–13; MDN Grammar and types) | Covered | 1 | Declarations, scope, types, coercion, `typeof`. |
| Expressions and operators (MDN Expressions and operators) | Covered | 2, 17, 23 | Includes nullish, logical assignment, bitwise, `void`, comma. |
| Statements and declarations (MDN Statements) | Covered | 3 | Conditionals, switch, loops, labels, `debugger`. |
| Functions (MDN Functions) | Covered | 4, 17 | Declarations, arrows, closures, `this`, call/apply/bind. |
| Indexed collections (MDN Indexed collections) | Covered | 5, 5.1 | Mutation, search, iteration, ES2023 methods, `forEach`. |
| Keyed collections (MDN Keyed collections) | Covered | 19 | Map, Set, set algebra, WeakMap, WeakSet. |
| Objects and classes (MDN Working with objects, Classes) | Covered | 6, 18 | Prototypes, descriptors, private fields, mixins. |
| Promises and async (MDN Using promises, async/await) | Covered | 10 | Event loop, combinators, async/await, cancellation. |
| Iteration protocols (MDN Iteration protocols) | Covered | 20 | Generators, async generators, iterator helpers. |
| Text (MDN String) | Covered | 14 | Unicode, normalization, grapheme clusters, tagged templates. |
| Numbers and dates (MDN Numbers and dates) | Covered | 15 | IEEE 754, BigInt, Date, Intl. |
| Regular expressions (MDN Regular expressions) | Covered | 16 | Flags, groups, lookarounds, ReDoS. |
| Metaprogramming (MDN Meta programming) | Covered | 21 | Symbols, Proxy, Reflect. |
| Binary data (MDN ArrayBuffer, typed arrays) | Covered | 22 | Views, endianness, encoding, shared memory. |
| Modules (MDN JavaScript modules) | Covered | 13 | Static/dynamic imports, live bindings, ESM vs CommonJS. |
| Memory management (MDN Memory management) | Covered | 23 | Reachability, leaks, WeakRef caveats. |
| Strict mode (MDN Strict mode) | Covered | 23 | Rules and module/class implication. |
| JSON | Partial | 12, object-oriented reference files | Serialization limits covered; no standalone lesson. |
| Browser platform APIs (fetch, Storage, DOM, events) | Partial by design | 7, 8, 12 | Deep coverage lives in the Browser & Web APIs module. |
| Temporal | Reference only | 15 | Proposal; described, not taught as stable. |
| Workers, streams, IndexedDB, service workers, Canvas | Out of scope | — | Covered in the Browser & Web APIs module. |

## Accuracy checks performed

- All code examples were checked with `node --check` where the file is a classic
  script, and through the content build for files that use ESM syntax.
- Outputs in comments were checked against the documented behavior at the time of
  writing. Version-dependent features (Temporal, iterator helpers, set algebra,
  `RegExp.escape`, `using`, `Promise.try`) are marked as runtime-dependent.
- Known inaccuracies in the previous content were corrected: falsy-value count,
  "pass by reference" wording, `innerHTML` script execution, fetch rejection
  behavior, `for...in` inheritance, `sort` string comparison, and month indexing.

## Verification steps

1. `node _PLATFORM/scripts/build-content-index.mjs` regenerates the lesson HTML.
2. `cd _PLATFORM/app && npm run verify` runs type checking, the test suite, and
   the production build.
3. Lesson pages are inspected after generation for structure (numbered h2/h3)
   and for the presence of references and review questions.

## Remaining work

- The capstone in `PROJECT.md` is a specification; add a graded lab manifest if
  automated checks are required.
- Deepen JSON coverage with a standalone lesson if the module scope expands.
- The quiz was reviewed for accuracy and alignment; see `02 — Practice & Challenges`.
