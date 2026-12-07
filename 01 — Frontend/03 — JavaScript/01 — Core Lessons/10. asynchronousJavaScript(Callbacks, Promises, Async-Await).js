/**
 * JAVASCRIPT LESSON 10: ASYNCHRONOUS JAVASCRIPT
 *
 * Scope: the event loop and task ordering, timers, callbacks, promises,
 * promise combinators, async/await, cancellation, and cleanup. The host
 * environment is assumed to be a browser or Node.js.
 */

// ============================================================================
// 1. Execution model and the event loop
// ============================================================================

/*
 * JavaScript executes one task at a time on the main thread. The host
 * environment (browser or Node.js) provides asynchronous APIs for timers,
 * network I/O, and events. When an asynchronous operation completes, its
 * callback is queued as a task. The event loop takes the next task when the
 * call stack is empty, and drains the microtask queue after each task.
 *
 * Microtasks include promise reactions and queueMicrotask callbacks. Tasks
 * include timer callbacks, I/O callbacks, and DOM events. All queued
 * microtasks run before the next task.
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

// setTimeout's delay is a minimum, not a guarantee. Nested timers may be
// clamped to 4 ms, and the callback still waits for the current task and all
// microtasks to finish.

// ============================================================================
// 2. Timers
// ============================================================================

/*
 * setTimeout and setInterval schedule callbacks on the host. clearTimeout and
 * clearInterval cancel them. Intervals must be cleared; otherwise the callback
 * keeps the interval and its captured state alive.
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
 * A callback is a function passed to another function to be invoked later.
 * Node.js conventions often use an error-first callback:
 * callback(error, result). Deeply nested callbacks reduce readability and
 * error propagation; promises address this.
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
 * A promise is a state machine with three states: pending, fulfilled, and
 * rejected. Once settled, the state does not change. then, catch, and finally
 * register reactions; each call returns a new promise, which enables chaining.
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

// The executor runs synchronously. resolve and reject settle the promise; the
// first call wins. Resolving with another thenable adopts its state.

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

// A thrown value inside then rejects the derived promise and skips to the
// nearest catch. A catch may return a value to recover.

// ============================================================================
// 5. Promise combinators
// ============================================================================

/*
 * Promise.all waits for all promises and rejects as soon as one rejects.
 * Promise.allSettled waits for all and never rejects, reporting each outcome.
 * Promise.race settles with the first settlement. Promise.any fulfills with the
 * first fulfillment and rejects with AggregateError when all reject.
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
 * An async function always returns a promise. await pauses the async function
 * until the operand settles, then resumes with its fulfillment value or throws
 * its rejection reason. await does not block the thread; other tasks run while
 * the function is suspended.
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
// Awaiting independent operations one after another serializes their
// durations. Start them together and await Promise.all to run them in
// parallel.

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
// await propagates rejections as thrown values, so try/catch works inside an
// async function. At the boundary, either catch locally or return the promise
// to the caller. Do not leave an async call unhandled.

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
 * AbortController signals cancellation to supporting APIs such as fetch.
 * controller.abort(reason) records the reason on signal.reason and dispatches
 * the abort event. AbortSignal.timeout(ms) creates a signal that aborts after
 * a delay.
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
