/**
 * JAVASCRIPT LESSON 5: ARRAYS
 *
 * Scope: creation and indexing, mutating and non-mutating methods, search,
 * iteration, higher-order methods, spread and destructuring, the ES2023+
 * non-mutating methods, and shallow-copy behavior.
 */

// ============================================================================
// 1. Array basics
// ============================================================================

/*
 * An array is an ordered list of values. Arrays are objects: they have an
 * integer-keyed index and a length property. Elements may be of any type, and
 * an array may be sparse (indices without values).
 */

// ---------------------------------------------------------
// 1.1 Creation
// ---------------------------------------------------------

let fruits = ["Apple", "Banana", "Orange", "Mango"];
let mixedBag = ["Hello", 99, true, null, undefined];

// The Array constructor is equivalent when called with values. Called with a
// single number, it creates a sparse array of that length.
let years = new Array(2020, 2021, 2022);
let emptySlots = new Array(3);
console.log(emptySlots.length); // Output: 3
console.log(emptySlots[0]); // Output: undefined

// ---------------------------------------------------------
// 1.2 Indexing and length
// ---------------------------------------------------------
// Indexing is zero-based. reading an index beyond length returns undefined.
// Assigning beyond length extends the array and leaves gaps.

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
 * Mutating methods change the array in place. They are convenient in local
 * code but cause defects when shared state is mutated without notice. The
 * non-mutating equivalents are covered in section 8.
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
// splice(start, deleteCount, ...items) removes elements and optionally inserts
// new ones. It returns an array of removed elements and mutates the original.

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
// Both mutate the array. sort() converts elements to strings and compares
// their UTF-16 code units by default, which does not produce numeric order.

let names = ["Zane", "Alice", "Charlie"];
names.sort();
console.log(names); // Output: [ 'Alice', 'Charlie', 'Zane' ]

let numbers = [40, 1, 5, 200];
numbers.sort();
console.log(numbers); // Output: [ 1, 200, 40, 5 ] (string comparison)

// Provide a comparator for numeric order. The comparator returns a negative
// number, zero, or a positive number to indicate relative order.
numbers.sort((a, b) => a - b);
console.log(numbers); // Output: [ 1, 5, 40, 200 ]

names.reverse();
console.log(names); // Output: [ 'Zane', 'Charlie', 'Alice' ]

// ============================================================================
// 3. Non-mutating methods
// ============================================================================

/*
 * These methods return a new array or a derived value and leave the original
 * array unchanged.
 */

let letters = ["A", "B", "C", "D", "E"];

// ---------------------------------------------------------
// 3.1 slice
// ---------------------------------------------------------
// slice(start, end) copies from start up to, but excluding, end. Negative
// indices count from the end.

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
 * indexOf() and includes() use strict equality and SameValueZero respectively.
 * includes() therefore finds NaN, while indexOf() does not. find() and
 * findIndex() accept a predicate.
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

// some() stops at the first true result; every() stops at the first false.

// ============================================================================
// 5. Iteration
// ============================================================================

/*
 * A for loop, for...of, and forEach all visit elements. forEach cannot be
 * stopped with break; use for...of when early exit is required. for...of reads
 * the iterator protocol; forEach skips holes in sparse arrays.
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

// forEach returns undefined. It is used for side effects, not for building a
// result; use map for that.

// ============================================================================
// 6. Higher-order array methods
// ============================================================================

/*
 * map, filter, reduce, and reduceRight do not mutate the original array. Each
 * callback receives (element, index, array), and reduce receives the
 * accumulator first.
 */

// ---------------------------------------------------------
// 6.1 map
// ---------------------------------------------------------
// map creates a new array with the result of the callback for each element.

let basePrices = [10, 20, 30, 40, 50];
const pricesWithTax = basePrices.map((price) => price * 1.1);
console.log(pricesWithTax); // Output: [ 11, 22, 33, 44, 55 ]

// ---------------------------------------------------------
// 6.2 filter
// ---------------------------------------------------------
// filter creates a new array containing the elements for which the predicate
// returns true.

const expensiveItems = basePrices.filter((price) => price >= 30);
console.log(expensiveItems); // Output: [ 30, 40, 50 ]

// ---------------------------------------------------------
// 6.3 reduce and reduceRight
// ---------------------------------------------------------
// reduce combines elements into a single value. The second argument is the
// initial accumulator. Without an initial value, the first element is used and
// an empty array throws TypeError.

const totalCost = basePrices.reduce((total, price) => total + price, 0);
console.log(totalCost); // Output: 150

const backwards = ["a", "b", "c"].reduceRight((acc, ch) => acc + ch, "");
console.log(backwards); // Output: cba

// ============================================================================
// 7. Spread and destructuring
// ============================================================================

/*
 * Spread expands an iterable into individual elements. Used in an array
 * literal, it creates a shallow copy of the top level; nested objects and
 * arrays remain shared.
 */

const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

const mergedArray = [...arr1, ...arr2];
console.log(mergedArray); // Output: [ 1, 2, 3, 4, 5, 6 ]

const shallowCopy = [...arr1];
shallowCopy.push(99);
console.log(arr1); // Output: [ 1, 2, 3 ]
console.log(shallowCopy); // Output: [ 1, 2, 3, 99 ]

// Destructuring assigns elements to bindings by position. A rest element
// collects the remaining values.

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
 * ES2023 added toSorted, toReversed, toSpliced, and with, which return new
 * arrays instead of mutating. at() provides negative indexing. Object.groupBy
 * (ES2024) groups values by a derived key. Array.fromAsync is a recent
 * addition for async iterables.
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
 * An array may contain arrays. Access uses successive indices. Copying with
 * spread or slice copies only the outer array; the inner arrays are shared.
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

// structuredClone() creates a deep copy of supported values.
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
