/**
 * JAVASCRIPT LESSON 20: ITERATORS AND GENERATORS
 *
 * Scope: the iteration protocol, custom iterables, generator functions and
 * their methods, yield delegation, two-way communication, lazy sequences,
 * async generators, for await...of, and the iterator helpers.
 */

// ============================================================================
// 1. The iteration protocol
// ============================================================================

/*
 * An iterable is an object with a method keyed by Symbol.iterator that returns
 * an iterator. An iterator is an object with a next method that returns an
 * object with value and done. The optional return method is called when
 * iteration ends early, and the optional throw method forwards an error into
 * the iterator.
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

// for...of, spread, array destructuring, Array.from, and Map/Set constructors
// all consume the iteration protocol.

// ============================================================================
// 2. Generator functions
// ============================================================================

/*
 * A generator function (function*) returns a generator object when called. The
 * body does not run until next() is called. Each next() resumes execution until
 * a yield and returns { value, done }. A return statement completes the
 * generator with { value: returnValue, done: true }.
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

// A generator object is both an iterator and an iterable.
console.log([...trafficLight()]); // Output: [ 'green', 'yellow', 'red' ]

// ---------------------------------------------------------
// 2.1 Early termination
// ---------------------------------------------------------
// generator.return(value) finishes the generator; generator.throw(error)
// injects an error at the paused yield. A finally block in the generator runs
// in both cases.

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
 * yield* delegates iteration to another iterable. The delegated values are
 * produced in order, and the delegate's return value becomes the value of the
 * yield* expression.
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
 * A value passed to next(value) becomes the result of the waiting yield
 * expression. The argument to the first next call is ignored because the
 * generator has not reached a yield yet.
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
 * Generators suspend at yield, so infinite sequences are safe as long as the
 * consumer stops. Values are computed only when requested. Always bound
 * consumption with take, break, or an explicit condition.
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

// for...of over an infinite generator requires an explicit break:
for (const n of naturalNumbers(10)) {
    if (n > 12) break;
    console.log(n); // Output: 10, 11, 12
}

// ============================================================================
// 6. Async generators
// ============================================================================

/*
 * An async generator (async function*) yields promises and is consumed with
 * for await...of. The async iterator protocol uses Symbol.asyncIterator, and
 * next() returns a promise. This pattern suits paginated APIs and streams.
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

// for await...of also works with synchronous iterables, awaiting each value.

// ============================================================================
// 7. Iterator helpers
// ============================================================================

/*
 * Iterator.prototype provides lazy helpers: map, filter, take, drop, flatMap,
 * reduce, forEach, some, every, find, and toArray. They return iterators, so
 * no intermediate arrays are created. Iterator.from wraps an iterable in an
 * iterator with the helpers. Check runtime support before relying on them.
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

// Helpers are lazy until a terminal operation (toArray, reduce, forEach,
// some, every, find) is called.

// ============================================================================
// 8. Common errors and edge cases
// ============================================================================

/*
 * 1. Expecting a generator body to run on call; it runs on the first next().
 * 2. Reusing an exhausted generator; create a new generator object.
 * 3. Relying on the argument of the first next() call; it is discarded.
 * 4. Iterating an infinite generator without a bound; the loop never finishes.
 * 5. Forgetting that yield pauses inside try/finally; cleanup runs on return
 *    or completion.
 * 6. Assuming iterator helpers are available in older runtimes.
 * 7. Using for...of on a non-iterable object without defining Symbol.iterator.
 * 8. Calling generator.throw without a handler; the error propagates from the
 *    generator.
 * 9. Mixing async iteration with synchronous for...of for async generators.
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
