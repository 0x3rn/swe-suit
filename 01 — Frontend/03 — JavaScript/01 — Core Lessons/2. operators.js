/**
 * JAVASCRIPT LESSON 2: OPERATORS AND EXPRESSIONS
 *
 * This lesson covers the symbols JavaScript uses to compute, compare, and
 * combine values — from arithmetic and equality checks to logical defaults.
 * Knowing how they convert types and evaluate in order prevents subtle bugs.
 */

// ============================================================================
// 1. Arithmetic operators
// ============================================================================

/*
 * Arithmetic operators do math on numbers. If you pass a string containing a
 * valid number (like "4"), JavaScript converts it first; non-numeric strings
 * usually produce NaN ("Not a Number").
 */

// ---------------------------------------------------------
// 1.1 Binary arithmetic
// ---------------------------------------------------------

let a = 10;
let b = 3;

console.log(a + b); // Output: 13
console.log(a - b); // Output: 7
console.log(a * b); // Output: 30
console.log(a / b); // Output: 3.3333333333333335
console.log(a ** b); // Output: 1000 (10 raised to the power of 3)

// ---------------------------------------------------------
// 1.2 Remainder operator
// ---------------------------------------------------------
// The remainder operator (`%`) gives what is left over after division.
// For negative numbers, the result keeps the sign of the first number.

console.log(10 % 3); // Output: 1 (3 * 3 = 9, remainder 1)
console.log(10 % 2); // Output: 0
console.log(-10 % 3); // Output: -1 (the sign follows the dividend)

// Common test: a number is even when n % 2 === 0.

// ---------------------------------------------------------
// 1.3 Increment and decrement
// ---------------------------------------------------------
// Postfix (`x++`) gives you the old value first, then adds 1.
// Prefix (`++y`) adds 1 first, then gives you the new value.

let x = 5;
console.log(x++); // Output: 5 (returns 5, then increments x to 6)
console.log(x); // Output: 6

let y = 5;
console.log(++y); // Output: 6 (increments y to 6, then returns it)

// ============================================================================
// 2. Assignment operators
// ============================================================================

/*
 * Assignment evaluates the right side and stores it in the variable on the
 * left. Compound operators like `+=` combine math and assignment in one step.
 */

let score = 50;
score += 10; // 60
score -= 20; // 40
score *= 2; // 80
score /= 4; // 20
score %= 3; // 2
console.log(score); // Output: 2

// ---------------------------------------------------------
// 2.1 Logical assignment operators
// ---------------------------------------------------------
// `||=` assigns when the current value is falsy.
// `&&=` assigns when the current value is truthy.
// `??=` assigns when the current value is null or undefined.

let username = "";
username ||= "Guest";
console.log(username); // Output: Guest

let displayName;
displayName ??= "Anonymous";
console.log(displayName); // Output: Anonymous

let count = 0;
count ||= 10; // 0 is falsy, so count becomes 10
console.log(count); // Output: 10

let quantity = 0;
quantity ??= 10; // 0 is neither null nor undefined, so it is kept
console.log(quantity); // Output: 0

// ============================================================================
// 3. Comparison operators
// ============================================================================

/*
 * Comparison operators check relationships and return `true` or `false`.
 * Always prefer strict equality (`===`), which checks both type and value.
 * Loose equality (`==`) converts types behind the scenes and causes surprises.
 */

let age = 18;
console.log(age > 20); // Output: false
console.log(age < 50); // Output: true
console.log(age >= 18); // Output: true
console.log(age <= 17); // Output: false

// ---------------------------------------------------------
// 3.1 Loose and strict equality
// ---------------------------------------------------------

console.log(5 == "5"); // Output: true (the string is converted to a number)
console.log(5 === "5"); // Output: false (number and string)
console.log(0 == false); // Output: true (false converts to 0)
console.log(0 === false); // Output: false (number and boolean)
console.log(null == undefined); // Output: true (defined by the specification)
console.log(null === undefined); // Output: false
console.log(10 !== 20); // Output: true

// ---------------------------------------------------------
// 3.2 NaN and equality
// ---------------------------------------------------------
// `NaN` is never equal to anything, not even itself. Use `Number.isNaN()`
// to check for it safely without converting non-numbers first.

console.log(NaN === NaN); // Output: false
console.log(Number.isNaN(NaN)); // Output: true
console.log(Number.isNaN("text")); // Output: false
console.log(isNaN("text")); // Output: true (coerces the argument to a number)

// ---------------------------------------------------------
// 3.3 Object comparison
// ---------------------------------------------------------
// Objects are compared by memory reference, not by matching contents.
// Two separate object literals with the same keys are still not equal.

const first = { id: 1 };
const second = { id: 1 };
console.log(first === second); // Output: false

const same = first;
console.log(first === same); // Output: true

// ============================================================================
// 4. Logical operators and short-circuit evaluation
// ============================================================================

/*
 * Logical operators (`&&` and `||`) do not always return `true` or `false`.
 * Instead, they return one of the original operands:
 *
 * - `&&` returns the first falsy value, or the last value if all are truthy.
 * - `||` returns the first truthy value, or the last value if all are falsy.
 * - `!` always converts the value to a boolean and flips it.
 */

console.log(true && false); // Output: false
console.log(true || false); // Output: true
console.log(!true); // Output: false
console.log(!!"Hello"); // Output: true

// ---------------------------------------------------------
// 4.1 Short-circuit evaluation
// ---------------------------------------------------------

let currentUser = null;
let defaultUser = "Batman";
let activeUser = currentUser || defaultUser;
console.log(activeUser); // Output: Batman

let isLoggedIn = true;
isLoggedIn && console.log("Session is active"); // Output: Session is active

// JavaScript skips the right side once the left side decides the answer.
// This short-circuit behavior lets you write quick fallbacks and guards.

// ---------------------------------------------------------
// 4.2 Nullish coalescing
// ---------------------------------------------------------
// `??` (nullish coalescing) falls back only on `null` or `undefined`.
// Unlike `||`, it keeps valid falsy values such as `0`, `""`, and `false`.

let userScore = 0;
console.log(userScore || 100); // Output: 100
console.log(userScore ?? 100); // Output: 0

// ============================================================================
// 5. String concatenation
// ============================================================================

/*
 * `+` joins values as text whenever either side is a string. JavaScript reads
 * expressions from left to right, so where the string appears changes whether
 * numbers get added together or glued into text.
 */

let firstName = "Harry";
let lastName = "Potter";
console.log(firstName + " " + lastName); // Output: Harry Potter

console.log("I am " + 25); // Output: I am 25
console.log("5" + 3); // Output: 53
console.log(3 + "5"); // Output: 35
console.log("5" - 3); // Output: 2
console.log(1 + 2 + "3"); // Output: 33 (addition first, then concatenation)
console.log("1" + (2 + 3)); // Output: 15

// Symbols throw if you join them with `+`; use `String()` or template
// literals instead. Objects convert using their `toString` or `valueOf` method.

// ============================================================================
// 6. Conditional operator
// ============================================================================

/*
 * The ternary operator (`condition ? whenTrue : whenFalse`) picks one of two
 * expressions and only evaluates the chosen branch. Use it for short inline
 * choices, and use `if/else` when branches grow long or complex.
 */

let userAgeStatus = 20;
let userStatus = userAgeStatus >= 18 ? "Adult" : "Minor";
console.log(userStatus); // Output: Adult

let speed = 90;
let speedCheck = speed > 100 ? "Too fast" : speed < 40 ? "Too slow" : "In range";
console.log(speedCheck); // Output: In range

// ============================================================================
// 7. Property and relational operators
// ============================================================================

/*
 * These operators inspect or modify objects and values:
 *
 * - `typeof` returns a string naming the value's type.
 * - `in` checks if a property exists on an object (including inherited keys).
 * - `delete` removes a removable property from an object.
 * - `instanceof` checks if an object was created from a given constructor.
 */

console.log(typeof 42); // Output: number

const car = { make: "Toyota", model: "Corolla" };
console.log("make" in car); // Output: true
console.log("year" in car); // Output: false

delete car.model;
console.log(car); // Output: { make: 'Toyota' }

const myArray = [1, 2, 3];
const myDate = new Date();
console.log(myArray instanceof Array); // Output: true
console.log(myDate instanceof Date); // Output: true

// ============================================================================
// 8. Operator precedence and grouping
// ============================================================================

/*
 * Operator precedence sets the order in which parts of an expression run
 * (for example, `*` runs before `+`). Add parentheses whenever grouping
 * makes the math or logic easier for a reader to verify.
 */

console.log(2 + 3 * 4); // Output: 14
console.log((2 + 3) * 4); // Output: 20

// `&&` has higher precedence than `||`.
console.log(true || false && false); // Output: true
console.log((true || false) && false); // Output: false

// Comparison runs before assignment, so `age >= 18` produces a boolean first.
let isAdult = age >= 18;
console.log(isAdult); // Output: true

// ============================================================================
// 9. Bitwise operators
// ============================================================================

/*
 * Bitwise operators treat numbers as 32-bit binary integers and flip or shift
 * individual bits. You will mostly see them in permission flags, bitmasks,
 * and low-level binary code rather than everyday math.
 */

// 5 is 0b0101; 1 is 0b0001.
console.log(5 & 1); // Output: 1
console.log(5 | 1); // Output: 5
console.log(5 ^ 1); // Output: 4
console.log(~5); // Output: -6
console.log(5 << 1); // Output: 10
console.log(5 >> 1); // Output: 2
console.log(-5 >> 1); // Output: -3 (sign-propagating)

// Unsigned right shift (`>>>`) treats the left value as a non-negative 32-bit integer.
console.log(-5 >>> 31); // Output: 1

// ============================================================================
// 10. Common errors and edge cases
// ============================================================================

/*
 * 1. `=` assigns; `==` and `===` compare. A typo in a condition can assign.
 * 2. Loose equality converts operands. Use `===` unless conversion is intended.
 * 3. `NaN === NaN` is false. Use Number.isNaN().
 * 4. `||` treats 0, "", and false as absent. Use `??` for optional values.
 * 5. `+` concatenates when either operand is a string. Convert form values to
 *    numbers before arithmetic.
 * 6. Objects compare by reference. Compare values individually or by id.
 * 7. Postfix and prefix increment return different values.
 * 8. Bitwise operators truncate to 32 bits; they are not a substitute for
 *    arithmetic on large integers.
 */

// ============================================================================
// 11. References
// ============================================================================

/*
 * MDN: Expressions and operators
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators
 *
 * MDN: Equality comparisons and sameness
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Equality_comparisons_and_sameness
 *
 * MDN: Operator precedence
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Operator_precedence
 *
 * ECMA-262: Expressions
 * https://tc39.es/ecma262/#sec-ecmascript-language-expressions
 */

// ============================================================================
// 12. Review questions
// ============================================================================

/*
 * 1. What is the difference between `++x` and `x++` in an expression?
 * 2. Why does `10 % 3` return 1, and what does `-10 % 3` return?
 * 3. Explain the difference between `==` and `===` with an example of each.
 * 4. Why is `NaN === NaN` false, and which built-in should be used instead?
 * 5. When does `||` return a value other than a Boolean? Give one case where
 *    `??` is the correct choice instead.
 * 6. Evaluate `1 + 2 + "3"` and `"1" + (2 + 3)`. Explain the difference.
 * 7. What does `5 & 1` return, and why does `~5` equal -6?
 */
