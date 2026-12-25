/**
 * JAVASCRIPT LESSON 8: EVENTS AND EVENT LISTENERS
 *
 * This lesson teaches how web pages respond to clicks, typing, form submits,
 * and other user actions. You will learn how to attach and remove listeners,
 * stop default browser actions, and handle dynamic lists with event delegation.
 */

// ============================================================================
// 1. Registering listeners
// ============================================================================

/*
 * `addEventListener(type, listener, options)` tells the browser to run a
 * function whenever an event happens on an element. Adding the exact same
 * function with the same options twice does not make it run twice.
 */

// Assume <button id="my-btn">Click</button>.
const myButton = document.querySelector("#my-btn");

myButton?.addEventListener("click", function () {
    console.log("Button clicked");
});

// ---------------------------------------------------------
// 1.1 Function reference versus function call
// ---------------------------------------------------------
// Pass the function name without parentheses. Adding `()` runs it right away
// and hands its return value (usually `undefined`) to `addEventListener`.

function makeTextRed() {
    console.log("Handler executed");
}

myButton?.addEventListener("mouseenter", makeTextRed);

// ---------------------------------------------------------
// 1.2 Options
// ---------------------------------------------------------
// The optional third argument controls how the listener behaves:
// `capture` (run on the way down), `once` (auto-remove after one run),
// `passive` (never calls preventDefault), and `signal` (AbortController cleanup).

myButton?.addEventListener(
    "click",
    () => console.log("Runs once"),
    { once: true }
);

// passive: true promises that the listener will not call preventDefault(),
// which allows the browser to scroll without waiting for the handler.

document.addEventListener(
    "touchmove",
    () => {},
    { passive: true }
);

// ---------------------------------------------------------
// 1.3 Removing listeners
// ---------------------------------------------------------
// `removeEventListener` only works if you pass the exact same function
// reference, event name, and capture setting used when adding it.

function trackMouse(event) {
    console.log(event.clientX, event.clientY);
}

const tracker = document.querySelector("#tracker");
tracker?.addEventListener("mousemove", trackMouse);
tracker?.removeEventListener("mousemove", trackMouse);

// ============================================================================
// 2. The Event object
// ============================================================================

/*
 * Whenever an event fires, the browser passes an `Event` object to your
 * listener. It tells you what happened, which element triggered it, and where
 * the mouse or keys were.
 */

const box = document.querySelector(".box");

box?.addEventListener("click", function (event) {
    console.log(event.type); // Output: click
    console.log(event.target); // the element that dispatched the event
    console.log(event.currentTarget); // the element the listener is attached to
    console.log(event.clientX, event.clientY); // viewport coordinates
    console.log(event.timeStamp); // time of occurrence
});

// ============================================================================
// 3. Common event types
// ============================================================================

/*
 * Mouse events: click, dblclick, pointerdown, pointerup, pointermove.
 * Keyboard events: keydown, keyup (keypress is deprecated).
 * Form events: input, change, submit, reset.
 * Document and viewport events: DOMContentLoaded, load, resize, scroll.
 */

// ---------------------------------------------------------
// 3.1 Keyboard
// ---------------------------------------------------------

document.addEventListener("keydown", (event) => {
    console.log(event.key); // "Escape", "Enter", "a"
    if (event.ctrlKey && event.key === "c") {
        console.log("Copy shortcut");
    }
});

// ---------------------------------------------------------
// 3.2 Input and change
// ---------------------------------------------------------
// `input` fires on every keystroke or edit. `change` waits until the user
// finishes editing (leaving a text box or hitting Enter), though checkboxes
// and dropdowns fire `change` right away.

const searchInput = document.querySelector("#username");

searchInput?.addEventListener("input", (event) => {
    console.log("Current value:", event.target.value);
});

searchInput?.addEventListener("change", (event) => {
    console.log("Committed value:", event.target.value);
});

// ============================================================================
// 4. Default actions
// ============================================================================

/*
 * Some HTML elements have built-in behaviors: links navigate, and forms reload
 * the page when submitted. Call `event.preventDefault()` to cancel that
 * built-in action without stopping the event from reaching parent listeners.
 */

const loginForm = document.querySelector("#login-form");

loginForm?.addEventListener("submit", function (event) {
    event.preventDefault();
    console.log("Submission handled in script");
});

// defaultPrevented reports whether preventDefault() has been called.

// ============================================================================
// 5. Propagation
// ============================================================================

/*
 * Events travel through the DOM tree in three steps:
 *
 * 1. Capture — down from the root (`document`) to the clicked element.
 * 2. Target — on the clicked element itself.
 * 3. Bubble — back up from the element to the root (the default for listeners).
 *
 * Pass `true` or `{ capture: true }` to listen during step 1 instead.
 */

const outer = document.querySelector("#outer");
const inner = document.querySelector("#inner");

outer?.addEventListener("click", () => console.log("Outer bubble"));
outer?.addEventListener("click", () => console.log("Outer capture"), true);

inner?.addEventListener("click", (event) => {
    console.log("Inner");
    event.stopPropagation(); // prevents listeners on ancestors from running
});

// stopImmediatePropagation also prevents remaining listeners on the same node.

// The order for a click on the inner element is:
// Outer capture, Inner, Outer bubble.

// ============================================================================
// 6. Event delegation
// ============================================================================

/*
 * Instead of attaching a listener to every list item, event delegation puts
 * one listener on the parent and checks `event.target.closest("li")`. That
 * uses less memory and automatically works for items added later.
 */

const list = document.querySelector("#shopping-list");

list?.addEventListener("click", (event) => {
    const item = event.target.closest("li");
    if (!item) return;
    item.style.textDecoration = item.style.textDecoration === "line-through" ? "" : "line-through";
});

// For elements that are not elements (text nodes), event.target may be a Node;
// closest exists on Element. Guard with instanceof Element when required.

// ============================================================================
// 7. Script timing and lifecycle
// ============================================================================

/*
 * A classic `<script>` inside `<head>` runs before the HTML body exists, so
 * element queries return `null`. Fix this in one of three ways:
 * 1. Put the `<script>` right before `</body>`.
 * 2. Add `defer` so it runs after HTML parsing, before `DOMContentLoaded`.
 * 3. Wait for the `DOMContentLoaded` event.
 *
 * `<script type="module">` is deferred automatically.
 */

document.addEventListener("DOMContentLoaded", () => {
    console.log("DOM parsed and ready");
});

window.addEventListener("load", () => {
    console.log("All resources loaded");
});

// ============================================================================
// 8. Common errors and edge cases
// ============================================================================

/*
 * 1. Passing myHandler() instead of myHandler calls the handler immediately.
 * 2. removeEventListener must receive the same reference and capture flag.
 * 3. stopPropagation does not cancel default actions; use preventDefault.
 * 4. Forgetting preventDefault on a submit handler reloads the page.
 * 5. Delegation must account for child targets; use closest().
 * 6. Document-level key listeners intercept keys in inputs; check the target.
 * 7. Listeners on removed nodes remain reachable through their references;
 *    remove or use AbortController signals for cleanup.
 * 8. A passive listener must not call preventDefault; the browser ignores it.
 * 9. Event handlers are not garbage collected while their target is reachable.
 */

// ============================================================================
// 9. References
// ============================================================================

/*
 * MDN: Introduction to events
 * https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Events
 *
 * MDN: EventTarget.addEventListener
 * https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener
 *
 * MDN: Event
 * https://developer.mozilla.org/en-US/docs/Web/API/Event
 *
 * MDN: Event reference
 * https://developer.mozilla.org/en-US/docs/Web/Events
 *
 * WHATWG DOM Standard: Events
 * https://dom.spec.whatwg.org/#events
 */

// ============================================================================
// 10. Review questions
// ============================================================================

/*
 * 1. What happens when a click listener is registered twice with the same
 *    function and options?
 * 2. Why does passing myHandler() to addEventListener execute immediately?
 * 3. What is the difference between e.target and e.currentTarget?
 * 4. List the three propagation phases and the listener option that selects
 *    capture.
 * 5. What is the difference between preventDefault and stopPropagation?
 * 6. Why does event delegation use closest() rather than checking only
 *    e.target?
 * 7. How do defer and DOMContentLoaded differ in timing?
 */
