/**
 * JAVASCRIPT LESSON 5.1: ARRAY.PROTOTYPE.FOREACH()
 *
 * This lesson explains how `forEach()` loops through an array and runs a
 * callback for each item. Knowing what it skips and why it ignores `return`
 * and `await` helps you choose the right loop for each job.
 */

// ============================================================================
// 1. Syntax and callback arguments
// ============================================================================

/*
 * `forEach(callback, thisArg)` runs your callback once for each existing item,
 * from index 0 to the end. It passes `(element, index, array)` to your
 * callback and always returns `undefined`.
 */

const shoppingCart = ["Apples", "Milk", "Bread"];

shoppingCart.forEach(function (item) {
    console.log("Buy:", item);
});
// Output:
// Buy: Apples
// Buy: Milk
// Buy: Bread

// All three arguments are available. Unused parameters may be omitted.

const heroes = ["Batman", "Superman", "Flash"];

heroes.forEach(function (hero, index, array) {
    console.log(index, hero, array.length);
});
// Output:
// 0 Batman 3
// 1 Superman 3
// 2 Flash 3

// Arrow function form:
heroes.forEach((hero, index) => console.log(`${index}: ${hero}`));

// ============================================================================
// 2. thisArg
// ============================================================================

/*
 * The optional second argument (`thisArg`) sets `this` inside a regular
 * function callback. Arrow functions ignore it because they keep `this` from
 * the surrounding scope.
 */

const club = {
    name: "Chess club",
    printMembers(members) {
        members.forEach(function (member) {
            console.log(`${member} is in ${this.name}`);
        }, this);
    },
};

club.printMembers(["Alice", "Bob"]);
// Output:
// Alice is in Chess club
// Bob is in Chess club

// ============================================================================
// 3. Return value
// ============================================================================

/*
 * `forEach()` always returns `undefined`. Writing `return` inside the callback
 * only leaves that single call — it does not build a new array or stop the
 * loop.
 */

const salaries = [50000, 60000, 70000];

const result = salaries.forEach((salary) => {
    return salary + 10000;
});

console.log(result); // Output: undefined

// Use map to transform, filter to select, reduce to combine.

// ============================================================================
// 4. Iteration behavior
// ============================================================================

/*
 * You cannot use `break` or `continue` inside `forEach()`. Use `return` to
 * skip just the current item. If the callback throws an error, iteration stops
 * immediately and the error bubbles out.
 */

const values = [1, 2, 3, 4];

// Skipping one iteration without stopping the loop:
values.forEach((value) => {
    if (value === 2) return;
    console.log(value); // Output: 1, 3, 4
});

// ============================================================================
// 5. Sparse arrays and mutation
// ============================================================================

/*
 * `forEach()` skips empty slots (holes) in sparse arrays and locks the array
 * length when it starts. New items pushed during the loop are ignored, while
 * later items changed in place use their updated value.
 */

const sparse = ["A", , "C"]; // index 1 is a hole
sparse.forEach((letter) => console.log(letter)); // Output: A, C

const growing = [1, 2];
growing.forEach((value) => {
    if (value === 1) growing.push(3);
    console.log(value);
});
// Output: 1, 2 (the appended 3 is not visited)

// Removing items mid-loop can shift indexes and skip items. Loop over a copy
// if you need to delete items as you go.

// ============================================================================
// 6. Asynchronous work
// ============================================================================

/*
 * `forEach()` never waits for `async` callbacks. All promises start at once,
 * and the line after `forEach()` runs before they finish. Use `for...of` with
 * `await` to run one by one, or `Promise.all(items.map(...))` to run in parallel.
 */

async function sequential(items) {
    for (const item of items) {
        await Promise.resolve(item);
        console.log(item);
    }
}

// forEach(() => { ... }) does not wait for promises returned by the callback.

// ============================================================================
// 7. Common errors and edge cases
// ============================================================================

/*
 * 1. Expecting forEach to return a new array; it returns undefined.
 * 2. Using break or continue inside the callback; both are syntax errors in
 *    that position. Use return to skip one iteration.
 * 3. Assuming async callbacks run in order; use for...of or Promise.all.
 * 4. Using thisArg with an arrow function; the value is ignored.
 * 5. Mutating the array while iterating; length is fixed at the start.
 * 6. Relying on forEach for early exit; use for...of or some/find.
 * 7. Assuming holes are visited; they are skipped.
 */

// ============================================================================
// 8. References
// ============================================================================

/*
 * MDN: Array.prototype.forEach
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach
 *
 * ECMA-262: Array.prototype.forEach
 * https://tc39.es/ecma262/#sec-array.prototype.foreach
 */

// ============================================================================
// 9. Review questions
// ============================================================================

/*
 * 1. What arguments does the forEach callback receive, and what does the
 *    method return?
 * 2. How does the thisArg argument work, and why does it not work with arrow
 *    function callbacks?
 * 3. How can one iteration be skipped without stopping the loop?
 * 4. Why does an async callback passed to forEach not run sequentially?
 * 5. What happens to holes in a sparse array, and what happens to elements
 *    appended during iteration?
 * 6. Which methods should be used for early exit, transformation, and
 *    selection?
 */
