/**
 * JAVASCRIPT LESSON 1: VARIABLES AND DECLARATIONS
 *
 * This lesson explains how to name and store values in JavaScript, where those
 * names are visible, and how types convert between each other. Understanding
 * these rules prevents common bugs with scope, accidental overwrites, and type
 * mismatches.
 */

// ============================================================================
// 1. Declarations
// ============================================================================

/*
 * Variables store values under a name so you can read or update them later.
 * JavaScript has three keywords to declare them: `let`, `const`, and `var`.
 *
 * - `let` and `const` stay inside their `{ }` block and must be declared
 *   before you read them.
 * - `var` ignores block boundaries and starts as `undefined` until its line runs.
 */

// ---------------------------------------------------------
// 1.1 let
// ---------------------------------------------------------
// `let` declares a block-scoped binding that you can reassign later.
// If you skip the initial value, JavaScript sets it to `undefined`.

let playerName = "John";
console.log(playerName); // Output: John

playerName = "Mike";
console.log(playerName); // Output: Mike

let uninitialized;
console.log(uninitialized); // Output: undefined

// ---------------------------------------------------------
// 1.2 const
// ---------------------------------------------------------
// `const` declares a block-scoped binding that must be given a value right
// away and cannot be reassigned to a different value. The contents inside an
// object or array can still change; only the variable link itself is locked.

const dateOfBirth = "1990-01-01";
console.log(dateOfBirth); // Output: 1990-01-01

const account = { balanceCents: 1000 };
account.balanceCents = 900; // Allowed: the binding is unchanged, the object is mutated
console.log(account.balanceCents); // Output: 900

// Reassignment throws a TypeError at runtime.
// dateOfBirth = "2000-01-01"; // TypeError: Assignment to constant variable.

// ---------------------------------------------------------
// 1.3 var
// ---------------------------------------------------------
// `var` is the older keyword for function-scoped variables. It is hoisted
// (moved to the top of its function internally) with a value of `undefined`,
// and it leaks out of `if` and `for` blocks. Keep it only in legacy code.

var legacyCounter = 0;
console.log(legacyCounter); // Output: 0

// ---------------------------------------------------------
// 1.4 Identifier rules
// ---------------------------------------------------------
// Variable names (identifiers) must start with a letter, `_`, or `$`. After
// that, they can include letters, digits, `_`, or `$`. Names are
// case-sensitive and cannot match reserved keywords like `class` or `return`.
// Most JavaScript code uses camelCase.

let myFavoriteColor = "Blue"; // camelCase (conventional)
let my_favorite_color = "Red"; // valid, uncommon in JavaScript
let _privateData = "Secret"; // valid
let $element = "DOM node"; // valid; commonly used by DOM libraries

// The following are syntax errors:
// let 1stPlace = "John";  // cannot start with a digit
// let class = "Math";     // `class` is a reserved word

// ============================================================================
// 2. Scope, hoisting, and the temporal dead zone
// ============================================================================

/*
 * Scope controls where a variable can be read. Think of it as visibility: a
 * variable declared inside a room (`{ }`) is hidden outside that room.
 *
 * JavaScript has global, function, block, and module scope. `let` and `const`
 * stay inside blocks; `var` ignores blocks and only stops at functions.
 */

// ---------------------------------------------------------
// 2.1 Global and block scope
// ---------------------------------------------------------
// A variable declared at the top level of a script is global. A `let` or
// `const` declared inside `{ }` is only visible inside those braces.

let globalGreeting = "Hello";

{
    let insideBlock = "Visible only inside this block";
    const alsoInsideBlock = "Same for const";
    console.log(insideBlock); // Output: Visible only inside this block
    console.log(alsoInsideBlock);
}

// console.log(insideBlock); // ReferenceError: insideBlock is not defined

// ---------------------------------------------------------
// 2.2 var and function scope
// ---------------------------------------------------------
// `var` ignores `{ }` blocks, so the variable escapes into the surrounding
// scope. This leak is the main reason modern code avoids `var`.

{
    var leaked = "Escapes the block";
}
console.log(leaked); // Output: Escapes the block

// ---------------------------------------------------------
// 2.3 Temporal dead zone
// ---------------------------------------------------------
// JavaScript reserves space for `let` and `const` variables as soon as their
// block starts, but it does not fill them until their declaration line runs.
// Reading them early throws a ReferenceError. That gap between entering the
// block and running the declaration line is the temporal dead zone (TDZ).

// console.log(tdzValue); // ReferenceError: Cannot access 'tdzValue' before initialization
let tdzValue = "Initialized here";
console.log(tdzValue); // Output: Initialized here

// `typeof` returns "undefined" for names that were never declared, yet it
// still throws a ReferenceError for a `let` or `const` inside its TDZ.
console.log(typeof neverDeclared); // Output: undefined
// console.log(typeof tdzValueAtTop); // ReferenceError
let tdzValueAtTop = 1;

// ---------------------------------------------------------
// 2.4 Hoisting of function declarations
// ---------------------------------------------------------
// Regular function declarations are hoisted with their full code body, so you
// can call them before the line where they appear in the file.

hoistedFunction(); // Output: Called before definition
function hoistedFunction() {
    console.log("Called before definition");
}

// Function expressions saved in a `var` do not hoist their function body.
// Until the assignment line runs, the variable only holds `undefined`.
try {
    notHoisted();
} catch (error) {
    console.log(error.name); // Output: TypeError
}
var notHoisted = function () {
    console.log("Assigned later");
};

// ============================================================================
// 3. Data types
// ============================================================================

/*
 * Every value in JavaScript is either a primitive or an object. There are
 * seven primitive types: string, number, bigint, boolean, undefined, null,
 * and symbol.
 *
 * Objects include plain objects, arrays, and functions. Copying a primitive
 * copies the value itself; copying an object copies a pointer (reference) to
 * the same object in memory.
 */

// ---------------------------------------------------------
// 3.1 Primitive types
// ---------------------------------------------------------
// string: text written with single quotes, double quotes, or backtick templates
let greeting = "Hello, world";
let template = `The answer is ${40 + 2}`; // Output: The answer is 42

// number: one floating-point type (IEEE 754) for integers and decimals,
// plus special values Infinity, -Infinity, and NaN ("Not a Number")
let count = 100;
let ratio = 0.25;
let notANumber = "text" / 2; // NaN (the operands could not produce a number)

// bigint: whole numbers of any size, written with a trailing `n`.
// Use it when values exceed Number.MAX_SAFE_INTEGER (2^53 - 1).
let large = 9007199254740993n;
console.log(Number.MAX_SAFE_INTEGER); // Output: 9007199254740991

// boolean: true or false
let connected = true;
let expired = false;

// undefined: the default value of an uninitialized binding
let missing;
console.log(missing); // Output: undefined

// null: an intentional absence of a value, assigned by the program
let selectedUser = null;

// symbol: a unique, non-string property key
let uniqueKey = Symbol("description");

// ---------------------------------------------------------
// 3.2 Objects, arrays, and functions
// ---------------------------------------------------------
// Objects store named values as key-value pairs. Use dot notation for fixed
// key names and bracket notation when the key is dynamic or in a variable.

let userProfile = {
    firstName: "Alice",
    lastName: "Smith",
    age: 30,
};

console.log(userProfile.firstName); // Output: Alice
console.log(userProfile["lastName"]); // Output: Smith

// Arrays store ordered values starting at index 0 and track their size in `length`.
let groceryList = ["Milk", "Eggs", "Bread"];
console.log(groceryList[0]); // Output: Milk
console.log(groceryList.length); // Output: 3

// Functions are callable objects.
let sayHello = function () {
    console.log("Hello");
};

// ---------------------------------------------------------
// 3.3 Assignment semantics
// ---------------------------------------------------------
// Assigning a primitive makes an independent copy. Changing `score2` leaves
// `score1` untouched.

let score1 = 50;
let score2 = score1;
score2 = 100;
console.log(score1); // Output: 50
console.log(score2); // Output: 100

// Assigning an object copies its reference (address in memory), not its
// data. Both variables point to the same object, so changing one changes both.

let person1 = { name: "John" };
let person2 = person1;
person2.name = "Mike";
console.log(person1.name); // Output: Mike

// ============================================================================
// 4. Conversion and coercion
// ============================================================================

/*
 * Values often need to change type, such as turning form text "42" into the
 * number 42 before doing math.
 *
 * - Explicit conversion: you call `Number()`, `String()`, or `Boolean()`.
 * - Implicit coercion: JavaScript converts a value automatically for an
 *   operator like `+` or `==`.
 */

// ---------------------------------------------------------
// 4.1 Explicit conversion
// ---------------------------------------------------------
// `Number()`, `String()`, and `Boolean()` make your intent clear.

let numericString = "42";
console.log(typeof numericString); // Output: string

let convertedNumber = Number(numericString);
console.log(typeof convertedNumber); // Output: number
console.log(convertedNumber); // Output: 42

console.log(String(100)); // Output: 100
console.log(Boolean(1)); // Output: true
console.log(Boolean(0)); // Output: false

// `Number()` accepts decimals and empty strings (as 0), but rejects trailing
// text like "px". `parseInt()` reads the leading whole number and stops at
// the first non-digit character.
console.log(Number("")); // Output: 0
console.log(parseInt("42px", 10)); // Output: 42
console.log(Number("42px")); // Output: NaN

// ---------------------------------------------------------
// 4.2 Implicit coercion
// ---------------------------------------------------------
// `+` joins text (concatenates) whenever either side is a string. Other math
// operators (`-`, `*`, `/`) always try to convert both sides to numbers.

console.log("5" + 1); // Output: 51
console.log("5" - 1); // Output: 4
console.log("10" * "2"); // Output: 20

// Loose equality (`==`) converts operands to match types before comparing.
// Strict equality (`===`) checks both type and value with no conversion.
console.log(0 == ""); // Output: true
console.log(0 === ""); // Output: false
console.log(null == undefined); // Output: true
console.log(null === undefined); // Output: false

// ---------------------------------------------------------
// 4.3 Truthiness
// ---------------------------------------------------------
// Inside an `if` condition, JavaScript treats values as either truthy or falsy.
// Only eight values are falsy: false, 0, -0, 0n, "", null, undefined, and NaN.
// Everything else is truthy — including "0", empty arrays [], and objects {}.

console.log(Boolean(false)); // Output: false
console.log(Boolean(0)); // Output: false
console.log(Boolean(-0)); // Output: false
console.log(Boolean(0n)); // Output: false
console.log(Boolean("")); // Output: false
console.log(Boolean(null)); // Output: false
console.log(Boolean(undefined)); // Output: false
console.log(Boolean(NaN)); // Output: false

console.log(Boolean("0")); // Output: true
console.log(Boolean([])); // Output: true
console.log(Boolean({})); // Output: true

// ============================================================================
// 5. The typeof operator
// ============================================================================

/*
 * `typeof` returns a lowercase string naming a value's type. It is also the
 * only operator that can check an undeclared variable name without throwing
 * a ReferenceError.
 */

console.log(typeof "Hello"); // Output: string
console.log(typeof 42); // Output: number
console.log(typeof 42n); // Output: bigint
console.log(typeof true); // Output: boolean
console.log(typeof undefined); // Output: undefined
console.log(typeof Symbol("s")); // Output: symbol
console.log(typeof function () {}); // Output: function

// `typeof null` returns "object" due to a quirk from JavaScript's first
// release in 1995. Check for null with `value === null` instead.

console.log(typeof null); // Output: object

// Both plain objects and arrays return "object" from `typeof`. Use
// `Array.isArray()` to spot arrays, and `Number.isNaN()` to check for NaN
// without accidentally converting strings first.

console.log(typeof {}); // Output: object
console.log(typeof []); // Output: object
console.log(Array.isArray([])); // Output: true
console.log(Number.isNaN(NaN)); // Output: true
console.log(isNaN("abc")); // Output: true (coerces, then tests)

// ============================================================================
// 6. Common errors and edge cases
// ============================================================================

/*
 * Watch out for these common variable mistakes:
 *
 * 1. Declaring `const` without a value causes a SyntaxError.
 * 2. Reassigning a `const` variable throws a TypeError.
 * 3. Reading a `let` or `const` before its line runs (TDZ) throws a ReferenceError.
 * 4. `var` leaks out of `{ }` blocks and reads as `undefined` before assignment.
 * 5. `"5" + 1` becomes the string "51". Call `Number()` on form or API text first.
 * 6. `typeof null` returns "object". Always check `value === null`.
 * 7. A line break right after `return` ends the statement early, returning `undefined`.
 * 8. Strict mode turns accidental assignments to undeclared names into errors.
 */

// A line break after return changes the result:
function returnsUndefined() {
    return;
    // The object below is unreachable.
}
console.log(returnsUndefined()); // Output: undefined

// ============================================================================
// 7. References
// ============================================================================

/*
 * MDN: let
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let
 *
 * MDN: const
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/const
 *
 * MDN: var
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/var
 *
 * MDN: JavaScript data types and data structures
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Data_structures
 *
 * MDN: typeof
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/typeof
 *
 * ECMA-262: Lexical declarations, the temporal dead zone, and coercion
 * https://tc39.es/ecma262/#sec-let-and-const-declarations
 */

// ============================================================================
// 8. Review questions
// ============================================================================

/*
 * 1. State the differences between `var`, `let`, and `const` in terms of scope,
 *    initialization, and reassignment.
 * 2. Why does `typeof null` return "object"? Which check should be used
 *    instead?
 * 3. What is the temporal dead zone, and which error does it produce?
 * 4. Explain why assigning an object to a second variable makes mutation
 *    visible through both bindings.
 * 5. Given `const value = "5"`, what do `value + 1`, `value - 1`, and
 *    `Number(value) + 1` evaluate to?
 * 6. List the eight falsy values.
 * 7. Why can a function declaration be called before its definition, while a
 *    function expression assigned to `var` cannot?
 */
