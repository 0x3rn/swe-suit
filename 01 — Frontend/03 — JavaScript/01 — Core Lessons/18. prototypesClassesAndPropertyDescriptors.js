/**
 * JAVASCRIPT LESSON 18: PROTOTYPES, CLASSES, AND PROPERTY DESCRIPTORS
 *
 * Scope: the prototype chain, constructor functions and new, class syntax and
 * inheritance, private members, property descriptors and accessors, object
 * utilities, and composition with mixins.
 */

// ============================================================================
// 1. The prototype chain
// ============================================================================

/*
 * Every ordinary object has an internal [[Prototype]] reference to another
 * object or to null. Property lookup starts on the object and follows the
 * chain until the property is found or the chain ends. Functions stored on a
 * prototype are shared by every object that inherits from it.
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

// `in` checks the whole chain. Object.hasOwn checks only the object itself.
console.log("breathe" in dog); // Output: true (inherited)
console.log(Object.hasOwn(dog, "breathe")); // Output: false
console.log(Object.hasOwn(dog, "name")); // Output: true

// Object.create(null) produces an object with no prototype, which is useful for
// lookup dictionaries because no inherited keys can collide.
const dictionary = Object.create(null);
dictionary.toString = "a user value";
console.log(dictionary.toString); // Output: a user value

// Prefer Object.getPrototypeOf over the legacy __proto__ accessor. Changing an
// object's prototype with Object.setPrototypeOf deoptimizes property access;
// design the chain at creation time instead.

// ============================================================================
// 2. Constructor functions and new
// ============================================================================

/*
 * Calling new Fn(args) performs these steps:
 * 1. Create a new object.
 * 2. Set its [[Prototype]] to Fn.prototype.
 * 3. Call Fn with this bound to the new object.
 * 4. Return the new object, or the returned object if Fn returns one.
 *
 * new.target is Fn when the call used new and undefined for a plain call.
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

// Methods placed on Person.prototype are shared by all instances. Assigning a
// method inside the constructor creates a separate function per instance.

// ============================================================================
// 3. Classes
// ============================================================================

/*
 * Class declarations are syntactic sugar over constructor functions and
 * prototypes, with stricter semantics: class bodies are always strict, the
 * constructor must be called with new, methods are non-enumerable, and class
 * declarations have a temporal dead zone.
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

// super() calls the parent constructor and must run before this is used.
// super.method() calls the parent implementation.

// ============================================================================
// 4. Private members and brand checks
// ============================================================================

/*
 * A #-prefixed field or method is private to the class body. Access outside the
 * body throws a SyntaxError at parse time. The `#field in object` expression
 * checks whether an object has the private brand without throwing.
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
 * A property descriptor defines a value or an accessor plus three attributes:
 * writable (data properties only), enumerable, and configurable. A
 * non-enumerable property is hidden from Object.keys, for...in, and
 * JSON.stringify. A non-configurable property cannot be deleted or
 * redefined.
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

// Accessor descriptors define get and set functions instead of a value.
const rectangle = { width: 10, height: 5 };

Object.defineProperty(rectangle, "area", {
    get() {
        return this.width * this.height;
    },
    enumerable: true,
});

console.log(rectangle.area); // Output: 50

// A getter with no setter is read-only. Assigning to it is ignored in sloppy
// mode and throws in strict mode.

// ============================================================================
// 6. Object utilities
// ============================================================================

/*
 * Computed property names build keys from expressions. Object.entries and
 * Object.fromEntries convert between objects and arrays of pairs.
 * Object.assign copies own enumerable properties from sources to a target, in
 * order, invoking getters and returning the target. Object spread performs the
 * same copy as part of an object literal.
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

// Both Object.assign and spread are shallow copies. Object.assign overwrites
// the target; spread creates a new object.

// ============================================================================
// 7. Composition with mixins
// ============================================================================

/*
 * A class may extend only one superclass. Composition shares behavior through
 * factory functions or functions that copy methods, avoiding deep inheritance
 * hierarchies.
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

// A mixin function that copies methods onto a prototype also works, but class
// mixins preserve instanceof behavior and are easier to type-check.

// ============================================================================
// 8. Common errors and edge cases
// ============================================================================

/*
 * 1. Calling a class without new; it throws TypeError.
 * 2. Using this before super() in a derived constructor; it throws
 *    ReferenceError.
 * 3. Forgetting that class fields are per-instance while methods on the
 *    prototype are shared.
 * 4. Mutating Object.prototype; every object inherits the change.
 * 5. Expecting Object.keys to list non-enumerable properties.
 * 6. Deleting a non-configurable property; it fails silently in sloppy mode
 *    and throws in strict mode.
 * 7. Reading a private field from outside the class body; it is a SyntaxError.
 * 8. Assuming instanceof works across realms; objects from another realm have a
 *    different global and prototype chain.
 * 9. Replacing an object's prototype after creation; avoid it for performance
 *    and predictability.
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
