/**
 * JAVASCRIPT LESSON 17: FUNCTION BINDING, RECURSION, AND FUNCTIONAL PATTERNS
 *
 * Scope: the `this` binding rules, call/apply/bind, recursion and stack limits,
 * pure functions, currying and partial application, composition, memoization,
 * debouncing, and throttling.
 */

// ============================================================================
// 1. The this binding
// ============================================================================

/*
 * For ordinary functions, `this` is determined by the call site, not by where
 * the function was defined. Arrow functions do not have their own `this`; they
 * capture the surrounding lexical `this`. The binding rules, in precedence
 * order, are: new, explicit binding, implicit binding, and default binding.
 */

// ---------------------------------------------------------
// 1.1 Implicit binding
// ---------------------------------------------------------
// When a function is called as a property of an object, `this` is that object.

const player = {
    name: "Kratos",
    greet() {
        return `I am ${this.name}`;
    },
};

console.log(player.greet()); // Output: I am Kratos

// The binding depends on the call expression, not on the property access that
// produced the function:
const detachedGreet = player.greet;
// detachedGreet(); // TypeError in strict mode: this is undefined

// ---------------------------------------------------------
// 1.2 Default binding and strict mode
// ---------------------------------------------------------
// A plain call in strict mode or a module gives `this` the value undefined. In
// sloppy mode, the global object is used instead. Class bodies and modules are
// always strict.

function showThis() {
    return this;
}

console.log(typeof showThis()); // Output: object (browser global object in sloppy mode)

// ---------------------------------------------------------
// 1.3 Arrow functions
// ---------------------------------------------------------
// Arrow functions close over `this` from the enclosing scope. They cannot be
// bound with call, apply, or bind, and they are not constructors.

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
 * call(thisArg, ...args) invokes the function with an explicit this.
 * apply(thisArg, argsArray) does the same, taking arguments as an array-like.
 * bind(thisArg, ...partialArgs) returns a new function with `this` and any
 * given arguments fixed.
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

// bind also restores a detached method:
const safeGreet = player.greet.bind(player);
console.log(safeGreet()); // Output: I am Kratos

// A bound function called with new ignores the bound this and uses the newly
// created object, while keeping the bound arguments.

// ============================================================================
// 3. Recursion
// ============================================================================

/*
 * A recursive function calls itself with a smaller input until a base case is
 * reached. Every recursive function requires a base case and a recursive case
 * that moves toward it. Each call adds a frame to the call stack; exceeding the
 * host limit throws RangeError (Maximum call stack size exceeded).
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
// Recursion is appropriate for arbitrarily nested structures, such as a
// directory tree or a comment thread.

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
// Deep recursion can overflow the stack. Convert to an explicit stack or a loop
// when depth is unbounded. Tail-call optimization is not guaranteed in
// JavaScript engines; do not rely on it.

function sumTo(n) {
    return n === 0 ? 0 : n + sumTo(n - 1);
}

console.log(sumTo(1000)); // Output: 500500
// sumTo(100000); // RangeError: Maximum call stack size exceeded

// ============================================================================
// 4. Pure functions
// ============================================================================

/*
 * A pure function returns the same output for the same inputs and produces no
 * observable side effects. Purity makes functions easier to test, cache, and
 * compose. Functions that read or write external state are impure by
 * definition.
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
 * Currying transforms a function of several arguments into a chain of unary
 * functions. Partial application fixes some arguments now and supplies the
 * rest later. The two are related but not identical.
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
// Composition combines functions so that the output of one becomes the input
// of the next. pipe applies left to right; compose applies right to left.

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
 * Memoization caches a function's results by argument key. It is effective
 * only for pure functions, because cached results must remain valid. The cache
 * key must distinguish all distinct inputs.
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

// JSON.stringify keys lose values that are not JSON-serializable, collapse
// object key order in some cases, and throw on BigInt or circular structures.
// Use a purpose-built key function when inputs are not primitives.

// ============================================================================
// 7. Debouncing and throttling
// ============================================================================

/*
 * Debouncing delays a call until a period of inactivity has passed. Throttling
 * limits calls to at most one per interval. Both return a wrapper function and
 * preserve the call-site this and arguments.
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

// Production implementations add leading/trailing options and a cancel method.
// Both wrappers should be cleared when the component or listener is disposed.

// ============================================================================
// 8. Common errors and edge cases
// ============================================================================

/*
 * 1. Assuming `this` is fixed at definition time for ordinary functions.
 * 2. Passing a method as a callback without binding it.
 * 3. Using an arrow function where a dynamic `this` is required.
 * 4. Calling bind repeatedly on an already bound function; this cannot be
 *    rebound.
 * 5. Recursion without a base case, or with a base case that is not reached.
 * 6. Relying on tail-call optimization for deep recursion.
 * 7. Memoizing an impure function or using a key that cannot distinguish
 *    inputs.
 * 8. Expecting bind to change an arrow function's this.
 * 9. Debouncing per render or per request without clearing the previous timer.
 * 10. Throttling with a wrapper that does not forward arguments or this.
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
