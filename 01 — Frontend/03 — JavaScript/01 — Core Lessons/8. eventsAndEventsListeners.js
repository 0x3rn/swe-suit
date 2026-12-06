/**
 * ============================================================================
 * JAVASCRIPT MASTERCLASS: TOPIC 8 - EVENTS AND EVENT LISTENERS
 * ============================================================================
 * DOM Manipulation allows us to change the page, but EVENTS tell us WHEN to 
 * change it. Events are the bridge between user actions and JavaScript execution.
 * 
 * In this exhaustive guide, we will cover the anatomy of listeners, the Event 
 * Object, default behaviors, and the advanced mechanics that separate juniors 
 * from seniors: Event Bubbling, Event Capturing, and Event Delegation.
 * 
 * No external tutorials needed. Let's make the web interactive.
 */

// ============================================================================
// PART 1: THE ANATOMY OF AN EVENT LISTENER
// ============================================================================
/*
 * We attach listeners using the built-in method: addEventListener()
 * Syntax: element.addEventListener("eventType", callbackFunction);
 */

// Pretend HTML: <button id="my-btn">Click Me!</button>
let myButton = document.querySelector("#my-btn");

// ---------------------------------------------------------
// 1A. Anonymous Functions (Written inline)
// ---------------------------------------------------------
myButton.addEventListener("click", function() {
    console.log("Button was clicked! Opening the door...");
    // document.body.style.backgroundColor = "lightblue";
});

// ---------------------------------------------------------
// 1B. Named Functions (Written separately)
// ---------------------------------------------------------
function makeTextRed() {
    console.log("Making text red...");
}

// THE BEGINNER TRAP: 
// Notice we write makeTextRed, NOT makeTextRed() with parentheses!
// If you add (), the function runs INSTANTLY when the page loads, instead of 
// waiting for the click. We must pass the function itself, not its result.
myButton.addEventListener("mouseenter", makeTextRed);


// ============================================================================
// PART 2: THE EVENT OBJECT ('e' or 'event')
// ============================================================================
/*
 * Whenever an event fires, JS automatically creates a massive Object containing 
 * every detail about what just happened (mouse coordinates, keys pressed, etc.).
 * It passes this object into your function as the first argument.
 */

// Pretend HTML: <div class="box"></div>
let box = document.querySelector(".box");

box.addEventListener("click", function(e) {
    console.log(e); // Inspects the full MouseEvent object
    console.log(`Event Type: ${e.type}`); // Output: "click"
    console.log(`Mouse X Coordinate: ${e.clientX}`); // Where on screen?
    console.log(`Mouse Y Coordinate: ${e.clientY}`);
});


// ============================================================================
// PART 3: COMMON EVENT TYPES (Mouse, Keyboard, Inputs)
// ============================================================================

// ---------------------------------------------------------
// 3A. Keyboard Events (Attached to 'document' or input fields)
// ---------------------------------------------------------
// 'keydown' fires the moment the key goes down. 'keyup' fires when released.
document.addEventListener("keydown", (e) => {
    console.log(`You pressed: ${e.key}`); // e.g., "Escape", "Enter", "a"
    
    // Combining keys (e.g., Ctrl + C)
    if (e.ctrlKey && e.key === "c") {
        console.log("Copy command detected!");
    }
});

// ---------------------------------------------------------
// 3B. Input Events (For text boxes)
// ---------------------------------------------------------
// Pretend HTML: <input type="text" id="username">
let searchInput = document.querySelector("#username");

// 'input' fires EVERY TIME a single character is typed or deleted.
searchInput.addEventListener("input", (e) => {
    console.log("Current text:", e.target.value); 
});

// 'change' fires ONLY when the user clicks completely outside the input box.
searchInput.addEventListener("change", (e) => {
    console.log("Final locked-in text:", e.target.value);
});


// ============================================================================
// PART 4: e.preventDefault() (Stopping Default Behaviors)
// ============================================================================
/*
 * Many HTML elements have ancient, built-in behaviors from the 1990s.
 * - Clicking a link (<a>) navigates to a new page.
 * - Submitting a <form> refreshes the ENTIRE webpage.
 * In modern JS (like React), we want to stop these and handle data ourselves.
 */

// Pretend HTML: <form id="login-form">...</form>
let loginForm = document.querySelector("#login-form");

loginForm.addEventListener("submit", function(e) {
    // THIS IS CRUCIAL: Stops the page from refreshing!
    e.preventDefault(); 
    
    console.log("Form submission stopped! Sending data via JS instead...");
});


// ============================================================================
// PART 5: EVENT PROPAGATION (Bubbling and Capturing)
// ============================================================================
/*
 * ADVANCED CONCEPT: When you click an element, you aren't JUST clicking that element.
 * You are also clicking its parent, and its grandparent, all the way up to the <body>.
 * 
 * THE BUBBLING PHASE:
 * Events start at the deepest target element and "bubble up" through the ancestors.
 * e.g., Click a <button> inside a <div>? The Button click fires first, then the Div!
 */

// Pretend HTML: <div id="outer"><button id="inner">Click</button></div>
let outerDiv = document.querySelector("#outer");
let innerBtn = document.querySelector("#inner");

outerDiv.addEventListener("click", () => console.log("Outer Div Clicked!"));

innerBtn.addEventListener("click", (e) => {
    console.log("Inner Button Clicked!");
    
    // THE FIX: e.stopPropagation()
    // This stops the bubble from rising! The outerDiv will NEVER know a click happened.
    e.stopPropagation(); 
});
// If we click the button now, ONLY "Inner Button Clicked!" prints.


// ============================================================================
// PART 6: e.target vs e.currentTarget (A Massive Source of Bugs)
// ============================================================================
/*
 * Because of Bubbling, you need to know exactly WHAT you clicked.
 * 
 * - e.target: The EXACT element your mouse physically clicked.
 * - e.currentTarget: The element that the EventListener is ATTACHED to.
 */

outerDiv.addEventListener("click", function(e) {
    // If you click the button inside the div:
    console.log("You clicked on:", e.target);        // Output: <button>
    console.log("Listener is on:", e.currentTarget); // Output: <div>
});


// ============================================================================
// PART 7: EVENT DELEGATION (The Professional Pattern)
// ============================================================================
/*
 * What if you have a <ul> with 1000 <li> items?
 * Adding an EventListener to all 1000 items will consume massive memory and slow 
 * down your app. Also, if you add a NEW <li> later, it won't have a listener!
 * 
 * SOLUTION: EVENT DELEGATION
 * We put ONE listener on the parent (<ul>), and let the clicks "bubble up" to it.
 */

// Pretend HTML: <ul id="shopping-list"> <li>Apples</li> <li>Bananas</li> </ul>
let list = document.querySelector("#shopping-list");

// We attach the listener to the <ul>, not the <li>s!
list.addEventListener("click", function(e) {
    // We check if the exact thing we clicked (e.target) was an <li>
    // nodeName is always returned in ALL CAPS.
    if (e.target.nodeName === "LI") {
        console.log(`You crossed off: ${e.target.innerText}`);
        e.target.style.textDecoration = "line-through";
    }
});
// Now, even if we add 50 new <li> items later, they will instantly be clickable 
// because the parent <ul> is handling all the logic!


// ============================================================================
// PART 8: LISTENER OPTIONS & REMOVAL
// ============================================================================

// ---------------------------------------------------------
// 8A. The Options Object { once: true }
// ---------------------------------------------------------
// addEventListener takes an optional 3rd argument. 
// If we set 'once' to true, the listener destroys itself after firing exactly ONE time.
let promoBtn = document.querySelector("#promo-btn");
promoBtn.addEventListener("click", () => {
    console.log("10% Discount Applied!");
}, { once: true }); 

// ---------------------------------------------------------
// 8B. removeEventListener (Manual Cleanup)
// ---------------------------------------------------------
// You can only remove a listener if you used a NAMED function. Anonymous () => {} 
// functions cannot be targeted for removal because they have no name to reference.

let tracker = document.querySelector("#tracker");

function trackMouse(e) {
    console.log(e.clientX, e.clientY);
}

// Turn it on:
tracker.addEventListener("mousemove", trackMouse);

// Turn it off (Maybe triggered by another button):
tracker.removeEventListener("mousemove", trackMouse);


// ============================================================================
// PART 9: THE DOMContentLoaded EVENT (Timing is Everything)
// ============================================================================
/*
 * If you link your JS file in the <head> of your HTML, the JS runs BEFORE the 
 * browser has built the body. Your document.querySelector will return 'null' 
 * and your app will crash!
 * 
 * Fix 1: Put <script src="app.js"></script> at the very bottom of the <body>.
 * Fix 2: Use the 'defer' attribute: <script src="app.js" defer></script>
 * Fix 3: Wrap all your code in a DOMContentLoaded listener!
 */

document.addEventListener("DOMContentLoaded", () => {
    console.log("The HTML is fully parsed and built! Safe to select elements.");
    // All your selection and event listener code goes inside here!
});


/**
 * ============================================================================
 * SUMMARY OF TOPIC 8
 * ============================================================================
 * 1. SYNTAX: element.addEventListener("event", callback).
 * 2. NAMED VS ANONYMOUS: Don't use () when passing named functions!
 * 3. THE EVENT OBJECT (e): Contains .type, .key, .clientX, etc.
 * 4. PREVENT DEFAULT: e.preventDefault() stops page reloads on forms/links.
 * 5. BUBBLING: Events rise up the DOM tree. Stop them with e.stopPropagation().
 * 6. TARGETS: e.target (what you clicked) vs e.currentTarget (where the listener is).
 * 7. DELEGATION: Putting one listener on a parent to handle multiple children.
 * 8. REMOVAL: removeEventListener() requires a named function.
 * 
 * Your webpages are now fully alive and responsive to users!
 * Whenever you are ready, paste your notes for Topic 9: Error Handling.
 */