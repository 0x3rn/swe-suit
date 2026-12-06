/**
 * ============================================================================
 * JAVASCRIPT MASTERCLASS: TOPIC 5 - ARRAYS
 * ============================================================================
 * An Array is a single variable that holds a LIST of multiple items, kept in 
 * a specific order. Think of it as a train with many numbered carriages.
 * 
 * In this exhaustive guide, we will cover the basics of creation and indexing, 
 * standard manipulation methods, modern ES6+ array features (Spread & Destructuring),
 * and the powerhouse of modern JS: Higher-Order Array Methods.
 * 
 * No external tutorials needed. Let's master Arrays.
 */

// ============================================================================
// PART 1: CREATING ARRAYS & ACCESSING DATA
// ============================================================================

// ---------------------------------------------------------
// 1A. Array Creation
// ---------------------------------------------------------
// The standard and most common way: Array Literal Syntax []
let fruits =["Apple", "Banana", "Orange", "Mango"];
let mixedBag =["Hello", 99, true, null, undefined]; // Arrays can hold ANY data type

// The older, less common way: The Array Constructor
let years = new Array(2020, 2021, 2022);

// ---------------------------------------------------------
// 1B. Accessing Data (Zero-Based Indexing)
// ---------------------------------------------------------
// JavaScript counts starting from ZERO. The first item is at index 0.
console.log(fruits[0]); // Output: Apple
console.log(fruits[2]); // Output: Orange

// Accessing an index that doesn't exist returns 'undefined'
console.log(fruits[10]); // Output: undefined

// ---------------------------------------------------------
// 1C. The .length Property
// ---------------------------------------------------------
console.log(fruits.length); // Output: 4

// TRICK: Getting the LAST item dynamically
let lastFruit = fruits[fruits.length - 1];
console.log(lastFruit); // Output: Mango


// ============================================================================
// PART 2: BASIC MODIFICATION (Adding and Removing Items)
// ============================================================================
// Arrays are "mutable", meaning you can change their contents after creation.

let guests = ["Alice", "Bob"];

// 1. push() - Adds item(s) to the END. Returns the new length.
guests.push("Charlie", "David"); 
console.log(guests); // [ 'Alice', 'Bob', 'Charlie', 'David' ]

// 2. pop() - Removes ONE item from the END. Returns the removed item.
let removedGuest = guests.pop(); 
console.log(removedGuest); // 'David'

// 3. unshift() - Adds item(s) to the BEGINNING. 
guests.unshift("Zack");
console.log(guests); //[ 'Zack', 'Alice', 'Bob', 'Charlie' ]

// 4. shift() - Removes ONE item from the BEGINNING.
guests.shift();
console.log(guests); // [ 'Alice', 'Bob', 'Charlie' ]


// ============================================================================
// PART 3: ADVANCED MODIFICATION (Slice, Splice, Concat, Join)
// ============================================================================
// These methods let you manipulate data from the MIDDLE of an array.

let letters = ["A", "B", "C", "D", "E"];

// ---------------------------------------------------------
// 3A. slice() - Extracting a piece (NON-DESTRUCTIVE)
// ---------------------------------------------------------
// slice(startIndex, endIndex) - Extracts a copy. Does NOT change the original array.
// Note: It stops BEFORE the endIndex.
let middleLetters = letters.slice(1, 4); 
console.log(middleLetters); // Output:["B", "C", "D"]
console.log(letters);       // Original is unchanged:["A", "B", "C", "D", "E"]

// ---------------------------------------------------------
// 3B. splice() - The Swiss Army Knife (DESTRUCTIVE)
// ---------------------------------------------------------
// splice(startIndex, deleteCount, item1, item2...)
// Removes, replaces, or adds items directly into the original array.

let months =["Jan", "March", "April", "June"];

// Insert at index 1, delete 0 things, add "Feb"
months.splice(1, 0, "Feb"); 
console.log(months); //["Jan", "Feb", "March", "April", "June"]

// Start at index 4, delete 1 thing, replace with "May"
months.splice(4, 1, "May");
console.log(months); // ["Jan", "Feb", "March", "April", "May"]

// Start at index 0, delete 2 things (Removes Jan and Feb)
months.splice(0, 2);
console.log(months); // ["March", "April", "May"]

// ---------------------------------------------------------
// 3C. concat() - Joining Arrays (NON-DESTRUCTIVE)
// ---------------------------------------------------------
let group1 = [1, 2];
let group2 = [3, 4];
let combined = group1.concat(group2);
console.log(combined); // [1, 2, 3, 4]

// ---------------------------------------------------------
// 3D. join() - Array to String
// ---------------------------------------------------------
// Converts an array into a single string, separated by whatever you choose.
let words =["JavaScript", "is", "awesome"];
let sentence = words.join(" "); 
console.log(sentence); // "JavaScript is awesome"


// ============================================================================
// PART 4: FINDING THINGS IN AN ARRAY
// ============================================================================

let tools = ["Hammer", "Drill", "Wrench", "Saw", "Drill"];

// 1. indexOf() - Returns the FIRST index where the item is found. (-1 if not found)
console.log(tools.indexOf("Wrench")); // 2
console.log(tools.indexOf("Nails"));  // -1

// 2. lastIndexOf() - Returns the LAST index where the item is found.
console.log(tools.lastIndexOf("Drill")); // 4

// 3. includes() - Returns true/false. Great for conditional checks!
console.log(tools.includes("Hammer")); // true


// ============================================================================
// PART 5: REVERSING AND SORTING
// ============================================================================

let numbers =[40, 1, 5, 200];
let names = ["Zane", "Alice", "Charlie"];

// 1. reverse() - Reverses the array in place (DESTRUCTIVE)
names.reverse();
console.log(names); // [ 'Charlie', 'Alice', 'Zane' ]

// 2. sort() - Sorts the array alphabetically (DESTRUCTIVE)
names.sort();
console.log(names); //[ 'Alice', 'Charlie', 'Zane' ]

// WARNING: THE NUMBER SORTING BUG
// sort() converts everything to strings before sorting. So "200" comes before "40"!
numbers.sort();
console.log(numbers); // [ 1, 200, 40, 5 ] - THIS IS MATHEMATICALLY WRONG!

// THE FIX: We pass a "Compare Function" into the sort method.
numbers.sort((a, b) => a - b); // Ascending order
console.log(numbers); //[ 1, 5, 40, 200 ] - Correct!
// Use (b - a) for descending order.


// ============================================================================
// PART 6: ITERATION (Basic Loops & forEach)
// ============================================================================

let animals = ["Dog", "Cat", "Bird"];

// 1. Standard 'for' loop (Good if you need complex control)
for (let i = 0; i < animals.length; i++) {
    console.log(animals[i]);
}

// 2. 'for...of' loop (Modern, clean way to just get the items)
for (let animal of animals) {
    console.log(animal);
}

// 3. forEach() - The Array Method way
// Takes a callback function and runs it for EVERY item.
animals.forEach((animal, index) => {
    console.log(`${index}: ${animal}`);
});
// Output: 0: Dog, 1: Cat, 2: Bird


// ============================================================================
// PART 7: HIGHER-ORDER ARRAY METHODS (The Holy Grail of JS)
// ============================================================================
/*
 * These methods are how professionals handle data. They all take a CALLBACK 
 * function as an argument. Most of them are NON-DESTRUCTIVE (they return a 
 * brand new array instead of changing the original).
 */

let prices = [10, 20, 30, 40, 50];

// ---------------------------------------------------------
// 7A. map() - THE TRANSFORMER
// ---------------------------------------------------------
// Creates a NEW array populated with the results of your function.
// Use case: Applying a 10% tax to all prices.
let pricesWithTax = prices.map((price) => {
    return price * 1.10;
});
console.log(pricesWithTax); //[ 11, 22, 33, 44, 55 ]

// ---------------------------------------------------------
// 7B. filter() - THE SELECTOR
// ---------------------------------------------------------
// Creates a NEW array containing ONLY the items that pass a true/false test.
// Use case: Finding prices that are 30 or higher.
let expensiveItems = prices.filter((price) => {
    return price >= 30; // If true, keep it. If false, drop it.
});
console.log(expensiveItems); //[ 30, 40, 50 ]

// ---------------------------------------------------------
// 7C. reduce() - THE ACCUMULATOR
// ---------------------------------------------------------
// Squashes an entire array down into ONE single value (like a total sum).
// It takes two parameters: the accumulated total, and the current item.
// Use case: Finding the total cost of all items.
let totalCost = prices.reduce((total, currentPrice) => {
    return total + currentPrice;
}, 0); // The '0' at the end is the starting value for 'total'
console.log(totalCost); // 150

// ---------------------------------------------------------
// 7D. find() and findIndex()
// ---------------------------------------------------------
// find() returns the FIRST ITEM that passes a true/false test.
// filter() returns an array of ALL matches. find() returns just the item itself.
let firstBigPrice = prices.find(price => price > 25);
console.log(firstBigPrice); // 30

// findIndex() returns the index number of the first item that passes the test.
let indexMatch = prices.findIndex(price => price > 25);
console.log(indexMatch); // 2

// ---------------------------------------------------------
// 7E. some() and every()
// ---------------------------------------------------------
// some() returns true if AT LEAST ONE item passes the test.
let hasCheapItem = prices.some(price => price < 15); // true (because of 10)

// every() returns true ONLY IF EVERY SINGLE ITEM passes the test.
let allOverZero = prices.every(price => price > 0); // true


// ============================================================================
// PART 8: ES6+ MODERN ARRAY FEATURES
// ============================================================================

// ---------------------------------------------------------
// 8A. The Spread Operator (...)
// ---------------------------------------------------------
// "Spreads" the items of an array out of their brackets. 
// Highly useful for combining arrays or making exact, independent copies!

let arr1 =[1, 2, 3];
let arr2 = [4, 5, 6];

// Combining Arrays:
let mergedArray = [...arr1, ...arr2]; 
console.log(mergedArray); // [1, 2, 3, 4, 5, 6]

// Making a safe Copy (Pass by Value instead of Pass by Reference!):
let safeCopy = [...arr1];
safeCopy.push(99);
console.log(arr1);     // [1, 2, 3] (Original remains safe!)
console.log(safeCopy); // [1, 2, 3, 99]

// ---------------------------------------------------------
// 8B. Array Destructuring
// ---------------------------------------------------------
// A shortcut to instantly unpack array items into their own individual variables.

let podium = ["Gold", "Silver", "Bronze"];

// We create variables wrapped in [] and map them to the array.
const [firstPlace, secondPlace, thirdPlace] = podium;

console.log(firstPlace);  // "Gold"
console.log(secondPlace); // "Silver"

// Using Destructuring with the Rest Operator (...):
let runners =["John", "Mike", "Sarah", "Emily", "Dave"];
const [winner, runnerUp, ...theRest] = runners;

console.log(winner);   // "John"
console.log(theRest);  // ["Sarah", "Emily", "Dave"]


// ============================================================================
// PART 9: MULTI-DIMENSIONAL ARRAYS
// ============================================================================
// You can put Arrays INSIDE of Arrays! This creates a grid or matrix.

let grid = [
    [1, 2, 3], // Index 0
    [4, 5, 6], // Index 1
    [7, 8, 9]  // Index 2
];

// To access data, you chain the brackets. [Row][Column]
// Example: I want the number 6. That is row index 1, column index 2.
console.log(grid[1][2]); // Output: 6
console.log(grid[2][0]); // Output: 7


// ============================================================================
// PART 10: MODERN ES2023-2025 ARRAY METHODS (Non-Destructive & Grouping)
// ============================================================================
/*
 * Older methods like sort(), reverse(), and splice() MUTATE (change) your
 * original array in place — a huge source of bugs in React and modern apps.
 * ES2023+ added safe, NON-DESTRUCTIVE twins that return a brand new copy!
 */

const rawScores = [30, 10, 50, 20];

// 1. toSorted() -> Safe copy of sort()
const sortedCopy = rawScores.toSorted((a, b) => a - b);
console.log("toSorted:", sortedCopy, "| original:", rawScores);

// 2. toReversed() -> Safe copy of reverse()
const reversedCopy = rawScores.toReversed();
console.log("toReversed:", reversedCopy);

// 3. toSpliced() -> Safe copy of splice()
const splicedCopy = rawScores.toSpliced(1, 1, 99); // Replace index 1 with 99
console.log("toSpliced:", splicedCopy, "| original:", rawScores);

// 4. with(index, newValue) -> Safe way to change one index
const updatedCopy = rawScores.with(0, 100);
console.log("with:", updatedCopy);

// 5. at() -> Negative indexing! (-1 gets the last item cleanly)
console.log("Last item via .at(-1):", rawScores.at(-1)); // 20

// 6. findLast() & findLastIndex() -> Search from the END backwards
const logs = ["ok", "error-1", "ok", "error-2"];
console.log("Last error:", logs.findLast(x => x.startsWith("error"))); // "error-2"
console.log("Last error index:", logs.findLastIndex(x => x.startsWith("error"))); // 3

// 7. reduceRight() -> Like reduce(), but processes items from RIGHT to LEFT
const lettersBackwards = ["a", "b", "c"].reduceRight((acc, ch) => acc + ch, "");
console.log("reduceRight:", lettersBackwards); // "cba"

// 8. Object.groupBy() (ES2024) -> Instantly group array items into buckets!
const inventory = [
    { name: "Apple", type: "fruit" },
    { name: "Carrot", type: "vegetable" },
    { name: "Banana", type: "fruit" }
];
const grouped = Object.groupBy(inventory, item => item.type);
console.log("Object.groupBy:", grouped);
// { fruit: [{Apple}, {Banana}], vegetable: [{Carrot}] }

// 9. Array.fromAsync() (ES2024) -> Like Array.from(), but awaits async iterables/promises
async function demoFromAsync() {
    const resolved = await Array.fromAsync([Promise.resolve(1), Promise.resolve(2)]);
    console.log("Array.fromAsync:", resolved); // [1, 2]
}
demoFromAsync();


/**
 * ============================================================================
 * SUMMARY OF TOPIC 5
 * ============================================================================
 * 1. CREATION: let arr = [item1, item2]. Index starts at 0.
 * 2. BASIC MODS: push(), pop(), unshift(), shift().
 * 3. ADVANCED MODS: slice() (safe copy), splice() (destructive changes), join().
 * 4. SEARCHING: indexOf(), includes().
 * 5. SORTING: reverse(), sort((a, b) => a - b).
 * 6. HIGHER-ORDER: map() (transform), filter() (select), reduce() (accumulate).
 * 7. ES6 FEATURES: Spread (...) to copy/merge, Destructuring to unpack variables.
 * 8. NESTED: Arrays can hold other arrays (matrix[row][col]).
 * 
 * You now possess mastery over JavaScript Arrays.
 * Whenever you are ready, paste your notes for Topic 6: Objects!
 */