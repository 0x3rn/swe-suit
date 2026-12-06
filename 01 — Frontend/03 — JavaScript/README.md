# 03 — JavaScript (Complete Learning Hub)

This folder is your self-contained, **100% official-spec JavaScript learning hub** (covering the complete MDN JavaScript Guide & Reference and ECMAScript / ECMA-262 through ES2025/2026) in plain, beginner-friendly language with runnable code examples.

## Study Order

### [01 — Core Lessons](./01%20%E2%80%94%20Core%20Lessons)

#### Part 1: Fundamentals
1. `1. variablesAndDataTypes.js` — `let`/`const`/`var`, scope, all 8 types, coercion, all 8 falsy values, hoisting & TDZ, Strict Mode, literals & ASI
2. `2. operators.js` — Arithmetic, assignment, strict vs loose equality, short-circuiting, `??`, ternary, relational, precedence, bitwise
3. `3. controlFlow(Conditionals and Loops).js` — `if`/`else`, `switch` (fall-through), `for`, `while`, `do...while`, nested loops, `break`/`continue`/labels, `for...of` & `for...in`
4. `4. functions.js` + `callbacks.js` + `closures.js` + `variableScope.js` — Declarations, expressions, arrows, default/rest params, guard clauses, HOFs, callbacks, closures, IIFE
5. `5. arrays.js` + `5.1. arrayForEach().js` + `array.js` + `arrayProperties.js` + `arrayFunctions(methods).js` + `arrayLoops.js` — Full Array mastery including ES2023–2025 (`toSorted`, `toReversed`, `toSpliced`, `with`, `at`, `findLast`, `Object.groupBy`, `Array.fromAsync`)
6. `6. objects.js` + `Object Oriented JavaScript/objectOrientedJavaScript.js` + `json.js` + `JSON2.js` — Objects, `this` trap, `?.`, classes, inheritance, `#private` fields, getters/setters, `static`, JSON + `replacer`/`reviver`/`toJSON()`/`structuredClone()`

#### Part 2: Browser, Errors, Async & Modules
7. `7. domManipulation.js` — Selecting, traversing, content & XSS safety, `classList`, datasets, inserting & removing nodes
8. `8. eventsAndEventsListeners.js` — Event listeners, Event object, `preventDefault`, bubbling, delegation, `once`, cleanup, `DOMContentLoaded`
9. `9. errorHandling.js` — `try`/`catch`/`finally`, `throw`, native & custom `Error` classes, `Error.cause`, `AggregateError`, optional `catch`, global handlers
10. `10. asynchronousJavaScript(Callbacks, Promises, Async-Await).js` — Event Loop, Microtasks vs Macrotasks, Promises, `all`/`allSettled`/`race`/`any`/`withResolvers`/`try`, `async`/`await`, timers, `AbortController`
11. `11. ES6+Features.js` — Template literals, destructuring, spread/rest, `?.`, `??`, logical assignment, quick Map/Set intro
12. `12. webAPIs(Fetch, Local Storage).js` — `localStorage`/`sessionStorage`, JSON serialization, `fetch()` GET/POST, `!response.ok` trap, `URL` builder
13. `13. modules.js` — ES Modules (`export`/`import`), aliasing, `* as`, barrel files, dynamic `import()`, top-level `await`, `import.meta`, live bindings, Import Attributes, ESM vs CJS

#### Part 3: Complete Official JS Mastery (Deep & Modern JS)
14. `14. stringsAndTextProcessing.js` — Immutability, all String methods, `localeCompare`, UTF-16/emoji traps, Unicode normalization, Tagged Template Literals & `String.raw`
15. `15. numbersMathDatesAndIntl.js` — IEEE 754 precision, `BigInt`, full `Number` API, `Object.is()`, `Math`, `Date` & `Temporal`, full `Intl` API
16. `16. regularExpressions(RegExp).js` — Flags, character classes, greedy vs lazy quantifiers, anchors, named groups, backreferences, lookarounds, all JS RegEx methods, `/g` trap & `RegExp.escape`
17. `17. deepFunctions(This, CallApplyBind, Recursion, Functional).js` — All 5 `this` rules, `call`/`apply`/`bind`, Recursion, Pure Functions, Currying, `pipe()`, Memoize, Debounce & Throttle
18. `18. prototypesClassesAndPropertyDescriptors.js` — Prototype Chain, `Object.create`, `Object.hasOwn`, what `new` does, `new.target`, Property Descriptors, `Object.fromEntries`, advanced `#private` methods, `static {}` blocks, brand checks, Mixins
19. `19. keyedCollections(Map, Set, WeakMap, WeakSet).js` — Full `Map` + `Map.groupBy`, Full `Set` + ES2025 Set math (`union`, `intersection`, `difference`, etc.), `WeakMap` & `WeakSet`
20. `20. iteratorsAndGenerators.js` — `[Symbol.iterator]`, `function*`, `yield`/`yield*`, lazy infinite sequences, `async function*` + `for await...of`, ES2025 Iterator Helpers
21. `21. metaprogramming(Symbol, Proxy, Reflect).js` — Unique & global Symbols, Well-Known Symbols (`toPrimitive`, `toStringTag`, `hasInstance`), `Proxy` traps & reactivity, `Proxy.revocable`, `Reflect`
22. `22. binaryDataAndTypedArrays.js` — `ArrayBuffer`, `TypedArrays` (`Uint8Array`, `Uint8ClampedArray`, etc.), `DataView`, `TextEncoder`/`TextDecoder`, `Blob`, Base64, `SharedArrayBuffer` & `Atomics`
23. `23. memoryManagementAndModernJS.js` — Garbage Collection & 5 Memory Leaks, `WeakRef`/`FinalizationRegistry`, Strict Mode rules, remaining operators (`>>>`, `&&=`, `void`, `,`), Explicit Resource Management (`using`/`Symbol.dispose`), and Browser Platform APIs map

*(Plus quick-reference recap files: `mainJS.js` and `advanced js.js`.)*

---

### [02 — Practice & Challenges](./02%20%E2%80%94%20Practice%20%26%20Challenges)
- **`interactive-js-challenges.html`** — Double-click to open an offline **Interactive JS Arcade** in your browser (20-question Predict-the-Output Quiz + 8 live auto-graded coding challenges with hints & solutions!).
- Plus 19 hands-on practice scripts and coding challenges (variables, control flow, loops, functions, arrays, and ATM closures).

### [03 — Interview Prep](./03%20%E2%80%94%20Interview%20Prep)
- `interview questions.js` (Questions 1–100: Core JS)
- `interview questions advanced.js` (Questions 101–200: Under-the-Hood & Senior JS)

### [_unrelated](./_unrelated)
- `ai.tsx` — Preserved from the old `Learning JS` folder (unrelated TypeScript AI contract analyzer; safe to move or delete).

### [AUDIT.md](./AUDIT.md)
Complete before-and-after coverage audit against official MDN & ECMA-262 documentation.
