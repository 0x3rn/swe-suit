/**
 * ============================================================================
 * JAVASCRIPT ARRAY forEach() : AN EXTENSIVE STUDY FOR BEGINNERS
 * ============================================================================
 * 
 * Welcome back! Now that you understand Callbacks, you are perfectly 
 * positioned to learn the most popular way to use them: The `forEach()` method.
 * 
 * We are going to break down everything there is to know about `forEach()`, 
 * leaving absolutely nothing out. By the end, you will know how it works, 
 * when to use it, and its hidden "gotchas."
 */


/*
 * ----------------------------------------------------------------------------
 * 1. WHAT IS forEach()? (THE REAL-LIFE ANALOGY)
 * ----------------------------------------------------------------------------
 * Imagine you are a teacher, and you have a stack of 30 test papers to grade. 
 * What do you do? 
 * You take the first paper, grade it. 
 * You take the second paper, grade it. 
 * You keep doing this "FOR EACH" paper until the stack is empty.
 * 
 * In JavaScript:
 * - The stack of papers is an Array.
 * - The act of "grading" is your Callback Function.
 * - `forEach()` is the helper that hands you the papers one by one.
 * 
 * TECHNICAL DEFINITION: `forEach()` is an array method that executes a 
 * provided callback function once for each element inside the array.
 */


/*
 * ----------------------------------------------------------------------------
 * 2. YOUR FIRST forEach() LOOP
 * ----------------------------------------------------------------------------
 * Let's write some code! We have a shopping cart, and we want to print 
 * every item to the console.
 */

const shoppingCart = ["Apples", "Milk", "Bread"];

// We call .forEach() on the array, and pass an anonymous function inside.
// JavaScript will automatically pass the current item into the function.
shoppingCart.forEach(function(item) {
    console.log("I need to buy: " + item);
});

/*
 * Output:
 * I need to buy: Apples
 * I need to buy: Milk
 * I need to buy: Bread
 * 
 * See how clean that is? No manual counting, no checking the array length!
 */


/*
 * ----------------------------------------------------------------------------
 * 3. THE 3 MAGICAL PARAMETERS
 * ----------------------------------------------------------------------------
 * In the example above, our callback function only asked for one piece of 
 * information: `item`. 
 * 
 * But `forEach()` actually offers you THREE pieces of data for every single 
 * loop. You can choose to use them or ignore them.
 * 
 * 1. The Element (Required) -> The current item you are looking at.
 * 2. The Index (Optional) -> The position number of the item (starts at 0).
 * 3. The Array (Optional) -> The entire original array itself.
 */

const heroes = ["Batman", "Superman", "Flash"];

heroes.forEach(function(hero, index, originalArray) {
    console.log(`Hero #${index} is ${hero}`);
    
    // Just to prove it gives you the whole array:
    if (index === 2) {
        console.log("The full roster was: " + originalArray);
    }
});

/*
 * Output:
 * Hero #0 is Batman
 * Hero #1 is Superman
 * Hero #2 is Flash
 * The full roster was: Batman,Superman,Flash
 */


/*
 * ----------------------------------------------------------------------------
 * 4. MODERN SYNTAX: ARROW FUNCTIONS
 * ----------------------------------------------------------------------------
 * In modern JavaScript, we rarely type the word "function" inside a forEach. 
 * We use Arrow Functions (=>) to make it look super clean.
 */

const colors = ["Red", "Green", "Blue"];

// Look how beautiful and short this is!
colors.forEach((color, index) => {
    console.log(`${index}: ${color}`);
});

// If you only have ONE line of code, you can even remove the curly braces:
colors.forEach(color => console.log(color));


/*
 * ----------------------------------------------------------------------------
 * 5. forEach() vs THE TRADITIONAL FOR LOOP
 * ----------------------------------------------------------------------------
 * Why do we use `forEach()` instead of the classic `for` loop? 
 * Mainly because it prevents accidental errors and is easier to read.
 */

const numbers = [10, 20, 30];

// The Old Way (Traditional For Loop):
// You have to create variables (let i), check lengths, and use brackets [i].
for (let i = 0; i < numbers.length; i++) {
    console.log(numbers[i]);
}

// The New Way (forEach):
// No counting variables, no math. Just "do this for every number".
numbers.forEach(num => console.log(num));


/*
 * ----------------------------------------------------------------------------
 * 6. THE "GOTCHAS": WHAT YOU MUST KNOW (LIMITATIONS)
 * ----------------------------------------------------------------------------
 * To "leave nothing out", we must talk about the bad stuff. `forEach()` is 
 * not perfect for every situation. It has strict rules!
 * 
 * --- GOTCHA #1: YOU CANNOT "BREAK" OR "STOP" IT ---
 * In a normal `for` loop, you can use the word `break` to stop the loop early.
 * You CANNOT do this in `forEach`. Once you start grading the 30 papers, 
 * you MUST finish all 30 papers. 
 * (If you need to stop early, you should use a standard `for` loop, or `for...of`).
 * 
 * --- GOTCHA #2: IT ALWAYS RETURNS `undefined` ---
 * `forEach()` does not give you a new array back. It only *does actions*.
 */

const salaries =[50000, 60000, 70000];

// Imagine we want to create a NEW array with a $10,000 bonus.
const newSalaries = salaries.forEach(salary => {
    return salary + 10000; 
});

console.log(newSalaries); // Output: undefined ❌

// (If you want to transform an array and get a NEW array back, 
// you should learn the `.map()` method next!)


/* --- GOTCHA #3: IT SKIPS "EMPTY" SPACES ---
 * If your array has a literal empty hole in it, `forEach()` will skip it entirely.
 */
const weirdArray = ["A", , "C"]; 
weirdArray.forEach(letter => console.log(letter));
// Output: "A", then "C". It completely ignores the empty middle space.


/* --- GOTCHA #4: IT DOES NOT WAIT FOR PROMISES (ASYNC/AWAIT) ---
 * If you use a timer, or download data inside a `forEach()`, the loop 
 * WILL NOT WAIT for the download to finish before moving to the next item.
 * (If you need to do async tasks in order, use a `for...of` loop).
 */


/*
 * ----------------------------------------------------------------------------
 * 7. THE MYSTERIOUS "thisArg" (ADVANCED, BUT WE'RE LEAVING NOTHING OUT)
 * ----------------------------------------------------------------------------
 * Remember how `forEach` takes a callback function? It actually accepts a 
 * SECOND argument too! 
 * Syntax: array.forEach(callback, thisArg)
 * 
 * If you pass an object as the second argument, you can access it inside your 
 * loop using the keyword `this`. (Note: You MUST use a traditional `function` 
 * keyword for this to work, arrow functions don't allow `this` binding).
 */

const club = {
    clubName: "The Cool Club",
    printMembers: function(membersArray) {
        
        // We pass 'this' (the club object) as the second argument
        membersArray.forEach(function(member) {
            console.log(`${member} is in ${this.clubName}`);
        }, this); // <--- Notice the 'this' right here!
        
    }
};

club.printMembers(["Alice", "Bob"]);
// Output: 
// Alice is in The Cool Club
// Bob is in The Cool Club


/**
 * ============================================================================
 * SUMMARY CHECKLIST FOR BEGINNERS
 * ============================================================================
 * 1. Purpose: Iterates (loops) over every item in an array to perform an action.
 * 2. Parameters: Gives you the `element`, `index`, and `array` for every item.
 * 3. Return Value: ALWAYS returns `undefined`. It does not create a new array.
 * 4. Control: You cannot use `break` or `continue` to stop a `forEach()` loop.
 * 5. Modern Usage: Usually written with Arrow Functions: `arr.forEach(x => ...)`
 * 6. Alternative: If you want to modify items and get a new array, use `.map()`.
 * 
 * You have officially mastered the `forEach()` method! 
 * ============================================================================
 */