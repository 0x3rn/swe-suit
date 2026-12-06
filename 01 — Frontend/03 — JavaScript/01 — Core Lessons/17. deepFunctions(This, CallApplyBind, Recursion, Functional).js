/**
 * ============================================================================
 * JAVASCRIPT MASTERCLASS: TOPIC 17 - DEEP FUNCTIONS
 * (`this`, call/apply/bind, Recursion & Functional Programming)
 * ============================================================================
 * You already know how to write functions, callbacks, and closures.
 * Now let's unlock the FOUR concepts that separate everyday coders from senior
 * JavaScript engineers:
 *   1. The 5 rules of `this` + `call()`, `apply()`, and `bind()`
 *   2. Recursion (a function calling itself to solve nested problems)
 *   3. Pure Functions, Currying, Partial Application & Composition
 *   4. Memoization, Debouncing & Throttling (real performance utilities!)
 *
 * No external tutorials needed. Let's master deep JavaScript functions.
 */


// ============================================================================
// PART 1: THE 5 RULES OF `this` (Demystified Forever)
// ============================================================================
/*
 * Forget memorizing random examples. For any normal function, `this` is NOT
 * decided where the function is written — it is decided by HOW it is CALLED!
 * (Exception: Arrow functions have NO `this` of their own; they copy the outer `this`.)
 *
 * THE 5 RULES (in priority order, highest first):
 * 1. `new` Binding:       `new User()` -> `this` is the brand new object.
 * 2. Explicit Binding:    `fn.call(obj)` / `fn.apply(obj)` / `fn.bind(obj)` -> `this` is `obj`.
 * 3. Implicit Binding:    `user.greet()` -> `this` is the object left of the dot (`user`).
 * 4. Default Binding:     `greet()` -> `undefined` in Strict Mode, `globalThis` in sloppy mode.
 * 5. Arrow Function:      Ignores rules 1-4; permanently inherits `this` from enclosing scope.
 */

const player = {
    name: "Kratos",
    greet() {
        return `I am ${this.name}`;
    }
};
console.log("1A. Implicit binding:", player.greet()); // "I am Kratos"

// THE DETACHED METHOD TRAP:
// If you copy a method into a variable and call it standalone, it LOSES `this`!
const detachedGreet = player.greet;
// detachedGreet(); // `this` is undefined (strict) or globalThis -> undefined!


// ============================================================================
// PART 2: call(), apply(), AND bind() (Taking Full Control of `this`)
// ============================================================================

function introduce(city, role) {
    return `${this.name} is a ${role} from ${city}.`;
}

const ada = { name: "Ada" };
const linus = { name: "Linus" };

// 1. call(thisArg, arg1, arg2, ...) -> Calls IMMEDIATELY, args listed with Commas
//    Memory trick: C = Commas!
console.log("2A. call():", introduce.call(ada, "London", "Engineer"));

// 2. apply(thisArg, [arg1, arg2]) -> Calls IMMEDIATELY, args passed as an Array
//    Memory trick: A = Array!
console.log("2B. apply():", introduce.apply(linus, ["Helsinki", "Creator"]));

// 3. bind(thisArg, ...presetArgs) -> Does NOT run yet! Returns a NEW function
//    whose `this` is PERMANENTLY locked (great for event listeners & callbacks!).
const boundAdaIntro = introduce.bind(ada, "London"); // Also pre-fills `city`!
console.log("2C. bind():", boundAdaIntro("Architect"));

// Fixing the detached method trap with bind():
const safeGreet = player.greet.bind(player);
console.log("2D. Fixed detached method:", safeGreet()); // "I am Kratos"


// ============================================================================
// PART 3: RECURSION (A Function That Calls Itself)
// ============================================================================
/*
 * Think of Russian nesting dolls: to find the smallest doll inside, you open a
 * doll, and if there's another doll inside, you repeat the EXACT same step!
 *
 * EVERY recursive function MUST have two parts:
 * 1. BASE CASE: The stopping condition (without this -> Stack Overflow crash!).
 * 2. RECURSIVE CASE: Calling itself with a SMALLER input moving toward the base case.
 */

// Example 1: Classic Factorial (5! = 5 * 4 * 3 * 2 * 1 = 120)
function factorial(n) {
    if (n <= 1) return 1;        // Base case (stops here!)
    return n * factorial(n - 1); // Recursive case (shrinks n toward 1)
}
console.log("3A. factorial(5):", factorial(5)); // 120

// Example 2: REAL-WORLD USE CASE — Summing nested folder sizes (unknown depth!)
// Loops fail easily on arbitrarily deep trees; recursion handles them cleanly!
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
                { name: "banner.jpg", size: 120 }
            ]
        }
    ]
};

function getTotalSize(node) {
    let total = node.size;
    if (node.children) {
        for (const child of node.children) {
            total += getTotalSize(child); // Recurse into every child!
        }
    }
    return total;
}
console.log("3B. Total nested folder size:", getTotalSize(folderTree)); // 177


// ============================================================================
// PART 4: FUNCTIONAL PROGRAMMING (Pure Functions, Currying & Composition)
// ============================================================================

// 1. PURE FUNCTIONS
// A function is PURE if:
//   (a) Same inputs ALWAYS produce the same output.
//   (b) It has ZERO side effects (doesn't mutate outside variables, DOM, or DB).
const addPure = (a, b) => a + b; // Pure! Easy to test, cache, and trust.

// 2. CURRYING (Turning f(a, b, c) into f(a)(b)(c))
// Lets you specialize reusable helper functions cleanly!
const multiply = (a) => (b) => a * b;
const double = multiply(2);
const triple = multiply(3);
console.log("4A. Curried:", double(10), triple(10)); // 20, 30

// 3. PARTIAL APPLICATION (Pre-filling SOME arguments now, the rest later)
const logWithTag = (level, message) => `[${level}] ${message}`;
const logError = logWithTag.bind(null, "ERROR");
console.log("4B. Partial application:", logError("Database timed out"));

// 4. FUNCTION COMPOSITION (Chaining small pure functions like a factory pipeline)
const trim = (s) => s.trim();
const toLower = (s) => s.toLowerCase();
const slugify = (s) => s.replaceAll(" ", "-");

// pipe() runs functions LEFT-TO-RIGHT (output of one feeds into the next!)
const pipe = (...fns) => (initialValue) =>
    fns.reduce((acc, fn) => fn(acc), initialValue);

const createUrlSlug = pipe(trim, toLower, slugify);
console.log("4C. Piped slug:", createUrlSlug("  Learn Modern JavaScript  "));
// "learn-modern-javascript"


// ============================================================================
// PART 5: REAL-WORLD PERFORMANCE PATTERNS (Memoize, Debounce, Throttle)
// ============================================================================

// 1. MEMOIZATION (Caching expensive function results by input)
function memoize(fn) {
    const cache = new Map();
    return function (...args) {
        const key = JSON.stringify(args);
        if (cache.has(key)) {
            return cache.get(key); // Instant cache hit!
        }
        const result = fn.apply(this, args);
        cache.set(key, result);
        return result;
    };
}

let computeCount = 0;
const slowSquare = memoize((n) => {
    computeCount++;
    return n * n;
});
console.log("5A. Memoized:", slowSquare(9), slowSquare(9), "| ran fn:", computeCount, "time");

// 2. DEBOUNCING (Wait until the user STOPS typing for X ms before firing!)
// Use case: Search bar autocomplete so you don't hit your API on every keystroke.
function debounce(fn, delayMs) {
    let timerId;
    return function (...args) {
        clearTimeout(timerId); // Reset the countdown every time it's called!
        timerId = setTimeout(() => fn.apply(this, args), delayMs);
    };
}

// 3. THROTTLING (Allow the function to run AT MOST once every X ms!)
// Use case: Window scroll or mousemove handlers.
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

// Quick demo verifying throttle fires immediately, ignores burst, and works cleanly:
let scrollCalls = 0;
const onScroll = throttle(() => scrollCalls++, 100);
onScroll(); // Runs!
onScroll(); // Ignored (within 100ms)
onScroll(); // Ignored (within 100ms)
console.log("5B. Throttled burst ran:", scrollCalls, "time"); // 1

// Quick demo verifying debounce collapses rapid calls into 1:
const debouncedSearch = debounce((q) => { /* API call with q */ }, 20);
debouncedSearch("j");
debouncedSearch("ja");
debouncedSearch("javascript");


/**
 * ============================================================================
 * SUMMARY OF TOPIC 17
 * ============================================================================
 * 1. `this`: Decided at CALL time (new > call/apply/bind > obj.method > default);
 *    arrow functions inherit lexical `this` permanently.
 * 2. call/apply/bind: call (Commas), apply (Array), bind (returns locked function).
 * 3. RECURSION: Always needs a Base Case (stop) + Recursive Case (shrink problem).
 * 4. FUNCTIONAL: Pure functions, Currying, Partial Application, pipe() composition.
 * 5. PERFORMANCE: Memoize (cache results), Debounce (wait for pause), Throttle (rate limit).
 */
