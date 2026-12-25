/**
 * JAVASCRIPT LESSON 4: FUNCTIONS
 *
 * This lesson explains how to bundle reusable logic into functions, pass data
 * in and out, and choose between regular and arrow functions. It also covers
 * scope, closures, and callbacks — patterns you will use in almost every JS app.
 */

// ============================================================================
// 1. Function declarations
// ============================================================================

/*
 * A function names a reusable block of code so you do not have to copy and
 * paste it. Defining the function only stores the instructions; the code runs
 * only when you call it with `()`.
 */

// ---------------------------------------------------------
// 1.1 Declaration and call
// ---------------------------------------------------------

function sayHello() {
    console.log("Hello");
}

sayHello(); // Output: Hello

// ---------------------------------------------------------
// 1.2 Parameters and arguments
// ---------------------------------------------------------
// Parameters are the placeholder names inside the function definition.
// Arguments are the real values you pass when calling it. JavaScript does not
// reject extra or missing arguments: missing ones become `undefined`, and
// extra ones are ignored unless collected with a rest parameter (`...`).

function greetUser(userName) {
    console.log(`Hello, ${userName}`);
}

greetUser("Alice"); // Output: Hello, Alice

// ---------------------------------------------------------
// 1.3 Hoisting of declarations
// ---------------------------------------------------------
// Function declarations are hoisted with their body, so you can call them
// before they appear in the file. Function expressions assigned to variables
// are not ready until their assignment line runs.

hoistedFunction(); // Output: Called before declaration

function hoistedFunction() {
    console.log("Called before declaration");
}

// notHoistedExpression(); // TypeError: notHoistedExpression is not a function
const notHoistedExpression = function () {
    console.log("Assigned later");
};

// ============================================================================
// 2. Parameters, defaults, and rest
// ============================================================================

/*
 * Parameters act like `let` variables scoped to the function. Default values
 * are computed fresh each time you call the function and omit that argument
 * (or pass `undefined`).
 */

// ---------------------------------------------------------
// 2.1 Default parameters
// ---------------------------------------------------------

function createProfile(name = "Guest", age = null) {
    return { name, age };
}

console.log(createProfile("John", 25)); // Output: { name: 'John', age: 25 }
console.log(createProfile()); // Output: { name: 'Guest', age: null }
console.log(createProfile(undefined, 30)); // Output: { name: 'Guest', age: 30 }
console.log(createProfile(null, 30)); // Output: { name: null, age: 30 }

// Only undefined triggers the default value; null does not.

// ---------------------------------------------------------
// 2.2 Rest parameters
// ---------------------------------------------------------
// A rest parameter (`...prices`) gathers all remaining arguments into a real
// array. It must always be the last parameter.

function calculateTotal(currency, ...prices) {
    const total = prices.reduce((sum, price) => sum + price, 0);
    console.log(currency, prices, total);
}

calculateTotal("USD", 5, 10, 15); // Output: USD [ 5, 10, 15 ] 30

// ---------------------------------------------------------
// 2.3 The arguments object
// ---------------------------------------------------------
// Regular functions receive a built-in `arguments` object that looks like an
// array but lacks array methods like `.map()`. Arrow functions do not have one;
// prefer rest parameters (`...args`) in modern code.

function oldSchoolSum() {
    console.log(arguments[0], arguments.length);
}

oldSchoolSum(100, 200); // Output: 100 2

// ============================================================================
// 3. Return values
// ============================================================================

/*
 * `return` stops the function right away and hands a value back to the caller.
 * Without an explicit `return` (or with bare `return;`), a function gives back
 * `undefined`. Any lines after `return` in the same block never run.
 */

// ---------------------------------------------------------
// 3.1 Returning a value
// ---------------------------------------------------------

function addNumbers(num1, num2) {
    return num1 + num2;
}

const total = addNumbers(10, 15);
console.log(total); // Output: 25

// Returning sends a value back so the caller can store or reuse it.
// `console.log()` only prints to the screen; it returns `undefined`.

// ---------------------------------------------------------
// 3.2 Guard clauses
// ---------------------------------------------------------
// A guard clause checks bad input first and returns early. That avoids deep
// `if/else` nesting and keeps the happy path easy to read.

function processPayment(amount) {
    if (!Number.isFinite(amount) || amount <= 0) {
        return { ok: false, error: "Amount must be a positive number" };
    }
    return { ok: true, amount };
}

console.log(processPayment(0)); // Output: { ok: false, error: 'Amount must be a positive number' }
console.log(processPayment(25)); // Output: { ok: true, amount: 25 }

// ============================================================================
// 4. Function expressions and arrow functions
// ============================================================================

/*
 * You can also write functions as expressions saved inside a variable. Arrow
 * functions (`=>`) give a shorter syntax and keep `this` from the surrounding
 * code instead of creating their own.
 */

// ---------------------------------------------------------
// 4.1 Function expressions
// ---------------------------------------------------------

const multiplyNumbers = function (a, b) {
    return a * b;
};
console.log(multiplyNumbers(4, 5)); // Output: 20

// Named function expressions make stack traces more readable:
const divideNumbers = function divide(a, b) {
    return a / b;
};
console.log(divideNumbers(20, 4)); // Output: 5

// ---------------------------------------------------------
// 4.2 Arrow functions
// ---------------------------------------------------------

const divideArrow = (a, b) => a / b;
console.log(divideArrow(20, 4)); // Output: 5

const squareNumber = (x) => x * x;
console.log(squareNumber(6)); // Output: 36

// A single expression returns automatically without braces. If you add `{ }`,
// you must write `return`. Wrap an object literal in `()` so JS does not read
// the braces as a code block.

const makeUser = (id) => ({ id });
console.log(makeUser(7)); // Output: { id: 7 }

// ---------------------------------------------------------
// 4.3 Differences between arrow and traditional functions
// ---------------------------------------------------------

/*
 * Key differences of arrow functions compared to regular functions:
 * - They keep `this` from the enclosing scope instead of binding their own.
 * - They have no `arguments` object.
 * - They cannot be called with `new` or used as generators.
 * - They have no `prototype` property.
 *
 * Use arrow functions for callbacks where you want the outer `this`.
 * Use regular functions (or method syntax) for object methods and constructors.
 */

const counterObject = {
    count: 0,
    increment: function () {
        this.count += 1;
    },
    incrementArrow: () => {
        // `this` here is not counterObject.
    },
};

counterObject.increment();
console.log(counterObject.count); // Output: 1

// ============================================================================
// 5. Scope and closures
// ============================================================================

/*
 * Lexical scope means a function sees variables from where it was written in
 * the source code, not where it is called. A closure happens when an inner
 * function remembers those outer variables even after the outer function has
 * finished running.
 */

// ---------------------------------------------------------
// 5.1 Lexical scope
// ---------------------------------------------------------

let globalVar = "global";

function testScope() {
    let localVar = "local";
    console.log(globalVar); // Output: global
    console.log(localVar); // Output: local
}

testScope();
// console.log(localVar); // ReferenceError: localVar is not defined

// ---------------------------------------------------------
// 5.2 Closures
// ---------------------------------------------------------

function createCounter() {
    let count = 0;
    return function () {
        count += 1;
        return count;
    };
}

const next = createCounter();
console.log(next()); // Output: 1
console.log(next()); // Output: 2
console.log(next()); // Output: 3

const separateCounter = createCounter();
console.log(separateCounter()); // Output: 1 (a new closure with a new count)

// ---------------------------------------------------------
// 5.3 Closures in loops
// ---------------------------------------------------------
// Closures capture the variable itself, not a snapshot of its value. With
// `var`, every callback shares one `i`. With `let`, each pass gets its own `j`.

const varFunctions = [];
for (var i = 0; i < 3; i++) {
    varFunctions.push(function () {
        return i;
    });
}
console.log(varFunctions.map((fn) => fn())); // Output: [3, 3, 3]

const letFunctions = [];
for (let j = 0; j < 3; j++) {
    letFunctions.push(function () {
        return j;
    });
}
console.log(letFunctions.map((fn) => fn())); // Output: [0, 1, 2]

// ============================================================================
// 6. Higher-order functions and callbacks
// ============================================================================

/*
 * In JavaScript, functions are regular values: you can store them in
 * variables, pass them as arguments, or return them from other functions.
 *
 * - A higher-order function takes a function as input, returns one, or both.
 * - A callback is a function you pass in for another function to call later.
 */

// ---------------------------------------------------------
// 6.1 Passing a callback
// ---------------------------------------------------------

function alertFinish() {
    console.log("Finished");
}

function runTask(taskName, callback) {
    console.log(`Starting ${taskName}`);
    callback();
}

runTask("download", alertFinish); // Output: Starting download, then Finished

// Pass the function reference (alertFinish), not the result of calling it
// (alertFinish()).

// ---------------------------------------------------------
// 6.2 Returning a function
// ---------------------------------------------------------

function createMultiplier(factor) {
    return function (value) {
        return value * factor;
    };
}

const double = createMultiplier(2);
console.log(double(10)); // Output: 20

// ============================================================================
// 7. Immediately invoked function expressions
// ============================================================================

/*
 * An IIFE (Immediately Invoked Function Expression) defines a function and
 * calls it right away to keep temporary variables private. Modern modules and
 * `{ }` blocks cover most cases where IIFEs used to be required.
 */

(function () {
    const startupMessage = "Initialized";
    console.log(startupMessage); // Output: Initialized
})();

// The binding inside the IIFE is not visible outside it.

// ============================================================================
// 8. Common errors and edge cases
// ============================================================================

/*
 * 1. Calling a function expression before its assignment throws TypeError.
 * 2. Passing a function call instead of a function reference passes its return
 *    value; verify the argument type.
 * 3. A function without a return supplies undefined.
 * 4. Arrow functions do not bind `this`; a method defined as an arrow function
 *    will not see the object as `this`.
 * 5. Default parameters trigger only for undefined, not for null.
 * 6. Closures capture bindings; a loop counter captured with var is shared.
 * 7. `arguments` is not an array; convert it with Array.from when array methods
 *    are required.
 * 8. Forgetting to return inside a block-bodied arrow function produces
 *    undefined.
 */

// ============================================================================
// 9. References
// ============================================================================

/*
 * MDN: Functions
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions
 *
 * MDN: Arrow function expressions
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions
 *
 * MDN: Default parameters
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Default_parameters
 *
 * MDN: Rest parameters
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/rest_parameters
 *
 * MDN: Closures
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures
 *
 * ECMA-262: Function definitions
 * https://tc39.es/ecma262/#sec-function-definitions
 */

// ============================================================================
// 10. Review questions
// ============================================================================

/*
 * 1. What is the difference between a parameter and an argument?
 * 2. Why can a function declaration be called before its definition, while a
 *    function expression cannot?
 * 3. When is a default parameter value evaluated, and which argument value
 *    triggers it?
 * 4. State three differences between arrow functions and traditional
 *    functions.
 * 5. What is a closure, and why does `var` in a loop produce a different
 *    result from `let`?
 * 6. What is a higher-order function? Give one example that returns a
 *    function.
 * 7. When is an IIFE useful after the introduction of block scope?
 */
