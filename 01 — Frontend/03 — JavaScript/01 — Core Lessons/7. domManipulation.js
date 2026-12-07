/**
 * JAVASCRIPT LESSON 7: THE DOCUMENT OBJECT MODEL
 *
 * Scope: the document tree, element selection, traversal, content updates,
 * classes and styles, attributes, datasets, node creation, insertion, and
 * removal. Examples assume a document containing a #container element.
 */

// ============================================================================
// 1. The document object and the DOM tree
// ============================================================================

/*
 * The browser parses HTML into a tree of nodes. The document object is the
 * entry point to that tree. Element nodes, text nodes, and comment nodes are
 * all nodes; element nodes are the ones with tag names and attributes.
 */

// The document object exposes the page. Element and node properties are
// covered in the sections below.
console.log(document.title); // Output: the current document title

// ============================================================================
// 2. Selecting elements
// ============================================================================

/*
 * querySelector(selector) returns the first element matching a CSS selector in
 * document order. querySelectorAll(selector) returns a static NodeList of all
 * matches. Both accept any valid CSS selector group.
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
// A NodeList returned by querySelectorAll is static: it does not update when
// the document changes. It has forEach but not map or filter. Convert it to an
// array with Array.from or spread when array methods are required.
//
// getElementsByClassName and getElementsByTagName return HTMLCollection
// objects, which are live: they reflect later document changes.

const paragraphArray = Array.from(allParagraphs);
console.log(Array.isArray(paragraphArray)); // Output: true

const byId = document.getElementById("container");
const byClass = document.getElementsByClassName("text"); // live HTMLCollection
const byTag = document.getElementsByTagName("p"); // live HTMLCollection

// ---------------------------------------------------------
// 2.2 Scoped selection
// ---------------------------------------------------------
// querySelector and querySelectorAll exist on elements as well as document.
// Selecting from an element limits the search to its subtree.

const scopedParagraph = container?.querySelector(".text");
console.log(scopedParagraph?.textContent ?? "not found");

// ============================================================================
// 3. Traversal
// ============================================================================

/*
 * Element traversal uses element-only properties: parentElement, children,
 * firstElementChild, lastElementChild, nextElementSibling, and
 * previousElementSibling. The node variants (parentNode, childNodes) include
 * text and comment nodes.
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
 * textContent returns or sets the text of a node and its descendants, including
 * text hidden by CSS. innerText is layout-aware and reflects rendered text.
 * innerHTML parses and serializes HTML. Assigning innerHTML reparses the markup
 * and creates new nodes; event handler attributes in the markup can run.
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
// Never assign untrusted input to innerHTML. Script elements inserted with
// innerHTML are not executed by the parser, but event-handler attributes such
// as <img src=x onerror="..."> and javascript: URLs do execute. Use
// textContent or a sanitizer when the content is not trusted.

const userInput = '<img src="x" onerror="alert(1)">';
// titleElement.innerHTML = userInput; // unsafe

titleElement.textContent = userInput; // safe: the markup is displayed as text
console.log(titleElement.textContent); // Output: <img src="x" onerror="alert(1)">

// ============================================================================
// 5. Classes and inline styles
// ============================================================================

/*
 * The classList API adds, removes, and toggles classes without overwriting
 * existing ones. The style property edits the inline style attribute; property
 * names use camelCase.
 */

titleElement.classList.add("active");
titleElement.classList.remove("hidden");
titleElement.classList.toggle("dark-mode");
console.log(titleElement.classList.contains("active")); // Output: true

titleElement.style.color = "red";
titleElement.style.backgroundColor = "black";
titleElement.style.fontSize = "3rem";

// Inline styles have the highest specificity short of !important. Prefer
// classes so that styling remains in the stylesheet.

// ============================================================================
// 6. Attributes and datasets
// ============================================================================

/*
 * getAttribute, setAttribute, removeAttribute, and hasAttribute operate on the
 * attribute list. The dataset property exposes data-* attributes as a
 * DOMStringMap; names are converted from kebab-case to camelCase.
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
 * document.createElement builds an element in memory. It is not part of the
 * document until it is inserted. appendChild, append, prepend, insertBefore,
 * and insertAdjacentElement insert nodes; a node that already has a parent is
 * moved, not duplicated.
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

// insertAdjacentElement accepts four positions: beforebegin, afterbegin,
// beforeend, afterend. The same positions are accepted by insertAdjacentHTML
// and insertAdjacentText.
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
