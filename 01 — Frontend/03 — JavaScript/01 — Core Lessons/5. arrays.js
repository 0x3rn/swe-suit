/**
 * JAVASCRIPT LESSON 5: ARRAYS
 *
 * This lesson teaches how to store, change, search, and transform ordered
 * lists of data. You will learn which methods change the original array, which
 * return a fresh copy, and how to combine arrays cleanly with spread and
 * destructuring.
 */

// ============================================================================
// 1. Array basics
// ============================================================================

/*
 * An array stores an ordered list of values under numbered positions starting
 * at 0. Under the hood, arrays are objects with a `length` property. They can
 * mix any data types and even have empty gaps (sparse arrays).
 */

// ---------------------------------------------------------
// 1.1 Creation
// ---------------------------------------------------------

let fruits = ["Apple", "Banana", "Orange", "Mango"];
let mixedBag = ["Hello", 99, true, null, undefined];

// Passing multiple values to `new Array()` creates that list. Passing a
// single number creates empty slots of that length instead of a 1-item array.
let years = new Array(2020, 2021, 2022);
let emptySlots = new Array(3);
console.log(emptySlots.length); // Output: 3
console.log(emptySlots[0]); // Output: undefined

// ---------------------------------------------------------
// 1.2 Indexing and length
// ---------------------------------------------------------
// Array indexes start at 0. Reading past the end returns `undefined`, and
// assigning past the end stretches the array with empty holes.

console.log(fruits[0]); // Output: Apple
console.log(fruits[2]); // Output: Orange
console.log(fruits[10]); // Output: undefined

console.log(fruits.length); // Output: 4
console.log(fruits[fruits.length - 1]); // Output: Mango
console.log(fruits.at(-1)); // Output: Mango (ES2022)

// ============================================================================
// 2. Mutating methods
// ============================================================================

/*
 * Mutating methods edit the original array directly. That is fine for local
 * scratch data, but it can cause subtle bugs if other code shares that array.
 * See section 8 for non-mutating alternatives that return a fresh copy.
 */

// ---------------------------------------------------------
// 2.1 push, pop, unshift, shift
// ---------------------------------------------------------

let guests = ["Alice", "Bob"];

guests.push("Charlie", "David"); // adds to the end; returns new length
console.log(guests); // Output: [ 'Alice', 'Bob', 'Charlie', 'David' ]

console.log(guests.pop()); // Output: David (removes and returns the last)
console.log(guests); // Output: [ 'Alice', 'Bob', 'Charlie' ]

guests.unshift("Zack"); // adds to the start; returns new length
console.log(guests); // Output: [ 'Zack', 'Alice', 'Bob', 'Charlie' ]

console.log(guests.shift()); // Output: Zack (removes and returns the first)

// ---------------------------------------------------------
// 2.2 splice
// ---------------------------------------------------------
// `splice(start, deleteCount, ...items)` removes items, inserts optional new
// ones, and returns what was removed. It modifies the original array.

let months = ["Jan", "March", "April", "June"];

months.splice(1, 0, "Feb"); // insert at index 1, delete nothing
console.log(months); // Output: [ 'Jan', 'Feb', 'March', 'April', 'June' ]

months.splice(4, 1, "May"); // replace index 4
console.log(months); // Output: [ 'Jan', 'Feb', 'March', 'April', 'May' ]

const removed = months.splice(0, 2); // remove the first two
console.log(removed); // Output: [ 'Jan', 'Feb' ]
console.log(months); // Output: [ 'March', 'April', 'May' ]

// ---------------------------------------------------------
// 2.3 sort and reverse
// ---------------------------------------------------------
// Both `sort()` and `reverse()` modify the array in place. By default,
// `sort()` compares items as text strings, which puts 200 before 40.

let names = ["Zane", "Alice", "Charlie"];
names.sort();
console.log(names); // Output: [ 'Alice', 'Charlie', 'Zane' ]

let numbers = [40, 1, 5, 200];
numbers.sort();
console.log(numbers); // Output: [ 1, 200, 40, 5 ] (string comparison)

// Pass a compare function for numeric order. Returning a negative number
// puts `a` first; positive puts `b` first; 0 leaves them as-is.
numbers.sort((a, b) => a - b);
console.log(numbers); // Output: [ 1, 5, 40, 200 ]

names.reverse();
console.log(names); // Output: [ 'Zane', 'Charlie', 'Alice' ]

// ============================================================================
// 3. Non-mutating methods
// ============================================================================

/*
 * Non-mutating methods leave the original array untouched and return a new
 * array or a summary value instead.
 */

let letters = ["A", "B", "C", "D", "E"];

// ---------------------------------------------------------
// 3.1 slice
// ---------------------------------------------------------
// `slice(start, end)` copies items from `start` up to (not including) `end`.
// Negative indexes count backward from the end of the array.

const middleLetters = letters.slice(1, 4);
console.log(middleLetters); // Output: [ 'B', 'C', 'D' ]
console.log(letters); // Output: [ 'A', 'B', 'C', 'D', 'E' ]

// ---------------------------------------------------------
// 3.2 concat and join
// ---------------------------------------------------------

const group1 = [1, 2];
const group2 = [3, 4];
console.log(group1.concat(group2)); // Output: [ 1, 2, 3, 4 ]

const words = ["JavaScript", "arrays", "are", "ordered"];
console.log(words.join(" ")); // Output: JavaScript arrays are ordered

// ============================================================================
// 4. Searching
// ============================================================================

/*
 * `indexOf()` finds a position using strict equality (`===`), so it cannot
 * locate `NaN`. `includes()` returns true/false and uses SameValueZero, so it
 * can find `NaN`. `find()` and `findIndex()` take a test function (predicate).
 */

let tools = ["Hammer", "Drill", "Wrench", "Saw", "Drill"];

console.log(tools.indexOf("Wrench")); // Output: 2
console.log(tools.indexOf("Nails")); // Output: -1
console.log(tools.lastIndexOf("Drill")); // Output: 4
console.log(tools.includes("Hammer")); // Output: true

// ---------------------------------------------------------
// 4.1 Predicate searches
// ---------------------------------------------------------

let prices = [10, 20, 30, 40, 50];

console.log(prices.find((price) => price > 25)); // Output: 30
console.log(prices.findIndex((price) => price > 25)); // Output: 2

// Colloquially, "at least one" and "all items":
console.log(prices.some((price) => price < 15)); // Output: true
console.log(prices.every((price) => price > 0)); // Output: true

// `some()` stops at the first `true`; `every()` stops at the first `false`.

// ============================================================================
// 5. Iteration
// ============================================================================

/*
 * You can loop with a `for` loop, `for...of`, or `forEach()`. Use `for...of`
 * when you need `break` or `continue` to stop early. `forEach()` cannot stop
 * early and automatically skips empty holes in sparse arrays.
 */

let animals = ["Dog", "Cat", "Bird"];

for (let i = 0; i < animals.length; i++) {
    console.log(animals[i]);
}

for (const animal of animals) {
    console.log(animal);
}

animals.forEach((animal, index) => {
    console.log(`${index}: ${animal}`);
});
// Output: 0: Dog, 1: Cat, 2: Bird

// `forEach()` always returns `undefined`. Use it for actions like logging,
// and use `map()` when you want to build a new array.

// ============================================================================
// 6. Higher-order array methods
// ============================================================================

/*
 * `map`, `filter`, `reduce`, and `reduceRight` transform data without changing
 * the original array. Each callback receives `(element, index, array)` — and
 * `reduce` puts the running result (accumulator) first.
 */

// ---------------------------------------------------------
// 6.1 map
// ---------------------------------------------------------
// `map()` builds a new array by transforming every element with your function.

let basePrices = [10, 20, 30, 40, 50];
const pricesWithTax = basePrices.map((price) => price * 1.1);
console.log(pricesWithTax); // Output: [ 11, 22, 33, 44, 55 ]

// ---------------------------------------------------------
// 6.2 filter
// ---------------------------------------------------------
// `filter()` builds a new array with only the elements that pass your test.

const expensiveItems = basePrices.filter((price) => price >= 30);
console.log(expensiveItems); // Output: [ 30, 40, 50 ]

// ---------------------------------------------------------
// 6.3 reduce and reduceRight
// ---------------------------------------------------------
// `reduce()` folds an array down to one value. Always pass a starting value
// as the second argument; without it, an empty array throws a TypeError.

const totalCost = basePrices.reduce((total, price) => total + price, 0);
console.log(totalCost); // Output: 150

const backwards = ["a", "b", "c"].reduceRight((acc, ch) => acc + ch, "");
console.log(backwards); // Output: cba

// ============================================================================
// 7. Spread and destructuring
// ============================================================================

/*
 * Spread (`...`) unpacks an array's items into a new array or function call.
 * It only copies one level deep (shallow copy), so nested objects and arrays
 * stay shared with the original.
 */

const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

const mergedArray = [...arr1, ...arr2];
console.log(mergedArray); // Output: [ 1, 2, 3, 4, 5, 6 ]

const shallowCopy = [...arr1];
shallowCopy.push(99);
console.log(arr1); // Output: [ 1, 2, 3 ]
console.log(shallowCopy); // Output: [ 1, 2, 3, 99 ]

// Destructuring pulls values into named variables by position. A rest element
// (`...theRest`) collects everything left over into a new array.

const podium = ["Gold", "Silver", "Bronze"];
const [firstPlace, secondPlace, thirdPlace] = podium;
console.log(firstPlace, secondPlace, thirdPlace); // Output: Gold Silver Bronze

const runners = ["John", "Mike", "Sarah", "Emily", "Dave"];
const [winner, runnerUp, ...theRest] = runners;
console.log(winner); // Output: John
console.log(theRest); // Output: [ 'Sarah', 'Emily', 'Dave' ]

// ============================================================================
// 8. Recent non-mutating methods
// ============================================================================

/*
 * Modern JavaScript adds non-mutating versions of older array methods:
 * `toSorted`, `toReversed`, `toSpliced`, and `with`. It also adds `at(-1)`
 * for reading from the end, `Object.groupBy()` (ES2024) for grouping items,
 * and `Array.fromAsync()` for collecting async values.
 */

const rawScores = [30, 10, 50, 20];

console.log(rawScores.toSorted((a, b) => a - b)); // Output: [ 10, 20, 30, 50 ]
console.log(rawScores.toReversed()); // Output: [ 20, 50, 10, 30 ]
console.log(rawScores.toSpliced(1, 1, 99)); // Output: [ 30, 99, 50, 20 ]
console.log(rawScores.with(0, 100)); // Output: [ 100, 10, 50, 20 ]
console.log(rawScores.at(-1)); // Output: 20

const logs = ["ok", "error-1", "ok", "error-2"];
console.log(logs.findLast((entry) => entry.startsWith("error"))); // Output: error-2
console.log(logs.findLastIndex((entry) => entry.startsWith("error"))); // Output: 3

const inventory = [
    { name: "Apple", type: "fruit" },
    { name: "Carrot", type: "vegetable" },
    { name: "Banana", type: "fruit" },
];
const grouped = Object.groupBy(inventory, (item) => item.type);
console.log(grouped);
// Output: { fruit: [ 'Apple', 'Banana' ], vegetable: [ 'Carrot' ] }

async function loadValues() {
    const resolved = await Array.fromAsync([Promise.resolve(1), Promise.resolve(2)]);
    console.log(resolved); // Output: [ 1, 2 ]
}

// ============================================================================
// 9. Nested arrays and copy depth
// ============================================================================

/*
 * Arrays can contain other arrays (for grids or tables). Copying with spread
 * or `slice()` copies only the outer array, leaving inner arrays shared.
 */

const grid = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
];

console.log(grid[1][2]); // Output: 6
console.log(grid[2][0]); // Output: 7

const shallowGrid = [...grid];
shallowGrid[0][0] = 99;
console.log(grid[0][0]); // Output: 99 (the inner array is shared)

// `structuredClone()` makes a deep copy, duplicating nested arrays and objects.
const deepGrid = structuredClone(grid);
deepGrid[0][0] = 1;
console.log(grid[0][0]); // Output: 99 (unchanged)

// ============================================================================
// 10. Common errors and edge cases
// ============================================================================

/*
 * 1. sort() without a comparator compares strings; numbers sort incorrectly.
 * 2. splice mutates; slice does not. Confirm which one the call requires.
 * 3. Spread creates a shallow copy; mutate nested values deliberately.
 * 4. reduce without an initial value throws on an empty array.
 * 5. forEach cannot break or continue; use for...of for early exit.
 * 6. for...in enumerates index strings and inherited properties; avoid it for
 *    arrays.
 * 7. Assigning to arr[arr.length] appends; assigning past length leaves holes.
 * 8. indexOf uses strict equality and does not find NaN; includes does.
 * 9. Mutating an array while iterating it can skip elements.
 */

// ============================================================================
// 11. References
// ============================================================================

/*
 * MDN: Array
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array
 *
 * MDN: Array.prototype.sort
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort
 *
 * MDN: Array.prototype.reduce
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce
 *
 * MDN: Spread syntax
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax
 *
 * MDN: Destructuring assignment
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring_assignment
 *
 * MDN: Object.groupBy
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/groupBy
 *
 * ECMA-262: Array objects
 * https://tc39.es/ecma262/#sec-array-objects
 */

// ============================================================================
// 12. Review questions
// ============================================================================

/*
 * 1. What does fruits.length - 1 refer to, and why is at(-1) useful?
 * 2. Name four mutating array methods and a non-mutating alternative for two
 *    of them.
 * 3. Why does [40, 1, 5, 200].sort() produce an unexpected order? How is it
 *    corrected?
 * 4. What is the difference between map, filter, and reduce, including their
 *    return values?
 * 5. Why does indexOf(NaN) return -1 while includes(NaN) returns true?
 * 6. Explain why copying a nested array with spread does not isolate the inner
 *    arrays. Which operation creates a deep copy?
 * 7. When should for...of be used instead of forEach?
 */
