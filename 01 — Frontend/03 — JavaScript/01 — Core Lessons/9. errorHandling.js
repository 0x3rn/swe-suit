/**
 * JAVASCRIPT LESSON 9: ERROR HANDLING
 *
 * Scope: try/catch/finally, the Error object and native error types, throwing
 * and customizing errors, asynchronous error propagation, global handlers, and
 * error chaining with cause.
 */

// ============================================================================
// 1. try, catch, and finally
// ============================================================================

/*
 * A try block runs statements and transfers control to the catch block when a
 * statement throws. The finally block runs after the try and catch blocks,
 * whether or not an exception was thrown.
 */

console.log("1. Started");

try {
    console.log("2. Before the failing statement");
    // ReferenceError: the identifier is not declared.
    console.log(notDeclared);
    console.log("3. Unreachable");
} catch (error) {
    console.log("Caught:", error.name);
}

console.log("4. Execution continues");

// ---------------------------------------------------------
// 1.1 finally semantics
// ---------------------------------------------------------
// finally runs after the try block completes, after a catch block completes,
// or while the try block is unwinding from a throw. A return or throw inside
// finally overrides the pending completion.

let loading = true;

try {
    throw new Error("Network unavailable");
} catch (error) {
    console.log("Handled:", error.message);
} finally {
    loading = false;
    console.log("Cleanup complete:", loading);
}

// A try block requires either catch or finally (or both).

// ============================================================================
// 2. Error objects and native types
// ============================================================================

/*
 * The Error constructor produces an object with name, message, and stack.
 * The stack property is not part of ECMAScript but is implemented by all major
 * engines. Native subclasses indicate the failure category.
 */

try {
    const myName = "John";
    myName();
} catch (error) {
    console.log(error.name); // Output: TypeError
    console.log(error.message); // Output: myName is not a function
}

// ---------------------------------------------------------
// 2.1 Native error types
// ---------------------------------------------------------
// SyntaxError: invalid source text, usually at parse time.
// ReferenceError: an identifier is not defined.
// TypeError: a value has the wrong type for an operation.
// RangeError: a value is outside the allowed range.
// URIError: encodeURI or decodeURI received malformed input.
// EvalError: retained for compatibility; eval itself no longer throws it.
// AggregateError: contains multiple errors (used by Promise.any).
// Error: the base class for application errors.

// Example of RangeError:
try {
    new Array(-1);
} catch (error) {
    console.log(error.name); // Output: RangeError
}

// Example of URIError:
try {
    decodeURI("%");
} catch (error) {
    console.log(error.name); // Output: URIError
}

// ============================================================================
// 3. Throwing errors
// ============================================================================

/*
 * throw accepts any value. Throwing an Error object (or a subclass) preserves
 * the stack trace and the standard name and message properties. A thrown
 * value propagates to the nearest enclosing catch or terminates the task.
 */

function withdraw(balance, amount) {
    if (typeof amount !== "number" || !Number.isFinite(amount)) {
        throw new TypeError("amount must be a finite number");
    }
    if (amount <= 0) {
        throw new RangeError("amount must be positive");
    }
    if (amount > balance) {
        throw new Error("insufficient funds");
    }
    return balance - amount;
}

try {
    withdraw(100, 500);
} catch (error) {
    console.log(error.message); // Output: insufficient funds
}

// ---------------------------------------------------------
// 3.1 Custom error classes
// ---------------------------------------------------------
// Extend Error to add a category and additional fields. Set name so that
// logging and serialization include the subclass name.

class ValidationError extends Error {
    constructor(message, field) {
        super(message);
        this.name = "ValidationError";
        this.field = field;
    }
}

class DatabaseError extends Error {
    constructor(message) {
        super(message);
        this.name = "DatabaseError";
    }
}

try {
    const username = "";
    if (username === "") {
        throw new ValidationError("username is required", "username");
    }
} catch (error) {
    if (error instanceof ValidationError) {
        console.log(error.name, error.field); // Output: ValidationError username
    } else if (error instanceof DatabaseError) {
        console.log("Database failure");
    } else {
        console.log("Unexpected failure");
    }
}

// ============================================================================
// 4. Synchronous and asynchronous errors
// ============================================================================

/*
 * try/catch handles synchronous throws from the code it surrounds. A Promise
 * rejection is not caught by a surrounding try/catch unless it is awaited
 * inside that try block. A callback that runs later also runs outside the
 * original try/catch.
 */

// ---------------------------------------------------------
// 4.1 Promises and async functions
// ---------------------------------------------------------

async function loadValue(fail) {
    if (fail) {
        throw new Error("load failed");
    }
    return 1;
}

async function run() {
    try {
        await loadValue(true);
    } catch (error) {
        console.log("Awaited rejection:", error.message);
    }
}

// run();

// Promise.prototype.catch handles a rejection without await:
// loadValue(true).catch((error) => console.log(error.message));

// ---------------------------------------------------------
// 4.2 Parse-time syntax errors
// ---------------------------------------------------------
// A SyntaxError in a script is detected before execution, so no try block in
// that script can catch it. Syntax errors passed to eval() or new Function()
// at runtime can be caught.

try {
    new Function("let =");
} catch (error) {
    console.log(error.name); // Output: SyntaxError
}

// ============================================================================
// 5. Global handlers
// ============================================================================

/*
 * Unhandled errors reach the window error event. Unhandled promise rejections
 * reach the window unhandledrejection event. These handlers are a last-resort
 * reporting mechanism, not a substitute for local handling.
 */

if (typeof window !== "undefined") {
    window.addEventListener("error", (event) => {
        console.log("Unhandled error:", event.message);
    });

    window.addEventListener("unhandledrejection", (event) => {
        console.log("Unhandled rejection:", event.reason);
    });
}

// ============================================================================
// 6. Error chaining and aggregate errors
// ============================================================================

/*
 * Error.cause (ES2022) preserves the underlying error when rethrowing a
 * higher-level error. AggregateError groups several errors, as produced by
 * Promise.any().
 */

function loadConfig(rawJson) {
    try {
        return JSON.parse(rawJson);
    } catch (parseError) {
        throw new Error("Failed to load configuration", { cause: parseError });
    }
}

try {
    loadConfig("{ invalid");
} catch (error) {
    console.log(error.message); // Output: Failed to load configuration
    console.log(error.cause.name); // Output: SyntaxError
}

const aggregate = new AggregateError(
    [new Error("Server A unavailable"), new Error("Server B unavailable")],
    "All mirrors failed"
);
console.log(aggregate.errors.length); // Output: 2

// Optional catch binding (ES2019) omits the parameter when it is unused.
function isValidJson(text) {
    try {
        JSON.parse(text);
        return true;
    } catch {
        return false;
    }
}
console.log(isValidJson('{"a":1}')); // Output: true
console.log(isValidJson("nope")); // Output: false

// ============================================================================
// 7. Common errors and practices
// ============================================================================

/*
 * 1. Do not catch an error and ignore it. Log it, handle it, or rethrow it.
 * 2. Do not use exceptions for ordinary control flow.
 * 3. Throw Error objects, not strings; strings have no stack trace.
 * 4. Keep catch blocks narrow; a broad catch can hide unrelated defects.
 * 5. Do not expose internal messages or stack traces to end users.
 * 6. Distinguish expected failures (validation, not found) from programming
 *    errors (TypeError, ReferenceError) in logging and handling.
 * 7. A finally block that returns or throws discards the pending result.
 * 8. Handle rejections at the boundary where they can be acted on.
 * 9. Rejections created but never handled appear in unhandledrejection.
 */

// ============================================================================
// 8. References
// ============================================================================

/*
 * MDN: try...catch
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/try...catch
 *
 * MDN: Error
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error
 *
 * MDN: Error.cause
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error/cause
 *
 * MDN: AggregateError
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AggregateError
 *
 * MDN: Window error event
 * https://developer.mozilla.org/en-US/docs/Web/API/Window/error_event
 *
 * ECMA-262: Error objects
 * https://tc39.es/ecma262/#sec-error-objects
 */

// ============================================================================
// 9. Review questions
// ============================================================================

/*
 * 1. When does execution continue after a try block, and when does it enter
 *    catch?
 * 2. What are the three standard properties of an Error instance?
 * 3. Name four native error types and one operation that produces each.
 * 4. Why is throwing a string less useful than throwing an Error?
 * 5. Why does try/catch not catch a Promise rejection unless the promise is
 *    awaited inside the try block?
 * 6. Why can a syntax error in the same script not be caught by try/catch?
 * 7. What does the cause property preserve?
 * 8. When is the optional catch binding appropriate?
 */
