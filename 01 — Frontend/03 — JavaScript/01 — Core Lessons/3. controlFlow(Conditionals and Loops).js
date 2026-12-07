/**
 * JAVASCRIPT LESSON 3: CONTROL FLOW
 *
 * Scope: conditional statements, the switch statement, for and while loops,
 * nested iteration, break and continue, labels, and the iteration statements
 * for...of and for...in. All examples state their output.
 */

// ============================================================================
// 1. Conditional statements
// ============================================================================

/*
 * An if statement evaluates its condition with ToBoolean and executes the
 * consequent block when the result is true. The else if form is a chain of
 * conditions; the first true branch runs and the rest are skipped.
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

// Only the first matching branch executes. Conditions are evaluated in order,
// so the most specific condition belongs first.

// ---------------------------------------------------------
// 1.2 Block statements
// ---------------------------------------------------------
// The body of an if statement may be a single statement or a block. A block
// creates a new lexical scope for let and const declarations. A single
// statement without braces is valid but is a common source of defects when a
// second statement is added later.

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

// Combine independent conditions with && when nesting is not required. The
// two forms below are equivalent.
if (isWeekend && hasMoney) {
    console.log("Dinner out");
}

// ============================================================================
// 2. The switch statement
// ============================================================================

/*
 * switch evaluates its discriminant, then compares it with each case label
 * using the strict equality comparison. execution continues from the matching
 * case until a break statement or the end of the switch is reached.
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

// Without break, execution falls through to the following cases. The
// fall-through is intentional when several case labels share one body.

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

// Case labels are compared with strict equality, so case "1" does not match
// the number 1. The default clause may appear anywhere, but it runs only when
// no case matches.

// ---------------------------------------------------------
// 2.3 switch with blocks and declarations
// ---------------------------------------------------------
// All cases share one block scope unless braces are added. Declaring a lexical
// binding in one case without braces can make it visible to later cases, which
// is a SyntaxError if both cases declare the same name. Wrap each case body in
// braces when it declares variables.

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
 * A for statement has three clauses: initialization, condition, and update.
 * The initialization runs once before the first test; the condition is tested
 * before each iteration; the update runs after each iteration.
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
// The initialization and update clauses may contain comma-separated
// expressions. The condition is a single expression.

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
// Declaring the counter with let creates a new binding for each iteration and
// restricts it to the loop. Declaring it with var creates one function-scoped
// binding that remains visible after the loop.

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
 * A while loop tests its condition before each iteration. A do...while loop
 * executes its body once before testing the condition, so the body always runs
 * at least once.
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

// The loop must change the condition variable; otherwise it runs forever.
// A while loop is appropriate when the number of iterations is unknown.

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
 * A loop placed inside another loop completes all of its iterations for each
 * iteration of the outer loop. The total number of iterations is the product
 * of the iteration counts, which matters for complexity analysis.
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
 * break exits the nearest enclosing loop or switch. continue skips the rest of
 * the current iteration and proceeds to the update and next test. A label lets
 * break and continue target an outer loop.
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
 * for...of iterates the values produced by an iterable (arrays, strings, maps,
 * sets, generators). for...in iterates the enumerable string-keyed properties
 * of an object, including properties inherited through the prototype chain.
 */

// ---------------------------------------------------------
// 7.1 for...of
// ---------------------------------------------------------

let fruits = ["Apple", "Banana", "Cherry"];
for (const fruit of fruits) {
    console.log(fruit);
}
// Output: Apple, Banana, Cherry

// for...of respects the iterable protocol, including break and continue.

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

// for...in also lists inherited enumerable properties. Filter them with
// Object.hasOwn before reading, and do not use for...in to iterate arrays:
// it enumerates index strings and any added properties, in no guaranteed
// order relative to numeric order.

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
