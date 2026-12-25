/**
 * JAVASCRIPT LESSON 21: METAPROGRAMMING
 *
 * This lesson covers JavaScript's metaprogramming tools—ways to customize
 * how objects behave: unique `Symbol` keys, `Proxy` wrappers that intercept
 * reads and writes, and `Reflect` helpers for forwarding object operations.
 */

// ============================================================================
// 1. Symbols
// ============================================================================

/*
 * Every call to `Symbol("label")` creates a guaranteed-unique primitive key,
 * even if two symbols share the same label. Symbol keys never collide with
 * normal string keys, and they are skipped by `Object.keys()` and
 * `JSON.stringify()`. Inspect them with `Object.getOwnPropertySymbols()` or
 * `Reflect.ownKeys()`.
 */

const firstId = Symbol("id");
const secondId = Symbol("id");
console.log(firstId === secondId); // Output: false

const user = { name: "Ada", [firstId]: 9001 };
console.log(Object.keys(user)); // Output: [ 'name' ]
console.log(user[firstId]); // Output: 9001
console.log(Object.getOwnPropertySymbols(user)); // Output: [ Symbol(id) ]
console.log(JSON.stringify(user)); // Output: {"name":"Ada"}

// ---------------------------------------------------------
// 1.1 The global symbol registry
// ---------------------------------------------------------
// `Symbol.for(key)` looks up (or creates) a shared symbol in a global registry
// across realms. `Symbol.keyFor(sym)` reads back its key, or returns
// `undefined` for ordinary symbols created with `Symbol()`.

const sharedA = Symbol.for("app.session");
const sharedB = Symbol.for("app.session");
console.log(sharedA === sharedB); // Output: true
console.log(Symbol.keyFor(sharedA)); // Output: app.session
console.log(Symbol.keyFor(firstId)); // Output: undefined

// ============================================================================
// 2. Well-known symbols
// ============================================================================

/*
 * JavaScript reserves special built-in symbols so your objects can hook into
 * language features: `Symbol.iterator` (`for...of`), `Symbol.asyncIterator`
 * (`for await...of`), `Symbol.toPrimitive` (type conversion),
 * `Symbol.toStringTag` (`Object.prototype.toString`), and `Symbol.hasInstance`
 * (`instanceof`).
 */

// ---------------------------------------------------------
// 2.1 Symbol.toPrimitive and Symbol.toStringTag
// ---------------------------------------------------------

const money = {
    amount: 50,
    currency: "USD",

    [Symbol.toPrimitive](hint) {
        if (hint === "number") return this.amount;
        return `${this.currency} ${this.amount}`;
    },

    get [Symbol.toStringTag]() {
        return "Money";
    },
};

console.log(+money); // Output: 50
console.log(`Total: ${money}`); // Output: Total: USD 50
console.log(Object.prototype.toString.call(money)); // Output: [object Money]

// `hint` is `"number"`, `"string"`, or `"default"` (used by `+` and `==`).

// ---------------------------------------------------------
// 2.2 Symbol.hasInstance
// ---------------------------------------------------------
// `a instanceof B` calls `B[Symbol.hasInstance](a)` if it exists.

class EvenNumber {
    static [Symbol.hasInstance](value) {
        return typeof value === "number" && value % 2 === 0;
    }
}

console.log(4 instanceof EvenNumber); // Output: true
console.log(5 instanceof EvenNumber); // Output: false

// Customizing `Symbol.hasInstance` changes how `instanceof` behaves for every
// value tested against that class, so only use it when the rule is clear.

// ============================================================================
// 3. Proxy
// ============================================================================

/*
 * A `Proxy` wraps an object so you can intercept operations on it—like reading,
 * writing, or deleting properties—using handler functions called traps.
 *
 * Traps still have to respect basic safety rules (called invariants): for
 * example, a `get` trap cannot lie about a non-writable, non-configurable
 * property, and a `deleteProperty` trap cannot claim it deleted one.
 */

// ---------------------------------------------------------
// 3.1 Validation and defaults
// ---------------------------------------------------------

const profile = { username: "ada", age: 25 };

const validated = new Proxy(profile, {
    get(target, property, receiver) {
        if (!(property in target)) {
            return `[missing: ${String(property)}]`;
        }
        return Reflect.get(target, property, receiver);
    },
    set(target, property, value, receiver) {
        if (property === "age" && (!Number.isInteger(value) || value < 0 || value > 150)) {
            throw new RangeError("age must be an integer between 0 and 150");
        }
        return Reflect.set(target, property, value, receiver);
    },
});

validated.age = 26;
console.log(validated.age); // Output: 26
console.log(validated.nickname); // Output: [missing: nickname]

try {
    validated.age = -1;
} catch (error) {
    console.log(error.message); // Output: age must be an integer between 0 and 150
}

// ---------------------------------------------------------
// 3.2 Reactivity
// ---------------------------------------------------------
// A `set` trap can fire a callback whenever a property changes. UI frameworks
// use a fuller version of this idea to re-render when state updates.

function reactive(target, onChange) {
    return new Proxy(target, {
        set(object, property, value, receiver) {
            const oldValue = object[property];
            const ok = Reflect.set(object, property, value, receiver);
            if (ok && oldValue !== value) {
                onChange(property, oldValue, value);
            }
            return ok;
        },
    });
}

const state = reactive({ count: 0 }, (key, from, to) => {
    console.log(`${String(key)}: ${from} -> ${to}`);
});

state.count = 1;
state.count = 2;
// Output:
// count: 0 -> 1
// count: 1 -> 2

// ---------------------------------------------------------
// 3.3 Revocable proxies
// ---------------------------------------------------------
// `Proxy.revocable()` creates a proxy with an off switch (`revoke()`). Once
// revoked, every read or write through that proxy throws a `TypeError`.

const { proxy, revoke } = Proxy.revocable({ apiKey: "abc123" }, {});
console.log(proxy.apiKey); // Output: abc123
revoke();

try {
    console.log(proxy.apiKey);
} catch (error) {
    console.log(error.name); // Output: TypeError
}

// ============================================================================
// 4. Reflect
// ============================================================================

/*
 * `Reflect` mirrors JavaScript's built-in object operations (`get`, `set`,
 * `has`, `deleteProperty`, `ownKeys`, `apply`, `construct`, and more) as plain
 * functions. Unlike operators or `Object.defineProperty()`, methods like
 * `Reflect.set()` return `true`/`false` instead of throwing on failure.
 */

const sample = { a: 1, [Symbol("secret")]: 2 };

console.log(Reflect.has(sample, "a")); // Output: true
console.log(Reflect.ownKeys(sample)); // Output: [ 'a', Symbol(secret) ]

console.log(Reflect.get(sample, "a")); // Output: 1
console.log(Reflect.set(sample, "b", 2)); // Output: true

// The `receiver` argument sets `this` when running a getter or setter. Passing
// `receiver` through inside a Proxy trap ensures `this` stays the proxy.

// ============================================================================
// 5. Performance and invariants
// ============================================================================

/*
 * Accessing properties through a `Proxy` is slower than touching a plain
 * object directly, so avoid wrapping data inside tight loops or huge arrays.
 * Inside traps, delegate the default work to `Reflect` so `this` (`receiver`)
 * and safety rules (invariants) behave properly—breaking an invariant throws a
 * `TypeError`.
 */

// ============================================================================
// 6. Common errors and edge cases
// ============================================================================

/*
 * 1. Expecting `JSON.stringify()` to include symbol-keyed properties; it skips them.
 * 2. Calling `Symbol()` when you want a shared key across modules; use `Symbol.for()`.
 * 3. Using `Object.keys()` to find symbols; use `Reflect.ownKeys()` or `Object.getOwnPropertySymbols()`.
 * 4. Returning the wrong type from a Proxy trap or breaking an invariant (`TypeError`).
 * 5. Spreading a proxy (`{ ...proxy }`), which creates a plain object copy without the traps.
 * 6. Trying to use a proxy after calling `revoke()`; every operation throws.
 * 7. Wrapping hot-path objects in a `Proxy` without measuring the slowdown.
 * 8. Forgetting to pass `receiver` to `Reflect.get()` / `Reflect.set()` inside a trap.
 * 9. Overriding `Symbol.hasInstance` casually and surprising callers using `instanceof`.
 */

// ============================================================================
// 7. References
// ============================================================================

/*
 * MDN: Symbol
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol
 *
 * MDN: Well-known symbols
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol#well-known_symbols
 *
 * MDN: Proxy
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy
 *
 * MDN: Proxy.revocable
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy/revocable
 *
 * MDN: Reflect
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Reflect
 *
 * ECMA-262: Proxy and Reflect
 * https://tc39.es/ecma262/#sec-proxy-objects
 */

// ============================================================================
// 8. Review questions
// ============================================================================

/*
 * 1. Why are two symbols created with the same description not equal, and when
 *    is Symbol.for appropriate?
 * 2. Why does Object.keys not list symbol-keyed properties, and which APIs do?
 * 3. What does Symbol.toPrimitive receive, and how do the hints differ?
 * 4. Which internal operations can a Proxy trap intercept?
 * 5. What is a proxy invariant? Give one operation that must respect it.
 * 6. What does the receiver argument do in Reflect.get and Reflect.set?
 * 7. What happens to a proxy after it is revoked?
 * 8. Why can a proxy reduce performance, and when should it be avoided?
 */
