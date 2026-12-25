/**
 * JAVASCRIPT LESSON 17: FUNCTION BINDING, RECURSION, AND FUNCTIONAL PATTERNS
 *
 * This lesson explains how JavaScript decides what `this` points to, how to
 * set it manually with `call`, `apply`, and `bind`, and how to solve problems
 * cleanly with recursion and functional patterns like memoization and debounce.
 */

// ============================================================================
// 1. The this binding
// ============================================================================

/*
 * In regular functions, `this` depends on how the function is called—not
 * where you wrote it. Arrow functions are different: they borrow `this` from
 * the surrounding scope where they were created.
 *
 * When deciding `this` for a regular function, JavaScript checks four rules
 * from highest priority to lowest: `new`, explicit (`call`/`apply`/`bind`),
 * implicit (`obj.fn()`), and default (plain `fn()`).
 */

// ---------------------------------------------------------
// 1.1 Implicit binding
// ---------------------------------------------------------
// When you call a function as `object.method()`, `this` points to `object`.

const player = {
    name: "Kratos",
    greet() {
        return `I am ${this.name}`;
    },
};

console.log(player.greet()); // Output: I am Kratos

// Save the method into a plain variable and the object link is lost:
const detachedGreet = player.greet;
// detachedGreet(); // TypeError in strict mode: this is undefined

// ---------------------------------------------------------
// 1.2 Default binding and strict mode
// ---------------------------------------------------------
// A standalone function call sets `this` to `undefined` in strict mode, modules,
// and classes. In non-strict ("sloppy") mode, it falls back to the global object.

function showThis() {
    return this;
}

console.log(typeof showThis()); // Output: object (browser global object in sloppy mode)

// ---------------------------------------------------------
// 1.3 Arrow functions
// ---------------------------------------------------------
// Arrow functions keep `this` from the code that wraps them. `call`, `apply`,
// and `bind` cannot change an arrow function's `this`, and you cannot use `new`
// with one.

const counter = {
    count: 0,
    start() {
        const increment = () => {
            this.count += 1; // `this` is counter
        };
        increment();
    },
};

counter.start();
console.log(counter.count); // Output: 1

// ============================================================================
// 2. call, apply, and bind
// ============================================================================

/*
 * These three methods let you control what `this` points to when a regular
 * function runs:
 *
 * - `call(thisArg, a, b)` runs the function now with comma-separated arguments.
 * - `apply(thisArg, [a, b])` runs the function now with an array of arguments.
 * - `bind(thisArg, a)` returns a new function with `this` (and optional starting arguments) locked in for later.
 */

function introduce(city, role) {
    return `${this.name} is a ${role} from ${city}`;
}

const ada = { name: "Ada" };
const linus = { name: "Linus" };

console.log(introduce.call(ada, "London", "engineer")); // Output: Ada is a engineer from London
console.log(introduce.apply(linus, ["Helsinki", "creator"])); // Output: Linus is a creator from Helsinki

const boundAda = introduce.bind(ada, "London");
console.log(boundAda("architect")); // Output: Ada is a architect from London

// `bind` is a handy way to keep a method's `this` intact when passing it around:
const safeGreet = player.greet.bind(player);
console.log(safeGreet()); // Output: I am Kratos

// If you call a bound function with `new`, the new object wins as `this`,
// though any pre-filled arguments still stay bound.

// ============================================================================
// 3. Recursion
// ============================================================================

/*
 * Recursion is when a function calls itself on a smaller piece of the same
 * problem. Every recursive function needs two parts: a base case that stops the
 * calls, and a recursive step that moves closer to that base case.
 *
 * Each call uses a frame on the call stack (memory tracking active calls). Too
 * many nested calls overflow the stack and throw a `RangeError`.
 */

// ---------------------------------------------------------
// 3.1 Factorial
// ---------------------------------------------------------

function factorial(n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}

console.log(factorial(5)); // Output: 120

// ---------------------------------------------------------
// 3.2 Tree traversal
// ---------------------------------------------------------
// Recursion shines on nested data whose depth you do not know upfront, like
// folder trees, JSON objects, or comment threads.

const folderTree = {
    name: "root",
    size: 0,
    children: [
        { name: "index.html", size: 12 },
        {
            name: "assets",
            size: 0,
            children: [
                { name: "logo.png", size: 45 },
                { name: "banner.jpg", size: 120 },
            ],
        },
    ],
};

function totalSize(node) {
    let total = node.size;
    for (const child of node.children ?? []) {
        total += totalSize(child);
    }
    return total;
}

console.log(totalSize(folderTree)); // Output: 177

// ---------------------------------------------------------
// 3.3 Stack limits
// ---------------------------------------------------------
// Very deep recursion crashes the call stack. When input depth can grow large,
// use a loop with your own stack array instead—most JavaScript engines do not
// guarantee tail-call optimization (reusing stack frames).

function sumTo(n) {
    return n === 0 ? 0 : n + sumTo(n - 1);
}

console.log(sumTo(1000)); // Output: 500500
// sumTo(100000); // RangeError: Maximum call stack size exceeded

// ============================================================================
// 4. Pure functions
// ============================================================================

/*
 * A pure function always gives the same output for the same inputs and changes
 * nothing outside itself (no side effects). Because it is self-contained, you
 * can test, cache, and combine pure functions with confidence.
 */

const add = (a, b) => a + b; // pure

let callCount = 0;
const impure = (a) => {
    callCount += 1; // side effect
    return a + callCount;
};

console.log(add(2, 3)); // Output: 5
console.log(add(2, 3)); // Output: 5
console.log(impure(2)); // Output: 3
console.log(impure(2)); // Output: 4

// ============================================================================
// 5. Currying, partial application, and composition
// ============================================================================

/*
 * These patterns build specialized or multi-step functions out of small ones.
 * Currying turns `fn(a, b)` into single-argument steps `fn(a)(b)`. Partial
 * application fixes some arguments up front and leaves the rest for later.
 */

// ---------------------------------------------------------
// 5.1 Currying
// ---------------------------------------------------------

const multiply = (a) => (b) => a * b;
const double = multiply(2);
const triple = multiply(3);
console.log(double(10), triple(10)); // Output: 20 30

// ---------------------------------------------------------
// 5.2 Partial application
// ---------------------------------------------------------

const logWithLevel = (level, message) => `[${level}] ${message}`;
const logError = logWithLevel.bind(null, "ERROR");
console.log(logError("Database timed out")); // Output: [ERROR] Database timed out

// ---------------------------------------------------------
// 5.3 Composition
// ---------------------------------------------------------
// Composition chains functions so one function's output feeds straight into
// the next. `pipe` runs left to right; `compose` runs right to left.

const trim = (text) => text.trim();
const toLowerCase = (text) => text.toLowerCase();
const hyphenate = (text) => text.replaceAll(" ", "-");

const pipe =
    (...fns) =>
    (input) =>
        fns.reduce((value, fn) => fn(value), input);

const slugify = pipe(trim, toLowerCase, hyphenate);
console.log(slugify("  Learn Modern JavaScript  ")); // Output: learn-modern-javascript

// ============================================================================
// 6. Memoization
// ============================================================================

/*
 * Memoization remembers past function outputs so you skip repeating slow work
 * for the same arguments. Only memoize pure functions—otherwise a cached value
 * can go stale—and make sure your cache key uniquely represents every input.
 */

function memoize(fn) {
    const cache = new Map();
    return function (...args) {
        const key = JSON.stringify(args);
        if (cache.has(key)) {
            return cache.get(key);
        }
        const result = fn.apply(this, args);
        cache.set(key, result);
        return result;
    };
}

let computations = 0;
const square = memoize((n) => {
    computations += 1;
    return n * n;
});

console.log(square(9)); // Output: 81
console.log(square(9)); // Output: 81 (cached)
console.log(computations); // Output: 1

// Watch out with `JSON.stringify` as a key: it drops `undefined` and functions,
// throws on `BigInt` or circular objects, and cares about property order. Use
// a custom key builder or nested `Map` when inputs are complex objects.

// ============================================================================
// 7. Debouncing and throttling
// ============================================================================

/*
 * Both patterns tame rapid-fire events like typing, resizing, or scrolling:
 *
 * - Debounce waits until calls stop for `delayMs`, then runs once (great for search boxes).
 * - Throttle runs at most once every `intervalMs` while events keep firing (great for scroll handlers).
 */

// ---------------------------------------------------------
// 7.1 Debounce
// ---------------------------------------------------------

function debounce(fn, delayMs) {
    let timerId;
    return function (...args) {
        clearTimeout(timerId);
        timerId = setTimeout(() => fn.apply(this, args), delayMs);
    };
}

const search = debounce((query) => {
    console.log("Searching", query);
}, 300);

// search("j"); // only the last call within 300 ms runs

// ---------------------------------------------------------
// 7.2 Throttle
// ---------------------------------------------------------

function throttle(fn, intervalMs) {
    let lastRun = 0;
    return function (...args) {
        const now = Date.now();
        if (now - lastRun >= intervalMs) {
            lastRun = now;
            return fn.apply(this, args);
        }
    };
}

let scrollCalls = 0;
const onScroll = throttle(() => {
    scrollCalls += 1;
}, 100);

onScroll();
onScroll();
onScroll();
console.log(scrollCalls); // Output: 1

// Real-world helpers often add leading/trailing options and a `cancel()` method
// so you can clean up pending timers when a component unmounts.

// ============================================================================
// 8. Common errors and edge cases
// ============================================================================

/*
 * 1. Thinking `this` is locked to where a normal function was written.
 * 2. Passing `obj.method` as a callback without binding `this`.
 * 3. Using an arrow function when you need dynamic `this` (like an object method).
 * 4. Calling `.bind()` again expecting it to change an already-bound `this`.
 * 5. Writing recursion with no base case, or one the inputs never reach.
 * 6. Counting on tail-call optimization to prevent stack overflows.
 * 7. Memoizing an impure function or building colliding cache keys.
 * 8. Trying to override an arrow function's `this` with `call`/`apply`/`bind`.
 * 9. Creating a new debounced wrapper on every render so the timer never shares state.
 * 10. Writing throttle/debounce wrappers that drop `this` or arguments.
 */

// ============================================================================
// 9. References
// ============================================================================

/*
 * MDN: this
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this
 *
 * MDN: Function.prototype.call
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/call
 *
 * MDN: Function.prototype.apply
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/apply
 *
 * MDN: Function.prototype.bind
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/bind
 *
 * MDN: Functions
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions
 *
 * MDN: Closures
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures
 *
 * ECMA-262: Function objects
 * https://tc39.es/ecma262/#sec-function-objects
 */

// ============================================================================
// 10. Review questions
// ============================================================================

/*
 * 1. State the this binding rules in precedence order.
 * 2. Why does a detached method lose its this, and what are two ways to restore
 *    it?
 * 3. What is the difference between call, apply, and bind?
 * 4. What are the two required parts of a recursive function, and what error
 *    indicates the base case is not reached?
 * 5. Define a pure function and give an example of an impure function.
 * 6. Distinguish currying from partial application.
 * 7. Why is memoization only valid for pure functions, and what makes a cache
 *    key unreliable?
 * 8. Explain the difference between debounce and throttle with one UI use case
 *    for each.
 */
