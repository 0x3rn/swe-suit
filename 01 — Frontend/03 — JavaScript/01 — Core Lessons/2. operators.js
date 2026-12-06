/**
 * ============================================================================
 * JAVASCRIPT MASTERCLASS: TOPIC 2 - OPERATORS
 * ============================================================================
 * Operators are the verbs of JavaScript. They allow you to manipulate data,
 * perform math, compare values, and make decisions.
 * 
 * In this exhaustive guide, we cover EVERY operator you need to know, from 
 * basic math to advanced short-circuiting, bitwise operations, and precedence.
 * 
 * No external tutorials needed. Let's master the mechanics of JS.
 */

// ============================================================================
// PART 1: ARITHMETIC OPERATORS (The Math Doers)
// ============================================================================

let a = 10;
let b = 3;

// 1. Basic Math
console.log(a + b);  // Addition (13)
console.log(a - b);  // Subtraction (7)
console.log(a * b);  // Multiplication (30)
console.log(a / b);  // Division (3.3333333333333335)
console.log(a ** b); // Exponentiation (10 to the power of 3 = 1000)

// 2. Modulo / Remainder (%)
// Divides the first number by the second and returns the REMAINDER.
console.log(10 % 3); // Output: 1 (10 / 3 is 9, with 1 left over)
console.log(10 % 2); // Output: 0 (No remainder)
// COMMON USE CASE: Checking if a number is even or odd. 
// If `num % 2 === 0`, it is even!

// ---------------------------------------------------------
// PREFIX VS. POSTFIX INCREMENT/DECREMENT (Crucial Detail!)
// ---------------------------------------------------------
// ++ adds 1, -- subtracts 1. But WHERE you put the symbols matters immensely!

let x = 5;

// POSTFIX (x++): Returns the current value FIRST, then increments behind the scenes.
console.log(x++); // Output: 5 (It printed 5, THEN turned it into 6)
console.log(x);   // Output: 6 

// PREFIX (++x): Increments FIRST, then returns the new value.
let y = 5;
console.log(++y); // Output: 6 (It turned into 6, THEN printed 6)


// ============================================================================
// PART 2: ASSIGNMENT OPERATORS (The Box Fillers)
// ============================================================================
// A single `=` DOES NOT mean "equal to". It means ASSIGN right to left.

let score = 50; 

// Shortcut Math Assignments
score += 10; // score = score + 10 (60)
score -= 20; // score = score - 20 (40)
score *= 2;  // score = score * 2 (80)
score /= 4;  // score = score / 4 (20)
score %= 3;  // score = score % 3 (20 / 3 is 18, remainder 2. score is now 2)

// Logical Assignments (ES2021 Addition - Advanced but important)
let username = "";
username ||= "Guest"; // "If username is Falsy, assign 'Guest' to it."
console.log(username); // Output: "Guest"


// ============================================================================
// PART 3: COMPARISON OPERATORS (The Detectives)
// ============================================================================
// Compare two values and ALWAYS return a Boolean (true or false).

let age = 18;
console.log(age > 20);  // false
console.log(age < 50);  // true
console.log(age >= 18); // true (Greater than OR equal to)
console.log(age <= 17); // false

// ---------------------------------------------------------
// STRICT VS LOOSE EQUALITY (The #1 cause of beginner bugs)
// ---------------------------------------------------------

// Loose Equality (==) and Loose Not Equal (!=) -> AVOID THESE!
// JS will "coerce" (change) data types to try and make them match.
console.log(5 == "5");   // Output: true (JS changed the string to a number)
console.log(0 == false); // Output: true (JS sees 0 as falsy)

// Strict Equality (===) and Strict Not Equal (!==) -> ALWAYS USE THESE!
// Checks if both VALUE and DATA TYPE are identical. No coercion allowed.
console.log(5 === "5");   // Output: false (Number vs String)
console.log(0 === false); // Output: false (Number vs Boolean)
console.log(10 !== 20);   // Output: true (10 is strictly NOT equal to 20)

// SPECIAL TRAP: NaN (Not a Number)
// NaN is the only value in JavaScript that is NOT equal to itself!
console.log(NaN === NaN); // Output: false (Weird, but true. Use Number.isNaN(val) instead)


// ============================================================================
// PART 4: LOGICAL OPERATORS & SHORT-CIRCUITING (The Gatekeepers)
// ============================================================================

// 1. AND (&&) - BOTH sides must be truthy.
console.log(true && false); // false

// 2. OR (||) - ONLY ONE side needs to be truthy.
console.log(true || false); // true

// 3. NOT (!) - Reverses the boolean.
console.log(!true); // false
console.log(!! "Hello"); // Double NOT converts any value to a real Boolean (true)

// ---------------------------------------------------------
// SHORT-CIRCUIT EVALUATION (How Pros Use && and ||)
// ---------------------------------------------------------
// && and || do NOT actually return true/false! 
// They return the ACTUAL VALUE that stopped the evaluation.

// OR (||) Short-Circuiting:
// JS reads left-to-right. The moment it finds a TRUTHY value, it stops and returns it.
let currentUser = null;
let defaultUser = "Batman";
let activeUser = currentUser || defaultUser; 
console.log(activeUser); // Output: "Batman" (null was falsy, so it moved to "Batman" and stopped)

// AND (&&) Short-Circuiting:
// JS reads left-to-right. The moment it finds a FALSY value, it stops and returns it.
let isLoggedIn = true;
// "If isLoggedIn is true, run the right side. If false, stop immediately."
isLoggedIn && console.log("Welcome to your dashboard!"); 


// ============================================================================
// PART 5: THE NULLISH COALESCING OPERATOR (??) - ES2020
// ============================================================================

/*
 * The || operator has a flaw: it triggers on ANY Falsy value (like 0 or "").
 * What if a score of 0 is a valid score, and we don't want to overwrite it?
 * 
 * The ?? operator ONLY falls back if the left side is EXACTLY `null` or `undefined`.
 */

let userScore = 0;

// Using || (Flawed here)
let finalScore1 = userScore || 100; 
console.log(finalScore1); // Output: 100 (It saw 0 as Falsy and replaced it! Bad!)

// Using ?? (Perfect here)
let finalScore2 = userScore ?? 100;
console.log(finalScore2); // Output: 0 (0 is not null/undefined, so it keeps the 0)


// ============================================================================
// PART 6: STRING OPERATORS (Text Glue)
// ============================================================================

// The + operator concatenates (glues) strings together.
let firstName = "Harry";
let lastName = "Potter";
console.log(firstName + " " + lastName); // "Harry Potter"

// Type Coercion with Strings
// If ANY side of a + is a string, JS turns EVERYTHING into a string.
console.log("I am " + 25); // "I am 25"
console.log("5" + 3);      // "53"
console.log("5" - 3);      // 2 (Minus only does math, so "5" became a number!)


// ============================================================================
// PART 7: THE TERNARY OPERATOR (The Shortcut Decision Maker)
// ============================================================================
// The only operator that takes THREE operands. 
// Syntax: condition ? value_if_true : value_if_false;

let userAgeStatus = 20;
let userStatus = (userAgeStatus >= 18) ? "Adult" : "Minor";
console.log(userStatus); // Output: Adult

// Chaining Ternaries (Advanced - Use with caution, can be hard to read)
let speed = 90;
let speedCheck = speed > 100 ? "Too Fast" 
               : speed < 40  ? "Too Slow" 
               : "Perfect";
console.log(speedCheck); // Output: "Perfect"


// ============================================================================
// PART 8: RELATIONAL & SPECIAL OPERATORS
// ============================================================================

// 1. typeof Operator (Returns the data type as a string)
console.log(typeof 42); // "number"

// 2. 'in' Operator (Checks if a property exists inside an Object/Array)
let car = { make: "Toyota", model: "Corolla" };
console.log("make" in car); // true
console.log("year" in car); // false

// 3. 'delete' Operator (Removes a property from an Object completely)
delete car.model;
console.log(car); // Output: { make: 'Toyota' }

// 4. 'instanceof' Operator (Checks if an object was created by a specific Class/Constructor)
// You will use this a lot when dealing with Arrays, Dates, and Custom Classes.
let myDate = new Date();
let myArray = [1, 2, 3];
console.log(myArray instanceof Array); // true
console.log(myDate instanceof Date);   // true


// ============================================================================
// PART 9: OPERATOR PRECEDENCE (The Order of Operations)
// ============================================================================
/*
 * Just like in math (BODMAS / PEMDAS), JavaScript evaluates operators in a 
 * strict order of priority. Multiplication happens before addition.
 */

// Math Priority
console.log(2 + 3 * 4); // Output: 14 (3 * 4 is evaluated first, THEN + 2)

// Grouping Operator ()
// Parentheses have the HIGHEST priority. Use them to force JS to calculate 
// something first.
console.log((2 + 3) * 4); // Output: 20 (Addition forced to happen first)

// Logical Priority
// && has a higher precedence than ||.
console.log(true || false && false); 
// Output: true. (false && false evaluates to false first, leaving `true || false`, which is true).


// ============================================================================
// PART 10: BITWISE OPERATORS (Advanced / Low-Level Mechanics)
// ============================================================================
/*
 * Bitwise operators treat numbers as 32-bit binary (0s and 1s).
 * You rarely use these in standard web development, but they are crucial for 
 * game dev, cryptography, or high-performance graphics.
 */

// 5 in binary is 0101
// 1 in binary is 0001

// 1. Bitwise AND (&) - Returns 1 if BOTH bits are 1.
console.log(5 & 1); // Output: 1 (0101 & 0001 = 0001)

// 2. Bitwise OR (|) - Returns 1 if EITHER bit is 1.
console.log(5 | 1); // Output: 5 (0101 | 0001 = 0101)

// 3. Bitwise XOR (^) - Returns 1 if the bits are DIFFERENT.
console.log(5 ^ 1); // Output: 4 (0101 ^ 0001 = 0100)

// 4. Bitwise NOT (~) - Inverts all the bits.
console.log(~5); // Output: -6 (Mathematical formula: -(x + 1))

// 5. Left Shift (<<) - Shifts binary to the left, adding 0s to the right. 
// (Essentially multiplying by 2).
console.log(5 << 1); // Output: 10 (0101 becomes 1010)

// 6. Sign-propagating Right Shift (>>) - Shifts right, dropping bits.
// (Essentially dividing by 2 and rounding down).
console.log(5 >> 1); // Output: 2 (0101 becomes 0010)


/**
 * ============================================================================
 * SUMMARY OF TOPIC 2
 * ============================================================================
 * 1. ARITHMETIC: Math, Remainder (%), Increment/Decrement (prefix vs postfix).
 * 2. ASSIGNMENT: Updating variables cleanly (+=, -=) and logical assignment (||=).
 * 3. COMPARISON: Asking yes/no questions. ALWAYS USE STRICT (===).
 * 4. LOGICAL: Combining logic. && (stops at Falsy), || (stops at Truthy).
 * 5. NULLISH (??): Only defaults if the value is specifically null or undefined.
 * 6. STRINGS (+): Glueing text together (and causing weird coercion).
 * 7. TERNARY (?:): A one-line if/else statement.
 * 8. RELATIONAL/SPECIAL: typeof, in, delete, instanceof.
 * 9. PRECEDENCE: Use () to control what gets calculated first.
 * 10. BITWISE: Direct binary manipulation for low-level processing.
 */