/**
 * JAVASCRIPT LESSON 21: METAPROGRAMMING
 *
 * Scope: Symbols and the global symbol registry, well-known symbols, Proxy
 * handlers and invariants, revocable proxies, and Reflect as the functional
 * form of the object internal methods.
 */

// ============================================================================
// 1. Symbols
// ============================================================================

/*
 * A symbol is a primitive value that is unique for each call to Symbol(). It is
 * usable as a property key, is skipped by Object.keys and JSON.stringify, and
 * can be inspected with Object.getOwnPropertySymbols or Reflect.ownKeys.
 * Property keys are strings or symbols; other values are converted to strings.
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
// Symbol.for keys a symbol in a global registry shared by all realms of the
// same agent. Symbol.keyFor returns the key for registered symbols and
// undefined for unregistered ones.

const sharedA = Symbol.for("app.session");
const sharedB = Symbol.for("app.session");
console.log(sharedA === sharedB); // Output: true
console.log(Symbol.keyFor(sharedA)); // Output: app.session
console.log(Symbol.keyFor(firstId)); // Output: undefined

// ============================================================================
// 2. Well-known symbols
// ============================================================================

/*
 * The language uses a set of built-in symbols to look up hooks: Symbol.iterator
 * for iteration, Symbol.asyncIterator for async iteration, Symbol.toPrimitive
 * for conversion, Symbol.toStringTag for the default toString tag,
 * Symbol.hasInstance for instanceof, and others for species and string methods.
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

// The hint argument is "number", "string", or "default". The default hint is
// used by the + operator and by ==.

// ---------------------------------------------------------
// 2.2 Symbol.hasInstance
// ---------------------------------------------------------
// instanceof consults Symbol.hasInstance on the constructor.

class EvenNumber {
    static [Symbol.hasInstance](value) {
        return typeof value === "number" && value % 2 === 0;
    }
}

console.log(4 instanceof EvenNumber); // Output: true
console.log(5 instanceof EvenNumber); // Output: false

// Defining Symbol.hasInstance on a function changes the meaning of instanceof
// for every value tested against it; use this deliberately.

// ============================================================================
// 3. Proxy
// ============================================================================

/*
 * new Proxy(target, handler) creates a proxy that forwards operations to the
 * target while the handler intercepts selected internal methods. Each trap
 * receives the target and operation-specific arguments. Traps must obey the
 * proxy invariants: for example, a get trap cannot report a different value for
 * a non-writable, non-configurable property, and a deleteProperty trap cannot
 * claim success for a non-configurable property.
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
// A set trap can notify subscribers after a successful write. Frameworks build
// richer versions that also proxy nested objects and track reads.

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
// Proxy.revocable returns a proxy and a revoke function. After revoke, every
// operation on the proxy throws a TypeError.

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
 * Reflect provides the internal object operations as functions: get, set, has,
 * deleteProperty, ownKeys, defineProperty, getOwnPropertyDescriptor,
 * getPrototypeOf, setPrototypeOf, isExtensible, preventExtensions,
 * apply, and construct. The operations return their results instead of
 * throwing in cases where the language operator throws.
 */

const sample = { a: 1, [Symbol("secret")]: 2 };

console.log(Reflect.has(sample, "a")); // Output: true
console.log(Reflect.ownKeys(sample)); // Output: [ 'a', Symbol(secret) ]

console.log(Reflect.get(sample, "a")); // Output: 1
console.log(Reflect.set(sample, "b", 2)); // Output: true

// The receiver argument controls the this value used by getters and by
// inherited accessors. Forwarding the receiver from a proxy trap preserves the
// proxy as this inside methods and getters.

// ============================================================================
// 5. Performance and invariants
// ============================================================================

/*
 * Proxy operations are slower than direct property access and can inhibit
 * engine optimizations. Keep proxies out of hot loops and data structures
 * traversed in bulk. A proxy must honor the invariants defined by the
 * specification; a trap that violates them makes the operation throw a
 * TypeError. Use Reflect within traps for the default behavior and correct
 * receiver handling.
 */

// ============================================================================
// 6. Common errors and edge cases
// ============================================================================

/*
 * 1. Expecting JSON.stringify to serialize symbol-keyed properties; it skips
 *    them.
 * 2. Using Symbol() when a shared identity is required; use Symbol.for.
 * 3. Relying on Object.keys to find symbol keys; use Reflect.ownKeys or
 *    Object.getOwnPropertySymbols.
 * 4. Forgetting that proxy traps must return the correct types and respect
 *    invariants.
 * 5. Spreading a proxy produces a plain object snapshot; the copy no longer
 *    intercepts operations, even though reads during the spread go through the
 *    proxy traps.
 * 6. Assuming a revoked proxy can be used again; every operation throws.
 * 7. Using Proxy in performance-critical paths without measurement.
 * 8. Forgetting to forward receiver in Reflect.get and Reflect.set inside
 *    traps.
 * 9. Defining Symbol.hasInstance without considering the effect on every value.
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
