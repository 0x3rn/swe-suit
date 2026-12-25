/**
 * JAVASCRIPT LESSON 20: ITERATORS AND GENERATORS
 *
 * This lesson explains how `for...of` works under the hood using iterators,
 * and how generator functions (`function*`) let you pause work to produce
 * values one at a time—synchronously or with `async`/`await`.
 */

// ============================================================================
// 1. The iteration protocol
// ============================================================================

/*
 * An iterable is any object that knows how to loop through itself—it provides
 * a `[Symbol.iterator]()` method that returns an iterator. An iterator is the
 * cursor object itself: it has a `next()` method returning `{ value, done }`.
 *
 * It can also define optional `return()` (runs if a loop exits early via
 * `break`) and `throw()` (passes an error inside) methods.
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
            },
            return() {
                console.log("iteration closed");
                return { value: undefined, done: true };
            },
        };
    },
};

console.log([...countRange]); // Output: [ 1, 2, 3, 4 ]
const [first, second] = countRange;
console.log(first, second); // Output: 1 2

// `for...of`, spread (`...`), destructuring, `Array.from()`, `Map`, and `Set`
// all work with anything that follows this protocol.

// ============================================================================
// 2. Generator functions
// ============================================================================

/*
 * A generator function (`function*`) lets you write an iterator without
 * managing state by hand. Calling it does not run the body yet—it returns a
 * generator object. Each `next()` runs until the next `yield` and pauses,
 * handing back `{ value, done }`. A `return` finishes it with `done: true`.
 */

function* trafficLight() {
    yield "green";
    yield "yellow";
    yield "red";
}

const light = trafficLight();
console.log(light.next()); // Output: { value: 'green', done: false }
console.log(light.next()); // Output: { value: 'yellow', done: false }
console.log(light.next()); // Output: { value: 'red', done: false }
console.log(light.next()); // Output: { value: undefined, done: true }

// A generator object works as both an iterator and an iterable.
console.log([...trafficLight()]); // Output: [ 'green', 'yellow', 'red' ]

// ---------------------------------------------------------
// 2.1 Early termination
// ---------------------------------------------------------
// `generator.return(value)` stops it early; `generator.throw(err)` throws an
// error right at the paused `yield`. Either way, a `finally` block still runs.

function* resource() {
    try {
        yield "open";
        yield "working";
    } finally {
        console.log("cleanup");
    }
}

const resourceGen = resource();
console.log(resourceGen.next().value); // Output: open
console.log(resourceGen.return("closed")); // Output: cleanup, then { value: 'closed', done: true }

// ============================================================================
// 3. yield delegation
// ============================================================================

/*
 * `yield*` hands off yielding to another iterable (like an array or another
 * generator). It forwards every value in order, and once the helper finishes,
 * `yield*` evaluates to whatever that helper returned.
 */

function* letters() {
    yield "A";
    yield "B";
    return "letters done";
}

function* combined() {
    yield 1;
    const delegatedResult = yield* letters();
    console.log(delegatedResult); // Output: letters done
    yield 2;
}

console.log([...combined()]); // Output: 1 A B 2

// ============================================================================
// 4. Two-way communication
// ============================================================================

/*
 * You can also send values back into a paused generator by passing an argument
 * to `next(value)`—that value replaces the waiting `yield` expression. The
 * first `next()` ignores any argument because nothing has yielded yet.
 */

function* adder() {
    const first = yield "first number?";
    const second = yield `got ${first}; second number?`;
    return first + second;
}

const sum = adder();
console.log(sum.next().value); // Output: first number?
console.log(sum.next(10).value); // Output: got 10; second number?
console.log(sum.next(25).value); // Output: 35

// ============================================================================
// 5. Lazy and infinite sequences
// ============================================================================

/*
 * Because generators pause after each `yield`, they only compute a value when
 * you ask for it (lazy evaluation). That makes `while (true)` sequences safe,
 * as long as the caller stops pulling with `break`, `take()`, or a limit.
 */

function* naturalNumbers(start = 1) {
    let n = start;
    while (true) {
        yield n;
        n += 1;
    }
}

const ids = naturalNumbers();
console.log(ids.next().value, ids.next().value, ids.next().value); // Output: 1 2 3

// Always add a `break` when looping over an infinite generator with `for...of`:
for (const n of naturalNumbers(10)) {
    if (n > 12) break;
    console.log(n); // Output: 10, 11, 12
}

// ============================================================================
// 6. Async generators
// ============================================================================

/*
 * An async generator (`async function*`) can `await` promises between yields,
 * making it great for paginated APIs and streaming data. Read its values with
 * `for await...of` (under the hood, it uses `Symbol.asyncIterator` and its
 * `next()` returns a promise).
 */

async function* fetchPages(totalPages) {
    for (let page = 1; page <= totalPages; page++) {
        await new Promise((resolve) => setTimeout(resolve, 10));
        yield { page, items: [`item-${page}a`, `item-${page}b`] };
    }
}

async function consumePages() {
    const collected = [];
    for await (const result of fetchPages(2)) {
        collected.push(`page ${result.page}: ${result.items.join(", ")}`);
    }
    return collected;
}

// consumePages().then((pages) => console.log(pages));

// `for await...of` also works on regular sync iterables, awaiting each item.

// ============================================================================
// 7. Iterator helpers
// ============================================================================

/*
 * Modern JavaScript adds array-style helpers directly on iterators: `map`,
 * `filter`, `take`, `drop`, `flatMap`, `reduce`, `forEach`, `some`, `every`,
 * `find`, and `toArray`. They process one item at a time without creating
 * extra intermediate arrays (and `Iterator.from()` wraps any iterable). Check
 * runtime support before using them in older environments.
 */

function* allIntegers() {
    let n = 1;
    while (true) yield n++;
}

const firstEvenSquares = allIntegers()
    .filter((n) => n % 2 === 0)
    .map((n) => n * n)
    .take(5)
    .toArray();

console.log(firstEvenSquares); // Output: [ 4, 16, 36, 64, 100 ]

// Nothing runs until you call a final consumer like `toArray()`, `reduce()`,
// `forEach()`, `some()`, `every()`, or `find()`.

// ============================================================================
// 8. Common errors and edge cases
// ============================================================================

/*
 * 1. Thinking calling a generator runs its code immediately; it waits for the first `next()`.
 * 2. Trying to loop through a finished generator again; call the function to make a fresh one.
 * 3. Passing a meaningful value to the very first `next()`; that argument is ignored.
 * 4. Looping over an infinite generator without a `break` or `take()`.
 * 5. Forgetting that `finally` still runs when a generator exits early via `return()`.
 * 6. Using iterator helpers without checking if older target runtimes support them.
 * 7. Using `for...of` on a plain object that has no `[Symbol.iterator]` method.
 * 8. Calling `generator.throw()` when there is no `try/catch` inside to handle it.
 * 9. Using plain `for...of` on an async generator instead of `for await...of`.
 */

// ============================================================================
// 9. References
// ============================================================================

/*
 * MDN: Iteration protocols
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols
 *
 * MDN: Iterators and generators
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Iterators_and_generators
 *
 * MDN: function* / Generator
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/function*
 *
 * MDN: for await...of
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for-await...of
 *
 * MDN: Iterator
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator
 *
 * ECMA-262: Iteration
 * https://tc39.es/ecma262/#sec-iteration
 */

// ============================================================================
// 10. Review questions
// ============================================================================

/*
 * 1. What methods make an object an iterable and an iterator?
 * 2. When is an iterator's return method called, and why does it matter for
 *    resources?
 * 3. What happens on the first and subsequent calls to a generator's next?
 * 4. How does a value passed to next reach the paused generator?
 * 5. What does yield* produce, and what is its result value?
 * 6. Why is an infinite generator safe only when consumption is bounded?
 * 7. How does for await...of differ from for...of?
 * 8. Why do iterator helpers avoid intermediate arrays?
 */
