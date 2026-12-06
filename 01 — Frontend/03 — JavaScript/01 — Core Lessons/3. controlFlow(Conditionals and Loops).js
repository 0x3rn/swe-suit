/**
 * ============================================================================
 * JAVASCRIPT MASTERCLASS: TOPIC 3 - CONTROL FLOW (CONDITIONALS & LOOPS)
 * ============================================================================
 * Welcome to the magic of programming logic!
 * 
 * By default, JavaScript reads your code blindly from top to bottom.
 * CONTROL FLOW is how we steer the ship. It allows us to tell JavaScript:
 * 1. "Only run this code IF a certain condition is true." (Conditionals)
 * 2. "Run this code OVER AND OVER again." (Loops)
 * 
 * In this exhaustive guide, we cover everything from basic if-statements 
 * to intentional switch fall-throughs, nested loops, and statement labels.
 * No external tutorials needed.
 */

// ============================================================================
// PART 1: CONDITIONALS (The Crossroads / Making Decisions)
// ============================================================================

// ---------------------------------------------------------
// 1A. The 'if', 'else if', and 'else' Statements
// ---------------------------------------------------------
// Conditionals check if the statement inside the parentheses () is TRUTHY.

let timeOfDay = 14; // 14:00 or 2 PM

if (timeOfDay < 12) {
    // If the condition is true, this block {} runs.
    console.log("Good morning!");
} else if (timeOfDay < 18) {
    // If the first condition was false, it checks this one.
    console.log("Good afternoon!"); // This will run!
} else {
    // The 'else' is a catch-all. It runs if absolutely NOTHING above was true.
    console.log("Good evening!");
}

// ---------------------------------------------------------
// 1B. Nested Conditionals (Conditionals inside Conditionals)
// ---------------------------------------------------------
// You can put if-statements inside other if-statements for complex logic.

let isWeekend = true;
let hasMoney = false;

if (isWeekend) {
    if (hasMoney) {
        console.log("Let's go out for dinner!");
    } else {
        console.log("Let's watch a movie at home."); // This runs.
    }
} else {
    console.log("Time to work.");
}

// ---------------------------------------------------------
// 1C. Single-Line If Statements (Without Curly Braces)
// ---------------------------------------------------------
// If your if-statement only executes ONE line of code, you can omit the {}.
// NOTE: While valid, it is generally discouraged because it can lead to bugs 
// if you later try to add a second line of code.

if (timeOfDay === 14) console.log("It is exactly 2 PM."); 


// ============================================================================
// PART 2: THE 'switch' STATEMENT (The Exact Matcher)
// ============================================================================
/*
 * When you have a LOT of 'else if' statements checking the EXACT SAME variable 
 * against specific values, a 'switch' statement is cleaner.
 * 
 * CRITICAL RULE: Switch statements use STRICT EQUALITY (===) behind the scenes!
 * So `case "1":` will NOT match the number `1`.
 */

let userRole = "editor";

switch (userRole) {
    case "admin":
        console.log("Full Access Granted.");
        break; // 'break' tells JS to EXIT the switch immediately.
    case "editor":
        console.log("Edit Access Granted."); // This runs!
        break;
    case "viewer":
        console.log("Read-Only Access.");
        break;
    default:
        // 'default' acts exactly like 'else'.
        console.log("Unknown Role. Access Denied.");
}

// ---------------------------------------------------------
// Intentional "Fall-Through" (Stacking Cases)
// ---------------------------------------------------------
// What if you forget the `break` keyword? JavaScript will "fall through" 
// and execute EVERY case below it, even if the condition doesn't match!
// However, programmers use this "flaw" intentionally to group cases together.

let currentMonth = "February";

switch (currentMonth) {
    case "December":
    case "January":
    case "February":
        // Because December and January have no 'break', they fall through here!
        console.log("It is Winter."); 
        break;
    case "March":
    case "April":
    case "May":
        console.log("It is Spring.");
        break;
    default:
        console.log("It is Summer or Fall.");
}


// ============================================================================
// PART 3: THE 'for' LOOP (The Counter)
// ============================================================================
/*
 * The 'for' loop is best when you know EXACTLY how many times to repeat.
 * It has 3 parts separated by semicolons:
 * 1. INITIALIZATION: Setup a counter (let i = 0)
 * 2. CONDITION: Keep looping as long as this is true (i < 5)
 * 3. ITERATION/INCREMENT: What to do after each lap (i++)
 */

console.log("--- Standard For Loop ---");
for (let i = 1; i <= 3; i++) {
    console.log(`Lap number: ${i}`);
}

// ---------------------------------------------------------
// Advanced 'for' Loop Mechanics
// ---------------------------------------------------------
// You can declare multiple variables and do multiple increments in one loop!
for (let i = 0, j = 10; i < j; i++, j--) {
    console.log(`i is ${i}, j is ${j}`);
}
// Output: i is 0, j is 10 | i is 1, j is 9 | i is 2, j is 8...

// ---------------------------------------------------------
// Block Scope in For Loops (Why we use 'let' instead of 'var')
// ---------------------------------------------------------
for (let x = 0; x < 2; x++) {
    // 'x' only exists INSIDE these curly braces.
}
// console.log(x); // ERROR: x is not defined (This is good! Clean memory).

for (var y = 0; y < 2; y++) {
    // 'var' leaks out of the loop!
}
console.log(y); // Output: 2. (This is bad! The variable leaked into global scope).


// ============================================================================
// PART 4: THE 'while' and 'do...while' LOOPS
// ============================================================================

// ---------------------------------------------------------
// 4A. The 'while' Loop (The Unknown Repeater)
// ---------------------------------------------------------
// The 'while' loop keeps running AS LONG AS the condition remains TRUE.
// Best used when you don't know how many times you need to loop.

let batteryLevel = 3;

while (batteryLevel > 0) {
    console.log(`Battery at ${batteryLevel}%.`);
    
    // FATAL WARNING: You MUST change the variable inside the loop!
    // If we don't do batteryLevel--, it will stay > 0 forever.
    // This is an "Infinite Loop" and will crash your app/browser.
    batteryLevel--; 
}

// ---------------------------------------------------------
// 4B. The 'do...while' Loop (Act first, ask later)
// ---------------------------------------------------------
// A 'do...while' loop is guaranteed to run the code at least ONE TIME, 
// because it runs the code BEFORE it checks the condition.

let attempts = 10;

do {
    console.log("Trying to connect to server..."); 
    attempts++;
} while (attempts < 5); 

// Notice: 10 is NOT less than 5. But "Trying to connect..." still printed 
// exactly once before the loop realized the condition was false and stopped.


// ============================================================================
// PART 5: NESTED LOOPS (Loops inside Loops)
// ============================================================================
// You can put loops inside of loops. The inner loop will finish ALL of its 
// iterations for EVERY SINGLE iteration of the outer loop.

console.log("--- Nested Loops ---");
for (let outer = 1; outer <= 2; outer++) {
    console.log(`Outer loop lap: ${outer}`);
    
    for (let inner = 1; inner <= 3; inner++) {
        console.log(`  Inner loop lap: ${inner}`);
    }
}
/* Output:
Outer loop lap: 1
  Inner loop lap: 1
  Inner loop lap: 2
  Inner loop lap: 3
Outer loop lap: 2
  Inner loop lap: 1
  Inner loop lap: 2
  Inner loop lap: 3
*/


// ============================================================================
// PART 6: LOOP CONTROL (Break, Continue, and Labels)
// ============================================================================

// ---------------------------------------------------------
// 6A. Break (The Emergency Exit)
// ---------------------------------------------------------
// 'break' instantly destroys the loop. It will not run anymore.
for (let i = 1; i <= 10; i++) {
    if (i === 4) {
        console.log("Found 4! Breaking the loop.");
        break; 
    }
    console.log(i); // Prints 1, 2, 3 and then stops completely.
}

// ---------------------------------------------------------
// 6B. Continue (The Skipper)
// ---------------------------------------------------------
// 'continue' stops the CURRENT lap and jumps immediately to the next lap.
for (let i = 1; i <= 5; i++) {
    if (i === 3) {
        console.log("Skipping 3!");
        continue; 
    }
    console.log(i); // Prints 1, 2, (Skipping 3!), 4, 5.
}

// ---------------------------------------------------------
// 6C. Labeled Statements (Advanced Nested Loop Control)
// ---------------------------------------------------------
// When you have nested loops, 'break' or 'continue' only affects the INNER loop.
// What if you want the inner loop to stop the OUTER loop? You use a Label!

console.log("--- Labeled Statement ---");

// We name the outer loop "matrixLoop"
matrixLoop: for (let row = 1; row <= 3; row++) {
    for (let col = 1; col <= 3; col++) {
        if (row === 2 && col === 2) {
            console.log("Target found at 2,2! Stopping EVERYTHING.");
            // We specifically tell JavaScript to break the outer loop!
            break matrixLoop; 
        }
        console.log(`Checking ${row},${col}`);
    }
}


// ============================================================================
// PART 7: PREVIEW OF ADVANCED LOOPS (for...of & for...in)
// ============================================================================
/*
 * We will cover these deeply in the Arrays and Objects topics, but you should 
 * know they exist as part of JavaScript's Control Flow.
 */

// 1. for...of (Used for iterating over Arrays or Strings)
let fruits = ["Apple", "Banana", "Cherry"];
for (let fruit of fruits) {
    console.log(fruit); // Prints Apple, then Banana, then Cherry
}

// 2. for...in (Used for iterating over Keys/Properties in an Object)
let person = { name: "John", age: 30 };
for (let key in person) {
    console.log(`${key}: ${person[key]}`); // Prints "name: John", "age: 30"
}


/**
 * ============================================================================
 * SUMMARY OF TOPIC 3
 * ============================================================================
 * 1. IF / ELSE IF / ELSE: Standard decision making.
 * 2. SWITCH: Cleanly checking a single value against many strict (===) cases.
 * 3. FALL-THROUGH: Stacking switch cases by omitting the 'break' keyword.
 * 4. FOR LOOP: Best for running code a specific number of times.
 * 5. WHILE LOOP: Best for looping until a truthy/falsy condition is met.
 * 6. DO...WHILE: Guarantees the code runs at least once.
 * 7. NESTED LOOPS: Loops inside loops (inner loop finishes completely per outer lap).
 * 8. BREAK & CONTINUE: 'break' kills the loop, 'continue' skips the current lap.
 * 9. LABELS: Naming loops so an inner loop can break/continue an outer loop.
 * 
 * You have mastered Control Flow!
 * Whenever you are ready, paste your notes for Topic 4: Functions.
 */