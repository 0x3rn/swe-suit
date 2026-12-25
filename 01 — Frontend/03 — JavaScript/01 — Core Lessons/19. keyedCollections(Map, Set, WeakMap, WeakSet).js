/**
 * JAVASCRIPT LESSON 19: KEYED COLLECTIONS
 *
 * This lesson covers JavaScript's built-in keyed collections: `Map`, `Set`,
 * `WeakMap`, and `WeakSet`. You will learn when to pick them over plain
 * objects or arrays, and how the newer set math methods work.
 */

// ============================================================================
// 1. Map
// ============================================================================

/*
 * A `Map` stores key-value pairs where keys can be anything—strings, numbers,
 * functions, or objects. It remembers insertion order, gives you `.size`
 * instantly, and treats `NaN` as equal to `NaN` (`SameValueZero` equality,
 * where `+0` and `-0` also match).
 */

// ---------------------------------------------------------
// 1.1 Creation and basic operations
// ---------------------------------------------------------

const userRoles = new Map([
    ["alice", "admin"],
    ["bob", "editor"],
]);

userRoles.set("charlie", "viewer");
console.log(userRoles.get("alice")); // Output: admin
console.log(userRoles.has("bob")); // Output: true
console.log(userRoles.size); // Output: 3

// `set()` returns the map itself, so you can chain calls:
userRoles.set("dana", "viewer").set("erin", "viewer");

// `delete()` returns `true` if the key was found; `clear()` empties the map.
console.log(userRoles.delete("bob")); // Output: true
console.log(userRoles.delete("bob")); // Output: false

// ---------------------------------------------------------
// 1.2 Object keys
// ---------------------------------------------------------
// Plain objects convert every key to a string, turning two different objects
// into `"[object Object]"`. A `Map` compares object keys by reference identity.

const button = { id: "save" };
const clickCounts = new Map();
clickCounts.set(button, 5);

console.log(clickCounts.get(button)); // Output: 5
console.log(clickCounts.get({ id: "save" })); // Output: undefined (different object)

// ---------------------------------------------------------
// 1.3 Iteration
// ---------------------------------------------------------

for (const [user, role] of userRoles) {
    console.log(`${user}: ${role}`);
}
// Output:
// alice: admin
// charlie: viewer
// dana: viewer
// erin: viewer

// `entries()`, `keys()`, and `values()` return iterators. Note that `forEach`
// passes `(value, key, map)`—value comes first, just like `Array.forEach`.

// ---------------------------------------------------------
// 1.4 Conversion and grouping
// ---------------------------------------------------------

const roleEntries = [...userRoles];
const rebuilt = new Map(roleEntries);
console.log(rebuilt.size); // Output: 4

const tasks = [
    { title: "Study Map", done: true },
    { title: "Build app", done: false },
    { title: "Write tests", done: false },
];

const grouped = Map.groupBy(tasks, (task) => task.done);
console.log(grouped.get(false).length); // Output: 2

// `Map.groupBy()` (ES2024) keeps keys in their original types (like booleans
// or objects), whereas `Object.groupBy()` turns every key into a string.

// ============================================================================
// 2. Set
// ============================================================================

/*
 * A `Set` is a list of unique values that skips duplicates automatically. It
 * keeps insertion order, checks membership fast with `.has()`, and uses the
 * same `SameValueZero` comparison as `Map` (`NaN` matches `NaN`).
 */

const tags = new Set(["js", "react", "js", "node"]);
tags.add("css");
tags.add("js"); // duplicate, ignored

console.log([...tags]); // Output: [ 'js', 'react', 'node', 'css' ]
console.log(tags.has("react")); // Output: true
console.log(tags.size); // Output: 4

tags.delete("css");

// Removing duplicates from an array:
console.log([...new Set([1, 2, 2, 3, 3, 4])]); // Output: [ 1, 2, 3, 4 ]

// Objects are compared by reference, not contents—two separate `{ id: 1 }`
// literals count as two different items in a `Set`.
console.log(new Set([{ id: 1 }, { id: 1 }]).size); // Output: 2

// ============================================================================
// 3. Set algebra
// ============================================================================

/*
 * Modern JavaScript (ES2025) includes built-in methods to compare and combine
 * sets without changing the originals: `union`, `intersection`, `difference`,
 * `symmetricDifference`, `isSubsetOf`, `isSupersetOf`, and `isDisjointFrom`.
 */

const frontend = new Set(["HTML", "CSS", "JavaScript", "React"]);
const backend = new Set(["JavaScript", "Node.js", "PostgreSQL"]);

console.log([...frontend.union(backend)]);
// Output: [ 'HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'PostgreSQL' ]

console.log([...frontend.intersection(backend)]); // Output: [ 'JavaScript' ]

console.log([...frontend.difference(backend)]);
// Output: [ 'HTML', 'CSS', 'React' ]

console.log([...frontend.symmetricDifference(backend)]);
// Output: [ 'HTML', 'CSS', 'React', 'Node.js', 'PostgreSQL' ]

const basics = new Set(["HTML", "CSS"]);
console.log(basics.isSubsetOf(frontend)); // Output: true
console.log(frontend.isSupersetOf(basics)); // Output: true
console.log(basics.isDisjointFrom(backend)); // Output: true

// Check browser or Node version support if you target older runtimes.

// ============================================================================
// 4. WeakMap
// ============================================================================

/*
 * A `WeakMap` attaches extra data to an object without stopping JavaScript's
 * garbage collector from freeing that object once nothing else uses it. Keys
 * must be objects (or non-registered symbols), and you cannot loop over a
 * `WeakMap` or check `.size` because entries may vanish whenever memory clears.
 */

const metadata = new WeakMap();

function attachMetadata(user) {
    metadata.set(user, { lastSeen: Date.now(), loginCount: 1 });
}

let visitor = { id: 42 };
attachMetadata(visitor);
console.log(metadata.get(visitor).loginCount); // Output: 1

visitor = null; // the entry is now eligible for collection

// Only the keys are weak—values are held normally. `WeakMap` is ideal for
// private data, DOM-node metadata, and caches tied to an object's lifetime.

// ============================================================================
// 5. WeakSet
// ============================================================================

/*
 * A `WeakSet` tracks whether an object belongs to a group (such as "already
 * visited") without preventing garbage collection. It only has `add`, `has`,
 * and `delete`—no looping and no `.size`.
 */

const processed = new WeakSet();

function processOnce(order) {
    if (processed.has(order)) {
        return "already processed";
    }
    processed.add(order);
    return `processed order ${order.id}`;
}

const order = { id: 101 };
console.log(processOnce(order)); // Output: processed order 101
console.log(processOnce(order)); // Output: already processed

// ============================================================================
// 6. Choosing a collection
// ============================================================================

/*
 * - Plain object: fixed string/symbol keys, JSON serialization, or property descriptors.
 * - `Map`: dynamic or non-string keys, frequent adds/deletes, untrusted user keys, or instant `.size`.
 * - `Set`: removing duplicates and fast membership checks (`.has()`).
 * - `WeakMap` / `WeakSet`: hidden metadata tied to an object's lifetime.
 *
 * On large lists, `Set.has()` is much faster than `Array.includes()`, which
 * scans every item one by one. Still, measure real workloads before optimizing.
 */

// ============================================================================
// 7. Common errors and edge cases
// ============================================================================

/*
 * 1. Expecting `Map` to match two separate objects with identical properties; keys match by reference.
 * 2. Storing untrusted keys in a plain object, where names like `"constructor"` collide with prototypes.
 * 3. Looking for `.size` or looping methods on a `WeakMap`—they do not exist by design.
 * 4. Keeping another reference to a `WeakMap` key and wondering why it is not garbage-collected.
 * 5. Assuming garbage collection happens right when you set a variable to `null`; timing is up to the engine.
 * 6. Passing a string or number as a `WeakMap` key (throws a `TypeError`).
 * 7. Using ES2025 set methods without checking if your target runtime supports them.
 * 8. Adding or deleting items in a `Set` while looping over it in ways you did not expect.
 * 9. Mutating an object key in a `Map`: lookup still works by reference, though property-based logic may surprise you.
 */

// ============================================================================
// 8. References
// ============================================================================

/*
 * MDN: Map
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map
 *
 * MDN: Set
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set
 *
 * MDN: WeakMap
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakMap
 *
 * MDN: WeakSet
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakSet
 *
 * MDN: Keyed collections guide
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Keyed_collections
 *
 * ECMA-262: Keyed collections
 * https://tc39.es/ecma262/#sec-keyed-collections
 */

// ============================================================================
// 9. Review questions
// ============================================================================

/*
 * 1. How does Map compare keys, and why is that different from a plain object?
 * 2. When is Map preferable to an object, and when is an object preferable?
 * 3. Why does a Set of two identical object literals have size 2?
 * 4. What do the ES2025 set operations return, and do they mutate their
 *    operands?
 * 5. Which keys are allowed in a WeakMap, and why is it not iterable?
 * 6. Why is garbage collection timing not part of WeakMap behavior?
 * 7. What operation does a WeakSet support that a WeakMap does not need, or
 *    vice versa?
 * 8. Why can an object key in a Map be mutated without losing the entry?
 */
