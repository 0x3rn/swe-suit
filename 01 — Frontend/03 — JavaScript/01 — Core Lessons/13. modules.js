/**
 * ============================================================================
 * JAVASCRIPT MASTERCLASS: TOPIC 13 - MODULES (Organizing Code)
 * ============================================================================
 * Welcome to the final piece of the puzzle! 
 * 
 * THE PROBLEM:
 * If you build a massive application like Netflix and put ALL of your JavaScript 
 * (thousands of lines) into a single 'app.js' file:
 * 1. It becomes impossible to read or maintain.
 * 2. Variables accidentally overwrite each other (Global Scope pollution).
 * 3. Multiple developers cannot work on the app simultaneously.
 * 
 * THE SOLUTION: ES6 MODULES.
 * Modules allow us to split our code into separate, independent files (like Lego 
 * blocks) and connect them only when needed. 
 * 
 * In this exhaustive guide, we cover the exact HTML setup, Strict Mode behaviors, 
 * Named vs Default exports, Barrel Files, Top-Level Await, and Dynamic Imports 
 * (Lazy Loading) used to optimize professional apps.
 */


// ============================================================================
// PART 1: HTML SETUP & THE "STRICT" ENVIRONMENT
// ============================================================================
/*
 * By default, browsers treat all JS files as standard, globally-leaking scripts.
 * To use Modules, you MUST explicitly tell the HTML file.
 * 
 * <!-- index.html -->
 * <script type="module" src="main.js"></script>
 * 
 * THE 3 HIDDEN RULES OF MODULES:
 * 1. CORS Error: Modules only work over a real server (http://), not local files 
 *    (file://). Use VS Code "Live Server" to run them!
 * 2. Automatic Strict Mode: Modules automatically enable "use strict". You cannot 
 *    use undeclared variables (e.g., x = 5 will crash, you must use let x = 5).
 * 3. Scope Isolation: Variables in a module DO NOT leak into the global `window` 
 *    object. They are trapped in the file unless you specifically export them!
 */


// ============================================================================
// PART 2: NAMED EXPORTS (Sharing Multiple Things)
// ============================================================================
/*
 * --- Pretend we are inside a file called: mathUtils.js ---
 * 
 * Use 'export' for utility files that contain many different functions or variables.
 */

// 1. Inline Exports (Exporting directly as you create them)
export const pi = 3.14159;

export function addNumbers(a, b) {
    return a + b;
}

export const multiplyNumbers = (a, b) => a * b;

// 2. Private Code (No export keyword)
// This function is invisible to the rest of your app! It is completely safe.
function secretMathTrick() {
    console.log("Only mathUtils.js can use this!");
}

// 3. Bottom Exports (Exporting all at once at the end of the file)
const subtract = (a, b) => a - b;
const divide = (a, b) => a / b;

export { subtract, divide };


// ============================================================================
// PART 3: DEFAULT EXPORTS (Sharing One Main Thing)
// ============================================================================
/*
 * --- Pretend we are inside a file called: userProfile.js ---
 * 
 * If a file exists just to define ONE major thing (like a User class or a main 
 * component), we use 'export default'. A file can only have ONE default export.
 */

class User {
    constructor(name) {
        this.name = name;
    }
    login() {
        console.log(`${this.name} has logged in.`);
    }
}

// We declare it's the primary output of this file.
export default User;

// (Pro Tip: You can also combine them! A file can have one Default Export AND 
// several Named Exports at the same time).


// ============================================================================
// PART 4: IMPORTING (Bringing the pieces together)
// ============================================================================
/*
 * --- Now pretend we are inside our primary file: main.js ---
 */

// ---------------------------------------------------------
// 4A. Importing Named Exports (Requires exact spelling and {})
// ---------------------------------------------------------
// Notice the '.js' extension! In vanilla JS, the extension is strictly required.
import { pi, addNumbers, subtract } from './mathUtils.js';

console.log(`Pi is ${pi}`);
console.log(`10 + 5 = ${addNumbers(10, 5)}`);

// ---------------------------------------------------------
// 4B. Importing Default Exports (No braces, rename at will)
// ---------------------------------------------------------
// Because 'User' was the default export, we can import it without {}.
// We can even rename it to whatever we want right here!
import PlayerCharacter from './userProfile.js';

const player1 = new PlayerCharacter("Cloud Strife");
player1.login(); // Output: Cloud Strife has logged in.


// ============================================================================
// PART 5: ADVANCED IMPORT MECHANICS
// ============================================================================

// ---------------------------------------------------------
// 5A. Renaming Named Imports (The 'as' keyword)
// ---------------------------------------------------------
// What if main.js already has a variable named 'pi'? We avoid naming collisions 
// by renaming the imported variable.

import { pi as mathPi, divide } from './mathUtils.js';

const pi = "Apple Pie"; // Our local variable doesn't clash!
console.log(`I like ${pi}, but math uses ${mathPi}`); 

// ---------------------------------------------------------
// 5B. Importing EVERYTHING as an Object (*)
// ---------------------------------------------------------
// If mathUtils.js has 50 exports, typing them all is a waste of time.
// We can import the entire file as a single Object.

import * as MathTools from './mathUtils.js';

console.log(MathTools.multiplyNumbers(5, 5)); // Output: 25
console.log(MathTools.pi); 

// ---------------------------------------------------------
// 5C. Barrel Files / Re-Exporting (Pro Architecture)
// ---------------------------------------------------------
// In large apps, having 20 import lines at the top of main.js is ugly.
// We create an 'index.js' file in a folder to gather everything, and RE-EXPORT it.
// --- Inside index.js ---
// export { addNumbers, subtract } from './mathUtils.js';
// export { default as User } from './userProfile.js';

// Then in main.js, we just do ONE import:
// import { addNumbers, User } from './index.js';


// ============================================================================
// PART 6: DYNAMIC IMPORTS (Lazy Loading - Pro Level Optimization)
// ============================================================================
/*
 * Normally, imports go at the very top of your file. This forces the browser 
 * to download EVERY JS file before the app starts, which can make it slow.
 * 
 * Dynamic Imports allow you to load a JS file ONLY when the user needs it 
 * (e.g., only downloading the "VideoPlayer.js" code when they click "Play").
 * 
 * It uses the import() function, which returns a Promise!
 */

const playButton = document.querySelector("#play-btn");

// Assuming playButton exists in the HTML:
playButton?.addEventListener("click", async () => {
    console.log("Button clicked! Downloading the heavy video player code now...");
    
    try {
        // The browser literally fetches the file dynamically at this exact moment!
        const VideoModule = await import('./heavyVideoPlayer.js');
        
        // Once downloaded, we use its exports:
        VideoModule.playVideo();
        
    } catch (error) {
        console.log("Failed to load the module", error);
    }
});


// ============================================================================
// PART 7: TOP-LEVEL AWAIT (ES2022)
// ============================================================================
/*
 * Remember in Topic 10 how we had to wrap `await` inside an `async function`?
 * 
 * Because Modules are strictly isolated and inherently asynchronous, ES2022 
 * introduced "Top-Level Await". If you are inside a Module, you can use `await` 
 * right out in the open, without wrapping it in a function!
 */

// This is completely legal inside a module! 
// The module will pause exporting itself until this fetch finishes.
console.log("Fetching configuration data before app starts...");
const response = await fetch("https://api.example.com/config");
const configData = await response.json();

export const appConfig = configData;


// ============================================================================
// PART 8: ADVANCED MODULE MECHANICS (Completing the Official Spec)
// ============================================================================
/*
 * 1. `import.meta`:
 *    An object giving metadata about the CURRENT module file.
 *    Most common property: `import.meta.url` (the exact URL/path of this file).
 *      console.log(import.meta.url);
 *
 * 2. LIVE BINDINGS (Read-Only Links, Not Copies!):
 *    When module A exports `export let count = 0;` and updates `count++` inside
 *    a function, module B sees the UPDATED value of `count` automatically!
 *    However, module B cannot reassign `count = 5` directly (read-only view).
 *
 * 3. SIDE-EFFECT-ONLY IMPORTS:
 *    Runs a module's top-level setup code without importing any variables:
 *      import './setupPolyfills.js';
 *
 * 4. RE-EXPORT EVERYTHING (`export *`):
 *    Inside a barrel `index.js`:
 *      export * from './mathUtils.js';           // Re-exports all named exports
 *      export * as Strings from './strings.js';  // Re-exports as a namespace
 *
 * 5. IMPORT ATTRIBUTES (ES2025):
 *    Safely tell the runtime what non-JS file type you are importing:
 *      import data from './config.json' with { type: 'json' };
 *
 * 6. ES MODULES (ESM) vs COMMONJS (CJS):
 *    - ESM (`import` / `export`): Official JS standard (browsers + modern Node).
 *      Static analysis -> enables Tree Shaking; supports top-level await.
 *    - CommonJS (`require()` / `module.exports`): Legacy Node.js system.
 *      Synchronous & dynamic. Still seen in older Node codebases.
 */


/**
 * ============================================================================
 * THE GRAND SUMMARY & CONCLUSION
 * ============================================================================
 * 
 * 1. MODULES: Split your code into safe, maintainable files. HTML must use type="module".
 * 2. NAMED EXPORTS: `export const x = 5`. Import with `{ x }`. Best for utilities.
 * 3. DEFAULT EXPORTS: `export default ClassName`. Import without `{}`. Best for main files.
 * 4. ALIASING: `import { x as y }`. Fixes naming collisions.
 * 5. IMPORT ALL: `import * as Utils`. Bundles a file into an object.
 * 6. DYNAMIC IMPORTS: `await import('./file.js')`. Saves bandwidth by loading code later.
 * 7. TOP-LEVEL AWAIT: Only allowed in modules. Lets you await fetches at the root level.
 * 
 * ============================================================================
 * CONGRATULATIONS! YOU HAVE MASTERED JAVASCRIPT.
 * ============================================================================
 * You have traversed the entire landscape of JavaScript: 
 * Variables -> Logic -> Control Flow -> Functions -> Data Structures (Arrays/Objects) 
 * -> The DOM & Events -> Error Handling -> Asynchronous JS -> ES6+ -> Web APIs -> Modules.
 * 
 * You are no longer a beginner. You have the exact knowledge base used by 
 * professional frontend and backend developers every single day. 
 * 
 * The next step is simply building things. Build a calculator, build a weather app 
 * using the Fetch API, build a To-Do list using Local Storage. 
 * You have the tools. Go build the web!
 */