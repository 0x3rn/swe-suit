/**
 * JAVASCRIPT LESSON 8: EVENTS AND EVENT LISTENERS
 *
 * Scope: registering and removing listeners, the Event object, common event
 * types, default actions, propagation phases, event delegation, and script
 * timing. Examples guard against missing elements so they can run in isolation.
 */

// ============================================================================
// 1. Registering listeners
// ============================================================================

/*
 * element.addEventListener(type, listener, options) registers a callback for
 * an event type. The same function reference may be registered once per type
 * and options combination; registering it twice does not add a second call.
 */

// Assume <button id="my-btn">Click</button>.
const myButton = document.querySelector("#my-btn");

myButton?.addEventListener("click", function () {
    console.log("Button clicked");
});

// ---------------------------------------------------------
// 1.1 Function reference versus function call
// ---------------------------------------------------------
// Pass the function itself. Adding parentheses calls the function immediately
// and passes its return value (usually undefined) as the listener.

function makeTextRed() {
    console.log("Handler executed");
}

myButton?.addEventListener("mouseenter", makeTextRed);

// ---------------------------------------------------------
// 1.2 Options
// ---------------------------------------------------------
// The third argument is a boolean (capture) or an options object:
// capture, once, passive, and signal.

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
// removeEventListener requires the same function reference, event type, and
// capture flag. A function stored in a variable can be removed even if it was
// defined inline.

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
 * The listener receives an Event object. Its properties describe the event and
 * the nodes involved. Event subclasses expose additional properties.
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
// input fires after every value change. change fires when the value is
// committed: for text inputs, on blur or Enter after a change; for checkboxes
// and selects, immediately.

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
 * Some events trigger a default action: links navigate, forms submit and
 * reload the page, checkboxes toggle. preventDefault() cancels the default
 * action when the event is cancelable. It does not stop propagation.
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
 * Event propagation has three phases: capture (from the root to the target),
 * target, and bubble (from the target back to the root). addEventListener
 * listens during bubbling by default; pass true or { capture: true } to listen
 * during capture.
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
 * Delegation attaches one listener to a common ancestor and uses the event
 * target to decide what was activated. It handles elements added later and
 * avoids one listener per child. Use closest() to find the matching ancestor
 * because the direct target may be a child of the intended element.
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
 * A classic script in <head> runs before the body is parsed, so element
 * queries return null. Solutions:
 * 1. Place the script at the end of <body>.
 * 2. Add `defer` to the script tag (executes after parsing, before
 *    DOMContentLoaded).
 * 3. Wrap initialization in a DOMContentLoaded listener.
 *
 * Module scripts are deferred by default.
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
