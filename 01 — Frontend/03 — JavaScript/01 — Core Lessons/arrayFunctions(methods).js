/* =================================================================
   THE JAVASCRIPT ARRAY METHODS HANDBOOK
   =================================================================
*/

// Let's start with a sample dataset for a "Task Manager" app.
let tasks = ["Email Boss", "Workout", "Buy Milk", "Study Code"];


/* =================================================================
   PART 1: ADDING & REMOVING (MUTATORS)
   WARNING: These change 'tasks' directly!
   =================================================================
*/

// 1. push() -> Adds to the END. Returns new length.
tasks.push("Sleep"); 
// tasks is now: ["Email Boss", "Workout", "Buy Milk", "Study Code", "Sleep"]

// 2. pop() -> Removes from the END. Returns the removed item.
let lastItem = tasks.pop(); 
// tasks is back to 4 items. lastItem = "Sleep"

// 3. unshift() -> Adds to the START. Returns new length.
tasks.unshift("Wake Up");
// tasks: ["Wake Up", "Email Boss", "Workout", "Buy Milk", "Study Code"]

// 4. shift() -> Removes from the START. Returns removed item.
let firstItem = tasks.shift();
// tasks: ["Email Boss", "Workout", "Buy Milk", "Study Code"]

// 5. splice() -> The Swiss Army Knife.
// Syntax: splice(index, howManyToDelete, itemToAdd, itemToAdd...)
// Let's delete "Buy Milk" (index 2) and add "Buy Coffee" instead.
tasks.splice(2, 1, "Buy Coffee");
// tasks: ["Email Boss", "Workout", "Buy Coffee", "Study Code"]


/* =================================================================
   PART 2: COMBINING & SLICING (ACCESSORS)
   These are SAFE. They do not change the original array.
   =================================================================
*/

// 6. concat() -> Merges two arrays.
let moreTasks = ["Walk Dog", "Cook"];
let combined = tasks.concat(moreTasks);
// combined has 6 items. 'tasks' still has 4.

// 7. slice() -> Cuts out a piece of an array.
// Syntax: slice(start, end) (end index is NOT included)
let morningRoutine = tasks.slice(0, 2); 
// ["Email Boss", "Workout"]


/* =================================================================
   PART 3: SEARCHING & LOCATING
   =================================================================
*/

// 8. indexOf() -> Finds the index of a value (first match).
let coffeeIndex = tasks.indexOf("Buy Coffee"); // 2
let missingIndex = tasks.indexOf("Go to Mars"); // -1 (Not found)

// 9. lastIndexOf() -> Finds the index searching backwards from the end.
let nums = [1, 2, 3, 2, 1];
console.log(nums.lastIndexOf(2)); // 3

// 10. includes() -> Returns true/false if item exists.
if (tasks.includes("Workout")) {
    console.log("Time to sweat!");
}


/* =================================================================
   PART 4: HIGH-ORDER FUNCTIONS (THE "SMART" ONES)
   These take a FUNCTION as an input (a callback).
   =================================================================
*/


let prices = [10, 50, 100, 25];

// 11. find() -> Returns the FIRST ITEM that passes a test.
// Let's find the first price over $40.
let expensive = prices.find(price => price > 40); 
// 50 (It stops looking after 50)

// 12. findIndex() -> Returns the INDEX of that item.
let expensiveIndex = prices.findIndex(price => price > 40); 
// 1

// 13. filter() -> Returns a NEW ARRAY with ALL items that pass.
// Let's get all cheap items (under $40).
let cheapStuff = prices.filter(price => price < 40);
// [10, 25]

// 14. map() -> Returns a NEW ARRAY where EVERY item is transformed.
// Let's add a 10% tax to all prices.
let taxedPrices = prices.map(price => price * 1.10);
// [11, 55, 110, 27.5]

// 15. reduce() -> Boils the array down to ONE value.
// (See previous answer for detail, but essentially sums/combines).
let total = prices.reduce((sum, price) => sum + price, 0);
// 185

// 16. every() -> Checks if EVERY item passes a test. (Boolean)
let allPositive = prices.every(price => price > 0);
// true

// 17. some() -> Checks if AT LEAST ONE item passes. (Boolean)
let hasHugePrice = prices.some(price => price > 1000);
// false


/* =================================================================
   PART 5: SORTING & REORDERING (MUTATORS)
   =================================================================
*/

// 18. reverse() -> Flips the order IN PLACE.
let letters = ["A", "B", "C"];
letters.reverse(); // ["C", "B", "A"]

// 19. sort() -> Sorts items as STRINGS by default.
let mess = ["Banana", "Apple", "Carrot"];
mess.sort(); // ["Apple", "Banana", "Carrot"]

// WARNING with Numbers:
let badSort = [10, 5, 100];
badSort.sort(); 
// Result: [10, 100, 5] (Because "1" comes before "5" in text!)

// FIX: Provide a compare function for numbers.
badSort.sort((a, b) => a - b); 
// Result: [5, 10, 100]


/* =================================================================
   PART 6: CONVERTING TO STRINGS
   =================================================================
*/

// 20. join() -> Glues items together into a string.
let sentence = ["I", "Love", "Code"].join(" "); 
// "I Love Code" (Joined by space)

let csv = ["Name", "Age", "City"].join(",");
// "Name,Age,City" (Joined by comma)


/* =================================================================
   PART 7: UTILITY & MODERN (ES6+)
   =================================================================
*/

// 21. fill() -> Overwrites values with a static value.
let emptySlots = new Array(3).fill(0); 
// [0, 0, 0]

// 22. flat() -> Flattens nested arrays.
let matrix = [1, [2, 3], [4, 5]];
let flat = matrix.flat(); 
// [1, 2, 3, 4, 5]

// 23. Array.isArray() -> The only way to truly check if something is an array.
console.log(Array.isArray(tasks)); // true
console.log(Array.isArray({}));    // false