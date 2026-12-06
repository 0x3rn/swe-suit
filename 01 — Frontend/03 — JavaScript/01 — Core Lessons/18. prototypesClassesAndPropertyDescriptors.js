/**
 * ============================================================================
 * JAVASCRIPT MASTERCLASS: TOPIC 18 - PROTOTYPES, PROPERTY DESCRIPTORS & DEEP OOP
 * ============================================================================
 * In Topic 6 and objectOrientedJavaScript.js, we used `class` like a blueprint.
 * Now let's lift the hood and see how JavaScript ACTUALLY shares methods and
 * properties between objects: the PROTOTYPE CHAIN.
 *
 * Think of the Prototype Chain like asking for a tool in your house:
 * 1. First you check your own desk (the object itself).
 * 2. Not there? You walk to your parent's garage (its prototype).
 * 3. Still not there? You ask the neighborhood tool shed (Object.prototype).
 * 4. Still not there? You hit the end of the road (`null`) -> `undefined`!
 *
 * In this exhaustive guide, we cover Prototypal Inheritance, Object.create(),
 * what `new` does step-by-step, Property Descriptors, essential Object utilities,
 * and Advanced Class features (private methods, static blocks, brand checks).
 * No external tutorials needed. Let's master JavaScript's object model.
 */


// ============================================================================
// PART 1: THE PROTOTYPE CHAIN & Object.create()
// ============================================================================

const animalPrototype = {
    breathe() {
        return `${this.name} breathes air.`;
    }
};

// Object.create(proto) creates a brand new object linked directly to `proto`!
const dog = Object.create(animalPrototype);
dog.name = "Rex";
dog.bark = function () {
    return `${this.name} says Woof!`;
};

console.log("1A. Own method:", dog.bark());          // Found directly on `dog`
console.log("1B. Inherited method:", dog.breathe()); // Found up the prototype chain!

// Inspecting prototypes cleanly (ALWAYS use Object.getPrototypeOf, NOT __proto__)
console.log("1C. Prototype matches?", Object.getPrototypeOf(dog) === animalPrototype); // true

// Checking OWN properties vs INHERITED properties:
// `in` checks the WHOLE chain; `Object.hasOwn()` (ES2022) checks ONLY the object itself!
console.log("1D. 'breathe' in dog:", "breathe" in dog);                 // true (inherited!)
console.log("1E. Object.hasOwn(dog, 'breathe'):", Object.hasOwn(dog, "breathe")); // false!
console.log("1F. Object.hasOwn(dog, 'name'):", Object.hasOwn(dog, "name"));       // true!

// PRO TRICK: Null-prototype dictionary (`Object.create(null)`)
// Has NO inherited keys like `toString` or `__proto__` -> 100% safe lookup map!
const pureDict = Object.create(null);
pureDict.toString = "Just a normal user word, not a method!";
console.log("1G. Null-prototype dict:", pureDict.toString);


// ============================================================================
// PART 2: WHAT THE `new` KEYWORD ACTUALLY DOES (AND `new.target`)
// ============================================================================
/*
 * When you run `const u = new Person("Ada")`, JavaScript performs 4 exact steps:
 *   1. Creates a brand new empty object `{}`.
 *   2. Links its prototype to `Person.prototype`.
 *   3. Calls `Person` with `this` bound to that new object.
 *   4. Returns the new object automatically (unless the function explicitly
 *      returns another object).
 */

function Person(name) {
    // `new.target` lets you verify the function was called with `new`!
    if (!new.target) {
        throw new Error("Person must be called with `new`!");
    }
    this.name = name;
}

// Putting methods on `.prototype` means 10,000 Person instances share ONE function
// in memory instead of creating 10,000 duplicate copies!
Person.prototype.sayHi = function () {
    return `Hi, I am ${this.name}`;
};

const p1 = new Person("Ada");
console.log("2. Constructor + prototype:", p1.sayHi());


// ============================================================================
// PART 3: PROPERTY DESCRIPTORS (Hidden Controls on Every Property!)
// ============================================================================
/*
 * Every property on an object secretly has 4 metadata flags (a Descriptor):
 *   - value:        The actual data.
 *   - writable:     Can the value be changed? (true/false)
 *   - enumerable:   Does it show up in `for...in` and `Object.keys()`? (true/false)
 *   - configurable: Can it be deleted or have its flags changed later? (true/false)
 */

const product = { name: "Laptop" };

// Define a read-only, non-enumerable internal ID using Object.defineProperty():
Object.defineProperty(product, "sku", {
    value: "SKU-9981",
    writable: false,     // Read-only!
    enumerable: false,   // Hidden from Object.keys() and JSON.stringify()!
    configurable: false  // Cannot be deleted!
});

console.log("3A. Read sku directly:", product.sku);          // "SKU-9981"
console.log("3B. Object.keys (sku hidden):", Object.keys(product)); // ["name"]
console.log("3C. Descriptor:", Object.getOwnPropertyDescriptor(product, "sku"));

// You can also define computed getters/setters via Object.defineProperty:
const rectangle = { width: 10, height: 5 };
Object.defineProperty(rectangle, "area", {
    get() { return this.width * this.height; },
    enumerable: true
});
console.log("3D. Computed getter area:", rectangle.area); // 50


// ============================================================================
// PART 4: ESSENTIAL MODERN OBJECT UTILITIES
// ============================================================================

// 1. Computed Property Names (`[expression]`)
const dynamicField = "favoriteLanguage";
const dev = { name: "Somto", [dynamicField]: "JavaScript" };
console.log("4A. Computed property:", dev);

// 2. Object.fromEntries() -> Exact reverse of Object.entries()!
//    Great for transforming an object with Array methods (.map / .filter)!
const rawPrices = { coffee: 4, cake: 6, tea: 3 };
const doubledPrices = Object.fromEntries(
    Object.entries(rawPrices).map(([item, price]) => [item, price * 2])
);
console.log("4B. Transformed object:", doubledPrices); // { coffee: 8, cake: 12, tea: 6 }

// 3. Object.assign(target, ...sources) -> Copies own enumerable properties into target
const merged = Object.assign({}, { a: 1 }, { b: 2 });
console.log("4C. Object.assign:", merged);


// ============================================================================
// PART 5: ADVANCED CLASSES (Private Methods, Static Blocks, Brand Checks)
// ============================================================================

class Vault {
    // Public class field
    owner;

    // Private field (truly inaccessible outside this class!)
    #balance = 0;

    // Static field + Static Initialization Block (`static {}`, ES2022)
    // Runs ONCE when the class itself is first defined!
    static currency;
    static {
        this.currency = "USD";
    }

    constructor(owner, initialDeposit = 0) {
        this.owner = owner;
        this.#validateAmount(initialDeposit);
        this.#balance = initialDeposit;
    }

    // Private method (cannot be called from outside!)
    #validateAmount(amount) {
        if (typeof amount !== "number" || amount < 0) {
            throw new RangeError("Amount must be a non-negative number.");
        }
    }

    deposit(amount) {
        this.#validateAmount(amount);
        this.#balance += amount;
        return this.#balance;
    }

    get summary() {
        return `${this.owner}: ${Vault.currency} ${this.#balance}`;
    }

    // Ergonomic Brand Check (`#field in obj`, ES2022)
    // Safely checks if ANY unknown value is a real Vault instance without throwing!
    static isVault(obj) {
        return obj !== null && typeof obj === "object" && #balance in obj;
    }
}

const myVault = new Vault("Somto", 500);
myVault.deposit(250);
console.log("5A. Vault summary:", myVault.summary);            // "Somto: USD 750"
console.log("5B. Brand check (real):", Vault.isVault(myVault)); // true
console.log("5C. Brand check (fake):", Vault.isVault({ owner: "Fake" })); // false


// ============================================================================
// PART 6: COMPOSITION / MIXINS (Alternative to Deep Class Inheritance)
// ============================================================================
/*
 * JavaScript only allows a class to `extend` ONE parent class.
 * When you want to share abilities across unrelated classes (e.g., Timestamped +
 * Loggable), prefer COMPOSITION (small reusable behavior factories)!
 */
const withTimestamp = (Base) =>
    class extends Base {
        createdAt = new Date().toISOString();
    };

class BaseNote {
    constructor(text) { this.text = text; }
}
class TimestampedNote extends withTimestamp(BaseNote) {}

const note = new TimestampedNote("Finish JS Masterclass!");
console.log("6. Mixin composed note:", note.text, "| createdAt:", Boolean(note.createdAt));


/**
 * ============================================================================
 * SUMMARY OF TOPIC 18
 * ============================================================================
 * 1. PROTOTYPES: Objects delegate missing lookups up their [[Prototype]] chain
 *    until `null`. Use Object.create(), Object.getPrototypeOf(), Object.hasOwn().
 * 2. `new` & `new.target`: `new` creates {}, links prototype, binds `this`, returns it.
 * 3. DESCRIPTORS: Object.defineProperty() controls writable, enumerable, configurable.
 * 4. UTILITIES: Computed keys `[k]`, Object.fromEntries(), Object.assign().
 * 5. ADVANCED CLASSES: #private fields/methods, static {} blocks, `#field in obj`.
 * 6. COMPOSITION: Mixins / small behavior wrappers beat deep inheritance trees.
 */
