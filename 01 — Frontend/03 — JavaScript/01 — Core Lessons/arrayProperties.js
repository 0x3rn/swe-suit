/* =================================================================
   JAVASCRIPT ARRAYS: THE DEEP DIVE (THE "EVERYTHING" EDITION)
   =================================================================
*/

// --- 1. THE "STATIC" METHODS ---
// These are helpers that live on the Array blueprint itself, not on the lists you create.

// A. Array.isArray()
// Used to check if a variable is actually an array (typeof returns "object", which is confusing).
let notArray = { name: "me" };
let isArray = [1, 2];
console.log(Array.isArray(notArray)); // false
console.log(Array.isArray(isArray));  // true

// B. Array.from()
// Turns "array-like" objects (like strings or sets) into real arrays.
let str = "123";
let numList = Array.from(str); 
console.log(numList); // ["1", "2", "3"]

// C. Array.of()
// Creates an array from arguments (fixes some weirdness with the 'new Array()' syntax).
let strictList = Array.of(7); // [7]
// Compare to: new Array(7) -> creates an empty array with length 7 (confusing!)


// --- 2. THE SECRET POWER OF .LENGTH ---
// You know it counts items, but did you know it is writable?

let cities = ["Lagos", "Tokyo", "New York", "London"];
console.log(cities.length); // 4

// TRUNCATING: You can delete items by manually shortening the length.
cities.length = 2; 
console.log(cities); // ["Lagos", "Tokyo"] -> The rest were deleted!

// EMPTYING: The fastest way to wipe an array.
cities.length = 0;
console.log(cities); // []


// --- 3. SEARCHING & VALIDATION (BEYOND INDEXOF) ---

let scores = [10, 55, 30, 95, 40];

// A. find() -> Returns the ACTUAL VALUE of the first item to pass a test.
let highScorer = scores.find(score => score > 90);
console.log(highScorer); // 95

// B. findIndex() -> Returns the INDEX of the first item to pass a test.
let highIndex = scores.findIndex(score => score > 90);
console.log(highIndex); // 3

// C. some() -> Returns true if AT LEAST ONE item passes the test.
let hasPassingGrade = scores.some(score => score > 50);
console.log(hasPassingGrade); // true

// D. every() -> Returns true only if ALL items pass the test.
let allPerfect = scores.every(score => score === 100);
console.log(allPerfect); // false


// --- 4. ADVANCED TRANSFORMATION (FLAT & FLATMAP) ---

// A. flat() -> Un-nests arrays inside arrays.
let nested = [1, [2, 3], [4, [5, 6]]];
// depth 1 is default
console.log(nested.flat()); // [1, 2, 3, 4, [5, 6]] 
// Infinity flattens everything no matter how deep
console.log(nested.flat(Infinity)); // [1, 2, 3, 4, 5, 6]

// B. flatMap() -> Runs a map() function, then flat() on the result.
// Useful for adding/removing items during a map.
let sentences = ["Hello world", "Good morning"];
let words = sentences.flatMap(s => s.split(" "));
console.log(words); // ["Hello", "world", "Good", "morning"]


// --- 5. THE KING OF METHODS: REDUCE ---
// reduce() squashes an entire array into a single value (number, object, or string).
// Syntax: array.reduce((accumulator, current) => ..., initialValue)

let prices = [10, 20, 30];
let total = prices.reduce((sum, price) => {
    return sum + price;
}, 0); // 0 is the starting value for "sum"
console.log("Total:", total); // 60


// --- 6. SORTING & REVERSING (MUTATORS) ---
// WARNING: These change the ORIGINAL array!

let alpha = ["D", "A", "C", "B"];
alpha.sort(); 
console.log(alpha); // ["A", "B", "C", "D"]

alpha.reverse();
console.log(alpha); // ["D", "C", "B", "A"]

// Note: sort() converts numbers to strings by default! 
// [10, 2, 5].sort() becomes [10, 2, 5] because "1" comes before "2".
// To sort numbers correctly:
let nums = [10, 2, 5];
nums.sort((a, b) => a - b);
console.log(nums); // [2, 5, 10]


// --- 7. NEWER FEATURES (ES2022/2023) ---

// A. at() -> Allows negative indexing (finally!)
// Instead of arr[arr.length - 1], use arr.at(-1)
let letters = ["a", "b", "c"];
console.log(letters.at(-1)); // "c"

// B. with() -> Changes a value but returns a NEW array (Original is safe).
// This is the "immutable" version of `letters[1] = 'x'`
let newLetters = letters.with(1, "X");
console.log(letters);    // ["a", "b", "c"] (Unchanged)
console.log(newLetters); // ["a", "X", "c"] (New)


// --- 8. ITERATOR METHODS (LOW LEVEL) ---
// These return "Iterator" objects, useful for specialized loops.

let keys = letters.keys();   // Iterator of indices: 0, 1, 2...
let values = letters.values(); // Iterator of values: "a", "b", "c"...
let entries = letters.entries(); // Iterator of pairs: [0, "a"], [1, "b"]...

// Example usage:
for (let entry of entries) {
    console.log(entry); 
}
// Output: [0, "a"], then [1, "b"]...

// --- 9. UTILITIES ---
// fill() -> Overwrites the array with a static value
let emptySpots = new Array(3).fill("none");
console.log(emptySpots); // ["none", "none", "none"]

// join() -> Turns array into a string
console.log(letters.join("-")); // "a-b-c"