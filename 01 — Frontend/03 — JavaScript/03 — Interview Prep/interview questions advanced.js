/*
CATEGORY 11: Under the Hood, Memory, & Math
101. What is the V8 Engine?
Google’s open-source high-performance JavaScript engine used in Chrome and Node.js. It compiles JavaScript directly into native machine code.
102. Is JavaScript interpreted or compiled?
Modern JS uses Just-In-Time (JIT) compilation. It is interpreted on the fly, but the engine simultaneously compiles it into machine code for faster execution.
103. What is the Execution Context?
The environment in which JavaScript code is evaluated and executed. It contains the variable environment, the lexical environment, and the this binding.
104. What is the Call Stack?
A LIFO (Last In, First Out) data structure that keeps track of function execution. When a function is called, it’s pushed to the stack; when it finishes, it’s popped off.
105. What is a Stack Overflow?
When the Call Stack gets too full (usually due to a recursive function without a base case) and crashes the browser.
106. How does Garbage Collection work in JS?
JavaScript automatically frees up memory by removing variables/objects that are no longer reachable by the root of the application (using the Mark-and-Sweep algorithm).
107. What is a Memory Leak and how do you cause one?
When memory that is no longer needed isn't released. Common causes: undeclared global variables, forgotten timers/intervals, and lingering event listeners.
108. Why does 0.1 + 0.2 === 0.3 return false?
Because JS uses the IEEE 754 standard for floating-point math. Decimals are converted to binary, which causes tiny precision errors (0.30000000000000004).
109. What is Number.MAX_SAFE_INTEGER?
The largest whole number JS can safely process without precision loss (9,007,199,254,740,991). For anything larger, you must use BigInt.
110. What is Object.is()?
A method that determines if two values are the same. It fixes minor bugs in ===, such as treating NaN as equal to NaN.
CATEGORY 12: Advanced this & Binding
111. What is the Scope Chain?
If a variable isn't found in the current scope, JS looks up to the parent scope, and continues up to the Global Scope until it finds it or throws a ReferenceError.
112. What is Lexical Scope?
A variable's scope is determined strictly by WHERE it is physically written in the source code, not where it is called from.
113. How does this behave in the Global Scope?
In a browser, it points to the window object. In Node.js, it points to the global object.
114. How does this behave in a standard function?
In non-strict mode, it points to the global object. In "use strict" mode, it is undefined.
115. What does the call() method do?
It executes a function immediately, allowing you to explicitly pass in what the this keyword should point to, followed by individual arguments.
116. What does the apply() method do?
Exactly the same as call(), but arguments are passed in as an Array rather than individually.
117. What does the bind() method do?
It does NOT execute the function immediately. It returns a new function with the this keyword permanently locked to whatever you passed in.
118. Can you bind() an arrow function?
No. Arrow functions permanently inherit this from their lexical surroundings. bind, call, and apply have no effect on them.
119. What is Strict Mode ("use strict")?
A stricter parsing/error-handling mode in JS. It prevents using undeclared variables, prevents deleting functions, and makes this undefined in standard functions.
120. Are ES6 Classes and Modules strictly evaluated?
Yes. Classes and Modules inherently operate in Strict Mode automatically; you don't need to type "use strict".
CATEGORY 13: Deep OOP & Prototypes
121. What is the Prototype Chain?
How JS objects inherit features. If an object doesn't have a property, JS looks at its hidden __proto__ object, and keeps looking up the chain until it hits null.
122. What is a Constructor Function?
The pre-ES6 way of creating object blueprints. Written with a capital letter (e.g., function User()) and called with the new keyword.
123. What exactly does the new keyword do?
Creates a blank object {}. 2. Points the object's prototype to the constructor. 3. Binds the this keyword to the new object. 4. Returns the object.
124. How do Classes differ from Constructor Functions?
They are mostly "Syntactic Sugar" over the existing prototypal system, but Classes cannot be called without the new keyword, whereas standard constructors can.
125. What does the super() keyword do?
Inside a child class, super() calls the constructor of the parent class so it can inherit its properties.
126. What are Static Methods?
Methods prefixed with static. They are attached directly to the Class itself, not the objects created by the Class (e.g., Math.random()).
127. What are Getters and Setters?
Functions that bind an object property to a function. Accessed like a property (obj.name), but they secretly run logic to get or set the value.
128. How do you create Private Class Fields?
By prefixing the variable with a hash (#). E.g., #password = 123. It cannot be accessed from outside the class.
129. What is Object.create()?
Creates a new object and allows you to explicitly choose what its prototype will be.
130. What are Property Descriptors?
Hidden settings on object properties. You can use Object.defineProperty() to make a property writable: false (read-only) or enumerable: false (invisible to loops).
CATEGORY 14: Functional Programming
131. What is a Pure Function?
A function that always returns the exact same output for the same input, and causes NO side effects (doesn't modify global variables or the DOM).
132. What is a Side Effect?
Any state change that occurs outside the function's scope (e.g., mutating a global array, updating HTML, making a console.log).
133. What is Function Currying?
Transforming a function that takes multiple arguments f(a,b,c) into a chain of functions that each take a single argument f(a)(b)(c).
134. What is Partial Application?
Pre-filling some of the arguments to a function and returning a new function that takes the remaining arguments.
135. What is a Generator Function (function*)?
A function that can pause its execution and be resumed later. It uses the yield keyword to spit out multiple values over time.
136. What does yield do?
Pauses a Generator function and sends a value to the caller. The function remembers its state and resumes from that exact line when called again.
137. What is an Iterator?
An object that defines a sequence and a return value upon its termination. It must implement a next() method.
138. What is the difference between Parameters and Arguments?
Parameters are the placeholder variables in the function declaration. Arguments are the actual values passed during the function invocation.
139. Can you mutate a String in JavaScript?
No, Strings are entirely immutable. You can only create new strings based on the old ones.
140. What is a Thunk?
A function returned by another function, used to delay the evaluation of an operation until you absolutely need the result.
CATEGORY 15: Deep Arrays & Data Structures
141. What is a TypedArray?
An array-like view of raw binary data buffers (e.g., Uint8Array). Used for high-performance math, WebGL, and canvas manipulation.
142. What does .some() do?
Returns true if at least one element in an array passes a provided testing function.
143. What does .every() do?
Returns true only if every single element in the array passes the testing function.
144. What does .flatMap() do?
It maps each element using a mapping function, then flattens the result into a new array. Combines .map() and .flat().
145. How do you flatten a multi-dimensional array?
Using array.flat(). You can pass Infinity (array.flat(Infinity)) to flatten it completely regardless of how deeply nested it is.
146. How do you instantly remove duplicates from an Array?
Pass it into a Set, and spread it back into an array: const unique = [...new Set(myArray)].
147. What is a Map?
A data collection similar to an Object, but keys can be any data type (including functions or other objects), and it maintains exact insertion order.
148. What is a Set?
A collection of values where every item MUST be strictly unique.
149. What are WeakMap and WeakSet?
Special versions of Maps/Sets where the keys must be Objects. If there are no other references to that object, it gets garbage-collected to prevent memory leaks.
150. What does Array.from() do?
Creates a real Array from an array-like or iterable object (e.g., converting a NodeList or a String into an array).
CATEGORY 16: Advanced DOM, BOM, & Events
151. What is the BOM (Browser Object Model)?
The browser-specific objects exposed to JavaScript, like window, navigator, location, and screen.
152. Reflow vs Repaint?
Reflow is when the browser recalculates the physical layout/geometry of the page. Repaint is when it just changes colors/visibility. Reflows are much heavier on performance.
153. What is a DocumentFragment?
A lightweight, invisible DOM node. You can append 1000 items to it in memory, then append the fragment to the DOM once, triggering only ONE reflow.
154. What is a MutationObserver?
A built-in API that allows you to watch for changes being made to the DOM tree (like elements being added, removed, or attributes changing).
155. window.onload vs DOMContentLoaded?
DOMContentLoaded fires when the HTML is parsed. window.onload waits until the HTML and all heavy assets (images, stylesheets, iframes) are fully loaded.
156. What is Debouncing?
A performance technique that limits how often a function can fire. It forces a function to wait until a certain amount of time has passed without it being called before executing.
157. What is Throttling?
A performance technique that ensures a function only executes once every X milliseconds, no matter how many times it was triggered.
158. What is a Passive Event Listener?
Passing { passive: true } to an event listener (usually scrolling) tells the browser you won't use preventDefault(), drastically improving scroll performance.
159. How do you dispatch a Custom Event?
Using new CustomEvent('myEvent') and element.dispatchEvent().
160. What is the Shadow DOM?
A way to attach a hidden, separated DOM to an element (used in Web Components). Its CSS and variables do not leak out into the main page.
CATEGORY 17: Deep Asynchronous JS & The Event Loop
161. Microtasks vs Macrotasks?
The Event Loop handles two queues. Microtasks (Promises) have higher priority and jump the line. Macrotasks (setTimeout, setInterval) have lower priority.
162. Can you use await inside a .forEach() loop?
No. .forEach() is not promise-aware; the loop will finish before the awaits resolve. You must use a for...of loop or Promise.all(arr.map()).
163. What is Promise.any()?
Takes an array of promises and returns the FIRST one that resolves. If all of them reject, it throws an AggregateError.
164. What is Promise.allSettled()?
Waits for all promises to finish (whether they resolve or reject) and returns an array showing the outcome of each.
165. How do you cancel a fetch() request?
By using an AbortController and passing its signal into the fetch settings object.
166. What happens to the Event Loop when you use alert()?
The Event Loop completely halts. JS execution and UI rendering freeze until the user clicks OK.
167. What is requestAnimationFrame?
A method that tells the browser you want to perform an animation and requests that the browser call your function right before the next repaint.
168. Is JavaScript truly single-threaded in the browser?
JS execution is single-threaded, but the browser provides Web APIs (networking, timers) that run on separate C++ threads in the background.
169. What is Top-Level Await?
An ES2022 feature that allows you to use the await keyword at the absolute top level of an ES Module without wrapping it in an async function.
170. What is "Optional Catch Binding"?
ES2019 allows you to write try { } catch { } without passing the (error) parameter if you don't intend to use it.
CATEGORY 18: Networking, Security, & Web APIs
171. What is CORS?
Cross-Origin Resource Sharing. A security feature that blocks a website on Domain A from secretly fetching data from Domain B unless Domain B explicitly allows it via HTTP headers.
172. What is a CORS Preflight Request?
For complex requests (like POST with JSON), the browser automatically sends an empty OPTIONS request first to ask the server if it is allowed to send the real request.
173. What is Cross-Site Scripting (XSS)?
A vulnerability where hackers inject malicious JavaScript into your site (often via inputs), which then executes in another user's browser.
174. What is CSRF?
Cross-Site Request Forgery. Tricking a logged-in user's browser into executing an unwanted action on another site where they are authenticated.
175. Cookies vs LocalStorage?
Cookies are tiny (4KB), expire, and are sent to the server on every single HTTP request. LocalStorage is larger (5MB), permanent, and stays on the client.
176. What is IndexedDB?
A low-level API for storing massive amounts of structured data (files/blobs) in the browser. It operates like a real NoSQL database.
177. What is a Web Worker?
A way to run heavy JavaScript calculations on a completely separate background thread so it doesn't freeze the main UI thread.
178. What is a Service Worker?
A script that sits between your website and the network. Used heavily for Progressive Web Apps (PWAs) to intercept network requests, cache assets, and enable offline mode.
179. WebSockets vs Server-Sent Events (SSE)?
WebSockets allow two-way (bidirectional) real-time communication. SSE is one-way (unidirectional): the server pushes updates to the client.
180. What is the Canvas API?
An API used to draw 2D or 3D graphics (via WebGL) natively in the browser using JavaScript without needing Flash or external plugins.
CATEGORY 19: Tooling, Performance, & Architecture
181. What do async and defer do on a <script> tag?
Both download the script in the background without blocking HTML parsing. async executes the script the moment it downloads. defer waits until the HTML is fully parsed before executing.
182. What is Tree Shaking?
A step in the build process (done by tools like Webpack or Vite) that detects "dead code" (exports that were never imported) and removes it to reduce file size.
183. What is Babel?
A JavaScript transpiler that converts modern ES6+ code into older ES5 code so it can run on ancient browsers (like Internet Explorer).
184. What is a Polyfill?
A piece of code that provides modern functionality to older browsers that do not natively support it (e.g., adding fetch logic to an old browser).
185. CommonJS vs ES Modules?
CommonJS (require() and module.exports) is the legacy module system built for Node.js. ES Modules (import and export) is the modern, official standard for both browser and Node.
186. What is Dynamic Import?
Using import('./file.js') as a function. It returns a Promise, allowing you to "lazy load" code only when a user clicks a button, saving bandwidth.
187. How do you deeply clone an object?
The modern, built-in way is structuredClone(obj). The legacy way is JSON.parse(JSON.stringify(obj)) (which strips out functions and Dates).
188. What is the Intl object?
The ECMAScript Internationalization API. Provides highly performant, native date formatting, number formatting, and currency conversions.
189. What is Object.entries()?
Returns an array of a given object's own enumerable string-keyed property [key, value] pairs.
190. What is Object.fromEntries()?
The exact reverse. It takes an array of [key, value] pairs and transforms it back into an Object.
CATEGORY 20: The Deep Edge Cases
191. How can you safely evaluate dynamic code without eval()?
By using the Function constructor: new Function('console.log("Hello")')(). It is slightly safer than eval() because it executes in the global scope, not local.
192. What are Regular Expressions (RegEx)?
A syntax used to match character combinations in strings (e.g., /ab+c/). Used heavily for form validation.
193. RegEx: test() vs match()?
regex.test(string) returns a boolean (true/false). string.match(regex) returns an array of the actual matched items.
194. What is the in operator?
Checks if a property exists in an object OR its prototype chain. ("name" in myObj).
195. What does the with statement do and why is it forbidden?
It temporarily extends the scope chain. It was forbidden in strict mode because it caused massive performance drops and unpredictable bugs.
196. What are Tagged Template Literals?
A way to parse template literals with a custom function. myFunction`Hello ${name}` allows you to manipulate the string chunks and variables before outputting them (used heavily in styled-components and safe SQL/HTML builders).
197. Explain the try...catch...finally execution order if a `return` is in the `try` block.
Even if the `try` block hits a `return` statement, the `finally` block will still execute right before the function actually returns.
198. What is the `new.target` property?
A meta-property that lets you detect whether a function or constructor was called using the `new` operator.
199. Difference between `String()` and `.toString()`?
`String(value)` is a global casting function that works safely on `null` and `undefined`. `value.toString()` is a method on the object prototype and will crash if called on `null`.
200. What happens if you add two Arrays together? (`[] +[]`)
JavaScript coerces them into Strings. An empty array becomes an empty string, so `[] +[]` returns `""` (an empty string).
*/