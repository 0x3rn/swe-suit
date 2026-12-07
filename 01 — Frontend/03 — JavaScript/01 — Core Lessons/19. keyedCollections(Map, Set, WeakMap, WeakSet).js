/**
 * JAVASCRIPT LESSON 19: KEYED COLLECTIONS
 *
 * Scope: Map, Set, the ES2025 Set methods, WeakMap, WeakSet, and the choice
 * between collections and plain objects. Equality and iteration order follow
 * the ECMAScript specification.
 */

// ============================================================================
// 1. Map
// ============================================================================

/*
 * A Map is a key-value collection. Keys may be any value and are compared with
 * the SameValueZero algorithm: object keys by identity, primitive keys by
 * value, NaN equal to NaN, and +0 equal to -0. Entries iterate in insertion
 * order, and size is available in constant time.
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

// set returns the map, so calls can be chained.
userRoles.set("dana", "viewer").set("erin", "viewer");

// delete returns true when the key existed; clear removes every entry.
console.log(userRoles.delete("bob")); // Output: true
console.log(userRoles.delete("bob")); // Output: false

// ---------------------------------------------------------
// 1.2 Object keys
// ---------------------------------------------------------
// A plain object coerces a key to a string, so two different objects become the
// same "[object Object]" key. A Map keeps the identity of each key object.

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

// entries(), keys(), values() return iterators. forEach receives (value, key,
// map) and preserves insertion order.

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

// Map.groupBy (ES2024) accepts keys of any type, unlike Object.groupBy, which
// coerces keys to strings.

// ============================================================================
// 2. Set
// ============================================================================

/*
 * A Set stores unique values, compared with SameValueZero. Values iterate in
 * insertion order. add, has, delete, and clear operate in average constant
 * time. A Set is iterable and has size.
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

// A Set of objects deduplicates by identity, not by content. Two objects with the
// same properties are distinct values.
console.log(new Set([{ id: 1 }, { id: 1 }]).size); // Output: 2

// ============================================================================
// 3. Set algebra
// ============================================================================

/*
 * ES2025 adds set operations: union, intersection, difference,
 * symmetricDifference, isSubsetOf, isSupersetOf, and isDisjointFrom. Each
 * returns a new Set or a Boolean and leaves the operands unchanged.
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

// Check runtime support before using these methods in older engines.

// ============================================================================
// 4. WeakMap
// ============================================================================

/*
 * A WeakMap holds weak references to its keys. When a key object is otherwise
 * unreachable, the entry becomes eligible for collection; the implementation
 * decides when it is removed. Keys must be objects or non-registered symbols.
 * A WeakMap is not iterable and has no size or clear method.
 */

const metadata = new WeakMap();

function attachMetadata(user) {
    metadata.set(user, { lastSeen: Date.now(), loginCount: 1 });
}

let visitor = { id: 42 };
attachMetadata(visitor);
console.log(metadata.get(visitor).loginCount); // Output: 1

visitor = null; // the entry is now eligible for collection

// WeakMap values are strong references: keeping a value alive keeps what it
// references alive. Use WeakMap for private data, caches keyed by object, and
// metadata that must not extend the lifetime of its keys.

// ============================================================================
// 5. WeakSet
// ============================================================================

/*
 * A WeakSet holds weak references to object or non-registered symbol values.
 * It supports add, has, and delete only; it is not iterable and has no size.
 * It is useful for marking objects as processed without retaining them.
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
 * Plain object: fixed string or symbol keys, JSON interop, property descriptors.
 * Map: keys of any type, frequent insertion and deletion, reliable size,
 * deterministic insertion order, untrusted key names.
 * Set: uniqueness and membership checks.
 * WeakMap/WeakSet: object-lifetime-bound metadata; non-enumerable.
 *
 * Array.includes is linear. Set.has is average constant time for large
 * collections. Do not choose a collection only for a micro-benchmark; profile
 * the actual workload.
 */

// ============================================================================
// 7. Common errors and edge cases
// ============================================================================

/*
 * 1. Expecting Map to find an object key by structural equality; keys use
 *    identity.
 * 2. Using a plain object for untrusted keys; inherited prototype keys such as
 *    "constructor" can collide. Use a Map or Object.create(null).
 * 3. Expecting WeakMap to expose size or entries; it intentionally does not.
 * 4. Holding references to WeakMap keys elsewhere and expecting collection.
 * 5. Assuming garbage collection timing; it is not deterministic.
 * 6. Using a primitive as a WeakMap key; it throws TypeError.
 * 7. Calling set algebra methods on engines that do not support them.
 * 8. Mutating a Set while iterating it; changes may affect the current
 *    iteration.
 * 9. Using an object as a Map key and later mutating its properties; identity
 *    does not change, so lookup still works, but content-based logic may not.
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
