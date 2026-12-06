/**
 * ============================================================================
 * JAVASCRIPT MASTERCLASS: TOPIC 7 - DOM MANIPULATION
 * ============================================================================
 * JavaScript was created to make web pages interactive. It does this by 
 * interacting with the DOM (Document Object Model).
 * 
 * When a browser reads an HTML document, it creates a massive JavaScript Object 
 * out of it. Every HTML tag becomes a "Node" or "Element" that we can target, 
 * change, delete, or duplicate using JavaScript.
 * 
 * In this exhaustive guide, we will cover Selection, Traversal, Content 
 * Modification, Styling, Attribute Management, and Advanced Insertion methods.
 * No external tutorials needed. Let's build the web.
 */


// ============================================================================
// PART 1: THE 'document' OBJECT (The Master Key)
// ============================================================================
/*
 * The global 'document' object represents your ENTIRE web page. 
 * Every DOM manipulation starts by asking the 'document' object to do something.
 */
console.dir(document); // .dir() shows the object properties instead of HTML tags


// ============================================================================
// PART 2: SELECTING ELEMENTS (Finding HTML tags)
// ============================================================================
/*
 * Assume this HTML structure for our examples:
 * <div id="container">
 *   <h1 class="title">Welcome</h1>
 *   <p class="text">Paragraph 1</p>
 *   <p class="text">Paragraph 2</p>
 * </div>
 */

// ---------------------------------------------------------
// 2A. querySelector (The Modern Standard - Returns ONE Element)
// ---------------------------------------------------------
// Uses exact CSS syntax to find elements. Returns the FIRST match it finds.
let header = document.querySelector("h1");         // By Tag
let mainContainer = document.querySelector("#container"); // By ID
let firstParagraph = document.querySelector(".text");     // By Class

// ---------------------------------------------------------
// 2B. querySelectorAll (Returns MULTIPLE Elements)
// ---------------------------------------------------------
// Returns a "NodeList" containing EVERY element that matches.
let allParagraphs = document.querySelectorAll(".text");

// NodeLists act like Arrays, so we can loop over them:
allParagraphs.forEach((para, index) => {
    // para.style.color = "blue"; // (We will cover styling below)
});

// PRO TIP: NodeLists don't have advanced Array methods like map() or filter().
// To use those, convert the NodeList to a real Array using the Spread Operator!
let realArrayOfParagraphs = [...document.querySelectorAll(".text")];

// ---------------------------------------------------------
// 2C. Legacy Selectors (Faster, but less flexible)
// ---------------------------------------------------------
// You will see these in older codebases. They still work perfectly.
let byId = document.getElementById("container"); // No '#' needed here!
let byClass = document.getElementsByClassName("text"); // Returns an HTMLCollection
let byTag = document.getElementsByTagName("p");


// ============================================================================
// PART 3: DOM TRAVERSAL (Navigating the Tree)
// ============================================================================
/*
 * Sometimes you don't want to search the whole document. You want to start at 
 * one element and "walk" to its neighbors. This is called Traversal.
 */

let p1 = document.querySelector(".text"); // We start at Paragraph 1

// 1. Going UP (Finding the parent)
let parentDiv = p1.parentElement; 
console.log(parentDiv.id); // Output: "container"

// 2. Going DOWN (Finding children)
// Let's look at the container's children
console.log(parentDiv.children); // HTMLCollection of h1, p, p
console.log(parentDiv.firstElementChild); // The <h1> element
console.log(parentDiv.lastElementChild);  // The second <p> element

// 3. Going SIDEWAYS (Finding siblings)
let nextPara = p1.nextElementSibling; // Moves to Paragraph 2
let prevElement = p1.previousElementSibling; // Moves to the <h1>


// ============================================================================
// PART 4: MODIFYING CONTENT & SECURITY
// ============================================================================

let titleElement = document.querySelector(".title");

// ---------------------------------------------------------
// 4A. innerText vs textContent (The Nuance)
// ---------------------------------------------------------
// Both change the text, but they behave differently behind the scenes!

// innerText: Reads what the user VISUALLY sees. It respects CSS. 
// If text is hidden via CSS (display: none), innerText will NOT read it.
titleElement.innerText = "Hello World!";

// textContent: Reads the RAW text inside the HTML node. Ignores CSS completely.
// It is slightly faster than innerText.
titleElement.textContent = "Hello World! (Faster)";

// ---------------------------------------------------------
// 4B. innerHTML (Injecting actual HTML tags)
// ---------------------------------------------------------
titleElement.innerHTML = "Hello <em>World</em>!"; // The 'World' will be italicized!

// WARNING: SECURITY RISK (XSS - Cross Site Scripting)
// NEVER use innerHTML with text typed by a user (like an input field). 
// A hacker could type <script>stealPasswords()</script> and innerHTML will execute it!
// ALWAYS use textContent when dealing with user input.


// ============================================================================
// PART 5: MODIFYING STYLES AND CLASSES
// ============================================================================

// ---------------------------------------------------------
// 5A. Inline Styles (.style)
// ---------------------------------------------------------
// Edits the "style" attribute directly. Uses camelCase instead of CSS hyphens.
titleElement.style.color = "red";
titleElement.style.backgroundColor = "black"; // CSS 'background-color'
titleElement.style.fontSize = "3rem";         // CSS 'font-size'

// ---------------------------------------------------------
// 5B. Class Management (.classList) - THE BEST PRACTICE
// ---------------------------------------------------------
// Keep your styles in CSS files, and use JS to swap classes on and off.
// Imagine CSS: .hidden { display: none; } .active { color: green; }

titleElement.classList.add("active");    // Adds a class
titleElement.classList.remove("hidden"); // Removes a class

// toggle(): If it has the class, remove it. If it doesn't, add it.
titleElement.classList.toggle("dark-mode");

// contains(): Returns true/false. Great for if-statements!
let isActive = titleElement.classList.contains("active"); // true


// ============================================================================
// PART 6: MANAGING ATTRIBUTES & DATASETS
// ============================================================================
/*
 * HTML tags have attributes: <img src="cat.jpg" alt="cat" data-id="123">
 */

let imgElement = document.createElement("img");

// 1. Standard Attributes
imgElement.setAttribute("src", "dog.jpg");
imgElement.setAttribute("alt", "A cute dog");
console.log(imgElement.getAttribute("src")); // Output: "dog.jpg"

// 2. Removing Attributes
imgElement.removeAttribute("alt");

// 3. Custom Data Attributes (data-*)
// HTML allows you to create custom attributes as long as they start with 'data-'.
// Example: <div id="user" data-user-id="99" data-role="admin"></div>
// You access these in JS using the '.dataset' property!

let userDiv = document.createElement("div");
userDiv.setAttribute("data-user-id", "99");
userDiv.setAttribute("data-role", "admin");

console.log(userDiv.dataset.userId); // Output: "99" (Notice it converts to camelCase)
console.log(userDiv.dataset.role);   // Output: "admin"


// ============================================================================
// PART 7: CREATING, INSERTING, AND REMOVING ELEMENTS
// ============================================================================

// ---------------------------------------------------------
// 7A. Creating and Appending (The Standard Way)
// ---------------------------------------------------------
// Step 1: Create the element in memory
let newBtn = document.createElement("button");

// Step 2: Configure it
newBtn.textContent = "Click Me";
newBtn.classList.add("primary-btn");

// Step 3: Insert it into the DOM
let body = document.querySelector("body");

// appendChild() puts it at the VERY END of the parent element.
body.appendChild(newBtn); 

// prepend() puts it at the VERY BEGINNING of the parent element.
body.prepend(newBtn);

// ---------------------------------------------------------
// 7B. append() vs appendChild()
// ---------------------------------------------------------
// appendChild() only takes ONE HTML Node.
// append() is newer. It can take Strings AND multiple Nodes at once!
body.append("Just some raw text", document.createElement("br"), newBtn);

// ---------------------------------------------------------
// 7C. Insert Before (Precision Insertion)
// ---------------------------------------------------------
// What if you want to place an element exactly between two others?
// Syntax: parentElement.insertBefore(newNode, referenceNode);

let list = document.createElement("ul");
let item1 = document.createElement("li"); item1.textContent = "Item 1";
let item3 = document.createElement("li"); item3.textContent = "Item 3";
list.appendChild(item1);
list.appendChild(item3);
body.appendChild(list);

// Now let's insert Item 2 exactly between Item 1 and Item 3!
let item2 = document.createElement("li"); item2.textContent = "Item 2";
list.insertBefore(item2, item3); // Insert item2 BEFORE item3

// ---------------------------------------------------------
// 7D. insertAdjacentElement (The Ultimate Precision Tool)
// ---------------------------------------------------------
// Allows you to place an element in 4 exact positions relative to a target.
let target = document.querySelector("#container"); // Assuming this exists
let ghostBox = document.createElement("div");

// target.insertAdjacentElement("beforebegin", ghostBox); // Right before the target starts
// target.insertAdjacentElement("afterbegin", ghostBox);  // Inside target, at the very top
// target.insertAdjacentElement("beforeend", ghostBox);   // Inside target, at the very bottom
// target.insertAdjacentElement("afterend", ghostBox);    // Right after the target ends

// ---------------------------------------------------------
// 7E. Removing Elements
// ---------------------------------------------------------
// Deleting elements is easy. Select it, and call .remove()
let btnToDelete = document.querySelector(".primary-btn");
if (btnToDelete) {
    btnToDelete.remove();
}

// Old school way (you may see this in legacy code):
// parentElement.removeChild(childElement);


/**
 * ============================================================================
 * SUMMARY OF TOPIC 7
 * ============================================================================
 * 1. SELECTION: querySelector (one), querySelectorAll (NodeList).
 * 2. TRAVERSAL: parentElement, children, nextElementSibling.
 * 3. CONTENT: textContent (safe, raw), innerText (css-aware), innerHTML (risky).
 * 4. STYLING: .style for inline, .classList (.add, .remove, .toggle) for CSS classes.
 * 5. ATTRIBUTES: getAttribute, setAttribute, and .dataset for custom data-*.
 * 6. CREATION: document.createElement("tag").
 * 7. INSERTION: append(), prepend(), insertBefore(), insertAdjacentElement().
 * 8. REMOVAL: element.remove().
 * 
 * Your HTML is now your playground! 
 * Whenever you are ready, paste your notes for Topic 8: Events and Event Listeners, 
 * so we can make all these DOM elements respond to user actions!
 */