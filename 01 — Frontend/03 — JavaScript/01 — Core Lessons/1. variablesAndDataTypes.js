/**
 * JAVASCRIPT LESSON 1: VARIABLES AND DECLARATIONS
 *
 * Scope: declaration keywords, identifier rules, scope, hoisting, the temporal
 * dead zone, primitive and reference values, conversion, and the `typeof`
 * operator. Assumes familiarity with statements, blocks, and functions.
 */

// ============================================================================
// 1. Declarations
// ============================================================================

/*
 * JavaScript provides three declaration keywords: `let`, `const`, and `var`.
 * Every binding is created in a scope and is either initialized immediately
 * (`let`, `const`) or initialized to `undefined` (`var`).
 */

// ---------------------------------------------------------
// 1.1 let
// ---------------------------------------------------------
// `let` declares a block-scoped binding that may be reassigned.
// An initializer is optional; without one the binding is `undefined`.

let playerName = "John";
console.log(playerName); // Output: John

playerName = "Mike";
console.log(playerName); // Output: Mike

let uninitialized;
console.log(uninitialized); // Output: undefined

// ---------------------------------------------------------
// 1.2 const
// ---------------------------------------------------------
// `const` declares a block-scoped binding that must be initialized at the
// declaration and cannot be reassigned. The value itself is not frozen:
// object properties and array elements may still be mutated.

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
// `var` declares a function-scoped binding. It predates `let` and `const`,
// is hoisted with an initial value of `undefined`, and ignores block
// boundaries. Use it only in legacy code.

var legacyCounter = 0;
console.log(legacyCounter); // Output: 0

// ---------------------------------------------------------
// 1.4 Identifier rules
// ---------------------------------------------------------
// An identifier must start with a letter, `_`, or `$`, and may then contain
// letters, digits, `_`, or `$`. Identifiers are case-sensitive and cannot be
// reserved words. By convention, variables use camelCase.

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
 * Scope determines which bindings a statement can reference. JavaScript has
 * global scope, function scope, block scope, and module scope. `let` and
 * `const` are block-scoped; `var` is function-scoped.
 */

// ---------------------------------------------------------
// 2.1 Global and block scope
// ---------------------------------------------------------
// A declaration at the top level of a script creates a global binding.
// A declaration inside `{ }` is visible only inside that block for `let`
// and `const`.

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
// `var` ignores block boundaries, so the binding below leaks out of the block.
// This behavior is the main reason `var` is avoided in new code.

{
    var leaked = "Escapes the block";
}
console.log(leaked); // Output: Escapes the block

// ---------------------------------------------------------
// 2.3 Temporal dead zone
// ---------------------------------------------------------
// `let` and `const` bindings are created when their scope begins but remain
// uninitialized until the declaration is evaluated. Accessing them before
// initialization throws a ReferenceError. This period is the temporal dead
// zone (TDZ).

// console.log(tdzValue); // ReferenceError: Cannot access 'tdzValue' before initialization
let tdzValue = "Initialized here";
console.log(tdzValue); // Output: Initialized here

// `typeof` on an undeclared identifier returns "undefined", but `typeof` on a
// binding in its TDZ still throws.
console.log(typeof neverDeclared); // Output: undefined
// console.log(typeof tdzValueAtTop); // ReferenceError
let tdzValueAtTop = 1;

// ---------------------------------------------------------
// 2.4 Hoisting of function declarations
// ---------------------------------------------------------
// Function declarations are hoisted with their full body, so they can be
// called before their definition appears in the source.

hoistedFunction(); // Output: Called before definition
function hoistedFunction() {
    console.log("Called before definition");
}

// Function expressions assigned to `var` are not fully hoisted: the variable
// is `undefined` until the assignment executes.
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
 * JavaScript has seven primitive types: string, number, bigint, boolean,
 * undefined, null, and symbol. Everything else is an object, including arrays
 * and functions. Values are assigned by copying the value, which for objects
 * is a reference to the object.
 */

// ---------------------------------------------------------
// 3.1 Primitive types
// ---------------------------------------------------------
// string: UTF-16 code units; single quotes, double quotes, or template literals
let greeting = "Hello, world";
let template = `The answer is ${40 + 2}`; // Output: The answer is 42

// number: IEEE 754 double-precision floating point; one numeric type for
// integers and fractions, plus Infinity, -Infinity, and NaN
let count = 100;
let ratio = 0.25;
let notANumber = "text" / 2; // NaN (the operands could not produce a number)

// bigint: arbitrary-precision integers, written with an `n` suffix.
// Number.MAX_SAFE_INTEGER is 2^53 - 1.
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
// Objects are collections of key-value pairs. Property access uses dot
// notation for fixed names and bracket notation for computed names.

let userProfile = {
    firstName: "Alice",
    lastName: "Smith",
    age: 30,
};

console.log(userProfile.firstName); // Output: Alice
console.log(userProfile["lastName"]); // Output: Smith

// Arrays are ordered, zero-indexed objects with a `length` property.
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
// Assigning a primitive copies its value. Reassigning the copy does not affect
// the original binding.

let score1 = 50;
let score2 = score1;
score2 = 100;
console.log(score1); // Output: 50
console.log(score2); // Output: 100

// Assigning an object copies the reference. Both bindings then point to the
// same object, so a mutation through one is visible through the other.

let person1 = { name: "John" };
let person2 = person1;
person2.name = "Mike";
console.log(person1.name); // Output: Mike

// ============================================================================
// 4. Conversion and coercion
// ============================================================================

/*
 * Conversion is explicit when the program calls a conversion function.
 * Coercion is implicit when an operator or built-in requires a particular
 * type and the value is converted according to the specification.
 */

// ---------------------------------------------------------
// 4.1 Explicit conversion
// ---------------------------------------------------------
// Number(), String(), and Boolean() perform the documented conversions.

let numericString = "42";
console.log(typeof numericString); // Output: string

let convertedNumber = Number(numericString);
console.log(typeof convertedNumber); // Output: number
console.log(convertedNumber); // Output: 42

console.log(String(100)); // Output: 100
console.log(Boolean(1)); // Output: true
console.log(Boolean(0)); // Output: false

// Number() accepts decimal strings and empty strings; parseInt() reads a
// leading integer and stops at the first non-numeric character.
console.log(Number("")); // Output: 0
console.log(parseInt("42px", 10)); // Output: 42
console.log(Number("42px")); // Output: NaN

// ---------------------------------------------------------
// 4.2 Implicit coercion
// ---------------------------------------------------------
// The `+` operator concatenates when either operand is a string; the other
// arithmetic operators convert operands to numbers.

console.log("5" + 1); // Output: 51
console.log("5" - 1); // Output: 4
console.log("10" * "2"); // Output: 20

// Loose equality (`==`) applies the abstract equality algorithm, which
// converts operands. Strict equality (`===`) does not convert.
console.log(0 == ""); // Output: true
console.log(0 === ""); // Output: false
console.log(null == undefined); // Output: true
console.log(null === undefined); // Output: false

// ---------------------------------------------------------
// 4.3 Truthiness
// ---------------------------------------------------------
// A value is falsy if it converts to false in a boolean context. The falsy
// values are: false, 0, -0, 0n, "", null, undefined, and NaN. Every other
// value is truthy, including "0", [], and {}.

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
 * `typeof` returns a string describing the type of a value. It is the only
 * operator that can inspect an undeclared identifier without throwing.
 */

console.log(typeof "Hello"); // Output: string
console.log(typeof 42); // Output: number
console.log(typeof 42n); // Output: bigint
console.log(typeof true); // Output: boolean
console.log(typeof undefined); // Output: undefined
console.log(typeof Symbol("s")); // Output: symbol
console.log(typeof function () {}); // Output: function

// `typeof null` returns "object". This is a consequence of the original 1995
// implementation and is preserved for backward compatibility.

console.log(typeof null); // Output: object

// Objects and arrays both return "object". Use Array.isArray() to distinguish
// arrays, and Number.isNaN() to test for NaN without coercion.

console.log(typeof {}); // Output: object
console.log(typeof []); // Output: object
console.log(Array.isArray([])); // Output: true
console.log(Number.isNaN(NaN)); // Output: true
console.log(isNaN("abc")); // Output: true (coerces, then tests)

// ============================================================================
// 6. Common errors and edge cases
// ============================================================================

/*
 * The following mistakes account for most variable-related defects:
 *
 * 1. `const` without an initializer is a syntax error.
 * 2. Reassigning a `const` throws a TypeError.
 * 3. Reading a `let`/`const` binding in its TDZ throws a ReferenceError.
 * 4. `var` declarations escape their block and appear as `undefined` before
 *    their assignment.
 * 5. `"5" + 1` produces the string "51"; use Number() before arithmetic when
 *    the input comes from a form or an API.
 * 6. `typeof null` is "object"; test for null with `value === null`.
 * 7. A line break after `return` inserts a semicolon, so the expression on the
 *    following line is not returned.
 * 8. Strict mode turns silent writes to undeclared identifiers into errors.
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
