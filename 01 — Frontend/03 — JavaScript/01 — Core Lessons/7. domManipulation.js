/**
 * JAVASCRIPT LESSON 7: THE DOCUMENT OBJECT MODEL
 *
 * This lesson explains how JavaScript reads and updates a live web page through
 * the DOM (Document Object Model). You will learn how to select elements,
 * change text safely without security bugs, toggle classes, and add or remove nodes.
 */

// ============================================================================
// 1. The document object and the DOM tree
// ============================================================================

/*
 * When a browser loads HTML, it builds a tree of objects called the DOM. The
 * `document` object is the root entry point. Everything inside — tags
 * (elements), text, and comments — is a node in that tree.
 */

// The document object exposes the page. Element and node properties are
// covered in the sections below.
console.log(document.title); // Output: the current document title

// ============================================================================
// 2. Selecting elements
// ============================================================================

/*
 * `querySelector()` returns the first element matching a CSS selector (or
 * `null`). `querySelectorAll()` returns a static list (`NodeList`) of every
 * matching element. Both accept any valid CSS selector.
 */

// Assume this structure:
// <div id="container">
//   <h1 class="title">Welcome</h1>
//   <p class="text">Paragraph 1</p>
//   <p class="text">Paragraph 2</p>
// </div>

const header = document.querySelector("h1");
const container = document.querySelector("#container");
const firstParagraph = document.querySelector(".text");
const allParagraphs = document.querySelectorAll(".text");

console.log(allParagraphs.length); // Output: 2
console.log(allParagraphs instanceof NodeList); // Output: true

// ---------------------------------------------------------
// 2.1 NodeList and HTMLCollection
// ---------------------------------------------------------
// `querySelectorAll()` returns a static NodeList: it stays the same even if
// the page changes later. It supports `.forEach()`, or you can convert it to a
// real array with `Array.from()` to use `.map()` and `.filter()`.
//
// `getElementsByClassName()` and `getElementsByTagName()` return a live
// HTMLCollection that updates automatically as the page changes.

const paragraphArray = Array.from(allParagraphs);
console.log(Array.isArray(paragraphArray)); // Output: true

const byId = document.getElementById("container");
const byClass = document.getElementsByClassName("text"); // live HTMLCollection
const byTag = document.getElementsByTagName("p"); // live HTMLCollection

// ---------------------------------------------------------
// 2.2 Scoped selection
// ---------------------------------------------------------
// Call `querySelector()` on a specific container element to search only
// inside that section instead of the entire page.

const scopedParagraph = container?.querySelector(".text");
console.log(scopedParagraph?.textContent ?? "not found");

// ============================================================================
// 3. Traversal
// ============================================================================

/*
 * Use the `Element` traversal properties (`parentElement`, `children`,
 * `firstElementChild`, `nextElementSibling`) to walk between HTML tags. The
 * `Node` variants (`childNodes`, `parentNode`) also include invisible
 * whitespace text nodes and comments.
 */

const p1 = document.querySelector(".text");
const parentDiv = p1?.parentElement;

console.log(parentDiv?.id); // Output: container
console.log(parentDiv?.children.length); // Output: 3
console.log(parentDiv?.firstElementChild?.tagName); // Output: H1
console.log(parentDiv?.lastElementChild?.tagName); // Output: P
console.log(p1?.nextElementSibling?.tagName); // Output: P
console.log(p1?.previousElementSibling?.tagName); // Output: H1

// childNodes includes whitespace text nodes; children lists only elements.

// ============================================================================
// 4. Reading and writing content
// ============================================================================

/*
 * Three properties read or change what is inside an element:
 *
 * - `textContent`: raw text inside the element, including CSS-hidden text.
 * - `innerText`: visible rendered text as the user sees it (slower, checks layout).
 * - `innerHTML`: parses HTML tags and replaces child nodes (risky with user input).
 */

const titleElement = document.querySelector(".title");

titleElement.textContent = "Hello";
console.log(titleElement.textContent); // Output: Hello

titleElement.innerText = "Hello again";
console.log(titleElement.innerText); // Output: Hello again

titleElement.innerHTML = "Hello <em>World</em>";
console.log(titleElement.innerHTML); // Output: Hello <em>World</em>

// ---------------------------------------------------------
// 4.1 Cross-site scripting
// ---------------------------------------------------------
// Never pass untrusted user text to `innerHTML`. Even though `<script>` tags
// inserted that way do not run, attributes like `onerror="..."` can execute
// attacker code (XSS). Use `textContent` so text stays plain text.

const userInput = '<img src="x" onerror="alert(1)">';
// titleElement.innerHTML = userInput; // unsafe

titleElement.textContent = userInput; // safe: the markup is displayed as text
console.log(titleElement.textContent); // Output: <img src="x" onerror="alert(1)">

// ============================================================================
// 5. Classes and inline styles
// ============================================================================

/*
 * Use `classList` to add, remove, or toggle CSS classes without wiping out
 * existing ones. Use `.style` (with camelCase property names) only for dynamic
 * inline styles that cannot live in CSS.
 */

titleElement.classList.add("active");
titleElement.classList.remove("hidden");
titleElement.classList.toggle("dark-mode");
console.log(titleElement.classList.contains("active")); // Output: true

titleElement.style.color = "red";
titleElement.style.backgroundColor = "black";
titleElement.style.fontSize = "3rem";

// Inline styles override normal stylesheet rules. Prefer CSS classes so
// layout and visual rules stay in one place.

// ============================================================================
// 6. Attributes and datasets
// ============================================================================

/*
 * Use `getAttribute`, `setAttribute`, `removeAttribute`, and `hasAttribute` to
 * work with HTML attributes. Custom `data-*` attributes appear on `dataset`,
 * automatically converted from kebab-case (`data-user-id`) to camelCase (`userId`).
 */

const imgElement = document.createElement("img");

imgElement.setAttribute("src", "dog.jpg");
imgElement.setAttribute("alt", "A dog");
console.log(imgElement.getAttribute("src")); // Output: dog.jpg
imgElement.removeAttribute("alt");
console.log(imgElement.hasAttribute("alt")); // Output: false

const userDiv = document.createElement("div");
userDiv.setAttribute("data-user-id", "99");
userDiv.setAttribute("data-role", "admin");
console.log(userDiv.dataset.userId); // Output: 99
console.log(userDiv.dataset.role); // Output: admin

// The dataset representation is a live view of the data-* attributes.

// ============================================================================
// 7. Creating, inserting, and removing nodes
// ============================================================================

/*
 * `document.createElement()` creates a new element in memory only — it does
 * not appear on the page until you insert it. If you append an element that is
 * already on the page, the browser moves it instead of making a copy.
 */

// ---------------------------------------------------------
// 7.1 create and append
// ---------------------------------------------------------

const newButton = document.createElement("button");
newButton.textContent = "Click me";
newButton.classList.add("primary-btn");
document.body.appendChild(newButton);

// append accepts strings and multiple nodes; appendChild accepts one node.
document.body.append("Some text", document.createElement("br"));

// prepend inserts before the existing children.
document.body.prepend(newButton); // moves the button to the start

// ---------------------------------------------------------
// 7.2 insertBefore and insertAdjacentElement
// ---------------------------------------------------------

const list = document.createElement("ul");
const item1 = document.createElement("li");
item1.textContent = "Item 1";
const item3 = document.createElement("li");
item3.textContent = "Item 3";

list.append(item1, item3);
document.body.appendChild(list);

const item2 = document.createElement("li");
item2.textContent = "Item 2";
list.insertBefore(item2, item3); // insert item2 before item3

console.log([...list.children].map((li) => li.textContent));
// Output: [ 'Item 1', 'Item 2', 'Item 3' ]

// `insertAdjacentElement` accepts four positions: `beforebegin`, `afterbegin`,
// `beforeend`, and `afterend`. The HTML and text variants use the same names.
const ghost = document.createElement("div");
// container.insertAdjacentElement("afterbegin", ghost);

// ---------------------------------------------------------
// 7.3 Removing nodes
// ---------------------------------------------------------

const button = document.querySelector(".primary-btn");
if (button) {
    button.remove();
}

// A legacy alternative requires the parent:
// parentElement.removeChild(childElement);

// ============================================================================
// 8. Common errors and edge cases
// ============================================================================

/*
 * 1. querySelector returns null when nothing matches; guard before accessing
 *    properties.
 * 2. querySelectorAll returns a static NodeList; getElementsByClassName returns
 *    a live HTMLCollection.
 * 3. innerHTML executes event-handler attributes. Treat all untrusted input as
 *    text, or sanitize explicitly.
 * 4. textContent includes hidden text; innerText reflects rendered text and
 *    may force layout.
 * 5. Appending a node that already has a parent moves it. Clone it with
 *    cloneNode(true) when a copy is required.
 * 6. Property names in the style object use camelCase; `float` is
 *    `style.cssFloat`.
 * 7. DOM updates that read layout properties can force synchronous reflow.
 *    Batch reads and writes to avoid repeated reflow.
 * 8. Detached nodes still exist; they are removed from the tree but the
 *    JavaScript reference keeps them alive.
 */

// ============================================================================
// 9. References
// ============================================================================

/*
 * MDN: Introduction to the DOM
 * https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction
 *
 * MDN: Document.querySelector
 * https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelector
 *
 * MDN: Element.classList
 * https://developer.mozilla.org/en-US/docs/Web/API/Element/classList
 *
 * MDN: innerHTML
 * https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML
 *
 * MDN: Node
 * https://developer.mozilla.org/en-US/docs/Web/API/Node
 *
 * WHATWG DOM Standard
 * https://dom.spec.whatwg.org/
 */

// ============================================================================
// 10. Review questions
// ============================================================================

/*
 * 1. What does querySelector return when no element matches?
 * 2. Explain the difference between a static NodeList and a live HTMLCollection.
 * 3. When does assigning innerHTML execute code, and how is that avoided?
 * 4. What is the difference between textContent and innerText?
 * 5. What happens when a node that already has a parent is appended elsewhere?
 * 6. How does dataset map data-user-id to a JavaScript property?
 * 7. Name the four positions accepted by insertAdjacentElement.
 */
