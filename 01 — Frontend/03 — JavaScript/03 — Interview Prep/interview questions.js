/* 
CATEGORY 1: Variables, Data Types, & Scope
1. What is the difference between var, let, and const?
var is function-scoped and hoisted with an undefined value. let and const are block-scoped, hoisted but trapped in the Temporal Dead Zone, and const cannot be reassigned.
2. What are the primitive data types in JavaScript?
String, Number, Boolean, Undefined, Null, Symbol, and BigInt.
3. What is the difference between null and undefined?
undefined means a variable has been declared but not assigned a value. null is an intentional assignment of "nothing" or "empty" by the developer.
4. What is the "typeof null" bug?
Calling typeof null returns "object". This is a known, ancient bug in JavaScript that was never fixed to avoid breaking legacy websites.
5. Explain "Pass by Value" vs "Pass by Reference".
Primitives are passed by value (a completely independent copy is made). Objects and Arrays are passed by reference (they share the same memory address, so changing one changes the other).
6. What is Hoisting?
JavaScript's default behavior of moving variable and function declarations to the top of their scope before code execution.
7. What is the Temporal Dead Zone (TDZ)?
The time between the hoisting of a let or const variable and its actual line of declaration. Accessing it during this zone throws a ReferenceError.
8. What are "Truthy" and "Falsy" values?
In JS, all values are evaluated as true or false in a logical context. The 6 falsy values are false, 0, "", null, undefined, and NaN. Everything else is truthy.
9. What is Global Scope vs Block Scope?
Global scope means a variable is accessible everywhere in the file. Block scope (created by {} and used by let/const) means the variable only exists inside those brackets.
10. What is NaN?
It stands for "Not a Number". It is returned when a mathematical operation fails (e.g., "apple" / 2). Weirdly, typeof NaN is "number".
CATEGORY 2: Operators & Type Coercion
11. What is the difference between == and ===?
== (loose equality) coerces data types to match before comparing. === (strict equality) checks both the value and the data type. Always use ===.
12. What is Implicit Type Coercion?
When JavaScript automatically converts one data type to another behind the scenes (e.g., "5" + 1 becomes "51", but "5" - 1 becomes 4).
13. How does the Modulo (%) operator work?
It divides the first number by the second and returns the remainder. Often used to check if a number is even (num % 2 === 0).
14. Explain Short-Circuiting with && and ||.
&& stops and returns the first falsy value it finds. || stops and returns the first truthy value it finds.
15. What is the Nullish Coalescing Operator (??)?
It returns the right-hand value ONLY if the left-hand value is strictly null or undefined. It protects valid falsy values like 0 or "".
16. How does the Ternary Operator work?
It is a one-line shorthand for if/else. Syntax: condition ? valueIfTrue : valueIfFalse.
17. What is the typeof operator?
A unary operator that returns a string indicating the data type of the unevaluated operand.
18. What does the delete operator do?
It entirely removes a property from an object. (e.g., delete user.age).
19. What does instanceof do?
It checks if an object was created by a specific constructor or Class (e.g., [] instanceof Array is true).
20. What is the difference between x++ and ++x?
x++ (postfix) returns the value first, then increments. ++x (prefix) increments first, then returns the new value.
CATEGORY 3: Control Flow & Loops
21. When should you use a switch statement instead of if/else?
When checking a single variable against many exact, strictly equal (===) values.
22. What happens if you forget a break in a switch statement?
"Fall-through" occurs. JavaScript will execute every single case below the matching one, regardless of if their conditions are met.
23. What is the difference between a for loop and a while loop?
for loops are best when you know exactly how many times you need to iterate. while loops are best when looping until a specific condition changes.
24. What is a do...while loop?
A loop that executes its block of code at least once before checking the condition to see if it should repeat.
25. What is the difference between break and continue?
break destroys the loop entirely. continue skips the rest of the current iteration and jumps to the next one.
26. What causes an infinite loop?
Writing a loop where the terminating condition is never met (e.g., forgetting to increment i++ or decrease a while loop counter).
27. What is the difference between for...in and for...of?
for...in iterates over the KEYS (properties) of an Object. for...of iterates over the VALUES of an iterable (like an Array or String).
28. Why should you avoid var in a for loop?
Because var is not block-scoped, the counter variable will leak out into the global scope and remain in memory after the loop finishes.
29. Can you nest loops?
Yes. For every one iteration of the outer loop, the inner loop will execute all of its iterations completely.
30. What is a Labeled Statement?
A way to name a loop (myLoop: for(...)) so that an inner loop can specifically break or continue the outer loop.
CATEGORY 4: Functions & Scope
31. What is the difference between a Function Declaration and a Function Expression?
Declarations (function name() {}) are hoisted and can be called before they are defined. Expressions (const name = function() {}) are not hoisted.
32. What are the key differences of Arrow Functions?
They have shorter syntax, implicit returns (if one line), and they DO NOT have their own this context (they inherit it from the surrounding scope).
33. What is a Closure?
A closure is a function that remembers the variables from its outer scope, even after the outer function has finished executing.
34. What is a Callback Function?
A function passed into another function as an argument, intended to be executed later.
35. What is a Higher-Order Function?
A function that either accepts another function as an argument, or returns a function as its result.
36. What is an IIFE?
Immediately Invoked Function Expression. A function wrapped in parentheses that executes itself the exact moment it is defined (function() {})();.
37. What are Default Parameters?
A way to assign fallback values in the function definition (e.g., function greet(name = "Guest")) in case the argument is undefined.
38. What is the Rest Parameter (...args)?
It collects an indefinite number of comma-separated arguments passed to a function and bundles them into an Array.
39. What is the difference between return and console.log?
console.log just prints data to the screen for developers to see. return hands data back to the program for use and terminates the function.
40. What does it mean that functions are "First-Class Citizens"?
It means functions are treated like any other variable. They can be stored in variables, passed as arguments, and returned from other functions.
CATEGORY 5: Arrays & Array Methods
41. Why does JavaScript start counting Arrays at 0?
Zero-based indexing is a legacy from older languages like C, where the index represents the memory offset from the starting position (0 means no offset).
42. Difference between push()/pop() and unshift()/shift()?
push/pop add and remove from the END of an array. unshift/shift add and remove from the BEGINNING.
43. What is the difference between slice() and splice()?
slice() is non-destructive and creates a copy of a portion of the array. splice() is destructive and modifies the original array by adding/removing items.
44. What is the difference between .map() and .forEach()?
.forEach() executes a function on every item but returns undefined. .map() executes a function and returns a brand NEW array with the transformed data.
45. How does the .filter() method work?
It returns a new array containing only the items that returned true when passed through the callback function.
46. How does the .reduce() method work?
It iterates through an array and accumulates all values into one single value (like a sum or a single object).
47. Difference between .find() and .filter()?
.filter() returns an array of ALL matching elements. .find() returns only the FIRST single element that matches.
48. What is the "Array Sort Bug"?
Calling .sort() on numbers sorts them alphabetically as strings (so 200 comes before 40). You must pass a compare function: .sort((a,b) => a - b).
49. How do you check if something is an Array?
Using Array.isArray(myVariable) or myVariable instanceof Array. (typeof returns "object").
50. What does the Array .join() method do?
It converts all elements in an array into a single string, separated by a specified character (e.g., .join(" ")).
CATEGORY 6: Objects & OOP
51. When must you use Bracket Notation instead of Dot Notation?
When the key name contains spaces/symbols, or when you are using a variable to dynamically look up a key (obj[myVariable]).
52. What is the this keyword?
this refers to the object that is currently executing the method.
53. How do you loop through an Object's keys and values?
Using a for...in loop, or by using Object.keys(obj), Object.values(obj), or Object.entries(obj).
54. What is the difference between Object.freeze() and Object.seal()?
freeze completely locks the object (no adding, deleting, or editing). seal prevents adding/deleting, but allows editing existing properties.
55. Why should you not use Arrow Functions for Object Methods?
Because Arrow functions lack their own this context. They will inherit this from the global window, making this.propertyName undefined.
56. What is Optional Chaining (?.)?
It safely checks if a nested object property exists before accessing it, returning undefined instead of crashing the app.
57. Explain Object Destructuring.
Extracting properties from an object and binding them to variables in one line: const { name, age } = user;.
58. What is a Class in JavaScript?
Introduced in ES6, a Class is a blueprint for creating multiple objects with the same structure and methods.
59. What is a constructor function inside a Class?
It is a special setup function that runs automatically when you use the new keyword to instantiate an object from the Class.
60. How do you merge two objects?
Using the spread operator: const merged = { ...obj1, ...obj2 }, or Object.assign({}, obj1, obj2).
CATEGORY 7: DOM Manipulation & Events
61. What is the DOM?
The Document Object Model. It is a massive JavaScript object created by the browser that represents the HTML structure of the page.
62. querySelector vs querySelectorAll?
querySelector returns the FIRST element that matches the CSS selector. querySelectorAll returns a NodeList of ALL matching elements.
63. Difference between innerText, textContent, and innerHTML?
innerText reads visible text (CSS-aware). textContent reads raw text (faster, ignores CSS). innerHTML reads and renders HTML tags.
64. Why is innerHTML dangerous?
It opens your app up to Cross-Site Scripting (XSS) attacks if you use it to render unsanitized user input.
65. How do you create and display a new HTML element?
document.createElement('div'), manipulate it, and then attach it using parentElement.appendChild().
66. What is Event Bubbling?
When an event triggers on a nested element, it "bubbles" up and triggers the same event on its parent, grandparent, and so on up the DOM tree.
67. How do you stop Event Bubbling?
By calling event.stopPropagation() inside the event listener callback.
68. What is Event Delegation?
Attaching a single event listener to a parent element to handle events for multiple children (even dynamically added ones) by checking e.target.
69. Difference between e.target and e.currentTarget?
e.target is the exact element the user clicked. e.currentTarget is the element the event listener is actively attached to.
70. What does e.preventDefault() do?
It stops the default browser behavior of an element (e.g., stopping a form from refreshing the page, or a link from navigating away).
CATEGORY 8: Error Handling
71. What is the purpose of try...catch?
To catch "Runtime Errors" gracefully without letting the entire application crash.
72. What is the finally block?
A block that executes after try and catch regardless of whether an error occurred. Used for cleanup (like stopping loading spinners).
73. What is the throw keyword used for?
To manually trigger an exception when a user breaks your business logic (e.g., throw new Error("Invalid password")).
74. What are the 3 properties of the Error object?
name (the error type), message (human-readable detail), and stack (the file and line number where it crashed).
75. Can try...catch catch a Syntax Error?
No. Syntax errors occur during the parsing phase, before the code even begins executing.
76. What is a TypeError?
An error thrown when a value is not of the expected type (e.g., trying to invoke a string as a function).
77. What is a ReferenceError?
An error thrown when you try to access a variable that has not been declared or is out of scope.
78. How do you create a Custom Error?
By creating a Class that extends the native Error class (class AuthError extends Error {}).
79. How do you catch global errors in the browser?
By adding an event listener to the window: window.addEventListener("error", callback).
80. What happens if you don't handle a Promise rejection?
It causes an "Unhandled Promise Rejection" warning, which in modern Node.js environments will fatally crash the application.
CATEGORY 9: Asynchronous JS
81. Why is JavaScript called "Single-Threaded"?
It only has one Call Stack, meaning it can only execute one line of code at a time.
82. What is the Event Loop?
The mechanism that monitors the Call Stack and the Callback Queue. When the stack is empty, it pushes asynchronous callbacks into JS to be executed.
83. Why does setTimeout with 0ms still execute last?
Because setTimeout is a Web API. It gets offloaded to the browser and put in the queue, waiting for the synchronous code to finish first.
84. What is a Promise?
An object representing the eventual completion (or failure) of an asynchronous operation.
85. What are the three states of a Promise?
Pending, Fulfilled (Resolved), and Rejected.
86. What is "Callback Hell"?
When multiple asynchronous callbacks are nested inside each other, creating a pyramid shape that is hard to read and debug. (Solved by Promises).
87. How does Promise.all() work?
It takes an array of Promises and executes them in parallel. If ALL resolve, it returns an array of results. If ONE rejects, the whole thing rejects.
88. What is the difference between Promise.all() and Promise.race()?
race() returns the result of the FIRST promise to finish, regardless of whether it resolved or rejected.
89. What do async and await do?
They are syntactic sugar for Promises. async makes a function return a Promise. await pauses the function's execution until the Promise resolves.
90. How do you handle errors in async/await?
By wrapping the await calls inside a standard try...catch block.
CATEGORY 10: ES6+, Web APIs, & Modules
91. What are Template Literals?
Strings wrapped in backticks (`) that allow multi-line text and embedded variables using ${}.
92. What is Array Destructuring used for?
Unpacking values from arrays into distinct variables (const [a, b] = myArr;), often used to swap variables cleanly.
93. What is the Spread Operator?
... used to expand an iterable (Array/Object) into individual elements. Great for creating shallow copies or merging data.
94. What is the difference between Local Storage and Session Storage?
Local Storage persists until manually deleted. Session Storage is destroyed the moment the user closes the browser tab.
95. Why must you use JSON.stringify() with Local Storage?
Because Web Storage APIs can strictly only store Strings. Attempting to store an Object directly results in "[object Object]".
96. What is the Fetch API?
A modern, promise-based Web API used to make HTTP requests to servers to retrieve or send data.
97. What is the "Fetch Trap" regarding errors?
fetch() does NOT reject on HTTP errors like 404 or 500. It only rejects on network failure. You must manually check if (!response.ok).
98. What is the difference between a GET and POST request?
GET is used to retrieve data from a server. POST is used to send data to a server (requires a body and headers).
99. Why do we use Modules?
To split massive codebases into manageable files, prevent global scope pollution, and allow reusability using export and import.
100. Default Export vs Named Export?
export default is for the single main export of a file (imported without {}). Named exports are for multiple utilities (imported with {}).
*/