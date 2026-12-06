/**
 * ============================================================================
 * JAVASCRIPT MASTERCLASS: TOPIC 1 - VARIABLES AND DATA TYPES
 * ============================================================================
 * Welcome! Let's dive into the absolute fundamentals of JavaScript.
 * 
 * Think of your computer's memory like a massive warehouse. 
 * - VARIABLES are the "boxes" in that warehouse where you store information.
 * - DATA TYPES are the "kinds of things" you can put inside those boxes.
 * 
 * Let's learn how to create these boxes, what we can put in them, and the 
 * rules for how they behave.
 */

// ============================================================================
// PART 1: VARIABLES (The Storage Boxes)
// ============================================================================

/*
 * To use a variable, we must first "declare" (create) it.
 * In modern JavaScript, we have two main ways to create variables: 'let' & 'const'.
 * There is also an older way called 'var'.
 */

// ---------------------------------------------------------
// 1A. 'let' - The Changeable Box
// ---------------------------------------------------------
// Use 'let' when you know the value inside the box will change later on.

let playerName = "John";  // We created a box called playerName and put "John" in it.
console.log(playerName);  // Output: John

// Because we used 'let', we can reassign (change) the contents of the box later:
playerName = "Mike";      // Notice we don't write 'let' again. The box already exists!
console.log(playerName);  // Output: Mike


// ---------------------------------------------------------
// 1B. 'const' - The Locked Box (Constant)
// ---------------------------------------------------------
// Use 'const' when the value should NEVER change. 
// Best Practice: Use 'const' by default. Only change to 'let' if you realize 
// the value needs to change later. This prevents accidental bugs.

const dateOfBirth = "1990-01-01";
console.log(dateOfBirth);

// If we try to change a 'const', JavaScript will throw a loud error!
// dateOfBirth = "2000-01-01"; // TypeError: Assignment to constant variable.


// ---------------------------------------------------------
// 1C. 'var' - The Old Way
// ---------------------------------------------------------
// Before 'let' and 'const' existed (pre-2015/ES6), everyone used 'var'.
// RULE OF THUMB: Don't use 'var' anymore. Stick to 'let' and 'const'.
// Why? 'var' has confusing scoping rules (which we'll cover in a moment).

var oldSchoolWay = "I am old";


// ---------------------------------------------------------
// 1D. Variable Naming Rules
// ---------------------------------------------------------
// 1. Cannot start with a number (e.g., let 1stPlace = "John" is WRONG).
// 2. Can only contain letters, numbers, underscores (_), or dollar signs ($).
// 3. Are case-sensitive ('apple' is different from 'Apple').
// 4. Cannot use reserved JavaScript keywords (e.g., let, const, class, return).
// 5. Best practice: Use "camelCase" (start lowercase, capitalize new words).

let myFavoriteColor = "Blue";  // Good (camelCase)
let my_favorite_color = "Red"; // Valid, but less common in JS (snake_case)
let _privateData = "Secret";   // Valid (often used to imply private data)
let $element = "DOM Node";     // Valid (often used when dealing with the DOM/HTML)


// ============================================================================
// PART 2: SCOPE BASICS (Where do these boxes exist?)
// ============================================================================

/*
 * "Scope" refers to WHERE in your code a variable is visible and usable.
 * Think of it like rooms in a house. If a box is locked in the bedroom, 
 * you can't see it from the living room.
 */

// 1. GLOBAL SCOPE
// A variable declared outside of any block {} or function. 
// It can be accessed from ANYWHERE in your file.
let globalGreeting = "Hello from the outside!";

// 2. BLOCK SCOPE ('let' and 'const')
// Any code wrapped in curly braces {} is a "block" (e.g., in an 'if' statement).
// 'let' and 'const' are BLOCK-SCOPED. They cannot escape the curly braces.

{
    let insideBlock = "I am trapped inside!";
    const alsoTrapped = "Me too!";
    console.log(insideBlock); // Works fine here
}
// console.log(insideBlock); // ReferenceError: insideBlock is not defined

// 3. WHY 'var' IS BAD (Function Scope vs Block Scope)
// 'var' is NOT block-scoped. It ignores curly braces (unless it's a function).
// This causes "leaky" variables, leading to unpredictable bugs.
{
    var leakyVar = "I escaped!";
}
console.log(leakyVar); // Output: "I escaped!" - This is bad! We wanted it contained.


// ============================================================================
// PART 3: DATA TYPES (What goes inside the boxes)
// ============================================================================

/*
 * JavaScript has 8 basic data types.
 * 7 of them are "Primitive" (simple, single values - stored on the Stack).
 * 1 of them is "Reference" (complex, multiple values - stored on the Heap).
 */

// ---------------------------------------------------------
// 3A. PRIMITIVE DATA TYPES
// ---------------------------------------------------------

// 1. STRING (Text)
// Wrapped in single quotes (''), double quotes (""), or backticks (``).
let greetingText = "Hello World"; 
let singleQuoteExample = 'I love JavaScript';

// Backticks (Template Literals) are special: they let you inject variables directly!
let age = 25;
let backtickExample = `I am ${age} years old.`; // Output: I am 25 years old.


// 2. NUMBER (Math stuff)
// No quotes around numbers! Handles whole numbers (integers) and decimals (floats).
// Also includes special numeric values: Infinity, -Infinity, and NaN (Not a Number).
let wholeNumber = 100;
let decimalNumber = 99.99;
let negativeNumber = -50;
let badMath = "Apple" / 2; // Output: NaN (Not a Number)


// 3. BOOLEAN (True or False)
// Think of it like a light switch (On/Off). Used for making decisions in code.
let isJavaScriptFun = true;
let isItRainingRightNow = false;


// 4. UNDEFINED (The Empty Box)
// If you create a box but don't put anything in it, JS fills it with 'undefined'.
let mysteryBox;
console.log(mysteryBox); // Output: undefined


// 5. NULL (The Intentionally Empty Box)
// 'null' means "nothing". You, the programmer, put 'null' in a box to 
// explicitly say "this is purposely empty right now".
let emptyBankAccount = null; 


// 6. BIGINT (Huge Numbers)
// Standard 'Numbers' have a safe limit (up to 9,007,199,254,740,991).
// BigInt is for incredibly massive numbers. Create it by adding 'n' at the end.
let extremelyLargeNumber = 90071992547409915555n;


// 7. SYMBOL (Unique Identifiers)
// Used to create completely unique, hidden values (Advanced concept).
let myUniqueSymbol = Symbol('description');


// ---------------------------------------------------------
// 3B. NON-PRIMITIVE / REFERENCE DATA TYPES (The Organizers)
// ---------------------------------------------------------

/*
 * Primitives hold ONE thing. Objects hold MANY things.
 */

// 8. OBJECT (Collections of data)
// Objects hold "key-value" pairs using curly braces {}. Like a dictionary.
let userProfile = {
    firstName: "Alice",    // String
    lastName: "Smith",     // String
    age: 30,               // Number
    isOnline: true         // Boolean
};

// Access properties using a dot (.)
console.log(userProfile.firstName); // Output: Alice


// ARRAYS (A special type of Object used for ordered Lists)
// Arrays hold a list of items using square brackets[].
let groceryList = ["Milk", "Eggs", "Bread", "Apples"];

// Arrays start counting from zero! (0-indexed)
console.log(groceryList[0]); // Output: Milk

// FUNCTIONS (Also a special type of Object!)
// Reusable blocks of code. We will cover this deeply in Topic 4.
let sayHello = function() {
    console.log("Hello!");
};


// ---------------------------------------------------------
// 3C. THE DIFFERENCE: PASS BY VALUE vs PASS BY REFERENCE
// ---------------------------------------------------------
// This is a crucial concept that trips up many beginners!

// Primitives are "Pass by Value" (Copied)
// When you assign a primitive to a new variable, it makes a BRAND NEW COPY.
let score1 = 50;
let score2 = score1; // score2 is a copy of score1 (50)
score2 = 100;        // Changing score2 does NOT affect score1
console.log(score1); // Output: 50
console.log(score2); // Output: 100

// Objects/Arrays are "Pass by Reference" (Shared)
// Variables don't hold the actual object; they hold a "pointer" (address) to it.
let person1 = { name: "John" };
let person2 = person1; // person2 points to the SAME object as person1!
person2.name = "Mike"; // We change the name using person2...
console.log(person1.name); // Output: Mike! Changing person2 altered person1 too!


// ============================================================================
// PART 4: TYPE COERCION AND CONVERSION (Changing Types)
// ============================================================================

/*
 * Often, you need to change a String into a Number, or vice versa.
 */

// 1. EXPLICIT CONVERSION (You force the change)
// You can use built-in JavaScript functions: String(), Number(), Boolean()

let stringNumber = "42";
let realNumber = Number(stringNumber); // Converts "42" to 42
console.log(typeof realNumber); // Output: "number"

let boolNum = Boolean(1); // Converts 1 to true (0 converts to false)
let strNum = String(100); // Converts 100 to "100"


// 2. IMPLICIT COERCION (JavaScript guesses what you want)
// JS will sometimes try to automatically convert types behind your back. 
// This can lead to weird bugs if you aren't careful!

// The '+' operator with strings means "concatenate" (join together).
console.log("5" + 1); // Output: "51" (JS converted 1 to a string and joined them)

// The '-', '*', '/' operators only do math. So JS converts strings to numbers.
console.log("5" - 1); // Output: 4 (JS converted "5" to a number and subtracted)
console.log("10" * "2"); // Output: 20


// ============================================================================
// PART 5: THE 'typeof' OPERATOR (Checking the box contents)
// ============================================================================

/*
 * Use the 'typeof' operator to ask JavaScript: "What data type is this?"
 */

console.log(typeof "Hello"); // Output: "string"
console.log(typeof 42);      // Output: "number"
console.log(typeof true);    // Output: "boolean"
console.log(typeof undefined); // Output: "undefined"

// A famous, weird JavaScript quirk: 
// The typeof 'null' will return "object", even though null is a primitive.
// This is an ancient bug in JavaScript (from 1995) that was never fixed 
// because fixing it would break older websites!
let testNull = null;
console.log(typeof testNull); // Output: "object" (Ignore the logic, remember the bug)

// Arrays are also technically Objects under the hood:
console.log(typeof [1, 2, 3]); // Output: "object"


/**
 * ============================================================================
 * SUMMARY OF TOPIC 1
 * ============================================================================
 * 1. DECLARATION: Use 'const' by default. Use 'let' if it needs to change. Avoid 'var'.
 * 2. SCOPE: 'let' and 'const' are block-scoped {}. They stay where you put them.
 * 3. PRIMITIVES: String, Number, Boolean, Undefined, Null, BigInt, Symbol. (Passed by Value).
 * 4. REFERENCES: Objects, Arrays, Functions. (Passed by Reference).
 * 5. CONVERSION: JS can explicitly (Number()) or implicitly ("5" - 1) change types.
 * 6. CHECKING: Use 'typeof' to inspect your data.
 * 
 * Ready for the next topic! Paste your notes for Topic 2 (Operators) whenever you are ready.
 */

/**
 * ============================================================================
 * JAVASCRIPT MASTERCLASS: TOPIC 1 (ADDENDUM)
 * ============================================================================
 * You asked if we covered everything. To be 100% comprehensive, we must 
 * cover two behind-the-scenes concepts: "Truthy/Falsy" and "Hoisting".
 */

// ============================================================================
// PART 6: TRUTHY AND FALSY VALUES (The Secret Boolean Coercion)
// ============================================================================

/*
 * In JavaScript, EVERY single data type inherently translates to 'true' or 'false'
 * when evaluated in a boolean context (like an if-statement).
 * 
 * Instead of memorizing what is "Truthy", you only need to memorize the 
 * 6 FALSY values. If it is NOT on this list, it is Truthy!
 */

// THE 8 FALSY VALUES (Memorize these — EVERYTHING else is Truthy!):
console.log(Boolean(false));     // 1. false (obviously)
console.log(Boolean(0));         // 2. 0 (the number zero)
console.log(Boolean(-0));        // 3. -0 (negative zero in IEEE 754 math)
console.log(Boolean(0n));        // 4. 0n (BigInt zero)
console.log(Boolean(""));        // 5. "" (an empty string)
console.log(Boolean(null));      // 6. null
console.log(Boolean(undefined)); // 7. undefined
console.log(Boolean(NaN));       // 8. NaN (Not a Number)
// (Trivia: In browsers, legacy `document.all` is also falsy for historical reasons.)

// EVERYTHING ELSE IS TRUTHY!
console.log(Boolean("Hello"));   // true (non-empty string)
console.log(Boolean("0"));       // true (a string containing "0" is NOT empty!)
console.log(Boolean(42));        // true (any non-zero number)
console.log(Boolean(-1));        // true (even negative numbers are truthy!)
console.log(Boolean({}));        // true (an empty object is truthy)
console.log(Boolean([]));        // true (an empty array is also truthy!)

// ============================================================================
// PART 7: HOISTING & THE TEMPORAL DEAD ZONE (TDZ)
// ============================================================================

/*
 * "Hoisting" is JavaScript's behavior of registering declarations at the top
 * of their scope BEFORE executing code line by line.
 * Best practice: Always declare variables and functions BEFORE using them.
 */

// 1. Hoisting with 'var'
// 'var' declarations are hoisted AND initialized to 'undefined'.
console.log(hoistedVar); // Output: undefined (No crash, just a sneaky bug!)
var hoistedVar = "I am hoisted!";

// 2. Hoisting with 'let' and 'const' (The Temporal Dead Zone - TDZ)
// 'let' and 'const' ARE hoisted in memory, but JavaScript locks them until
// their actual declaration line runs. Touching them early = ReferenceError.
// console.log(tdzVar); // ReferenceError: Cannot access 'tdzVar' before initialization
let tdzVar = "I am safe in the TDZ";
const tdzConst = "Me too!";

// 3. Hoisting with Function Declarations vs Function Expressions
// Standard function declarations are hoisted COMPLETELY (name + body):
hoistedFunction(); // Output: "I am hoisted too!"
function hoistedFunction() {
    console.log("I am hoisted too!");
}

// Function expressions stored in variables follow the variable's hoisting rule:
try {
    notHoistedFunction(); // TypeError: notHoistedFunction is not a function (it's undefined!)
} catch (error) {
    console.log("Caught hoisting error:", error.message);
}
var notHoistedFunction = function() {
    console.log("I am NOT hoisted!");
};

// ============================================================================
// PART 8: GRAMMAR ESSENTIALS (Strict Mode, Literals & Semicolons)
// ============================================================================

// 1. STRICT MODE ("use strict")
// Adding "use strict"; at the top of a file or function turns silent JS quirks
// into loud errors (e.g., forgetting let/const, deleting undeletable properties).
// Note: ES Modules and Classes automatically run in Strict Mode!

// 2. READABLE NUMBER LITERALS
const oneBillion = 1_000_000_000; // Numeric separators (_) make big numbers readable!
const binaryNum  = 0b1010;        // Binary (base 2)  -> 10
const octalNum   = 0o12;          // Octal (base 8)   -> 10
const hexNum     = 0xFF;          // Hex (base 16)    -> 255
console.log(oneBillion, binaryNum, octalNum, hexNum);

// 3. AUTOMATIC SEMICOLON INSERTION (ASI)
// JavaScript tries to auto-insert missing semicolons at line breaks.
// TRAP: Never put a newline right after `return`!
function brokenReturn() {
    return       // JS silently puts a semicolon HERE -> returns undefined!
    {
        ok: true
    };
}
console.log("ASI trap result:", brokenReturn()); // Output: undefined!