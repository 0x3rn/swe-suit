/**
 * JAVASCRIPT LESSON 23: MEMORY MANAGEMENT, STRICT MODE, AND RESOURCE CLEANUP
 *
 * Scope: the memory lifecycle and garbage collection, common leak sources,
 * WeakRef and FinalizationRegistry, strict mode, remaining operators and
 * statements, and explicit resource management. Platform APIs are summarized;
 * their reference documentation lives in the Browser & Web APIs module.
 */

// ============================================================================
// 1. Memory lifecycle and garbage collection
// ============================================================================

/*
 * Values move through allocation, use, and release. JavaScript uses automatic
 * garbage collection based on reachability: an object is collectible when no
 * root can reach it. Roots include the global environment, active stack frames,
 * and closures still in use. Modern engines use generational collectors that
 * reclaim young objects quickly and compact longer-lived objects; the exact
 * algorithm is an implementation detail.
 */

// A value remains reachable while a live binding refers to it:
let config = { theme: "dark" };
config = null; // the previous object is now unreachable (assuming no other reference)

// Cycles are not a problem for reachability-based collectors:
const parent = {};
const child = {};
parent.child = child;
child.parent = parent;
// Both become collectible once no root can reach either object.

// ============================================================================
// 2. Common leak sources
// ============================================================================

/*
 * A leak is memory that remains reachable after it is no longer needed. The
 * common causes are unintentional references. The fix is almost always to
 * release the reference explicitly or use a weak collection.
 */

// ---------------------------------------------------------
// 2.1 Accidental globals
// ---------------------------------------------------------
// Assigning to an undeclared identifier creates a global in sloppy mode and a
// persistent property on globalThis. Strict mode and modules turn the assignment
// into a ReferenceError.

// sloppyCounter = 1; // sloppy mode: creates a global; strict mode: ReferenceError

// ---------------------------------------------------------
// 2.2 Timers and intervals
// ---------------------------------------------------------
// A timer callback keeps its closure alive until the timer fires or is cleared.
// Intervals must be cleared explicitly.

const intervalId = setInterval(() => {
    // work
}, 1000);
clearInterval(intervalId);

// ---------------------------------------------------------
// 2.3 Event listeners
// ---------------------------------------------------------
// Listeners attached to a long-lived target keep their closures and captured
// values alive. removeEventListener requires the same reference, or an
// AbortSignal can remove several listeners at once.

const controller = new AbortController();
document.addEventListener("keydown", () => {}, { signal: controller.signal });
controller.abort();

// ---------------------------------------------------------
// 2.4 Detached DOM nodes
// ---------------------------------------------------------
// Removing an element from the document does not release it if a JavaScript
// reference still points to it. Removing the reference makes the subtree
// collectible.

const detached = document.createElement("div");
// detached.remove(); // detach from the DOM when appropriate
// detached = null;   // release the JavaScript reference

// ---------------------------------------------------------
// 2.5 Unbounded caches and retained closures
// ---------------------------------------------------------
// A Map that only ever grows retains every key and value. Use a WeakMap when the
// keys are objects and lifetime should follow the key, or bound the cache with
// an eviction policy.

const cache = new Map();
// cache.set(key, value); // needs an eviction strategy

// ============================================================================
// 3. WeakRef and FinalizationRegistry
// ============================================================================

/*
 * WeakRef holds a weak reference; deref() returns the object or undefined after
 * collection. FinalizationRegistry registers a cleanup callback that may run
 * after an object is collected. Collection and callbacks are not guaranteed to
 * occur at a particular time, so neither is suitable for correctness-critical
 * cleanup. Prefer explicit close/dispose methods.
 */

let texture = { name: "large texture" };
const reference = new WeakRef(texture);
console.log(reference.deref()?.name); // Output: large texture

const registry = new FinalizationRegistry((name) => {
    console.log("collected", name);
});
registry.register(texture, "large texture");

texture = null; // the entry is eligible for collection; the callback may run later

// WeakRef does not keep the referent alive. The callback may never run if the
// program ends or the object is retained elsewhere.

// ============================================================================
// 4. Strict mode
// ============================================================================

/*
 * Strict mode is enabled by a "use strict" directive at the start of a script
 * or function, and is automatic in modules and class bodies. It converts several
 * silent failures into errors and fixes the default value of this.
 */

(function strictExample() {
    "use strict";
    console.log(this); // Output: undefined

    // Undeclared assignment throws:
    // undeclared = 1; // ReferenceError

    // Assignment to a frozen property throws:
    const frozen = Object.freeze({ value: 1 });
    try {
        frozen.value = 2;
    } catch (error) {
        console.log(error.name); // Output: TypeError
    }

    // Duplicate parameter names are a SyntaxError in a strict function:
    // function duplicate(a, a) {}
})();

/*
 * Strict mode also forbids the with statement, octal literals such as 010,
 * deleting variables or non-configurable properties, and writing to
 * non-writable properties. Modules, class bodies, and functions declared with
 * the directive all use it.
 */

// ============================================================================
// 5. Remaining operators and statements
// ============================================================================

/*
 * These operators complete the expression grammar. Most are rarely needed in
 * application code, but they appear in specifications, generated code, and
 * minified output.
 */

// ---------------------------------------------------------
// 5.1 Unsigned right shift
// ---------------------------------------------------------
// >>> converts the left operand to an unsigned 32-bit integer, then shifts.
console.log(-1 >>> 0); // Output: 4294967295
console.log(-1 >> 0); // Output: -1 (signed shift)

// ---------------------------------------------------------
// 5.2 Logical assignment
// ---------------------------------------------------------
// &&= assigns only when the left operand is truthy. ||= assigns when falsy;
// ??= assigns when null or undefined.

let currentUser = { name: "Ada" };
currentUser &&= { ...currentUser, active: true };
console.log(currentUser); // Output: { name: 'Ada', active: true }

// ---------------------------------------------------------
// 5.3 Unary plus and void
// ---------------------------------------------------------
console.log(+"42"); // Output: 42
console.log(typeof +"42"); // Output: number

console.log(void 0); // Output: undefined
console.log(void console.log("evaluated")); // Output: undefined

// ---------------------------------------------------------
// 5.4 Comma operator
// ---------------------------------------------------------
// The comma operator evaluates operands left to right and returns the last
// value. It is common in for headers.
const lastValue = (1 + 1, 2 + 2, 10 * 5);
console.log(lastValue); // Output: 50

// ---------------------------------------------------------
// 5.5 debugger
// ---------------------------------------------------------
// The debugger statement pauses execution when a debugger is attached; it has
// no effect otherwise. Remove it before shipping production code.

// ============================================================================
// 6. eval and with
// ============================================================================

/*
 * eval executes a string as code in the current scope. It is a security risk
 * with untrusted input, prevents static analysis, and defeats engine
 * optimizations. The with statement extends the scope chain with an object and
 * is forbidden in strict mode. Avoid both; use JSON.parse, explicit property
 * access, or a designed plugin boundary instead.
 */

// Indirect eval (0, eval) runs in global scope; direct eval sees local bindings.
// Neither is appropriate for untrusted input.

// ============================================================================
// 7. Explicit resource management
// ============================================================================

/*
 * The explicit resource management proposal adds `using` and `await using`
 * declarations. A resource with a Symbol.dispose method (sync) or Symbol.asyncDispose
 * method (async) is disposed automatically when the block exits, including on
 * throw. Support varies by runtime and toolchain; the feature is not part of
 * every ECMAScript edition.
 */

const supportsDispose = typeof Symbol.dispose === "symbol";
console.log(supportsDispose);

// Illustrative form; requires runtime support:
// function openFile() {
//     return {
//         read: () => "data",
//         [Symbol.dispose]() { console.log("closed"); },
//     };
// }
// {
//     using file = openFile();
//     console.log(file.read());
// }

// Until the feature is available, the equivalent is try/finally with an explicit
// close method.

// ============================================================================
// 8. Platform APIs
// ============================================================================

/*
 * ECMAScript defines the language; the host defines platform APIs. In a browser
 * these include fetch, AbortController, FormData, WebSocket, EventSource, Web
 * Storage, IndexedDB, the Cache API, IntersectionObserver, ResizeObserver,
 * MutationObserver, Web Workers, Service Workers, Streams, Web Crypto, History,
 * Clipboard, Geolocation, Canvas, WebGL, Web Audio, and requestAnimationFrame.
 * They are specified by WHATWG and W3C documents, not by ECMA-262, and their
 * availability depends on the host and secure-context requirements.
 */

// ============================================================================
// 9. Common errors and edge cases
// ============================================================================

/*
 * 1. Assuming garbage collection runs at a particular time; it does not.
 * 2. Relying on FinalizationRegistry for required cleanup; it may never run.
 * 3. Holding references to removed DOM nodes.
 * 4. Forgetting to clear intervals or abort listeners.
 * 5. Growing a cache without an eviction policy.
 * 6. Using eval on user input; it is a code injection risk.
 * 7. Depending on strict-mode behavior while writing sloppy-mode scripts.
 * 8. Assuming `using` is supported in every runtime.
 * 9. Treating platform APIs as part of the language; their availability
 *    differs by host and context.
 * 10. Using WeakRef where a strong reference is required; the referent may be
 *     gone on the next deref.
 */

// ============================================================================
// 10. References
// ============================================================================

/*
 * MDN: Memory management
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Memory_management
 *
 * MDN: WeakRef
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakRef
 *
 * MDN: FinalizationRegistry
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/FinalizationRegistry
 *
 * MDN: Strict mode
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Strict_mode
 *
 * MDN: Expressions and operators
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators
 *
 * TC39: Explicit resource management
 * https://tc39.es/proposal-explicit-resource-management/
 *
 * ECMA-262
 * https://tc39.es/ecma262/
 */

// ============================================================================
// 11. Review questions
// ============================================================================

/*
 * 1. What makes an object reachable, and when is it collectible?
 * 2. Name the five common leak sources and one mitigation for each.
 * 3. Why is WeakRef unsuitable as the only reference to an object?
 * 4. Why can FinalizationRegistry callbacks not be used for correctness?
 * 5. Which strict-mode rules change behavior compared with sloppy mode?
 * 6. What does >>> do differently from >>?
 * 7. What do &&=, ||=, and ??= each test before assigning?
 * 8. Why are eval and with discouraged?
 * 9. What does a using declaration require of a resource?
 * 10. Why are fetch and localStorage not part of ECMAScript?
 */
