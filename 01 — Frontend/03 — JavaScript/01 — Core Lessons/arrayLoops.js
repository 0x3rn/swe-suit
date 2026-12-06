/* =================================================================
   THE ULTIMATE GUIDE TO JAVASCRIPT ARRAY LOOPS
   =================================================================
   
   We will cover three main categories:
   1. The Classics (Imperative Loops) - You control every step.
   2. The Modern Standard (ES6 Loops) - Cleaner syntax, great control.
   3. The Functional Methods (Declarative) - You say WHAT you want, not HOW.
*/

const heroes = ["Batman", "Wonder Woman", "Superman", "Flash"];

/* =================================================================
   PART 1: THE CLASSICS (MANUAL CONTROL)
   =================================================================
   Use these when you need extreme control (like skipping items, 
   stopping early, or manipulating the index math).
*/

// 1. THE STANDARD 'FOR' LOOP
// Syntax: for (start; condition; step)
console.log("--- 1. Standard FOR Loop ---");

for (let i = 0; i < heroes.length; i++) {
    // We have access to the index 'i' AND the value 'heroes[i]'
    if (heroes[i] === "Superman") {
        console.log("Found Superman at index " + i + ", stopping loop!");
        break; // KEY FEATURE: You can STOP this loop early.
    }
    console.log(`Hero #${i}: ${heroes[i]}`);
}

// 2. THE 'WHILE' LOOP
// Good when you don't know how many times you need to loop,
// or the loop depends on a dynamic condition.
console.log("\n--- 2. WHILE Loop ---");

let j = 0;
while (j < heroes.length) {
    console.log("While Loop Hero: " + heroes[j]);
    j++; // Don't forget this, or you get an Infinite Loop (crash)!
}

// 3. THE 'DO...WHILE' LOOP
// Always runs at least ONCE, even if the condition is false.
console.log("\n--- 3. DO...WHILE Loop ---");

let k = 100; // Index 100 doesn't exist
do {
    console.log("I run once even if k is huge!");
} while (k < heroes.length);


/* =================================================================
   PART 2: THE MODERN STANDARD (ES6+)
   =================================================================
   This is what you should use for 90% of your basic loops.
*/

// 4. FOR...OF (The Best General Purpose Loop)
// It gives you the values directly. readable and clean.
// It supports 'break' and 'continue'.
console.log("\n--- 4. FOR...OF Loop ---");

for (const hero of heroes) {
    if (hero === "Batman") {
        console.log("Skipping Batman (too dark)...");
        continue; // 'continue' skips the rest of THIS iteration
    }
    console.log("For...Of Hero: " + hero);
}

// 5. THE TRAP: FOR...IN (Do NOT use for Arrays!)
// Why? It loops over KEYS (indexes as strings), not values.
// It also loops over extra properties added to the Array prototype.
// ONLY use this for Objects, never Arrays.
console.log("\n--- 5. FOR...IN Loop (The Trap) ---");

Array.prototype.badProperty = "I should not be here"; 
for (const index in heroes) {
    console.log(index); // Output: "0", "1", "2", "3", "badProperty"
}
delete Array.prototype.badProperty; // Cleaning up my mess


/* =================================================================
   PART 3: FUNCTIONAL METHODS (ARRAY ITERATORS)
   =================================================================
   These are methods built into the Array prototype.
   KEY DIFFERENCE: You generally CANNOT 'break' or stop these loops early.
   They run through the whole list.
*/

// 6. forEach() -> The Functional Loop
// Just executes a function for every item. Returns 'undefined'.
// Syntax: array.forEach((item, index, originalArray) => { ... })
console.log("\n--- 6. forEach Method ---");

heroes.forEach((hero, index) => {
    // We can't use 'break' here!
    console.log(`forEach: ${index} - ${hero}`);
});


// 7. map() -> The Transformer
// Creates a NEW array of the SAME length, but with changed items.
console.log("\n--- 7. map Method ---");

const secretIdentities = heroes.map(hero => {
    return "Secret " + hero;
});
console.log(secretIdentities); 
// ["Secret Batman", "Secret Wonder Woman", ...]


// 8. filter() -> The Bouncer
// Creates a NEW array with FEWER items (only those that pass the test).
console.log("\n--- 8. filter Method ---");

const shortNames = heroes.filter(hero => {
    return hero.length < 7; // Only keep names shorter than 7 letters
});
console.log(shortNames); // ["Batman", "Flash"]


// 9. reduce() -> The Accumulator
// Loops through the array to calculate a SINGLE value.
// (e.g., Summing numbers, counting items, merging data).
console.log("\n--- 9. reduce Method ---");

const totalLetters = heroes.reduce((accumulator, hero) => {
    return accumulator + hero.length;
}, 0); // Start count at 0
console.log("Total characters in all names: " + totalLetters);


// 10. find() & findIndex() -> The Searchers
// Loops until it finds a match, then STOPS and returns it.
console.log("\n--- 10. find Method ---");

const superHero = heroes.find(hero => hero.startsWith("Super"));
console.log("Found:", superHero); // "Superman" (Stops after first match)


/* =================================================================
   PART 4: ASYNC LOOPS (ADVANCED)
   =================================================================
   Used when you have an array of Promises (like network requests).
*/

// 11. FOR AWAIT...OF
// This waits for each item to resolve before moving to the next.
// (Wrapped in a function because await needs an async context)

async function showAsyncLoop() {
    console.log("\n--- 11. Async Loop ---");
    const promises = [
        Promise.resolve("Data 1"), 
        Promise.resolve("Data 2")
    ];

    for await (const data of promises) {
        console.log("Received: " + data);
    }
}
showAsyncLoop();

/* =================================================================
   SUMMARY CHECKLIST: WHICH ONE TO USE?
   =================================================================
   1. Need a new array? ................ use .map() or .filter()
   2. Need a single value? ............. use .reduce() or .find()
   3. Just need to do something? ....... use for...of (Modern)
   4. Need the index? .................. use .forEach() or standard for
   5. Need to stop/break? .............. use for...of or standard for
   6. NEVER USE ........................ for...in (for arrays)
*/

/*
Key Differences to Remember:
1. Control Flow: You cannot use break or continue inside forEach, map, or filter. If you need to stop the loop based on a condition, use for...of or a standard for loop.

2. Return Values: * forEach returns undefined (it just does work).

3. map returns a new array.

4. reduce returns a single value.

5. Efficiency: for and while are technically the fastest in raw performance, but map/filter/reduce are often preferred in professional code because they are easier to read and debug (less code to write = fewer bugs).
*/