/**
 * ============================================================================
 * JAVASCRIPT MASTERCLASS: TOPIC 20 - ITERATORS & GENERATORS
 * ============================================================================
 * Have you ever wondered WHY `for...of`, spread `[...x]`, and destructuring
 * `const [a, b] = x` work on Arrays, Strings, Maps, AND Sets?
 *
 * Because they all follow one shared contract: the ITERATION PROTOCOL!
 * And with GENERATORS (`function*`), you can write functions that PAUSE halfway
 * through, hand you ONE value at a time (`yield`), and RESUME right where they
 * left off — making infinite or huge datasets use almost ZERO memory!
 *
 * In this exhaustive guide, we cover Custom Iterables, Generators (`function*`,
 * `yield`, `yield*`), passing data INTO generators, Async Generators
 * (`async function*` + `for await...of`), and ES2025 Iterator Helpers!
 * No external tutorials needed. Let's master lazy iteration.
 */


// ============================================================================
// PART 1: THE ITERATION PROTOCOL (Building Your Own Iterable!)
// ============================================================================
/*
 * Any object becomes "iterable" (works with `for...of` and `...spread`) if it
 * has a method keyed by `[Symbol.iterator]()` that returns an object with a
 * `.next()` method returning `{ value, done }`.
 */

const countRange = {
    from: 1,
    to: 4,
    [Symbol.iterator]() {
        let current = this.from;
        const end = this.to;
        return {
            next() {
                if (current <= end) {
                    return { value: current++, done: false };
                }
                return { value: undefined, done: true };
            }
        };
    }
};

console.log("1A. Custom iterable spread:", [...countRange]); // [1, 2, 3, 4]
const [first, second] = countRange;
console.log("1B. Custom iterable destructured:", first, second); // 1, 2


// ============================================================================
// PART 2: GENERATOR FUNCTIONS (`function*` and `yield`)
// ============================================================================
/*
 * Writing `[Symbol.iterator]` by hand is verbose. A Generator function (`function*`)
 * automatically builds an iterator for you!
 * - Calling a generator does NOT run its body yet — it returns a Generator object.
 * - Each `.next()` runs until the next `yield` and PAUSES there!
 */

function* trafficLight() {
    yield "GREEN";
    yield "YELLOW";
    yield "RED";
}

const light = trafficLight();
console.log("2A. Step 1:", light.next()); // { value: "GREEN", done: false }
console.log("2B. Step 2:", light.next()); // { value: "YELLOW", done: false }
console.log("2C. Step 3:", light.next()); // { value: "RED", done: false }
console.log("2D. Step 4:", light.next()); // { value: undefined, done: true }

// Generators are iterables too — they work directly in `for...of` and `[...]`:
console.log("2E. Spread generator:", [...trafficLight()]); // ["GREEN", "YELLOW", "RED"]


// ============================================================================
// PART 3: LAZY INFINITE SEQUENCES (Zero Memory Waste!)
// ============================================================================
/*
 * A normal `while (true)` loop crashes your app.
 * Inside a Generator, `while (true)` is SAFE because it pauses at `yield`!
 * It only computes the next value when you ask for it!
 */

function* infiniteIds(prefix = "ID") {
    let n = 1;
    while (true) {
        yield `${prefix}-${n++}`;
    }
}

const idGen = infiniteIds("USR");
console.log("3. Infinite IDs:", idGen.next().value, idGen.next().value, idGen.next().value);
// "USR-1", "USR-2", "USR-3"


// ============================================================================
// PART 4: DELEGATING WITH `yield*` & TWO-WAY COMMUNICATION
// ============================================================================

// 1. `yield*` delegates to another iterable or generator seamlessly:
function* letters() { yield* ["A", "B"]; }
function* combined() {
    yield 1;
    yield* letters(); // Yields "A", then "B"
    yield 2;
}
console.log("4A. yield* delegation:", [...combined()]); // [1, "A", "B", 2]

// 2. Passing values INTO a paused generator via `.next(value)`:
function* interactiveAdder() {
    const firstNum = yield "Send me the first number";
    const secondNum = yield `Got ${firstNum}. Send me the second number`;
    return firstNum + secondNum;
}

const adder = interactiveAdder();
console.log("4B. Prompt 1:", adder.next().value);    // Starts generator -> first prompt
console.log("4C. Prompt 2:", adder.next(10).value);  // Injects 10 into `firstNum`
console.log("4D. Final sum:", adder.next(25).value); // Injects 25 -> returns 35!

// You can also stop a generator early with `gen.return(val)` or inject an error with `gen.throw(err)`.


// ============================================================================
// PART 5: ASYNC GENERATORS (`async function*` + `for await...of`)
// ============================================================================
/*
 * Real-world superpower: Fetching paginated API pages ONE PAGE AT A TIME on
 * demand, instead of downloading 10,000 rows into memory all at once!
 */

async function* fetchPages(totalPages) {
    for (let page = 1; page <= totalPages; page++) {
        // Simulate async network delay
        await new Promise((r) => setTimeout(r, 10));
        yield { page, items: [`item-${page}a`, `item-${page}b`] };
    }
}

async function consumePages() {
    const collected = [];
    for await (const result of fetchPages(2)) {
        collected.push(`Page ${result.page}: ${result.items.join(", ")}`);
    }
    console.log("5. Async generator pages:", collected);
}
consumePages();


// ============================================================================
// PART 6: ES2025 ITERATOR HELPERS (Lazy .map / .filter / .take on ANY Iterator!)
// ============================================================================
/*
 * Previously, `.map()` and `.filter()` ONLY existed on Arrays — meaning you had
 * to convert an infinite generator or huge Set into an Array first!
 * ES2025 added LAZY helper methods directly on `Iterator.prototype`:
 *   .map(), .filter(), .take(n), .drop(n), .flatMap(), .reduce(), .find(),
 *   .some(), .every(), .forEach(), .toArray()!
 */

function* allPositiveNumbers() {
    let n = 1;
    while (true) yield n++;
}

// Take the FIRST 5 EVEN squares from an INFINITE sequence — instantly!
const firstFiveEvenSquares = allPositiveNumbers()
    .filter((n) => n % 2 === 0)
    .map((n) => n * n)
    .take(5)
    .toArray();

console.log("6. ES2025 Lazy Iterator Helpers:", firstFiveEvenSquares);
// [4, 16, 36, 64, 100]


/**
 * ============================================================================
 * SUMMARY OF TOPIC 20
 * ============================================================================
 * 1. ITERATION PROTOCOL: `[Symbol.iterator]()` returns `{ next() -> { value, done } }`.
 * 2. GENERATORS: `function*` + `yield` pause/resume execution on demand.
 * 3. INFINITE/LAZY: Safe `while (true)` generators compute values only when requested.
 * 4. `yield*` & `.next(val)`: Delegate to other iterables and pass values back in.
 * 5. ASYNC GENERATORS: `async function*` + `for await...of` for streams/pagination.
 * 6. ITERATOR HELPERS (ES2025): Chain `.filter().map().take().toArray()` lazily!
 */
