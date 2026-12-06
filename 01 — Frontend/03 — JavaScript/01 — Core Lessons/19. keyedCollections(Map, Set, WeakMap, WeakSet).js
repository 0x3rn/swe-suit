/**
 * ============================================================================
 * JAVASCRIPT MASTERCLASS: TOPIC 19 - KEYED COLLECTIONS
 * (Map, Set, WeakMap & WeakSet)
 * ============================================================================
 * Plain Objects `{}` and Arrays `[]` are great, but they weren't built for
 * every job:
 *   - Objects force keys to be Strings/Symbols and inherit prototype keys.
 *   - Arrays allow duplicates and take O(n) time to search with `.includes()`.
 *
 * JavaScript's Keyed Collections solve these cleanly:
 *   - Map:     A true key-value dictionary (ANY type can be a key, fast `.size`)
 *   - Set:     A collection of strictly UNIQUE values (O(1) lookup + math ops!)
 *   - WeakMap: Object-keyed Map that auto-cleans memory (zero memory leaks!)
 *   - WeakSet: Object-only Set that auto-cleans memory
 *
 * No external tutorials needed. Let's master Keyed Collections completely.
 */


// ============================================================================
// PART 1: Map (The Supercharged Dictionary)
// ============================================================================
/*
 * USE Map INSTEAD OF `{}` WHEN:
 * 1. Keys are NOT strings (e.g., Objects, Numbers, Functions).
 * 2. Keys come from untrusted user input (no prototype key collisions!).
 * 3. You frequently add/delete entries or need an instant `.size` count.
 */

const userRoles = new Map([
    ["alice", "admin"],
    ["bob", "editor"]
]);

// Core methods: set(), get(), has(), delete(), clear(), size
userRoles.set("charlie", "viewer");
console.log("1A. Map get('alice'):", userRoles.get("alice")); // "admin"
console.log("1B. Map has('bob'):", userRoles.has("bob"));     // true
console.log("1C. Map size:", userRoles.size);                 // 3

// Objects as keys! (Impossible with plain `{}` — `{}` turns keys into "[object Object]")
const domButton = { id: "save-btn" };
const clickCounts = new Map();
clickCounts.set(domButton, 5);
console.log("1D. Object key lookup:", clickCounts.get(domButton)); // 5

// Iterating over a Map (always preserves exact insertion order!)
for (const [user, role] of userRoles) {
    console.log(`  Map entry -> ${user}: ${role}`);
}

// Deleting an entry
userRoles.delete("bob");
console.log("1E. Size after delete:", userRoles.size); // 2

// ES2024: Map.groupBy() -> Like Object.groupBy(), but keys can be ANY type (even objects/booleans)!
const tasks = [
    { title: "Study Map", done: true },
    { title: "Build App", done: false },
    { title: "Write Tests", done: false }
];
const groupedByDone = Map.groupBy(tasks, (t) => t.done);
console.log("1F. Map.groupBy(false) count:", groupedByDone.get(false).length); // 2


// ============================================================================
// PART 2: Set (The Fast Unique Collection + ES2025 Set Math!)
// ============================================================================
/*
 * Think of a Set like a VIP guest list:
 * - No name can appear twice (duplicates are silently ignored).
 * - Checking `set.has(item)` is instant O(1), even with 100,000 items!
 */

const tags = new Set(["js", "react", "js", "node"]);
tags.add("css");
tags.add("js"); // Duplicate -> ignored!

console.log("2A. Set values:", [...tags]);          // ["js", "react", "node", "css"]
console.log("2B. Set has('react'):", tags.has("react")); // true
console.log("2C. Set size:", tags.size);            // 4
tags.delete("css");

// Instant Array deduplication one-liner:
const uniqueNums = [...new Set([1, 2, 2, 3, 3, 3, 4])];
console.log("2D. Deduplicated:", uniqueNums); // [1, 2, 3, 4]

// ---------------------------------------------------------
// 2E. MODERN ES2025 SET MATH METHODS (Huge Quality-of-Life Upgrade!)
// ---------------------------------------------------------
const frontendSkills = new Set(["HTML", "CSS", "JavaScript", "React"]);
const backendSkills  = new Set(["JavaScript", "Node.js", "PostgreSQL"]);

// union(): Everything from BOTH sets combined
console.log("Union:", [...frontendSkills.union(backendSkills)]);

// intersection(): ONLY items present in BOTH sets
console.log("Intersection:", [...frontendSkills.intersection(backendSkills)]); // ["JavaScript"]

// difference(): Items in A that are NOT in B
console.log("Difference (FE - BE):", [...frontendSkills.difference(backendSkills)]);

// symmetricDifference(): Items in A OR B, but NOT both
console.log("Symmetric Diff:", [...frontendSkills.symmetricDifference(backendSkills)]);

// Subset / Superset / Disjoint checks (Booleans)
const basics = new Set(["HTML", "CSS"]);
console.log("basics isSubsetOf frontend?", basics.isSubsetOf(frontendSkills));       // true
console.log("frontend isSupersetOf basics?", frontendSkills.isSupersetOf(basics));   // true
console.log("basics isDisjointFrom backend?", basics.isDisjointFrom(backendSkills)); // true


// ============================================================================
// PART 3: WeakMap (Memory-Safe Metadata & Caching)
// ============================================================================
/*
 * PROBLEM WITH NORMAL Map:
 * If you store `map.set(userObj, metadata)` and later delete `userObj` everywhere
 * else in your app, the normal Map STILL holds onto `userObj` forever -> MEMORY LEAK!
 *
 * SOLUTION: WeakMap!
 * - Keys MUST be Objects (or non-registered Symbols).
 * - References are WEAK: the moment no other variable references `userObj`,
 *   the Garbage Collector automatically deletes it AND its WeakMap entry!
 * - Because entries can vanish at any time, WeakMap is NOT iterable and has no `.size`.
 */

const privateMetadata = new WeakMap();

function attachMetadata(userObj) {
    privateMetadata.set(userObj, { lastSeen: Date.now(), loginCount: 1 });
}

let tempUser = { id: 42, name: "Temporary Visitor" };
attachMetadata(tempUser);
console.log("3A. WeakMap metadata:", privateMetadata.get(tempUser).loginCount); // 1

// When tempUser is discarded, its WeakMap entry is automatically eligible for GC!
tempUser = null;


// ============================================================================
// PART 4: WeakSet (Memory-Safe Object Tagging / Tracking)
// ============================================================================
/*
 * A WeakSet stores ONLY Objects (no primitives) with weak references.
 * Perfect for answering "Have I already processed/visited this object?" without
 * ever leaking memory (e.g., preventing infinite loops on circular objects!).
 */

const processedOrders = new WeakSet();

function processOrderOnce(order) {
    if (processedOrders.has(order)) {
        return "Already processed — skipping duplicate!";
    }
    processedOrders.add(order);
    return `Processed order #${order.id}`;
}

const order101 = { id: 101, total: 50 };
console.log("4A. First call:", processOrderOnce(order101));  // "Processed order #101"
console.log("4B. Second call:", processOrderOnce(order101)); // "Already processed..."


/**
 * ============================================================================
 * SUMMARY OF TOPIC 19
 * ============================================================================
 * 1. Map: Any key type, ordered, fast `.size`, `.set/.get/.has/.delete`, Map.groupBy().
 * 2. Set: Strictly unique values, O(1) `.has()`, plus ES2025 math methods
 *    (union, intersection, difference, symmetricDifference, isSubsetOf, isDisjointFrom).
 * 3. WeakMap: Object keys, garbage-collected automatically -> ideal for metadata/caches.
 * 4. WeakSet: Object values, garbage-collected automatically -> ideal for "already seen" flags.
 */
