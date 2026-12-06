// an array is a variable that contains multiple values.
/* =================================================================
   JAVASCRIPT ARRAYS: A COMPREHENSIVE GUIDE FOR BEGINNERS
   =================================================================
   
   WHAT IS AN ARRAY?
   Think of a variable as a box that holds one thing.
   An Array is a special box that can hold a LIST of things.
   It is an ordered collection of items.
*/

// --- 1. CREATING ARRAYS ---

// The most common way is using "Array Literal" notation (square brackets []).
// Here is an empty array:
let emptyList = []; 

// Here is an array of fruits (Strings):
let fruits = ["Apple", "Banana", "Cherry"];

// Arrays can hold different data types at the same time:
let mixedBag = ["Hello", 42, true, null]; 

// Arrays can even hold other arrays (Multidimensional Arrays):
let matrix = [
    [1, 2, 3],
    [4, 5, 6]
];

console.log("My fruits list:", fruits);


// --- 2. ACCESSING ITEMS (INDEXING) ---

// JavaScript arrays are "zero-indexed".
// This means the first item is at position 0, not 1.

console.log(fruits[0]); // Output: "Apple"
console.log(fruits[1]); // Output: "Banana"
console.log(fruits[2]); // Output: "Cherry"

// Accessing an index that doesn't exist returns undefined:
console.log(fruits[99]); // Output: undefined


// --- 3. MODIFYING ITEMS ---

// You can change the value of an item by targeting its index.
fruits[1] = "Blueberry"; // Changing "Banana" to "Blueberry"
console.log("Modified fruits:", fruits); 
// Output: ["Apple", "Blueberry", "Cherry"]


// --- 4. USEFUL PROPERTIES ---

// The .length property tells you how many items are in the array.
console.log("Count of fruits:", fruits.length); // Output: 3

// A common trick to get the very last item:
let lastItem = fruits[fruits.length - 1];
console.log("The last fruit is:", lastItem);


// --- 5. ADDING AND REMOVING ITEMS (BASIC METHODS) ---

// A. push() -> Adds an item to the END
fruits.push("Dragonfruit");
console.log("After push:", fruits); 
// ["Apple", "Blueberry", "Cherry", "Dragonfruit"]

// B. pop() -> Removes the LAST item
let removedFruit = fruits.pop(); 
console.log("We removed:", removedFruit); // "Dragonfruit"
console.log("After pop:", fruits); 
// ["Apple", "Blueberry", "Cherry"]

// C. unshift() -> Adds an item to the BEGINNING
fruits.unshift("Apricot");
console.log("After unshift:", fruits);
// ["Apricot", "Apple", "Blueberry", "Cherry"]

// D. shift() -> Removes the FIRST item
fruits.shift();
console.log("After shift:", fruits);
// ["Apple", "Blueberry", "Cherry"]


// --- 6. ADVANCED MODIFICATION (SPLICE & SLICE) ---

// A. splice() -> Adds or removes items from ANYWHERE.
// Syntax: array.splice(startIndex, deleteCount, itemToAdd...)

// Let's remove 1 item starting at index 1 ("Blueberry"):
fruits.splice(1, 1); 
console.log("After splice delete:", fruits); 
// ["Apple", "Cherry"]

// Let's add "Grape" at index 1 without deleting anything:
fruits.splice(1, 0, "Grape");
console.log("After splice add:", fruits); 
// ["Apple", "Grape", "Cherry"]

// B. slice() -> Copies a portion of an array into a new array.
// It does NOT change the original array.
// Syntax: array.slice(start, end) (end is not included)

let myFavorites = fruits.slice(0, 2); // Get items at index 0 and 1
console.log("Sliced copy:", myFavorites); // ["Apple", "Grape"]


// --- 7. FINDING ITEMS ---

// indexOf() -> Returns the index of an item, or -1 if not found.
let grapeIndex = fruits.indexOf("Grape");
console.log("Grape is at index:", grapeIndex); // 1

// includes() -> Returns true or false if the item exists.
let hasApple = fruits.includes("Apple");
console.log("Do we have apples?", hasApple); // true


// --- 8. LOOPING THROUGH ARRAYS ---

console.log("--- Loop Output ---");

// A. The classic 'for' loop
// Good if you need to control the index manually.
for (let i = 0; i < fruits.length; i++) {
    console.log("Fruit #" + i + ": " + fruits[i]);
}

// B. The 'forEach' method (Cleaner and modern)
// It runs a function for every item in the list.
fruits.forEach(function(item) {
    console.log("Yummy " + item);
});


// --- 9. TRANSFORMING ARRAYS (FUNCTIONAL PROGRAMMING) ---

let numbers = [1, 2, 3, 4, 5];

// A. map() -> Creates a NEW array by changing every item.
// Let's double every number:
let doubled = numbers.map(num => num * 2);
console.log("Doubled numbers:", doubled); // [2, 4, 6, 8, 10]

// B. filter() -> Creates a NEW array with only items that pass a test.
// Let's keep only numbers greater than 3:
let bigNumbers = numbers.filter(num => num > 3);
console.log("Big numbers:", bigNumbers); // [4, 5]

/* =================================================================
   SUMMARY
   =================================================================
   1. Arrays are ordered lists.
   2. Use [] to create them.
   3. Indices start at 0.
   4. push/pop work on the end, unshift/shift work on the start.
   5. map/filter are powerful tools for processing data.
*/