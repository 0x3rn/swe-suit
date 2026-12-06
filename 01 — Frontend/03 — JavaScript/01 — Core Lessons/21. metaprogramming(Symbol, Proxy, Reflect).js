/**
 * ============================================================================
 * JAVASCRIPT MASTERCLASS: TOPIC 21 - METAPROGRAMMING
 * (Symbol, Proxy & Reflect)
 * ============================================================================
 * "Metaprogramming" means writing code that inspects, intercepts, or customizes
 * how JavaScript ITSELF behaves! This is the magic behind Vue 3's reactivity,
 * MobX, Immer, ORMs, and testing mocks.
 *
 * JavaScript gives you THREE metaprogramming superpowers:
 *   1. Symbol:  Guaranteed-unique keys & hooks into JS's internal behaviors
 *   2. Proxy:   A security guard wrapped around an object that intercepts reads,
 *               writes, deletes, and function calls!
 *   3. Reflect: Clean built-in functions that forward default object operations
 *
 * No external tutorials needed. Let's master JavaScript Metaprogramming.
 */


// ============================================================================
// PART 1: SYMBOLS (Unique Keys & Well-Known Symbols)
// ============================================================================

// 1A. Every Symbol() call creates a GUARANTEED UNIQUE value (even with the same label!)
const id1 = Symbol("id");
const id2 = Symbol("id");
console.log("1A. Are two Symbols equal?", id1 === id2); // false!

// Use case: Attaching metadata to someone else's object without EVER clashing
// with their string keys (and Symbols are hidden from Object.keys & JSON.stringify!).
const user = { name: "Ada", [id1]: 9001 };
console.log("1B. Object.keys hides Symbol:", Object.keys(user)); // ["name"]
console.log("1C. Read Symbol directly:", user[id1]);             // 9001
console.log("1D. Inspect Symbols:", Object.getOwnPropertySymbols(user));

// 1B. Global Symbol Registry: Symbol.for(key) shares ONE symbol across files/realms
const sharedA = Symbol.for("app.session");
const sharedB = Symbol.for("app.session");
console.log("1E. Symbol.for() matches?", sharedA === sharedB); // true!
console.log("1F. Symbol.keyFor():", Symbol.keyFor(sharedA));   // "app.session"

// ---------------------------------------------------------
// 1C. WELL-KNOWN SYMBOLS (Hooking into JS Engine Internals!)
// ---------------------------------------------------------
// JavaScript checks special built-in Symbols to decide how objects convert to
// numbers/strings, how `Object.prototype.toString` labels them, and how `for...of` works!

const money = {
    amount: 50,
    currency: "USD",

    // Controls how JS converts this object to a Number or String!
    [Symbol.toPrimitive](hint) {
        if (hint === "number") return this.amount;
        return `${this.currency} ${this.amount}`;
    },

    // Customizes Object.prototype.toString.call(money) -> "[object Money]"
    get [Symbol.toStringTag]() {
        return "Money";
    }
};

console.log("1G. Number hint (+money):", +money);                         // 50
console.log("1H. String hint (`${money}`):", `Total: ${money}`);          // "Total: USD 50"
console.log("1I. toStringTag:", Object.prototype.toString.call(money));   // "[object Money]"

// Symbol.hasInstance lets you customize what `x instanceof MyClass` returns:
class EvenNumber {
    static [Symbol.hasInstance](value) {
        return typeof value === "number" && value % 2 === 0;
    }
}
console.log("1J. 4 instanceof EvenNumber:", 4 instanceof EvenNumber); // true!
console.log("1K. 5 instanceof EvenNumber:", 5 instanceof EvenNumber); // false!


// ============================================================================
// PART 2: PROXY (The Security Guard Around Any Object)
// ============================================================================
/*
 * Syntax: `new Proxy(targetObject, handlerWithTraps)`
 * Every time code reads (`obj.x`), writes (`obj.x = 1`), checks (`"x" in obj`),
 * deletes (`delete obj.x`), or calls (`fn()`), the Proxy's TRAP runs first!
 */

// ---------------------------------------------------------
// 2A. Real-World Example #1: Runtime Validation Proxy
// ---------------------------------------------------------
const rawProfile = { username: "somto", age: 25 };

const validatedProfile = new Proxy(rawProfile, {
    get(target, prop, receiver) {
        // Provide a friendly fallback if someone reads a missing property!
        if (!(prop in target)) {
            return `[Missing property: ${String(prop)}]`;
        }
        return Reflect.get(target, prop, receiver);
    },

    set(target, prop, value, receiver) {
        if (prop === "age") {
            if (typeof value !== "number" || value < 0 || value > 150) {
                throw new RangeError("Age must be a number between 0 and 150!");
            }
        }
        return Reflect.set(target, prop, value, receiver);
    }
});

validatedProfile.age = 26; // Valid!
console.log("2A. Valid write:", validatedProfile.age);       // 26
console.log("2B. Missing key:", validatedProfile.nickname);  // "[Missing property: nickname]"

try {
    validatedProfile.age = -5; // Blocked by our Proxy trap!
} catch (err) {
    console.log("2C. Proxy blocked bad write:", err.message);
}

// ---------------------------------------------------------
// 2B. Real-World Example #2: Mini Reactivity System (How Vue 3 Works!)
// ---------------------------------------------------------
function makeReactive(obj, onChange) {
    return new Proxy(obj, {
        set(target, prop, value, receiver) {
            const oldValue = target[prop];
            const ok = Reflect.set(target, prop, value, receiver);
            if (oldValue !== value) {
                onChange(prop, oldValue, value);
            }
            return ok;
        }
    });
}

const state = makeReactive({ count: 0 }, (key, from, to) => {
    console.log(`2D. Reactive UI update -> ${String(key)} changed: ${from} -> ${to}`);
});
state.count = 1;
state.count = 2;

// ---------------------------------------------------------
// 2C. Revocable Proxy (Kill-Switch Access!)
// ---------------------------------------------------------
// Hand temporary access to an untrusted plugin, then revoke it!
const { proxy: tempAccess, revoke } = Proxy.revocable({ apiKey: "abc123" }, {});
console.log("2E. Before revoke:", tempAccess.apiKey); // "abc123"
revoke(); // Instantly kills access forever!
try {
    console.log(tempAccess.apiKey);
} catch (err) {
    console.log("2F. After revoke:", err.name); // TypeError
}


// ============================================================================
// PART 3: REFLECT (Clean Functional Default Operations)
// ============================================================================
/*
 * Every Proxy trap has an EXACT matching method on `Reflect`:
 *   Reflect.get(target, prop, receiver)
 *   Reflect.set(target, prop, value, receiver) -> returns true/false instead of throwing!
 *   Reflect.has(target, prop)                  -> functional version of `prop in target`
 *   Reflect.deleteProperty(target, prop)       -> functional version of `delete target[prop]`
 *   Reflect.ownKeys(target)                    -> returns ALL own keys (Strings + Symbols!)
 *   Reflect.construct(Target, args)            -> functional version of `new Target(...args)`
 *
 * WHY ALWAYS USE `Reflect` INSIDE `Proxy`?
 * Passing `receiver` to `Reflect.get`/`Reflect.set` keeps `this` pointing to
 * the Proxy when getters/setters run on inherited objects!
 */

const sample = { a: 1, [Symbol("secret")]: 2 };
console.log("3A. Reflect.has(sample, 'a'):", Reflect.has(sample, "a")); // true
console.log("3B. Reflect.ownKeys (Strings + Symbols):", Reflect.ownKeys(sample));


/**
 * ============================================================================
 * SUMMARY OF TOPIC 21
 * ============================================================================
 * 1. SYMBOL: Unique collision-free keys; Symbol.for() shares globally; Well-Known
 *    Symbols (Symbol.iterator, Symbol.toPrimitive, Symbol.toStringTag, Symbol.hasInstance)
 *    customize core JS behaviors.
 * 2. PROXY: Wraps an object to intercept get, set, has, deleteProperty, apply, construct.
 *    Powers runtime validation, reactivity (Vue), logging, and revocable access.
 * 3. REFLECT: Functional mirror of all Proxy traps; always pair Reflect with Proxy.
 */
