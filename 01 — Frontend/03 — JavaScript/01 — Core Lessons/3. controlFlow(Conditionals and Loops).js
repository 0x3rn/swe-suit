/**
 * JAVASCRIPT LESSON 3: CONTROL FLOW
 *
 * This lesson explains how programs make decisions and repeat work using
 * `if/else`, `switch`, loops, and loop controls. You will also learn when to
 * use `for...of` versus `for...in` and how to avoid infinite loops.
 */

// ============================================================================
// 1. Conditional statements
// ============================================================================

/*
 * Conditionals let your code choose a path based on whether an expression is
 * truthy or falsy. In an `if / else if / else` chain, JavaScript runs the
 * first matching branch and skips the rest.
 */

// ---------------------------------------------------------
// 1.1 if, else if, and else
// ---------------------------------------------------------

let timeOfDay = 14;

if (timeOfDay < 12) {
    console.log("Good morning");
} else if (timeOfDay < 18) {
    console.log("Good afternoon"); // Output: Good afternoon
} else {
    console.log("Good evening");
}

// JavaScript checks conditions from top to bottom and stops at the first
// match, so put the narrowest checks first.

// ---------------------------------------------------------
// 1.2 Block statements
// ---------------------------------------------------------
// Always wrap `if` bodies in `{ }` braces, even for one line. Skipping
// braces works today, but adding a second line later silently breaks logic.

if (timeOfDay === 14) console.log("Exactly 2 PM");

if (timeOfDay === 14) {
    let message = "Exactly 2 PM";
    console.log(message);
}
// console.log(message); // ReferenceError: message is not defined

// ---------------------------------------------------------
// 1.3 Nested conditionals
// ---------------------------------------------------------

let isWeekend = true;
let hasMoney = false;

if (isWeekend) {
    if (hasMoney) {
        console.log("Dinner out");
    } else {
        console.log("Movie at home"); // Output: Movie at home
    }
} else {
    console.log("Work day");
}

// When nesting is not needed, combine checks with `&&` to keep code flat.
if (isWeekend && hasMoney) {
    console.log("Dinner out");
}

// ============================================================================
// 2. The switch statement
// ============================================================================

/*
 * A `switch` statement matches one value against several `case` options using
 * strict equality (`===`). Execution runs from the matching case downward
 * until it hits `break` or the end of the `switch` block.
 */

// ---------------------------------------------------------
// 2.1 Matching and break
// ---------------------------------------------------------

let userRole = "editor";

switch (userRole) {
    case "admin":
        console.log("Full access");
        break;
    case "editor":
        console.log("Edit access"); // Output: Edit access
        break;
    case "viewer":
        console.log("Read-only access");
        break;
    default:
        console.log("Unknown role");
}

// Leaving out `break` causes execution to "fall through" into the next case.
// Use that on purpose only when multiple cases should share one body.

// ---------------------------------------------------------
// 2.2 Intentional fall-through
// ---------------------------------------------------------

let currentMonth = "February";

switch (currentMonth) {
    case "December":
    case "January":
    case "February":
        console.log("Winter"); // Output: Winter
        break;
    case "March":
    case "April":
    case "May":
        console.log("Spring");
        break;
    default:
        console.log("Other month");
}

// Cases use `===`, so `"1"` will not match `1`. `default` runs only if no
// case matched, no matter where you place it inside the switch.

// ---------------------------------------------------------
// 2.3 switch with blocks and declarations
// ---------------------------------------------------------
// All cases inside a `switch` share one scope unless you wrap them in `{ }`.
// Wrap any case that declares `let` or `const` so names do not collide.

switch (userRole) {
    case "admin": {
        const permissions = ["read", "write", "delete"];
        console.log(permissions.length); // Output: 3
        break;
    }
    case "editor": {
        const permissions = ["read", "write"];
        console.log(permissions.length); // Output: 2
        break;
    }
    default:
        console.log(0);
}

// ============================================================================
// 3. The for statement
// ============================================================================

/*
 * A `for` loop repeats a block a known number of times using three parts:
 *
 * 1. Initialization — runs once before the loop starts.
 * 2. Condition — checked before every pass; stops the loop when false.
 * 3. Update — runs after every pass (for example, `i++`).
 */

// ---------------------------------------------------------
// 3.1 Basic loop
// ---------------------------------------------------------

for (let i = 1; i <= 3; i++) {
    console.log(`Iteration ${i}`);
}
// Output:
// Iteration 1
// Iteration 2
// Iteration 3

// ---------------------------------------------------------
// 3.2 Multiple bindings and updates
// ---------------------------------------------------------
// You can declare or update multiple counters with commas. The condition
// itself is still a single boolean expression.

for (let i = 0, j = 10; i < j; i++, j--) {
    console.log(`i=${i}, j=${j}`);
}
// Output:
// i=0, j=10
// i=1, j=9
// i=2, j=8
// i=3, j=7
// i=4, j=6

// ---------------------------------------------------------
// 3.3 Loop variable scope
// ---------------------------------------------------------
// `let` keeps the loop counter inside the loop and gives each pass its own
// copy. `var` shares one variable that stays visible after the loop ends.

for (let x = 0; x < 2; x++) {
    console.log(x);
}
// console.log(x); // ReferenceError: x is not defined

for (var y = 0; y < 2; y++) {
    console.log(y);
}
console.log(y); // Output: 2

// ---------------------------------------------------------
// 3.4 Iterating downward and by more than one step
// ---------------------------------------------------------

for (let i = 5; i > 0; i -= 2) {
    console.log(i);
}
// Output: 5, 3, 1

// ============================================================================
// 4. while and do...while
// ============================================================================

/*
 * Use `while` when you do not know in advance how many passes you need.
 * `while` checks the condition before each pass; `do...while` runs the body
 * once first and checks the condition afterward.
 */

// ---------------------------------------------------------
// 4.1 while
// ---------------------------------------------------------

let batteryLevel = 3;

while (batteryLevel > 0) {
    console.log(`Battery at ${batteryLevel}%`);
    batteryLevel--;
}
// Output:
// Battery at 3%
// Battery at 2%
// Battery at 1%

// Make sure something inside the loop moves the condition toward `false`,
// or the loop will run forever and freeze the program.

// ---------------------------------------------------------
// 4.2 do...while
// ---------------------------------------------------------

let attempts = 10;

do {
    console.log("Attempting connection");
    attempts++;
} while (attempts < 5);
// Output: Attempting connection (once; the condition is false afterwards)

// ============================================================================
// 5. Nested loops
// ============================================================================

/*
 * A nested loop runs all of its inner passes for every single outer pass.
 * Total work multiplies (outer count × inner count), so deep nesting gets
 * slow quickly on large inputs.
 */

for (let outer = 1; outer <= 2; outer++) {
    console.log(`Outer ${outer}`);
    for (let inner = 1; inner <= 3; inner++) {
        console.log(`  Inner ${inner}`);
    }
}
// Output:
// Outer 1
//   Inner 1
//   Inner 2
//   Inner 3
// Outer 2
//   Inner 1
//   Inner 2
//   Inner 3

// ============================================================================
// 6. Loop control
// ============================================================================

/*
 * Loop controls adjust normal iteration flow:
 *
 * - `break` stops the nearest loop (or `switch`) right away.
 * - `continue` skips the rest of the current pass and moves to the next one.
 * - A label lets `break` or `continue` jump out of an outer loop.
 */

// ---------------------------------------------------------
// 6.1 break
// ---------------------------------------------------------

for (let i = 1; i <= 10; i++) {
    if (i === 4) {
        break;
    }
    console.log(i);
}
// Output: 1, 2, 3

// ---------------------------------------------------------
// 6.2 continue
// ---------------------------------------------------------

for (let i = 1; i <= 5; i++) {
    if (i === 3) {
        continue;
    }
    console.log(i);
}
// Output: 1, 2, 4, 5

// ---------------------------------------------------------
// 6.3 Labels
// ---------------------------------------------------------

matrixLoop: for (let row = 1; row <= 3; row++) {
    for (let col = 1; col <= 3; col++) {
        if (row === 2 && col === 2) {
            break matrixLoop;
        }
        console.log(`${row},${col}`);
    }
}
// Output: 1,1 1,2 1,3 2,1

// ============================================================================
// 7. for...of and for...in
// ============================================================================

/*
 * JavaScript offers two shorthand loops for collections:
 *
 * - `for...of` walks through the values of iterables (arrays, strings, maps, sets).
 * - `for...in` walks through an object's enumerable string property names,
 *   including keys inherited from its prototype.
 */

// ---------------------------------------------------------
// 7.1 for...of
// ---------------------------------------------------------

let fruits = ["Apple", "Banana", "Cherry"];
for (const fruit of fruits) {
    console.log(fruit);
}
// Output: Apple, Banana, Cherry

// `for...of` works with `break`, `continue`, and any iterable object.

// ---------------------------------------------------------
// 7.2 for...in
// ---------------------------------------------------------

let person = { name: "John", age: 30 };
for (const key in person) {
    console.log(`${key}: ${person[key]}`);
}
// Output:
// name: John
// age: 30

// `for...in` also visits inherited keys, so guard reads with `Object.hasOwn`.
// Avoid `for...in` on arrays — use `for...of` or a regular index loop.

const child = Object.create({ inherited: true });
child.own = true;
for (const key in child) {
    if (Object.hasOwn(child, key)) {
        console.log(key); // Output: own
    }
}

// ============================================================================
// 8. Common errors and edge cases
// ============================================================================

/*
 * 1. Off-by-one errors: decide whether the bound is inclusive.
 * 2. Infinite loops: the loop body must move the condition toward false.
 * 3. Missing break in switch: execution falls through to later cases.
 * 4. Dangling else: else binds to the nearest unmatched if; use braces.
 * 5. var in a loop: the counter remains visible after the loop.
 * 6. Reassigning a const loop variable: the loop counter declared with const
 *    in a for...of binding is fine because it is rebound each iteration, but a
 *    const declared with for(;;) cannot be updated.
 * 7. for...in over arrays: use for...of or index loops instead.
 * 8. Mutating an array while iterating it can skip elements or visit them
 *    twice; iterate over a copy when removal is required.
 */

// ============================================================================
// 9. References
// ============================================================================

/*
 * MDN: if...else
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/if...else
 *
 * MDN: switch
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/switch
 *
 * MDN: for
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for
 *
 * MDN: while and do...while
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/while
 *
 * MDN: break, continue, and labels
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/break
 *
 * MDN: for...of
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...of
 *
 * ECMA-262: Statements and declarations
 * https://tc39.es/ecma262/#sec-ecmascript-language-statements-and-declarations
 */

// ============================================================================
// 10. Review questions
// ============================================================================

/*
 * 1. When does the else branch of an if statement execute?
 * 2. Why does switch use strict equality, and what happens when break is
 *    omitted?
 * 3. Explain the three clauses of a for statement and their execution order.
 * 4. What is the difference between while and do...while with respect to the
 *    number of executions?
 * 5. What does break do inside a nested loop, and how does a label change it?
 * 6. Why should for...in not be used to iterate an array?
 * 7. Write a loop that prints the numbers 1 to 10, skipping multiples of 3.
 */
