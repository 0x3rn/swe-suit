/**
 * JAVASCRIPT LESSON 13: ECMASCRIPT MODULES
 *
 * Scope: module scripts, named and default exports, imports, live bindings,
 * re-exports, dynamic imports, top-level await, import.meta, import
 * attributes, and the differences from CommonJS.
 */

// ============================================================================
// 1. Module scripts
// ============================================================================

/*
 * A module is a JavaScript file parsed in strict mode with its own scope. The
 * file must be loaded as a module, for example with
 * <script type="module" src="main.js"></script> or import(). Module scripts are
 * deferred by default: they execute after the document is parsed, before
 * DOMContentLoaded.
 *
 * Module requests follow CORS. Loading modules from file:// fails because the
 * file origin is opaque; serve the files over HTTP for development.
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
 * An export declaration exposes a binding by name. Export bindings are live:
 * importers observe later assignments to the exported binding. Values are not
 * copied at import time.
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
 * Import declarations are hoisted and evaluated before the module body. Named
 * imports use braces and the exported name. Default imports have no braces.
 * Namespace imports bind the module's exports as an object. Import aliasing
 * uses `as`.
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
 * import(moduleSpecifier) returns a promise for the module namespace. It
 * loads the module at call time, so it can be used for code splitting, lazy
 * loading, and conditional loading. The module executes once even if imported
 * both statically and dynamically.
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
 * In a module, await may appear at the top level. Module evaluation suspends
 * until the awaited promise settles; importers of the module wait for it.
 * Top-level await cannot be used in CommonJS or in classic scripts.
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
 * import.meta is an object containing metadata for the current module.
 * import.meta.url is the module's URL. Import attributes specify the type of a
 * non-JavaScript module, for example JSON.
 */

console.log(import.meta.url);

// import config from "./config.json" with { type: "json" };

// Support for import attributes and JSON modules is host-dependent; check the
// target runtime before relying on them.

// ============================================================================
// 7. ECMAScript modules and CommonJS
// ============================================================================

/*
 * ECMAScript modules use import and export and are the language standard.
 * CommonJS uses require and module.exports and is the original Node.js system.
 *
 * ESM:
 * - static imports, enabling static analysis and tree shaking;
 * - live bindings;
 * - top-level await in modules;
 * - `this` is undefined at top level;
 * - file extension and package type determine the loader.
 *
 * CommonJS:
 * - require is synchronous and dynamic;
 * - exports are copied values;
 * - module wrapper provides `this`, `exports`, and `require`;
 * - no top-level await.
 *
 * Node.js detects the module system by package.json "type" and file extension
 * (.mjs for ESM, .cjs for CommonJS). The two systems can interoperate, but the
 * rules differ for default-import interop.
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
