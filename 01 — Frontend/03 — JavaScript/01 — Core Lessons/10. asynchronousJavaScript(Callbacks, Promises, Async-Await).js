/**
 * JAVASCRIPT LESSON 10: ASYNCHRONOUS JAVASCRIPT
 *
 * This lesson explains how JavaScript handles slow work like timers and network
 * requests without freezing the page. You will learn the event loop, promises,
 * `async/await`, parallel requests, and cancellation with `AbortController`.
 */

// ============================================================================
// 1. Execution model and the event loop
// ============================================================================

/*
 * JavaScript runs one piece of code at a time on a single main thread. Slow
 * jobs (timers, fetch calls, clicks) are handled by the browser or Node.js, and
 * their callbacks wait in queues until the call stack is empty.
 *
 * The event loop runs queues in a strict order:
 * 1. Synchronous code currently on the stack.
 * 2. All microtasks (Promise `.then` callbacks and `queueMicrotask`).
 * 3. One macrotask (timers like `setTimeout`, I/O, or DOM events).
 */

console.log("A: synchronous");

setTimeout(() => {
    console.log("D: task (timer)");
}, 0);

Promise.resolve().then(() => {
    console.log("B: microtask (promise reaction)");
});

queueMicrotask(() => {
    console.log("C: microtask (queueMicrotask)");
});

// Output order: A, B, C, D.

// The delay passed to `setTimeout` is a minimum wait, not a promise of exact
// timing. It still waits for synchronous code and microtasks to finish first.

// ============================================================================
// 2. Timers
// ============================================================================

/*
 * `setTimeout` runs a callback once after a delay; `setInterval` repeats it.
 * Save their ID so you can cancel them with `clearTimeout` or `clearInterval`.
 * Always clear intervals when finished so they do not leak memory.
 */

const timerId = setTimeout(() => {
    console.log("Never runs");
}, 5000);
clearTimeout(timerId);

let ticks = 0;
const intervalId = setInterval(() => {
    ticks += 1;
    if (ticks >= 2) {
        clearInterval(intervalId);
    }
}, 50);

// Timers return numeric identifiers in browsers and objects in Node.js. The
// identifier is only meaningful to the matching clear function.

// ============================================================================
// 3. Callbacks
// ============================================================================

/*
 * A callback is a function you pass in to run once a job finishes. Older APIs
 * (and Node.js) often use error-first callbacks: `callback(error, result)`.
 * Deeply nested callbacks get hard to read, which is why Promises exist.
 */

function downloadVideo(name, callback) {
    console.log(`Downloading ${name}`);
    setTimeout(() => {
        callback(null, name);
    }, 1500);
}

downloadVideo("movie.mp4", (error, video) => {
    if (error) {
        console.log(error);
        return;
    }
    console.log(`Downloaded ${video}`);
});

// ============================================================================
// 4. Promises
// ============================================================================

/*
 * A Promise represents a value that is not ready yet. It moves through three
 * states: `pending` (working), `fulfilled` (succeeded), or `rejected` (failed).
 * Once settled, its state never changes. Each `.then()`, `.catch()`, or
 * `.finally()` returns a new Promise so you can chain steps flatly.
 */

// ---------------------------------------------------------
// 4.1 Creating a promise
// ---------------------------------------------------------

const order = new Promise((resolve, reject) => {
    const ovenIsBroken = false;
    setTimeout(() => {
        if (ovenIsBroken) {
            reject(new Error("The oven failed"));
        } else {
            resolve("Pepperoni pizza");
        }
    }, 2000);
});

// The executor function runs right away. Call `resolve` for success or
// `reject` for failure; only the first call takes effect.

// ---------------------------------------------------------
// 4.2 Consuming and chaining
// ---------------------------------------------------------

order
    .then((food) => {
        console.log(`Fulfilled: ${food}`);
        return "Dessert"; // returned values become the next fulfillment value
    })
    .then((course) => {
        console.log(`Next: ${course}`);
    })
    .catch((error) => {
        console.log(`Rejected: ${error.message}`);
    })
    .finally(() => {
        console.log("Settled");
    });

// Throwing inside `.then()` skips ahead to the nearest `.catch()`. Returning
// a value from `.catch()` recovers the chain so later `.then()` steps run.

// ============================================================================
// 5. Promise combinators
// ============================================================================

/*
 * Promise combinators let you run multiple promises together:
 *
 * - `Promise.all`: succeeds when all succeed; fails fast on the first failure.
 * - `Promise.allSettled`: waits for all and reports every outcome (never rejects).
 * - `Promise.race`: settles with whichever finishes first (success or failure).
 * - `Promise.any`: succeeds with the first success; rejects only if all fail.
 */

const users = new Promise((resolve) => setTimeout(() => resolve("Users"), 1000));
const posts = new Promise((resolve) => setTimeout(() => resolve("Posts"), 2000));
const weather = new Promise((resolve, reject) => setTimeout(() => reject(new Error("Weather API down")), 1500));

Promise.all([users, posts]).then((results) => {
    console.log(results); // Output: [ 'Users', 'Posts' ]
});

Promise.all([users, weather]).catch((error) => {
    console.log(error.message); // Output: Weather API down
});

Promise.allSettled([users, weather]).then((results) => {
    console.log(results);
    // Output: [
    //   { status: 'fulfilled', value: 'Users' },
    //   { status: 'rejected', reason: Error: Weather API down }
    // ]
});

Promise.race([users, posts]).then((winner) => {
    console.log(winner); // Output: Users
});

Promise.any([
    Promise.reject(new Error("Mirror A failed")),
    Promise.resolve("Mirror B"),
]).then((winner) => {
    console.log(winner); // Output: Mirror B
});

// Promise.withResolvers creates the promise and its resolve/reject functions
// without an executor, which is convenient for deferred results.
const { promise, resolve } = Promise.withResolvers();
resolve("Resolved externally");
promise.then((value) => console.log(value)); // Output: Resolved externally

// Newer additions include Promise.try, which converts a synchronous throw into
// a rejection. Check host support before relying on it.

// ============================================================================
// 6. async and await
// ============================================================================

/*
 * `async/await` is cleaner syntax on top of Promises. An `async` function
 * always returns a Promise. `await` pauses only that function until a Promise
 * settles — the rest of the page keeps responding normally.
 */

function getUserData() {
    return new Promise((resolve) => {
        setTimeout(() => resolve({ id: 1, name: "Alice" }), 1500);
    });
}

async function displayUser() {
    try {
        const user = await getUserData();
        console.log(user.name); // Output: Alice
    } catch (error) {
        console.log(error.message);
    }
}

// displayUser();

// ---------------------------------------------------------
// 6.1 Sequential and parallel awaits
// ---------------------------------------------------------
// Awaiting independent jobs one by one makes them wait in line. Start them
// together with `Promise.all()` so they run at the same time.

function getFollowers() {
    return new Promise((resolve) => setTimeout(() => resolve(500), 2000));
}

function getLikes() {
    return new Promise((resolve) => setTimeout(() => resolve(1000), 2000));
}

async function loadDashboardSequential() {
    const followers = await getFollowers(); // about 2 s
    const likes = await getLikes(); // about 2 s more
    return { followers, likes };
}

async function loadDashboardParallel() {
    const [followers, likes] = await Promise.all([getFollowers(), getLikes()]);
    return { followers, likes };
}

// Sequential total: about 4 s. Parallel total: about 2 s.

// ---------------------------------------------------------
// 6.2 Error handling
// ---------------------------------------------------------
// Inside an `async` function, rejected promises act like thrown errors, so
// `try/catch` handles them naturally. Always handle errors at the caller level.

async function safeRun() {
    try {
        await Promise.reject(new Error("Failed"));
    } catch (error) {
        console.log("Handled:", error.message);
    }
}

// ============================================================================
// 7. Cancellation and cleanup
// ============================================================================

/*
 * `AbortController` lets you cancel supporting async APIs like `fetch()`. Call
 * `controller.abort(reason)` to trigger its `signal`, or use
 * `AbortSignal.timeout(ms)` to cancel automatically after a deadline.
 */

const controller = new AbortController();
controller.signal.addEventListener("abort", () => {
    console.log("Aborted:", controller.signal.reason);
});
controller.abort("Navigation");

// fetch(url, { signal: controller.signal });
// fetch(url, { signal: AbortSignal.timeout(3000) });

// Clear intervals and listeners when they are no longer needed. A pending
// timer or subscription keeps its callback and captured values reachable.

// ============================================================================
// 8. Common errors and edge cases
// ============================================================================

/*
 * 1. Assuming setTimeout(fn, 0) runs immediately; it runs after microtasks.
 * 2. Forgetting that promise reactions are microtasks, not synchronous code.
 * 3. Creating a promise that never settles, leaving await pending forever.
 * 4. Forgetting to return inside then, which produces an undefined value.
 * 5. Using await sequentially for independent work, increasing latency.
 * 6. Not handling a rejection, which surfaces as unhandledrejection.
 * 7. Relying on Promise.race for cancellation; the losing operations continue.
 * 8. Using setInterval without clearing it, keeping the process or page busy.
 * 9. Assuming all promises in Promise.all settle; the returned promise rejects
 *    on the first rejection.
 * 10. Mixing callbacks and promises without adapting at the boundary.
 */

// ============================================================================
// 9. References
// ============================================================================

/*
 * MDN: Using promises
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises
 *
 * MDN: Promise
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise
 *
 * MDN: async function
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function
 *
 * MDN: await
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/await
 *
 * HTML standard: event loops
 * https://html.spec.whatwg.org/multipage/webappapis.html#event-loops
 *
 * ECMA-262: Promise objects
 * https://tc39.es/ecma262/#sec-promise-objects
 */

// ============================================================================
// 10. Review questions
// ============================================================================

/*
 * 1. Describe the order of execution for synchronous code, microtasks, and
 *    timer tasks.
 * 2. Why does setTimeout(fn, 0) run after a promise rejection handler queued
 *    in the same tick?
 * 3. List the three states of a promise and the transitions between them.
 * 4. What is the difference between Promise.all, Promise.allSettled,
 *    Promise.race, and Promise.any?
 * 5. Why does an unhandled rejection inside an async function appear at the
 *    unhandledrejection event?
 * 6. When should independent awaits be combined with Promise.all?
 * 7. What does AbortController provide, and why is it not a general promise
 *    cancellation mechanism?
 * 8. What is the risk of an interval that is never cleared?
 */
