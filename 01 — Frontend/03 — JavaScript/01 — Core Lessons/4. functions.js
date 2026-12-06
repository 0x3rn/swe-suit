/**
 * ============================================================================
 * JAVASCRIPT MASTERCLASS: TOPIC 4 - FUNCTIONS
 * ============================================================================
 * Functions are the beating heart of JavaScript. They allow you to write a 
 * block of code once, and reuse it infinitely.
 * 
 * In this exhaustive guide, we go far beyond the basics. We will cover standard 
 * declarations, arrow functions, default parameters, rest parameters, hoisting 
 * differences, closures, and higher-order functions.
 * 
 * No external tutorials needed. Let's build the machines of JavaScript.
 */

// ============================================================================
// PART 1: CREATING AND USING A BASIC FUNCTION
// ============================================================================

// ---------------------------------------------------------
// 1A. Function Declaration (Building the Machine)
// ---------------------------------------------------------
// We use the 'function' keyword, a name, parentheses (), and curly braces {}.
// The code inside does NOT run until we "call" the function.

function sayHello() {
    console.log("Hello there! Welcome to the Masterclass!");
}

// ---------------------------------------------------------
// 1B. Calling / Invoking the Function (Pressing the 'ON' Button)
// ---------------------------------------------------------
sayHello(); // Output: Hello there! Welcome to the Masterclass!


// ============================================================================
// PART 2: PARAMETERS AND ARGUMENTS (The Inputs)
// ============================================================================

// ---------------------------------------------------------
// 2A. Basic Parameters and Arguments
// ---------------------------------------------------------
// PARAMETERS are the placeholders when you CREATE the function.
// ARGUMENTS are the actual data you pass in when you CALL the function.

function greetUser(userName) { // 'userName' is the parameter
    console.log(`Hello, ${userName}!`);
}

greetUser("Alice"); // "Alice" is the argument

// ---------------------------------------------------------
// 2B. Default Parameters (ES6)
// ---------------------------------------------------------
// What if someone forgets to pass an argument? JS usually assigns 'undefined'.
// We can set a DEFAULT value to prevent this!

function createProfile(name = "Guest", age = "Unknown") {
    console.log(`Profile created: ${name}, Age: ${age}`);
}

createProfile("John", 25); // Output: Profile created: John, Age: 25
createProfile();           // Output: Profile created: Guest, Age: Unknown

// ---------------------------------------------------------
// 2C. Rest Parameters (...args)
// ---------------------------------------------------------
// What if you want to pass an UNLIMITED number of arguments?
// The Rest operator (...) gathers all remaining arguments into an Array.

function calculateTotal(currency, ...prices) {
    console.log(`Currency: ${currency}`);
    console.log("Prices Array:", prices); 
}

calculateTotal("USD", 5, 10, 15, 20); 
// Currency: USD
// Prices Array:[5, 10, 15, 20]

// ---------------------------------------------------------
// 2D. The 'arguments' Object (The Old Way - Pre-ES6)
// ---------------------------------------------------------
// Before Rest parameters, developers used a hidden object called 'arguments'
// that exists inside every standard function. (Arrow functions do NOT have this).
function oldSchoolSum() {
    console.log("First argument passed:", arguments[0]);
}
oldSchoolSum(100, 200); // Output: 100


// ============================================================================
// PART 3: THE 'RETURN' STATEMENT (The Output)
// ============================================================================
/*
 * BEGINNER TRAP: console.log() vs return
 * - console.log() just prints text to the screen for YOU to read.
 * - return gives the data BACK to the computer to be stored or used.
 * 
 * CRITICAL RULE: A 'return' statement immediately stops the function. 
 * Any code below 'return' will NEVER run.
 */

function addNumbers(num1, num2) {
    return num1 + num2; 
    console.log("This will never print!"); // Unreachable code
}

// Because it RETURNS a value, we can save it in a variable.
let myTotal = addNumbers(10, 15); 
console.log(myTotal); // Output: 25

// ---------------------------------------------------------
// 3B. Early Returns (The "Guard Clause" Pattern)
// ---------------------------------------------------------
// Professional devs use 'return' to stop a function early if something is wrong.
function processPayment(amount) {
    if (amount <= 0) {
        return "Error: Amount must be greater than zero."; // Stops here!
    }
    return `Payment of $${amount} successful.`;
}
console.log(processPayment(0)); // Output: Error...


// ============================================================================
// PART 4: SCOPE & HOISTING (Where and When do things exist?)
// ============================================================================

// ---------------------------------------------------------
// 4A. Scope (Global vs Local)
// ---------------------------------------------------------
let globalVar = "I live everywhere!";

function testScope() {
    let localVar = "I only live inside this function!";
    console.log(globalVar); // Works! Functions can look OUTSIDE.
}
testScope();
// console.log(localVar); // ERROR: Cannot look INSIDE a function from the outside.

// ---------------------------------------------------------
// 4B. Function Hoisting
// ---------------------------------------------------------
/*
 * Standard Function Declarations are "hoisted" to the very top of your file 
 * before the code runs. This means you can call them BEFORE you write them!
 */

hoistedFunction(); // This works perfectly!

function hoistedFunction() {
    console.log("I was hoisted to the top!");
}


// ============================================================================
// PART 5: DIFFERENT WAYS TO WRITE FUNCTIONS
// ============================================================================

// ---------------------------------------------------------
// 5A. Function Expressions (Anonymous Functions)
// ---------------------------------------------------------
// We can create a function without a name and store it inside a variable.
// WARNING: Function Expressions are NOT hoisted! You must define them before calling.

const multiplyNumbers = function(a, b) {
    return a * b;
};
console.log(multiplyNumbers(4, 5)); // Output: 20


// ---------------------------------------------------------
// 5B. Arrow Functions (The Modern ES6 Standard)
// ---------------------------------------------------------
// Arrow functions remove the 'function' keyword and add a fat arrow (=>).
// They are used heavily in modern React, Node, and standard JS.

const divideArrow = (a, b) => {
    return a / b;
};
console.log(divideArrow(20, 4)); // Output: 5

// ---------------------------------------------------------
// 5C. Implicit Return (The Super Shortcut)
// ---------------------------------------------------------
// If an arrow function has ONLY ONE line of code, you can remove the curly 
// braces {} AND the word 'return'. It automatically returns the result!

const squareNumber = (x) => x * x; 
console.log(squareNumber(6)); // Output: 36

// (Note on Arrow Functions: Besides syntax, Arrow Functions do not have their 
// own 'this' context. We will cover this deeply in Topic 6: Objects).


// ============================================================================
// PART 6: HIGHER-ORDER FUNCTIONS & CALLBACKS (Advanced but Essential)
// ============================================================================
/*
 * In JavaScript, functions are "First-Class Citizens". This means they are 
 * treated exactly like normal data (like Strings or Numbers). 
 * You can pass a function INTO another function as an argument!
 * 
 * - HIGHER-ORDER FUNCTION: A function that takes another function as an argument.
 * - CALLBACK FUNCTION: The function being passed in.
 */

// 1. The Callback Function
function alertFinish() {
    console.log("Action completely finished!");
}

// 2. The Higher-Order Function
function doHeavyLifting(taskName, callback) {
    console.log(`Starting task: ${taskName}...`);
    console.log(`Working on ${taskName}...`);
    
    // Once the work is done, we execute the callback function!
    callback(); 
}

// We pass the uncalled function (alertFinish) into doHeavyLifting.
// Notice we do NOT put () after alertFinish here! We want to pass the machine, 
// not the juice.
doHeavyLifting("Downloading File", alertFinish); 


// ============================================================================
// PART 7: CLOSURES (The Secret Weapon of JavaScript)
// ============================================================================
/*
 * A "Closure" happens when a function is defined INSIDE another function.
 * The inner function "remembers" the variables of the outer function, 
 * EVEN AFTER the outer function has completely finished running!
 */

function createCounter() {
    let count = 0; // This variable is protected.
    
    return function() {
        count++; // It remembers 'count' even after createCounter() finishes!
        return count;
    };
}

// We run createCounter() once. It returns the inner function.
const myCounter = createCounter(); 

// Now, every time we call myCounter(), it remembers the previous 'count'!
console.log(myCounter()); // Output: 1
console.log(myCounter()); // Output: 2
console.log(myCounter()); // Output: 3
// This is how we create private variables in JavaScript!


// ============================================================================
// PART 8: IIFE (Immediately Invoked Function Expressions)
// ============================================================================
/*
 * Sometimes you want a function to run exactly ONE time, immediately after 
 * it is defined, and then disappear. 
 * We do this by wrapping the function in () and adding () at the end to call it.
 */

(function() {
    let secretStartupCode = "Initializing App...";
    console.log(secretStartupCode);
})();
// The function ran instantly, and 'secretStartupCode' cannot be accessed from outside!


// ============================================================================
// PRACTICAL EXAMPLE (From your notes)
// ============================================================================
// Here is your practical implementation using a Function Expression.
// Let's make it dynamic using the Date object so it's always accurate!

const currentAge = function(birthYear) {
    const currentYear = new Date().getFullYear(); // Dynamically gets the current year (e.g., 2026)
    return currentYear - birthYear;
}

console.log(`Your current age is ${currentAge(2001)}`); 
// Output: Your current age is 25 (if the year is 2026)


/**
 * ============================================================================
 * SUMMARY OF TOPIC 4
 * ============================================================================
 * 1. DECLARATIONS: 'function name() {}' (Hoisted, can be called before defined).
 * 2. EXPRESSIONS: 'const name = function() {}' (Not hoisted).
 * 3. ARROW FUNCTIONS: 'const name = () => {}' (Modern, allows implicit return).
 * 4. PARAMETERS: Variables in the definition. Default (... = val) & Rest (...args).
 * 5. RETURN: Outputs data and instantly stops the function.
 * 6. CALLBACKS: Passing a function as an argument to another function.
 * 7. CLOSURES: Inner functions remembering outer variables indefinitely.
 * 8. IIFE: Functions that run themselves immediately.
 * 
 * Whenever you are ready, paste your notes for Topic 5: Arrays!
 */