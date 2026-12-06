/**
 * ============================================================================
 * JAVASCRIPT MASTERCLASS: TOPIC 9 - ERROR HANDLING
 * ============================================================================
 * In the real world, code fails. Servers go down, users input letters instead 
 * of numbers, and developers make typos. 
 * 
 * If you do not handle these errors, JavaScript PANICS. It prints a red error 
 * in the console and COMPLETELY CRASHES your application. 
 * 
 * In this exhaustive guide, we will cover the try...catch...finally pipeline, 
 * the anatomy of the Error object, how to intentionally throw your own errors, 
 * building Custom Error Classes, and catching global crashes.
 * 
 * No external tutorials needed. Let's make your code bulletproof.
 */


// ============================================================================
// PART 1: THE try...catch BLOCK (The Safety Net)
// ============================================================================
/*
 * We wrap "risky" code inside a 'try' block. If it succeeds, great! 
 * If it fails, JavaScript immediately aborts the 'try' block and jumps into 
 * the 'catch' block instead of crashing the whole program.
 */

console.log("1. Application started...");

try {
    console.log("2. Trying to read a mystery variable...");
    
    // This variable doesn't exist! Normally, this is a fatal crash.
    console.log(mysteryVariable); 
    
    console.log("3. You will NEVER see this line printed."); 

} catch (error) {
    // The moment the error happens, JS jumps right here.
    console.log("-> CAUGHT IT! An error occurred, but we survived!");
}

console.log("4. Moving on safely..."); // The app continues running perfectly!


// ============================================================================
// PART 2: THE ERROR OBJECT & NATIVE ERROR TYPES
// ============================================================================
/*
 * When JS catches an error, it passes an 'Error Object' into your catch block.
 * This object contains three crucial pieces of information:
 * 1. name: The category of the error.
 * 2. message: What actually went wrong.
 * 3. stack: The exact file and line number where it happened (The Stack Trace).
 */

try {
    // Trying to call a string like a function will cause a TypeError
    let myName = "John";
    myName(); 
} catch (err) {
    console.log(`Error Name: ${err.name}`);       // Output: TypeError
    console.log(`Error Message: ${err.message}`); // Output: myName is not a function
    // console.log(`Stack Trace: ${err.stack}`);  // (Shows exact line numbers)
}

// ---------------------------------------------------------
// THE 4 MOST COMMON NATIVE ERRORS YOU WILL SEE:
// ---------------------------------------------------------
// 1. ReferenceError: Using a variable that doesn't exist.
// 2. TypeError: Using a value in a way it wasn't meant to be used (e.g., calling a String).
// 3. RangeError: Giving a number outside an allowed range (e.g., array length of -1).
// 4. SyntaxError: Writing invalid JavaScript code. (WARNING: See Part 6 below!)


// ============================================================================
// PART 3: THE 'finally' BLOCK (The Cleanup Crew)
// ============================================================================
/*
 * The 'finally' block is optional. It runs NO MATTER WHAT—whether the 'try' 
 * succeeded, OR the 'catch' handled an error. 
 * 
 * Use Case: Hiding a "Loading Spinner", closing a database connection, or 
 * resetting a button state.
 */

let isLoading = true;
console.log(`\nUI State: Loading spinner is showing: ${isLoading}`);

try {
    console.log("Attempting to process payment...");
    // Let's pretend a network error happens here...
    throw new Error("Network Disconnected!"); 

} catch (error) {
    console.log(`Payment Failed: ${error.message}`);

} finally {
    // This block ALWAYS runs. Guaranteed.
    isLoading = false;
    console.log(`Cleanup: Loading spinner is showing: ${isLoading}`);
}


// ============================================================================
// PART 4: THE 'throw' KEYWORD (Manually Triggering Errors)
// ============================================================================
/*
 * Sometimes your code is technically valid JS, but it breaks your BUSINESS logic.
 * (e.g., A user tries to withdraw $500, but only has $100 in their account).
 * You can use 'throw' to manually trigger a crash and send it to your catch block.
 */

function processWithdrawal(balance, amount) {
    if (typeof amount !== "number") {
        // ALWAYS throw a real 'Error' object, not just a string!
        // This ensures you get a proper Stack Trace for debugging.
        throw new Error("Amount must be a number!"); 
    }
    
    if (amount > balance) {
        throw new Error("Insufficient funds!");
    }
    
    return balance - amount;
}

try {
    let newBalance = processWithdrawal(100, 500); 
} catch (err) {
    console.log(`\nTransaction Error: ${err.message}`); 
    // Output: Transaction Error: Insufficient funds!
}


// ============================================================================
// PART 5: CUSTOM ERROR CLASSES (Pro-Level Architecture)
// ============================================================================
/*
 * If you are building a large app, relying on the generic "Error" name isn't enough.
 * You want to know if it was a ValidationError, a DatabaseError, or an AuthError.
 * We can use Classes (from Topic 6) to extend the built-in Error object!
 */

class ValidationError extends Error {
    constructor(message) {
        super(message); // Passes the message up to the built-in Error class
        this.name = "ValidationError"; // Custom name!
    }
}

class DatabaseError extends Error {
    constructor(message) {
        super(message);
        this.name = "DatabaseError";
    }
}

try {
    let username = "";
    if (username === "") {
        throw new ValidationError("Username cannot be empty.");
    }
} catch (err) {
    // Now we can handle different errors in different ways!
    if (err instanceof ValidationError) {
        console.log(`\nForm Error: ${err.message}`); // Tell the user to fix the form
    } else if (err instanceof DatabaseError) {
        console.log(`\nSystem Error: ${err.message}`); // Send an alert to the developers
    } else {
        console.log(`\nUnknown Error: ${err.message}`);
    }
}


// ============================================================================
// PART 6: THE UNCATCHABLE (Parse-time Syntax Errors)
// ============================================================================
/*
 * THE BEGINNER TRAP: try...catch ONLY works on "Runtime Errors" (code that 
 * is syntactically valid but fails while running).
 * 
 * It CANNOT catch "SyntaxErrors" (like missing a curly brace or writing 'let a = ;').
 * Why? Because JavaScript reads the file and fails to understand it BEFORE 
 * it even starts executing the try...catch block!
 */

// This will literally break your app and the catch block will NEVER run:
/*
try {
    let missingQuote = "Hello;
} catch (e) {
    console.log("This catch block is useless against Syntax Errors!");
}
*/


// ============================================================================
// PART 7: GLOBAL ERROR HANDLING (The Ultimate Fallback)
// ============================================================================
/*
 * What if an error happens outside of a try...catch block? 
 * In the browser, you can attach an event listener to the 'window' object 
 * to catch ANY unhandled errors before they show up in the user's face.
 * This is how apps like Sentry or Datadog track bugs automatically!
 */

// (Note: This specific code only works in a Browser environment)
if (typeof window !== "undefined") {
    window.addEventListener("error", function(event) {
        console.log(`GLOBAL ALERT! Unhandled error detected: ${event.message}`);
        // Here you would normally send the error secretly to your server/database
    });

    // Catches async Promises that rejected without a .catch() or try/catch!
    window.addEventListener("unhandledrejection", function(event) {
        console.log(`UNHANDLED PROMISE REJECTION:`, event.reason);
    });
}


// ============================================================================
// PART 8: MODERN ERROR FEATURES (Error.cause, AggregateError, Optional Catch)
// ============================================================================

// 1. OTHER NATIVE ERROR TYPES (Completing the official list)
// - URIError: Bad URI passed to decodeURI() / encodeURI() (e.g., decodeURI("%"))
// - EvalError: Legacy error related to eval() (rarely thrown in modern JS)
// - AggregateError: Wraps MULTIPLE errors in one object (thrown by Promise.any())
const multiErr = new AggregateError(
    [new Error("Server 1 down"), new Error("Server 2 down")],
    "All mirror servers failed"
);
console.log("AggregateError:", multiErr.message, "| count:", multiErr.errors.length);

// 2. ERROR CHAINING WITH `cause` (ES2022)
// When you catch a low-level error and re-throw a friendly higher-level error,
// attach `{ cause: originalError }` so you NEVER lose the root cause!
function loadUserConfig(rawJson) {
    try {
        return JSON.parse(rawJson);
    } catch (parseErr) {
        throw new Error("Failed to load user configuration", { cause: parseErr });
    }
}

try {
    loadUserConfig("{ broken json");
} catch (err) {
    console.log("High-level error:", err.message);
    console.log("Original root cause:", err.cause.message);
}

// 3. OPTIONAL CATCH BINDING (ES2019)
// If you don't even need the `error` variable inside catch, you can omit `(err)`!
function isValidJson(str) {
    try {
        JSON.parse(str);
        return true;
    } catch {
        return false;
    }
}
console.log("isValidJson('{\"a\":1}'):", isValidJson('{"a":1}')); // true
console.log("isValidJson('nope'):", isValidJson('nope'));         // false


/**
 * ============================================================================
 * SUMMARY OF TOPIC 9
 * ============================================================================
 * 1. try: Wraps risky code that might fail.
 * 2. catch(err): Takes over if 'try' fails, preventing a fatal crash.
 * 3. The Error Object: Contains err.name, err.message, and err.stack.
 * 4. finally: Runs at the absolute end, regardless of success or failure.
 * 5. throw: Manually triggers an error. Always throw 'new Error("msg")'.
 * 6. Custom Errors: Extend the built-in Error class to categorize bugs.
 * 7. Syntax Errors: Cannot be caught by try...catch (parse phase failure).
 * 8. Global Catch: window.addEventListener("error") catches everything else.
 * 
 * Your code is now protected with a titanium safety net!
 * Whenever you are ready, paste your notes for Topic 10: Asynchronous JavaScript.
 * (This is the most important concept in modern web development!)
 */