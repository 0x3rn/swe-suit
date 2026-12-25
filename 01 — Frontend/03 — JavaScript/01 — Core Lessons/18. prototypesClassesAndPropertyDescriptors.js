/**
 * JAVASCRIPT LESSON 18: PROTOTYPES, CLASSES, AND PROPERTY DESCRIPTORS
 *
 * This lesson explains how JavaScript shares methods between objects through
 * prototypes, how modern `class` syntax sits on top of them, and how property
 * descriptors control whether fields can be changed, looped over, or deleted.
 */

// ============================================================================
// 1. The prototype chain
// ============================================================================

/*
 * Objects in JavaScript can inherit properties from another object called their
 * prototype. When you access `dog.breathe`, JavaScript checks `dog` first, then
 * walks up the chain until it finds the property or hits `null`.
 *
 * Putting shared methods on a prototype keeps one copy in memory instead of
 * duplicating them on every object.
 */

const animalPrototype = {
    breathe() {
        return `${this.name} breathes`;
    },
};

const dog = Object.create(animalPrototype);
dog.name = "Rex";
dog.bark = function () {
    return `${this.name} barks`;
};

console.log(dog.bark()); // Output: Rex barks
console.log(dog.breathe()); // Output: Rex breathes
console.log(Object.getPrototypeOf(dog) === animalPrototype); // Output: true

// `in` searches the whole chain; `Object.hasOwn` checks only the object itself.
console.log("breathe" in dog); // Output: true (inherited)
console.log(Object.hasOwn(dog, "breathe")); // Output: false
console.log(Object.hasOwn(dog, "name")); // Output: true

// `Object.create(null)` builds a bare object with no prototype—great for lookup
// maps where user keys like `"toString"` must never clash with built-in methods.
const dictionary = Object.create(null);
dictionary.toString = "a user value";
console.log(dictionary.toString); // Output: a user value

// Use `Object.getPrototypeOf()` instead of the legacy `__proto__` property.
// Avoid swapping prototypes later with `Object.setPrototypeOf()` because it
// slows down property lookups—pick the prototype when you create the object.

// ============================================================================
// 2. Constructor functions and new
// ============================================================================

/*
 * Calling a function with `new Fn(args)` sets up a fresh object for you in four
 * quick steps:
 *
 * 1. Create an empty object.
 * 2. Link its prototype to `Fn.prototype`.
 * 3. Run `Fn` with `this` set to that new object.
 * 4. Return the new object (unless `Fn` explicitly returns a different object).
 *
 * Inside `Fn`, `new.target` points to `Fn` when called with `new`, or
 * `undefined` if someone forgot `new`.
 */

function Person(name) {
    if (!new.target) {
        throw new TypeError("Person must be called with new");
    }
    this.name = name;
}

Person.prototype.greet = function () {
    return `I am ${this.name}`;
};

const ada = new Person("Ada");
console.log(ada.greet()); // Output: I am Ada

// Put shared methods on `Person.prototype` instead of assigning them inside
// the constructor, which would allocate a brand-new function per instance.

// ============================================================================
// 3. Classes
// ============================================================================

/*
 * Classes give you cleaner syntax for constructor functions and prototypes.
 * Under the hood, they still use the prototype chain, plus safer defaults:
 * class bodies are always strict mode, forgetting `new` throws an error,
 * methods are hidden from `Object.keys()`, and you cannot use a class before
 * its declaration runs (temporal dead zone).
 */

class Animal {
    constructor(name) {
        this.name = name;
    }

    speak() {
        return `${this.name} makes a sound`;
    }

    static kingdom() {
        return "Animalia";
    }
}

const animal = new Animal("Rex");
console.log(animal.speak()); // Output: Rex makes a sound
console.log(Animal.kingdom()); // Output: Animalia

// ---------------------------------------------------------
// 3.1 Inheritance
// ---------------------------------------------------------

class Dog extends Animal {
    constructor(name, breed) {
        super(name);
        this.breed = breed;
    }

    speak() {
        return `${this.name} barks`;
    }
}

const rex = new Dog("Rex", "Labrador");
console.log(rex.speak()); // Output: Rex barks
console.log(rex instanceof Dog); // Output: true
console.log(rex instanceof Animal); // Output: true

// Call `super()` before touching `this` in a subclass constructor so the parent
// sets up the instance first. Use `super.method()` to call a parent method.

// ============================================================================
// 4. Private members and brand checks
// ============================================================================

/*
 * Prefix a class field or method with `#` to make it truly private—trying to
 * read it outside the class is a syntax error. Inside the class, use
 * `#field in obj` (a brand check) to safely test if an object is a real
 * instance before touching its private state.
 */

class Vault {
    #balance = 0;

    static currency;
    static {
        Vault.currency = "USD";
    }

    constructor(owner, initialDeposit = 0) {
        this.owner = owner;
        this.#validate(initialDeposit);
        this.#balance = initialDeposit;
    }

    #validate(amount) {
        if (!Number.isFinite(amount) || amount < 0) {
            throw new RangeError("amount must be a non-negative number");
        }
    }

    deposit(amount) {
        this.#validate(amount);
        this.#balance += amount;
        return this.#balance;
    }

    get summary() {
        return `${this.owner}: ${Vault.currency} ${this.#balance}`;
    }

    static isVault(value) {
        return value !== null && typeof value === "object" && #balance in value;
    }
}

const vault = new Vault("Ada", 500);
vault.deposit(250);
console.log(vault.summary); // Output: Ada: USD 750
console.log(Vault.isVault(vault)); // Output: true
console.log(Vault.isVault({ owner: "Fake" })); // Output: false

// ============================================================================
// 5. Property descriptors and accessors
// ============================================================================

/*
 * Every property has hidden settings called a descriptor that control how it
 * behaves:
 *
 * - `writable`: can its value be reassigned? (data properties only)
 * - `enumerable`: does it show up in `Object.keys()`, `for...in`, and `JSON.stringify()`?
 * - `configurable`: can it be deleted or have its descriptor changed later?
 */

const product = { name: "Laptop" };

Object.defineProperty(product, "sku", {
    value: "SKU-9981",
    writable: false,
    enumerable: false,
    configurable: false,
});

console.log(product.sku); // Output: SKU-9981
console.log(Object.keys(product)); // Output: [ 'name' ]
console.log(Object.getOwnPropertyDescriptor(product, "sku"));
// Output: { value: 'SKU-9981', writable: false, enumerable: false, configurable: false }

// Accessors run `get()` / `set()` functions when you read or assign a property.
const rectangle = { width: 10, height: 5 };

Object.defineProperty(rectangle, "area", {
    get() {
        return this.width * this.height;
    },
    enumerable: true,
});

console.log(rectangle.area); // Output: 50

// A getter without a setter is read-only: assigning to it fails silently in
// sloppy mode and throws a `TypeError` in strict mode.

// ============================================================================
// 6. Object utilities
// ============================================================================

/*
 * Handy everyday helpers for building and reshaping objects: computed keys
 * (`[expr]`) name properties from variables, `Object.entries()` /
 * `Object.fromEntries()` flip between objects and `[key, value]` arrays, and
 * `Object.assign()` or spread (`{ ...a }`) copy own enumerable properties.
 */

const field = "favoriteLanguage";
const developer = { name: "Ada", [field]: "JavaScript" };
console.log(developer); // Output: { name: 'Ada', favoriteLanguage: 'JavaScript' }

const prices = { coffee: 4, cake: 6 };
const doubled = Object.fromEntries(
    Object.entries(prices).map(([item, price]) => [item, price * 2])
);
console.log(doubled); // Output: { coffee: 8, cake: 12 }

const merged = Object.assign({}, { a: 1 }, { b: 2 });
console.log(merged); // Output: { a: 1, b: 2 }

// Both `Object.assign` and spread make shallow copies (nested objects are still
// shared). `Object.assign` mutates its first argument; spread creates a new object.

// ============================================================================
// 7. Composition with mixins
// ============================================================================

/*
 * A class can only `extends` one parent. When you want to share a trait across
 * unrelated classes, wrap them with a mixin function instead of building a
 * tall, brittle inheritance tree.
 */

const withTimestamp = (Base) =>
    class extends Base {
        createdAt = new Date().toISOString();
    };

class Note {
    constructor(text) {
        this.text = text;
    }
}

class TimestampedNote extends withTimestamp(Note) {}

const note = new TimestampedNote("Write notes");
console.log(note.text); // Output: Write notes
console.log(typeof note.createdAt); // Output: string

// Class mixins like `withTimestamp(Base)` keep `instanceof` working and are
// easier for TypeScript to type-check than copying methods manually.

// ============================================================================
// 8. Common errors and edge cases
// ============================================================================

/*
 * 1. Calling a class without `new` (throws a `TypeError`).
 * 2. Reading or assigning `this` before `super()` in a subclass constructor (`ReferenceError`).
 * 3. Forgetting that class fields live on each instance while methods are shared on the prototype.
 * 4. Adding methods to `Object.prototype`, which alters every object in your program.
 * 5. Expecting `Object.keys()` to include non-enumerable properties.
 * 6. Trying to `delete` a non-configurable property (silent no-op in sloppy mode, error in strict mode).
 * 7. Accessing a `#private` field outside the class body (`SyntaxError`).
 * 8. Trusting `instanceof` across iframes or realms, where each environment has its own prototypes.
 * 9. Changing an object's prototype after creation instead of setting it upfront.
 */

// ============================================================================
// 9. References
// ============================================================================

/*
 * MDN: Object prototypes
 * https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Advanced_JavaScript_objects/Object_prototypes
 *
 * MDN: Classes
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes
 *
 * MDN: Private class features
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/Private_class_fields
 *
 * MDN: Object.defineProperty
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/defineProperty
 *
 * MDN: Object.assign
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/assign
 *
 * ECMA-262: Ordinary and exotic object behavior
 * https://tc39.es/ecma262/#sec-ordinary-and-exotic-objects-behaviours
 */

// ============================================================================
// 10. Review questions
// ============================================================================

/*
 * 1. Describe property lookup through the prototype chain.
 * 2. What are the four steps performed by new?
 * 3. What does new.target indicate, and why is the guard useful?
 * 4. How do class methods differ from methods assigned in a constructor in
 *    terms of sharing?
 * 5. What must a derived class constructor do before using this, and why?
 * 6. What does the `#field in object` check verify?
 * 7. Which property attributes control enumeration and deletion?
 * 8. How do Object.assign and object spread differ from a deep copy?
 * 9. When should a mixin be used instead of inheritance?
 */
