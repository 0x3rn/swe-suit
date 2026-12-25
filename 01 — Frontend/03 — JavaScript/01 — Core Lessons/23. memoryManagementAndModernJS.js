/**
 * JAVASCRIPT LESSON 23: MEMORY MANAGEMENT, STRICT MODE, AND RESOURCE CLEANUP
 *
 * This lesson explains how JavaScript frees unused memory automatically, how
 * common memory leaks happen, and how strict mode, rare operators, and resource
 * cleanup (`using` / `try...finally`) work in modern code.
 */

// ============================================================================
// 1. Memory lifecycle and garbage collection
// ============================================================================

/*
 * JavaScript allocates memory when you create values and frees it automatically
 * through garbage collection. An object is safe to delete once nothing
 * reachable—like globals, active function calls, or live closures—can still
 * point to it. (Engines handle circular references fine because neither object
 * is reachable from the outside.)
 */

// An object stays in memory while any variable still points to it:
let config = { theme: "dark" };
config = null; // the previous object is now unreachable (assuming no other reference)

// Circular references do not trap memory in modern collectors:
const parent = {};
const child = {};
parent.child = child;
child.parent = parent;
// Both become collectible once no root can reach either object.

// ============================================================================
// 2. Common leak sources
// ============================================================================

/*
 * A memory leak happens when data you no longer need stays reachable by
 * accident, so the garbage collector cannot free it. Most leaks come from
 * forgetting to clear references, timers, or event listeners.
 */

// ---------------------------------------------------------
// 2.1 Accidental globals
// ---------------------------------------------------------
// Assigning to a variable you forgot to declare creates a global in sloppy
// mode, keeping it alive forever. Strict mode and ES modules throw a
// `ReferenceError` instead.

// sloppyCounter = 1; // sloppy mode: creates a global; strict mode: ReferenceError

// ---------------------------------------------------------
// 2.2 Timers and intervals
// ---------------------------------------------------------
// An active timer keeps everything its callback uses in memory until it runs
// or you cancel it. Always clear intervals when you are done.

const intervalId = setInterval(() => {
    // work
}, 1000);
clearInterval(intervalId);

// ---------------------------------------------------------
// 2.3 Event listeners
// ---------------------------------------------------------
// A listener on `window` or `document` keeps its callback's variables alive.
// Remove it with `removeEventListener` (passing the same function) or cancel
// a whole group at once with an `AbortController`.

const controller = new AbortController();
document.addEventListener("keydown", () => {}, { signal: controller.signal });
controller.abort();

// ---------------------------------------------------------
// 2.4 Detached DOM nodes
// ---------------------------------------------------------
// Removing a DOM node from the page does not free it if a variable still
// points to it. Set that variable to `null` once you no longer need it.

const detached = document.createElement("div");
// detached.remove(); // detach from the DOM when appropriate
// detached = null;   // release the JavaScript reference

// ---------------------------------------------------------
// 2.5 Unbounded caches and retained closures
// ---------------------------------------------------------
// A `Map` that only grows will eat memory forever. Use a `WeakMap` for
// object keys, or enforce a maximum size and drop old entries.

const cache = new Map();
// cache.set(key, value); // needs an eviction strategy

// ============================================================================
// 3. WeakRef and FinalizationRegistry
// ============================================================================

/*
 * `WeakRef` lets you point at an object without keeping it alive—call
 * `.deref()` to get the object, or `undefined` if memory was already freed.
 * `FinalizationRegistry` registers a callback to run after cleanup. Because
 * garbage-collection timing is unpredictable, never rely on either for required
 * cleanup—call explicit `close()` or `dispose()` methods instead.
 */

let texture = { name: "large texture" };
const reference = new WeakRef(texture);
console.log(reference.deref()?.name); // Output: large texture

const registry = new FinalizationRegistry((name) => {
    console.log("collected", name);
});
registry.register(texture, "large texture");

texture = null; // the entry is eligible for collection; the callback may run later

// Neither tool forces cleanup to run—if your program exits first, a
// `FinalizationRegistry` callback may never fire.

// ============================================================================
// 4. Strict mode
// ============================================================================

/*
 * Strict mode (`"use strict"`, automatic inside ES modules and classes) turns
 * quiet bugs into clear errors and sets `this` to `undefined` for standalone
 * function calls.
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
 * Strict mode also blocks `with`, legacy octal literals like `010`, deleting
 * variables or non-configurable properties, and assigning to read-only fields.
 */

// ============================================================================
// 5. Remaining operators and statements
// ============================================================================

/*
 * You will rarely write these by hand in app code, though you will spot them
 * in minified bundles, libraries, and bit-manipulation code.
 */

// ---------------------------------------------------------
// 5.1 Unsigned right shift
// ---------------------------------------------------------
// `>>>` treats the left side as an unsigned 32-bit integer before shifting.
console.log(-1 >>> 0); // Output: 4294967295
console.log(-1 >> 0); // Output: -1 (signed shift)

// ---------------------------------------------------------
// 5.2 Logical assignment
// ---------------------------------------------------------
// `&&=` assigns only if truthy, `||=` only if falsy, `??=` only if `null`/`undefined`.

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
// Runs each expression left to right and returns the last one (handy inside `for` headers).
const lastValue = (1 + 1, 2 + 2, 10 * 5);
console.log(lastValue); // Output: 50

// ---------------------------------------------------------
// 5.5 debugger
// ---------------------------------------------------------
// Pauses execution when DevTools or a debugger is attached. Remove before shipping.

// ============================================================================
// 6. eval and with
// ============================================================================

/*
 * `eval()` runs a string as live code—dangerous with untrusted input, hard to
 * read, and slow for the engine. `with` blurs variable scope and is banned in
 * strict mode. Avoid both; use `JSON.parse()` or normal property lookups.
 */

// Indirect `(0, eval)(code)` runs in global scope; direct `eval(code)` can see
// local variables. Neither is safe for untrusted user text.

// ============================================================================
// 7. Explicit resource management
// ============================================================================

/*
 * The explicit resource management proposal adds `using` and `await using`.
 * Objects with a `[Symbol.dispose]()` or `[Symbol.asyncDispose]()` method get
 * cleaned up automatically when leaving the block, even if an error is thrown.
 * Check your runtime or bundler before using it.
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

// Where `using` is not available yet, clean up with `try/finally` and a `close()` method.

// ============================================================================
// 8. Platform APIs
// ============================================================================

/*
 * JavaScript itself (ECMAScript) only defines the core language. Features like
 * `fetch`, `AbortController`, `FormData`, `WebSocket`, `localStorage`,
 * `IndexedDB`, `Streams`, `Web Crypto`, `Canvas`, and `requestAnimationFrame`
 * come from the host environment (browser or Node.js) and vary by platform.
 * See the Browser & Web APIs module for full guides on those APIs.
 */

// ============================================================================
// 9. Common errors and edge cases
// ============================================================================

/*
 * 1. Expecting garbage collection to run on a predictable schedule.
 * 2. Relying on `FinalizationRegistry` to run essential cleanup code.
 * 3. Keeping JavaScript references to removed DOM elements.
 * 4. Forgetting to clear `setInterval` timers or abort event listeners.
 * 5. Letting an in-memory cache (`Map`) grow forever with no eviction limit.
 * 6. Running `eval()` on user input (major code-injection security hole).
 * 7. Writing non-module scripts assuming strict mode is turned on automatically.
 * 8. Using `using` declarations without checking runtime or transpiler support.
 * 9. Assuming browser APIs like `fetch` or `localStorage` exist in every JS host.
 * 10. Holding only a `WeakRef` to an object you still need later (`deref()` can return `undefined`).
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
