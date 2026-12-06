/**
 * ============================================================================
 * JAVASCRIPT MASTERCLASS: TOPIC 10 - ASYNCHRONOUS JAVASCRIPT
 * ============================================================================
 * Welcome to the most important topic in modern JavaScript.
 * 
 * JavaScript is "Single-Threaded". It has exactly ONE brain (the Call Stack). 
 * It can only execute ONE line of code at a time, from top to bottom.
 * 
 * THE RESTAURANT ANALOGY:
 * Imagine JavaScript as a Waiter.
 * - SYNCHRONOUS: The Waiter takes Table 1's order to the kitchen, and STANDS 
 *   THERE for 10 minutes waiting for the food. The whole restaurant freezes!
 * - ASYNCHRONOUS: The Waiter drops the order in the kitchen and immediately 
 *   goes to help Table 2. When Table 1's food is ready, the kitchen rings a 
 *   bell (Event Loop), and the Waiter brings it out.
 * 
 * In this exhaustive guide, we will cover the Event Loop, Callbacks, Promise 
 * Chains, Promise Combinators (Promise.all), and the modern Async/Await syntax.
 * No external tutorials needed. Let's conquer Async JS.
 */


// ============================================================================
// PART 1: THE EVENT LOOP & THE 'setTimeout' TRAP
// ============================================================================
/*
 * How does Single-Threaded JS do two things at once? It doesn't!
 * It hands time-consuming tasks (like fetching data or timers) off to the 
 * BROWSER (Web APIs). When the browser finishes, it pushes the task into a 
 * queue, and the "Event Loop" pulls it back into JS when JS is done working.
 */

console.log("1. Ordering food...");

// setTimeout is a Web API. JS hands this to the browser and immediately moves on.
setTimeout(() => {
    console.log("3. Food is ready! (This happens later)");
}, 2000);

// Even if we set the delay to ZERO milliseconds, it still gets handed to the browser,
// meaning the rest of the synchronous code will ALWAYS run first!
setTimeout(() => {
    console.log("-> Zero millisecond delay finished!");
}, 0);

console.log("2. Chatting with friends...");

/* OUTPUT ORDER:
   1. Ordering food...
   2. Chatting with friends...
   -> Zero millisecond delay finished!
   3. Food is ready! (2 seconds later)
*/


// ============================================================================
// PART 2: CALLBACKS AND "CALLBACK HELL" (The Old Way - Pre 2015)
// ============================================================================
/*
 * A "Callback" is a function passed as an argument, intended to run LATER.
 * Before 2015, this was the ONLY way to handle asynchronous code.
 */

function downloadVideo(videoName, callback) {
    console.log(`\nDownloading ${videoName}...`);
    setTimeout(() => {
        callback(videoName); // Trigger the callback when finished
    }, 1500);
}

// THE PROBLEM: CALLBACK HELL (The Pyramid of Doom)
// If you need to do multiple asynchronous tasks in a specific order, 
// callbacks nest inside callbacks, making code unreadable and impossible to debug.
downloadVideo("movie.mp4", function(video) {
    console.log(`${video} downloaded!`);
    // Process audio...
    setTimeout(() => {
        console.log("Audio processed!");
        // Add subtitles...
        setTimeout(() => {
            console.log("Subtitles added! Video ready.");
        }, 1000);
    }, 1000);
});


// ============================================================================
// PART 3: PROMISES (The ES6 Revolution - 2015)
// ============================================================================
/*
 * A Promise is an object representing the eventual completion (or failure) of 
 * an asynchronous task. It has 3 states:
 * 1. Pending: Still working...
 * 2. Fulfilled (Resolved): Success! Here is your data.
 * 3. Rejected: Failed! Here is the error.
 */

// ---------------------------------------------------------
// 3A. Creating a Promise
// ---------------------------------------------------------
const orderPizza = new Promise((resolve, reject) => {
    let ovenIsBroken = false; // Try changing this to true!

    setTimeout(() => {
        if (ovenIsBroken) {
            reject("The oven caught on fire!"); // Triggers .catch()
        } else {
            resolve("Pepperoni Pizza");         // Triggers .then()
        }
    }, 2000);
});

// ---------------------------------------------------------
// 3B. Consuming a Promise (.then, .catch, .finally)
// ---------------------------------------------------------
orderPizza
    .then((food) => {
        console.log(`\nSuccess! Eating ${food}`);
        // We can return ANOTHER promise here to "chain" them smoothly,
        // completely fixing the Callback Hell pyramid!
        return "Dessert"; 
    })
    .then((nextCourse) => {
        console.log(`Now eating ${nextCourse}`);
    })
    .catch((error) => {
        console.log(`\nFailure: ${error}`);
    })
    .finally(() => {
        console.log("Leaving the restaurant. (Runs no matter what!)");
    });


// ============================================================================
// PART 4: PROMISE COMBINATORS (Handling Multiple Promises at Once)
// ============================================================================
/*
 * What if you need to fetch data from 3 different databases at the exact same time?
 */

const fetchUsers = new Promise(res => setTimeout(() => res("Users loaded"), 1000));
const fetchPosts = new Promise(res => setTimeout(() => res("Posts loaded"), 2000));
const fetchWeather = new Promise((res, rej) => setTimeout(() => rej("Weather API down"), 1500));

// 1. Promise.all([array]) - "All or Nothing"
// Waits for ALL promises to finish. If even ONE fails, the whole thing rejects!
Promise.all([fetchUsers, fetchPosts])
    .then(results => console.log("\nPromise.all:", results)) // ["Users loaded", "Posts loaded"]
    .catch(err => console.log("\nPromise.all Failed:", err));

// 2. Promise.allSettled([array]) - "The Forgiving One"
// Waits for all promises to finish, regardless of if they resolved or rejected.
Promise.allSettled([fetchUsers, fetchWeather])
    .then(results => console.log("Promise.allSettled:", results));
    // Output:[{status: "fulfilled", value: "Users loaded"}, {status: "rejected", reason: "Weather API down"}]

// 3. Promise.race([array]) - "The First Place Winner"
// Returns the result of whichever promise finishes FIRST (whether it resolves or rejects).
Promise.race([fetchUsers, fetchPosts])
    .then(winner => console.log("Promise.race Winner:", winner)); // Output: "Users loaded"


// ============================================================================
// PART 5: ASYNC / AWAIT (The Modern Standard - ES8 / 2017)
// ============================================================================
/*
 * Promises fixed Callback Hell, but `.then().catch()` can still get messy.
 * 'async/await' is "syntactic sugar" on top of Promises. It makes Asynchronous 
 * code LOOK and behave exactly like Synchronous code!
 */

// A fake database fetch function returning a Promise
function getUserData() {
    return new Promise((resolve) => setTimeout(() => resolve({ id: 1, name: "Alice" }), 1500));
}

// 1. Add 'async' before the function. This forces the function to return a Promise.
async function displayUser() {
    console.log("\n--- Starting Async/Await ---");
    console.log("Fetching user...");
    
    // 2. ALWAYS wrap await in a try...catch block to handle rejects!
    try {
        // 3. 'await' PAUSES this specific function until the Promise resolves.
        // It un-wraps the Promise and gives you the raw data!
        const user = await getUserData(); 
        
        console.log(`User found: ${user.name} (ID: ${user.id})`);
        
    } catch (error) {
        console.log("Could not fetch user:", error);
    }
}

displayUser();


// ============================================================================
// PART 6: SEQUENTIAL VS PARALLEL ASYNC/AWAIT (Pro-Level Optimization)
// ============================================================================
/*
 * A common beginner mistake is using 'await' sequentially when tasks don't 
 * rely on each other. This makes your app incredibly slow!
 */

function getFollowers() { return new Promise(res => setTimeout(() => res(500), 2000)); }
function getLikes() { return new Promise(res => setTimeout(() => res(1000), 2000)); }

async function loadDashboard() {
    // ❌ THE SLOW WAY (Sequential)
    // We wait 2 seconds for followers, THEN 2 seconds for likes. Total = 4 seconds.
    // const followers = await getFollowers();
    // const likes = await getLikes(); 
    
    // ✅ THE FAST WAY (Parallel)
    // We fire them BOTH off at the exact same time using Promise.all, 
    // and wait for them together. Total = 2 seconds!
    const [followers, likes] = await Promise.all([getFollowers(), getLikes()]);
    
    console.log(`Dashboard Loaded: ${followers} followers, ${likes} likes.`);
}

// loadDashboard(); // Uncomment to see it run!


// ============================================================================
// PART 7: COMPLETE ASYNC TOOLKIT (Microtasks, Combinators, Timers, Abort)
// ============================================================================

// ---------------------------------------------------------
// 7A. Microtasks vs Macrotasks (THE REAL EVENT LOOP ORDER!)
// ---------------------------------------------------------
/*
 * The Event Loop actually has TWO queues:
 * 1. MICROTASK QUEUE (VIP Fast Lane): Promise .then/.catch/.finally, queueMicrotask()
 * 2. MACROTASK QUEUE (Regular Lane): setTimeout, setInterval, DOM events
 *
 * RULE: After synchronous code finishes, JS drains the ENTIRE Microtask queue
 * BEFORE it runs even ONE Macrotask!
 */
console.log("A: Sync first");
setTimeout(() => console.log("D: Macrotask (setTimeout 0ms) runs LAST"), 0);
Promise.resolve().then(() => console.log("B: Microtask (Promise.then) cuts in line!"));
queueMicrotask(() => console.log("C: Microtask (queueMicrotask) also runs before setTimeout!"));

// ---------------------------------------------------------
// 7B. Promise.any(), Promise.withResolvers(), Promise.try()
// ---------------------------------------------------------
// 1. Promise.any(): Resolves with the FIRST promise that SUCCEEDS (ignores rejects).
//    Only fails (with AggregateError) if EVERY promise rejects.
Promise.any([
    Promise.reject("Mirror A failed"),
    Promise.resolve("Mirror B succeeded!")
]).then(winner => console.log("Promise.any winner:", winner));

// 2. Promise.withResolvers() (ES2024): Creates { promise, resolve, reject } cleanly
//    without nesting code inside `new Promise((resolve, reject) => ...)`.
const { promise: deferred, resolve: finishDeferred } = Promise.withResolvers();
finishDeferred("Resolved from outside!");
deferred.then(val => console.log("Promise.withResolvers:", val));

// 3. Promise.try() (ES2025): Safely turns ANY sync or async function into a Promise
//    so synchronous throws are caught in .catch() automatically!
Promise.try(() => "Safe value from Promise.try")
    .then(val => console.log(val));

// ---------------------------------------------------------
// 7C. Timers & Cleanup (clearTimeout, setInterval, clearInterval)
// ---------------------------------------------------------
const cancelMe = setTimeout(() => console.log("This will never run"), 5000);
clearTimeout(cancelMe); // Cancels the timer before it fires!

let ticks = 0;
const ticker = setInterval(() => {
    ticks++;
    if (ticks >= 2) {
        clearInterval(ticker); // ALWAYS clear intervals to prevent memory leaks!
    }
}, 50);

// ---------------------------------------------------------
// 7D. Cancelling Async Work with AbortController
// ---------------------------------------------------------
/*
 * AbortController lets you cancel a slow fetch() request cleanly:
 *   const controller = new AbortController();
 *   setTimeout(() => controller.abort(), 3000);
 *   fetch(url, { signal: controller.signal });
 * Or even simpler with AbortSignal.timeout(3000):
 *   fetch(url, { signal: AbortSignal.timeout(3000) });
 */
const controller = new AbortController();
controller.signal.addEventListener("abort", () => {
    console.log("AbortController fired! Reason:", controller.signal.reason);
});
controller.abort("User navigated away");


/**
 * ============================================================================
 * SUMMARY OF TOPIC 10
 * ============================================================================
 * 1. THE EVENT LOOP: JS offloads async tasks to the Browser, which pushes 
 *    callbacks back into JS when finished.
 * 2. CALLBACKS: Functions passed to be executed later. Prone to "Callback Hell".
 * 3. PROMISES: Objects representing future data. Has 3 states (Pending, 
 *    Fulfilled, Rejected). Chainable with .then() and .catch().
 * 4. COMBINATORS: Promise.all() runs tasks in parallel.
 * 5. ASYNC/AWAIT: The modern way. 'await' pauses the function until the Promise 
 *    resolves. Must be used inside an 'async' function.
 * 6. ERROR HANDLING: Always wrap 'await' inside a try...catch block!
 * 
 * You have conquered the hardest concept in JavaScript!
 * Whenever you are ready, paste your notes for Topic 11: ES6+ Features.
 */