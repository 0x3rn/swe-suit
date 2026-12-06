/**
 * ============================================================================
 * ADVANCED JSON & DEEP CLONING (Companion to json.js)
 * ============================================================================
 * In json.js we covered JSON.stringify() and JSON.parse() basics.
 * Here we complete the official JSON reference: Replacers, Revivers, toJSON(),
 * Circular Reference errors, and modern structuredClone() for deep copying.
 */

// ============================================================================
// PART 1: THE REPLACER PARAMETER (Filtering or Transforming on Save)
// ============================================================================
// JSON.stringify(value, replacer, space)
// The 2nd argument lets you hide sensitive fields (like passwords) before sending!

const account = {
    username: "somto",
    email: "somto@example.com",
    passwordHash: "SUPER_SECRET_HASH",
    role: "admin"
};

// Option A: Replacer Function (return undefined to strip a key out!)
const safeJson = JSON.stringify(account, (key, value) => {
    if (key === "passwordHash") return undefined; // Removed completely!
    return value;
}, 2);
console.log("1A. Safe JSON (replacer function):\n" + safeJson);

// Option B: Allowlist Array (ONLY include these exact keys)
const publicJson = JSON.stringify(account, ["username", "role"]);
console.log("1B. Allowlist JSON:", publicJson);


// ============================================================================
// PART 2: THE REVIVER PARAMETER (Rebuilding Dates/Objects on Load)
// ============================================================================
// JSON turns Date objects into plain strings. A "reviver" function in
// JSON.parse(text, reviver) lets you convert them BACK into real Date objects!

const eventData = { title: "Launch Day", startsAt: new Date("2026-12-01T10:00:00Z") };
const serialized = JSON.stringify(eventData);
console.log("2A. Serialized Date (just a string):", serialized);

const revived = JSON.parse(serialized, (key, value) => {
    if (key === "startsAt") return new Date(value); // Back to a real Date!
    return value;
});
console.log("2B. Revived startsAt is a Date?", revived.startsAt instanceof Date); // true


// ============================================================================
// PART 3: CUSTOM toJSON() METHOD (Controlling How Your Class Serializes)
// ============================================================================
// If an object has a `toJSON()` method, JSON.stringify() automatically calls it!

class ApiUser {
    #secretToken;
    constructor(name, secretToken) {
        this.name = name;
        this.#secretToken = secretToken;
    }

    toJSON() {
        // Decide the exact shape exported to JSON
        return { name: this.name, hasToken: Boolean(this.#secretToken) };
    }
}

const apiUser = new ApiUser("Ada", "tok_live_123");
console.log("3. Custom toJSON():", JSON.stringify(apiUser));
// Output: {"name":"Ada","hasToken":true}


// ============================================================================
// PART 4: CIRCULAR REFERENCES & structuredClone() (THE MODERN DEEP COPY)
// ============================================================================
// TRAP: JSON.stringify() CRASHES if an object references itself (circular ref),
// and silently drops undefined, Dates (to strings), Maps, Sets, and RegExps!

const nodeA = { name: "A" };
nodeA.self = nodeA; // Circular reference!

try {
    JSON.stringify(nodeA);
} catch (err) {
    console.log("4A. JSON circular trap caught:", err.name); // TypeError
}

// THE MODERN FIX: structuredClone() (Built into JS/Browsers/Node!)
// Deeply clones nested objects, Dates, Maps, Sets, RegExps, AND circular refs!
// (Only limitation: cannot clone functions or DOM nodes.)
const original = {
    name: "Hero",
    joined: new Date("2026-01-01T00:00:00Z"),
    tags: new Set(["js", "web"]),
    nested: { hp: 100 }
};
const deepCopy = structuredClone(original);
deepCopy.nested.hp = 999;

console.log("4B. Original hp (safe!):", original.nested.hp); // 100
console.log("4C. Cloned Date still Date?", deepCopy.joined instanceof Date); // true
console.log("4D. Cloned Set still Set?", deepCopy.tags instanceof Set);     // true

const clonedCircular = structuredClone(nodeA);
console.log("4E. Circular clone works?", clonedCircular.self === clonedCircular); // true
