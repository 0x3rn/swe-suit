/**
 * JAVASCRIPT LESSON 13: ECMASCRIPT MODULES
 *
 * This lesson explains how to split JavaScript across separate files using
 * `import` and `export` (ES Modules). You will learn named vs. default exports,
 * lazy loading with dynamic `import()`, and how ES Modules differ from CommonJS.
 */

// ============================================================================
// 1. Module scripts
// ============================================================================

/*
 * An ES module is a file with its own private scope, always running in strict
 * mode. Load it in HTML with `<script type="module" src="main.js"></script>`.
 * It waits for HTML parsing automatically and runs only once per import graph.
 *
 * Modules use CORS, so opening them via `file://` fails — use a local server.
 */

// The following are consequences of module semantics:
// - top-level `this` is undefined;
// - declarations are scoped to the module, not to window;
// - strict mode is always enabled;
// - the module executes once, no matter how many times it is imported.

// ============================================================================
// 2. Exports
// ============================================================================

/*
 * `export` shares variables, functions, or classes with other files. Exports
 * are live bindings: if the exporting file reassigns a `let` variable, every
 * importer immediately sees the updated value.
 */

// ---------------------------------------------------------
// 2.1 Named exports
// ---------------------------------------------------------

export const pi = 3.14159;

export function addNumbers(a, b) {
    return a + b;
}

export const multiplyNumbers = (a, b) => a * b;

// Declarations may be exported after their definition:
const subtract = (a, b) => a - b;
const divide = (a, b) => a / b;
export { subtract, divide };

// A declaration without export is private to the module.
function helper() {
    console.log("module-private");
}

// ---------------------------------------------------------
// 2.2 Default exports
// ---------------------------------------------------------
// A module may have one default export. A default is a named export under the
// special name `default`; importers choose the local name.

export class User {
    constructor(name) {
        this.name = name;
    }

    login() {
        console.log(`${this.name} logged in`);
    }
}

// export default User;

// A module may combine a default export with named exports.

// ---------------------------------------------------------
// 2.3 Re-exports
// ---------------------------------------------------------
// A barrel module re-exports selected bindings from other modules. export *
// does not re-export the default export.

// export { addNumbers, subtract } from "./math-utils.js";
// export { default as User } from "./user.js";
// export * from "./math-utils.js";

// ============================================================================
// 3. Imports
// ============================================================================

/*
 * `import` statements run before the rest of the file. Use braces `{ }` for
 * named exports, no braces for the default export, `* as Name` for everything,
 * and `as` to rename an import locally.
 */

// import { pi, addNumbers, subtract } from "./math-utils.js";
// import { pi as mathPi, divide } from "./math-utils.js";
// import User from "./user.js";
// import * as MathTools from "./math-utils.js";
// import "./polyfills.js";

// A namespace import object is exotic: its properties are the module's live
// bindings, and it is not extensible.

// ============================================================================
// 4. Dynamic imports
// ============================================================================

/*
 * Calling `import("./file.js")` loads a module on demand and returns a Promise.
 * Use it for lazy loading heavy features only when the user actually needs them.
 */

async function loadPlayer() {
    const module = await import("./heavy-video-player.js");
    module.playVideo();
}

// Errors from a failed fetch or from module evaluation reject the promise.

// ============================================================================
// 5. Top-level await
// ============================================================================

/*
 * Inside an ES module, you can use `await` at the top level without wrapping it
 * in an `async` function. Keep in mind that any file importing this module
 * waits until that top-level `await` finishes.
 */

const response = await fetch("https://jsonplaceholder.typicode.com/todos/1");
const todo = await response.json();
export const todoTitle = todo.title;

// Top-level await holds up dependent modules. Keep it for initialization that
// must complete before dependents run; otherwise defer the work to a function.

// ============================================================================
// 6. import.meta and import attributes
// ============================================================================

/*
 * `import.meta` gives you metadata about the current module, such as its full
 * URL (`import.meta.url`). Import attributes (`with { type: "json" }`) tell
 * the runtime how to load non-JS files like JSON.
 */

console.log(import.meta.url);

// import config from "./config.json" with { type: "json" };

// Support for import attributes and JSON modules is host-dependent; check the
// target runtime before relying on them.

// ============================================================================
// 7. ECMAScript modules and CommonJS
// ============================================================================

/*
 * ES Modules (`import`/`export`) are the JavaScript standard for browsers and
 * modern Node.js. CommonJS (`require`/`module.exports`) is Node's older system.
 *
 * ES Modules:
 * - Static imports allow bundlers to drop unused code (tree shaking).
 * - Live bindings reflect updates from the exporting module.
 * - Support top-level `await`; top-level `this` is `undefined`.
 *
 * CommonJS:
 * - `require()` runs synchronously and dynamically anywhere.
 * - Exports copy values at require time; no top-level `await`.
 *
 * In Node.js, `package.json` `"type"` and `.mjs`/`.cjs` extensions decide
 * which system runs.
 */

// ============================================================================
// 8. Common errors and edge cases
// ============================================================================

/*
 * 1. Forgetting type="module" makes import and export syntax throw a
 *    SyntaxError in a classic script.
 * 2. Module scripts are deferred; code that assumes synchronous execution in
 *    the document order behaves differently.
 * 3. Import paths require the extension in browsers; a bare specifier needs an
 *    import map or a bundler.
 * 4. Circular imports can produce a binding in its uninitialized state; access
 *    throws a ReferenceError at runtime.
 * 5. Exported bindings are live and read-only from the importer. Assigning to
 *    an imported binding is a SyntaxError.
 * 6. A default import binds the `default` export, not the module object.
 * 7. Top-level await delays every importer of the module.
 * 8. Mixing require and import inside one module is not permitted; choose the
 *    module system at the boundary.
 * 9. Loading modules from file:// fails because module requests use CORS.
 */

// ============================================================================
// 9. References
// ============================================================================

/*
 * MDN: JavaScript modules
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules
 *
 * MDN: export
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/export
 *
 * MDN: import
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/import
 *
 * MDN: import()
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/import
 *
 * MDN: Top-level await
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/await#top_level_await
 *
 * Node.js: ECMAScript modules
 * https://nodejs.org/api/esm.html
 *
 * ECMA-262: Modules
 * https://tc39.es/ecma262/#sec-modules
 */

// ============================================================================
// 10. Review questions
// ============================================================================

/*
 * 1. Which module semantics differ from a classic script: scope, strict mode,
 *    top-level this, and evaluation timing?
 * 2. Why does loading a module from file:// fail, and how is it resolved?
 * 3. What does it mean that an imported binding is live?
 * 4. What happens when two modules import each other?
 * 5. When should a dynamic import be used instead of a static import?
 * 6. What does top-level await delay, and why can it hurt startup time?
 * 7. Why does export * not re-export a default export?
 * 8. State three differences between ECMAScript modules and CommonJS.
 */
