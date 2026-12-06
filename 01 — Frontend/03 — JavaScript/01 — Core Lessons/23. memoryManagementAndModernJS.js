/**
 * ============================================================================
 * JAVASCRIPT MASTERCLASS: TOPIC 23 - MEMORY MANAGEMENT, STRICT MODE,
 * LANGUAGE EDGE CASES, EXPLICIT RESOURCE MANAGEMENT & PLATFORM APIS
 * ============================================================================
 * This final Masterclass file closes every remaining corner of the official
 * MDN JavaScript Guide & Reference and ECMAScript specification:
 *   1. Memory Lifecycle, Garbage Collection & the 5 Classic Memory Leaks
 *   2. WeakRef & FinalizationRegistry
 *   3. Strict Mode ("use strict") Complete Rules
 *   4. Remaining Operators & Statements (`>>>`, `void`, `,`, `debugger`, `with`, `eval`)
 *   5. Explicit Resource Management (`using`, `await using`, `Symbol.dispose`)
 *   6. Complete Map of Advanced Browser Platform APIs
 *
 * No external tutorials needed. Congratulations on reaching 100% JS coverage!
 */


// ============================================================================
// PART 1: MEMORY LIFECYCLE & GARBAGE COLLECTION (How JS Frees Memory)
// ============================================================================
/*
 * Every value in JavaScript follows a 3-step lifecycle:
 *   1. ALLOCATE: Creating variables, objects, functions, arrays reserves memory.
 *   2. USE:      Reading and writing those values.
 *   3. RELEASE:  When values are no longer needed, memory is reclaimed.
 *
 * HOW GARBAGE COLLECTION WORKS (Mark-and-Sweep):
 * JavaScript uses REACHABILITY. Starting from "Roots" (global variables, active
 * call stack variables, closures still in use), the engine MARKS every object
 * it can reach by following references. Anything UNMARKED (unreachable) is
 * SWEPT (deleted) from memory automatically — even circular references!
 *
 * THE 5 CLASSIC JAVASCRIPT MEMORY LEAKS (AND HOW TO PREVENT THEM):
 *   1. Accidental Globals: Writing `x = 10` without `let/const` attaches `x` to
 *      `window` forever. FIX: Always use Strict Mode / ES Modules!
 *   2. Forgotten Timers: `setInterval(...)` keeps referencing everything in its
 *      callback until you call `clearInterval(id)`.
 *   3. Unremoved Event Listeners: Removing a UI component without calling
 *      `removeEventListener` (or passing `{ signal: abortController.signal }`).
 *   4. Detached DOM Nodes: Removing an element from HTML while a JS variable or
 *      array still holds a reference to that element keeps the whole subtree alive.
 *   5. Unbounded Caches / Closures: Storing objects forever in a `Map` or global
 *      array. FIX: Use `WeakMap` or set a max cache size (LRU eviction).
 */


// ============================================================================
// PART 2: WeakRef & FinalizationRegistry (Advanced — Use Sparingly!)
// ============================================================================
/*
 * - `WeakRef(obj)` holds a weak reference to an object WITHOUT stopping the
 *   Garbage Collector from deleting it. Call `ref.deref()` to get the object
 *   (or `undefined` if it was already collected).
 * - `FinalizationRegistry(cb)` lets you register a cleanup callback that MAY
 *   run after a watched object is garbage-collected.
 *
 * OFFICIAL MDN WARNING: Never rely on WeakRef/FinalizationRegistry for critical
 * cleanup (GC timing is unpredictable!). Prefer explicit cleanup (`close()` / `using`).
 */
let bigResource = { name: "Large Texture Buffer" };
const weakRef = new WeakRef(bigResource);
console.log("2. WeakRef deref while alive:", weakRef.deref()?.name); // "Large Texture Buffer"


// ============================================================================
// PART 3: STRICT MODE ("use strict") — COMPLETE CHECKLIST
// ============================================================================
/*
 * Enabling `"use strict";` at the top of a script or function (AUTOMATIC inside
 * ES Modules and `class` bodies!) fixes historic JS footguns:
 *   1. Undeclared variables throw ReferenceError (no accidental globals!).
 *   2. Assigning to read-only / frozen properties throws TypeError (no silent fail).
 *   3. Deleting variables, functions, or non-configurable props throws error.
 *   4. Duplicate parameter names (`function f(a, a) {}`) throw SyntaxError.
 *   5. Standalone function `this` is `undefined` (instead of leaking `window`).
 *   6. `with` statement is forbidden (SyntaxError).
 *   7. Legacy octal literals like `010` are forbidden (use `0o10`).
 */
(function testStrictMode() {
    "use strict";
    console.log("3. Standalone `this` in strict mode:", this); // undefined
})();


// ============================================================================
// PART 4: REMAINING OPERATORS & STATEMENTS (100% Spec Completeness)
// ============================================================================

// 1. Unsigned (Zero-Fill) Right Shift (`>>>`)
// Shifts bits right and fills left with 0s (always yields a non-negative 32-bit int!)
console.log("4A. -1 >>> 0 (unsigned 32-bit):", -1 >>> 0); // 4294967295

// 2. Logical AND Assignment (`&&=`) — ES2021
// Only assigns if left side is TRUTHY!
let loggedInUser = { name: "Ada" };
loggedInUser &&= { ...loggedInUser, active: true };
console.log("4B. Logical &&=:", loggedInUser);

// 3. Unary `+` and `-` (Quick numeric coercion / negation)
console.log("4C. Unary +'42':", +"42", "| typeof:", typeof +"42"); // 42 "number"

// 4. `void` Operator -> Evaluates an expression and ALWAYS returns `undefined`
console.log("4D. void 0:", void 0); // undefined

// 5. Comma Operator (`,`) -> Evaluates expressions left-to-right, returns the LAST one
const lastVal = (1 + 1, 2 + 2, 10 * 5);
console.log("4E. Comma operator result:", lastVal); // 50 (often seen in `for` headers)

// 6. `debugger;` Statement -> Pauses execution right there if DevTools is open.

// 7. WHY `eval()` AND `with` SHOULD NEVER BE USED:
//    - `eval(str)` runs arbitrary strings as JS -> massive XSS/code-injection hole
//      and disables engine optimizations.
//    - `with (obj) { ... }` makes variable scope ambiguous and is banned in strict mode.


// ============================================================================
// PART 5: EXPLICIT RESOURCE MANAGEMENT (`using` & `Symbol.dispose`)
// ============================================================================
/*
 * In modern JavaScript (ES2025/2026), resources like file handles, database
 * connections, or locks can clean themselves up AUTOMATICALLY when leaving a
 * block — just like Python's `with` or C#'s `using`!
 *
 * How it works:
 *   - Sync cleanup:  Object defines `[Symbol.dispose]()` -> declare with `using x = ...;`
 *   - Async cleanup: Object defines `[Symbol.asyncDispose]()` -> `await using x = ...;`
 *   - Even if an error is thrown inside the block, JS GUARANTEES dispose() runs!
 *
 * Example syntax:
 *   function openFile() {
 *       return {
 *           read: () => "file data",
 *           [Symbol.dispose]() { console.log("File closed automatically!"); }
 *       };
 *   }
 *   {
 *       using file = openFile();
 *       console.log(file.read());
 *   } // <-- `[Symbol.dispose]()` runs AUTOMATICALLY right here!
 */
const disposeSupported = typeof Symbol.dispose === "symbol";
console.log("5. Symbol.dispose supported in this runtime?", disposeSupported);


// ============================================================================
// PART 6: COMPLETE MAP OF ADVANCED BROWSER PLATFORM APIS
// ============================================================================
/*
 * Core JavaScript (ECMAScript) is the language itself. When running in a web
 * browser, the browser adds Web Platform APIs (covered deeply in `08 — Browser & Web APIs`):
 *
 * 1. NETWORKING & FORMS:
 *    - `fetch()`, `Headers`, `Request`, `Response`, `AbortController`, `AbortSignal.timeout()`
 *    - `FormData` (multipart file & form uploads without manually setting boundaries)
 *    - `WebSocket` (2-way realtime chat/games) & `EventSource` / SSE (1-way server push)
 *
 * 2. STORAGE & CLIENT STATE:
 *    - `localStorage` / `sessionStorage` (5MB strings), `document.cookie` (4KB, sent on HTTP)
 *    - `IndexedDB` (async NoSQL browser database for large structured data & files)
 *    - `Cache API` (HTTP response caching for offline PWAs)
 *
 * 3. OBSERVERS (Zero-polling, high-performance DOM/layout watchers):
 *    - `IntersectionObserver` (lazy-loading images, infinite scroll, ad visibility)
 *    - `ResizeObserver` (reacting when an element changes size)
 *    - `MutationObserver` (watching DOM tree additions/removals/attribute changes)
 *
 * 4. CONCURRENCY, STREAMS & CRYPTO:
 *    - `Web Workers` (background CPU threads) & `Service Workers` (offline proxy/push)
 *    - `ReadableStream` / `WritableStream` / `TransformStream` (processing chunks without RAM spikes)
 *    - `crypto.randomUUID()`, `crypto.getRandomValues()`, `crypto.subtle` (Web Crypto API)
 *
 * 5. DEVICE, GRAPHICS & NAVIGATION:
 *    - `window.history` (`pushState`/`popstate`), `window.location`, `navigator.clipboard`,
 *      `navigator.geolocation`, `Canvas` / `WebGL`, `Web Audio`, `requestAnimationFrame`.
 */
console.log("6. Web Crypto UUID built right into JS runtimes:", crypto.randomUUID());


/**
 * ============================================================================
 * SUMMARY OF TOPIC 23 — 100% JAVASCRIPT CURRICULUM COMPLETE!
 * ============================================================================
 * 1. MEMORY: Mark-and-Sweep GC frees unreachable objects; guard against globals,
 *    timers, listeners, detached DOM nodes, and unbounded caches.
 * 2. WEAKREF / FINALIZATION: Advanced weak references — never rely on GC timing.
 * 3. STRICT MODE: Automatic in ES Modules & Classes; turns silent bugs into errors.
 * 4. EDGE CASES: >>>, &&=, unary +, void, comma operator, debugger; avoid eval/with.
 * 5. RESOURCE MANAGEMENT: `using` / `await using` + `Symbol.dispose` auto-cleanup.
 * 6. WEB PLATFORM: Full map of modern browser APIs ready for `08 — Browser & Web APIs`.
 */
