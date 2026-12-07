/**
 * JAVASCRIPT LESSON 2: OPERATORS AND EXPRESSIONS
 *
 * Scope: arithmetic, assignment, comparison, logical and nullish operators,
 * string concatenation, the conditional operator, property operators,
 * precedence, and bitwise operations. Every example lists its evaluated result.
 */

// ============================================================================
// 1. Arithmetic operators
// ============================================================================

/*
 * Arithmetic operators convert their operands to numbers using the abstract
 * ToNumber operation. Strings that contain a valid numeric literal are
 * converted; anything else becomes NaN for arithmetic operations.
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
// The remainder operator (%) returns the remainder after integer division.
// It is not the same operation as a mathematical modulo for negative numbers.

console.log(10 % 3); // Output: 1 (3 * 3 = 9, remainder 1)
console.log(10 % 2); // Output: 0
console.log(-10 % 3); // Output: -1 (the sign follows the dividend)

// Common test: a number is even when n % 2 === 0.

// ---------------------------------------------------------
// 1.3 Increment and decrement
// ---------------------------------------------------------
// Postfix operators return the old value and then modify the operand. Prefix
// operators modify the operand first and return the new value.

let x = 5;
console.log(x++); // Output: 5 (returns 5, then increments x to 6)
console.log(x); // Output: 6

let y = 5;
console.log(++y); // Output: 6 (increments y to 6, then returns it)

// ============================================================================
// 2. Assignment operators
// ============================================================================

/*
 * Assignment evaluates the right-hand side and stores the result in the
 * binding on the left. Compound assignment operators combine an arithmetic
 * or bitwise operation with assignment.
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
 * Relational operators return a Boolean. `==` applies the abstract equality
 * algorithm and may convert operands. `===` compares type and value without
 * conversion. Prefer `===` in new code.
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
// NaN is not equal to any value, including itself, under either equality
// algorithm. Test for it with Number.isNaN(), which does not coerce.

console.log(NaN === NaN); // Output: false
console.log(Number.isNaN(NaN)); // Output: true
console.log(Number.isNaN("text")); // Output: false
console.log(isNaN("text")); // Output: true (coerces the argument to a number)

// ---------------------------------------------------------
// 3.3 Object comparison
// ---------------------------------------------------------
// Objects are compared by reference. Two object literals with identical
// properties are not equal because they are different objects.

const first = { id: 1 };
const second = { id: 1 };
console.log(first === second); // Output: false

const same = first;
console.log(first === same); // Output: true

// ============================================================================
// 4. Logical operators and short-circuit evaluation
// ============================================================================

/*
 * `&&` returns its first falsy operand, or the last operand. `||` returns its
 * first truthy operand, or the last operand. Neither operator necessarily
 * returns a Boolean; the unary `!` operator performs the boolean conversion.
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

// The right operand is not evaluated when the left operand determines the
// result. This property is used for conditional execution and default values.

// ---------------------------------------------------------
// 4.2 Nullish coalescing
// ---------------------------------------------------------
// `??` falls back only when the left operand is null or undefined. Unlike
// `||`, it preserves 0, "", and false.

let userScore = 0;
console.log(userScore || 100); // Output: 100
console.log(userScore ?? 100); // Output: 0

// ============================================================================
// 5. String concatenation
// ============================================================================

/*
 * The `+` operator concatenates when either operand is a string. The other
 * operand is converted with ToPrimitive and then ToString. This conversion
 * runs left to right, so the position of the string changes the result.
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

// Symbols cannot be converted to strings implicitly; template literals and
// String() are required. Object conversion uses the object's toString or
// valueOf methods.

// ============================================================================
// 6. Conditional operator
// ============================================================================

/*
 * The conditional operator takes three operands: condition ? whenTrue :
 * whenFalse. Only one branch is evaluated. It is an expression, so it can be
 * used where a value is required. Prefer if/else when the branches are large.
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
 * `typeof` returns a string describing the type of a value. `in` tests whether
 * a property exists in an object or its prototype chain. `delete` removes an
 * own configurable property. `instanceof` tests the prototype chain.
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
 * Precedence determines the order in which operators are evaluated. The full
 * table is in the ECMAScript specification and on MDN. Parentheses override
 * precedence and should be used whenever the intent is not obvious.
 */

console.log(2 + 3 * 4); // Output: 14
console.log((2 + 3) * 4); // Output: 20

// `&&` has higher precedence than `||`.
console.log(true || false && false); // Output: true
console.log((true || false) && false); // Output: false

// Assignment has lower precedence than comparison, so the comparison runs
// first and its Boolean result is assigned.
let isAdult = age >= 18;
console.log(isAdult); // Output: true

// ============================================================================
// 9. Bitwise operators
// ============================================================================

/*
 * Bitwise operators convert their operands to 32-bit signed integers with
 * ToInt32, apply the operation, and return a 32-bit signed integer. They are
 * used for flags, masks, and low-level data handling, not general arithmetic.
 */

// 5 is 0b0101; 1 is 0b0001.
console.log(5 & 1); // Output: 1
console.log(5 | 1); // Output: 5
console.log(5 ^ 1); // Output: 4
console.log(~5); // Output: -6
console.log(5 << 1); // Output: 10
console.log(5 >> 1); // Output: 2
console.log(-5 >> 1); // Output: -3 (sign-propagating)

// Unsigned right shift converts the left operand to an unsigned 32-bit value.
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
