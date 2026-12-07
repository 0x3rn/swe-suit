/**
 * JAVASCRIPT LESSON 5.1: ARRAY.PROTOTYPE.FOREACH()
 *
 * Scope: the callback signature, thisArg, return value, iteration semantics,
 * differences from for and for...of, mutation behavior, and error propagation.
 */

// ============================================================================
// 1. Syntax and callback arguments
// ============================================================================

/*
 * forEach(callback, thisArg) calls callback once for each present element of
 * the array, in ascending index order. The callback receives the element, the
 * index, and the array itself. The method returns undefined.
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
 * The optional second argument becomes the value of `this` inside a
 * traditional function callback. Arrow function callbacks ignore thisArg
 * because they capture this lexically.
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
 * forEach returns undefined. A return statement inside the callback ends that
 * call only; it does not produce an output array and does not stop iteration.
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
 * forEach cannot be stopped with break or continue. `return` skips the rest of
 * the current callback. A callback that throws stops iteration and propagates
 * the error.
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
 * forEach skips holes in sparse arrays. The length is captured at call time;
 * elements appended during iteration are not visited. Elements changed before
 * being visited use their current value.
 */

const sparse = ["A", , "C"]; // index 1 is a hole
sparse.forEach((letter) => console.log(letter)); // Output: A, C

const growing = [1, 2];
growing.forEach((value) => {
    if (value === 1) growing.push(3);
    console.log(value);
});
// Output: 1, 2 (the appended 3 is not visited)

// Removing elements during iteration can skip later elements; iterate over a
// copy when removal is required.

// ============================================================================
// 6. Asynchronous work
// ============================================================================

/*
 * forEach does not await the callback. Async callbacks start concurrently and
 * the loop finishes before they settle. Use for...of with await for sequential
 * work, or Promise.all over the mapped values for parallel work.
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
