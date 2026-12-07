/**
 * JAVASCRIPT LESSON 6: OBJECTS
 *
 * Scope: object literals, property access, mutability and integrity, methods
 * and `this`, nested access and optional chaining, iteration, destructuring,
 * spread, and class instances.
 */

// ============================================================================
// 1. Creation and property access
// ============================================================================

/*
 * An object is a collection of properties. A property has a name (a string or
 * a symbol) and a value. Object literals, Object.create, and class
 * constructors are the common ways to create objects.
 */

// ---------------------------------------------------------
// 1.1 Object literals
// ---------------------------------------------------------

let smartphone = {
    brand: "Apple",
    model: "iPhone 15",
    storageGB: 256,
    isWaterResistant: true,
};

// ---------------------------------------------------------
// 1.2 Dot and bracket notation
// ---------------------------------------------------------
// Dot notation requires a valid identifier. Bracket notation accepts any
// expression that evaluates to a property key, including dynamically
// computed keys.

console.log(smartphone.brand); // Output: Apple

const key = "storageGB";
console.log(smartphone[key]); // Output: 256
console.log(smartphone["isWaterResistant"]); // Output: true

// The following is valid because the key is computed:
const field = "model";
console.log(smartphone[field]); // Output: iPhone 15

// ---------------------------------------------------------
// 1.3 Property value shorthand
// ---------------------------------------------------------
// When a variable name matches the intended property name, the value may be
// omitted. Keys may also be computed.

const username = "coderDude99";
const role = "Admin";

const user = { username, role };
console.log(user); // Output: { username: 'coderDude99', role: 'Admin' }

const dynamicKey = "country";
const userWithDynamicKey = { [dynamicKey]: "Nigeria" };
console.log(userWithDynamicKey); // Output: { country: 'Nigeria' }

// ============================================================================
// 2. Mutation and object integrity
// ============================================================================

/*
 * Objects are mutable by default: properties can be added, changed, and
 * deleted. Object.freeze and Object.seal restrict these operations. In strict
 * mode, a disallowed write throws a TypeError; in sloppy mode it fails
 * silently.
 */

let account = { score: 100 };

account.score = 90; // update
account.country = "Nigeria"; // add
delete account.country; // delete
console.log(account); // Output: { score: 90 }

// ---------------------------------------------------------
// 2.1 Object.freeze
// ---------------------------------------------------------
// A frozen object cannot gain, lose, or change properties. The freeze is
// shallow: nested objects remain mutable.

const config = Object.freeze({ theme: "dark", version: "1.0" });
config.theme = "light"; // ignored in sloppy mode; TypeError in strict mode
console.log(config.theme); // Output: dark

const nested = Object.freeze({ settings: { mode: "dark" } });
nested.settings.mode = "light"; // allowed: the nested object is not frozen
console.log(nested.settings.mode); // Output: light

// ---------------------------------------------------------
// 2.2 Object.seal and Object.preventExtensions
// ---------------------------------------------------------
// A sealed object allows changing existing properties but prevents adding and
// deleting. A non-extensible object prevents adding properties only.

const profile = Object.seal({ age: 25 });
profile.age = 26;
console.log(profile.age); // Output: 26
profile.name = "John"; // ignored in sloppy mode; TypeError in strict mode
console.log(profile); // Output: { age: 26 }

// Related checks: Object.isFrozen, Object.isSealed, Object.isExtensible.

// ============================================================================
// 3. Methods and this
// ============================================================================

/*
 * A method is a function stored as a property. When called as obj.method(),
 * `this` is the object before the dot. The binding is determined by the call
 * site, not by where the function was defined.
 */

// ---------------------------------------------------------
// 3.1 Method shorthand
// ---------------------------------------------------------

let dog = {
    name: "Rex",
    bark() {
        console.log(`Woof, I am ${this.name}`);
    },
};

dog.bark(); // Output: Woof, I am Rex

// Extracting the method and calling it without the object loses the binding:
const detachedBark = dog.bark;
// detachedBark(); // TypeError in strict mode: this is undefined

// ---------------------------------------------------------
// 3.2 Arrow functions and this
// ---------------------------------------------------------
// Arrow functions do not have their own `this`. They capture `this` from the
// enclosing lexical scope. In an object literal, an arrow function's `this` is
// the surrounding scope, not the object.

const counter = {
    value: 0,
    increment() {
        this.value += 1;
    },
    incrementArrow: () => {
        // `this` is not counter here.
    },
};

counter.increment();
console.log(counter.value); // Output: 1

// ---------------------------------------------------------
// 3.3 Explicit binding
// ---------------------------------------------------------
// call, apply, and bind set `this` explicitly. call and apply invoke the
// function; bind returns a new function with the binding fixed.

function describe() {
    return `${this.name} is ${this.role}`;
}

const person = { name: "Ada", role: "engineer" };
console.log(describe.call(person)); // Output: Ada is engineer
console.log(describe.apply(person)); // Output: Ada is engineer

const describeAda = describe.bind(person);
console.log(describeAda()); // Output: Ada is engineer

// ============================================================================
// 4. Nested access and optional chaining
// ============================================================================

/*
 * Reading a property of undefined throws a TypeError. Optional chaining
 * short-circuits to undefined when the value before `?.` is null or undefined.
 * It does not suppress errors in function calls or assignments.
 */

let employee = {
    name: "Michael",
    contactInfo: {
        email: "mike@office.com",
    },
};

// console.log(employee.contactInfo.address.city); // TypeError

console.log(employee.contactInfo?.address?.city); // Output: undefined

// The nullish coalescing operator supplies a default for null and undefined.
console.log(employee.contactInfo?.phone ?? "Not provided"); // Output: Not provided

// Optional calls and optional bracket access:
const maybeFn = employee.greet?.();
console.log(maybeFn); // Output: undefined

// ============================================================================
// 5. Iterating object properties
// ============================================================================

/*
 * for...in enumerates enumerable string-keyed properties, including inherited
 * ones. Object.keys, values, and entries return own enumerable string-keyed
 * properties. Symbol-keyed properties require Object.getOwnPropertySymbols.
 */

let stats = { strength: 90, agility: 80, magic: 50 };

for (const key in stats) {
    if (Object.hasOwn(stats, key)) {
        console.log(`${key}: ${stats[key]}`);
    }
}
// Output:
// strength: 90
// agility: 80
// magic: 50

console.log(Object.keys(stats)); // Output: [ 'strength', 'agility', 'magic' ]
console.log(Object.values(stats)); // Output: [ 90, 80, 50 ]
console.log(Object.entries(stats)); // Output: [ [ 'strength', 90 ], [ 'agility', 80 ], [ 'magic', 50 ] ]

// Property order: integer-like keys are listed in ascending numeric order,
// followed by string keys in insertion order, followed by symbols.

// ============================================================================
// 6. Destructuring and spread
// ============================================================================

/*
 * Destructuring assigns properties to bindings. Renaming uses `key: binding`;
 * a default applies only when the property is undefined. Spread copies own
 * enumerable properties into a new object. The copy is shallow.
 */

// ---------------------------------------------------------
// 6.1 Destructuring
// ---------------------------------------------------------

let hero = { realName: "Bruce", alias: "Batman", city: "Gotham" };

const { realName, alias, city: location } = hero;
console.log(realName); // Output: Bruce
console.log(location); // Output: Gotham

// Defaults and nested destructuring:
const { country = "Unknown" } = hero;
console.log(country); // Output: Unknown

const { contact: { email = "none" } = {} } = { contact: {} };
console.log(email); // Output: none

// ---------------------------------------------------------
// 6.2 Spread
// ---------------------------------------------------------

let baseStats = { hp: 100, mana: 50 };
let gearStats = { armor: 20, attack: 15 };

let completeCharacter = { ...baseStats, ...gearStats, name: "Arthur" };
console.log(completeCharacter);
// Output: { hp: 100, mana: 50, armor: 20, attack: 15, name: 'Arthur' }

// Later properties overwrite earlier ones with the same key. Nested objects are
// shared references, not copies.

// ============================================================================
// 7. Classes
// ============================================================================

/*
 * A class defines a constructor and prototype methods. Calling a class with
 * `new` creates an instance and initializes it in the constructor. Class
 * declarations are not callable without `new`.
 */

class User {
    constructor(username, email) {
        this.username = username;
        this.email = email;
        this.isActive = true;
    }

    login() {
        console.log(`${this.username} has logged in`);
    }
}

const user1 = new User("JohnDoe", "john@email.com");
const user2 = new User("JaneSmith", "jane@email.com");

user1.login(); // Output: JohnDoe has logged in
console.log(user2.isActive); // Output: true

// Methods live on User.prototype and are shared by instances.

// ============================================================================
// 8. Arrays of objects
// ============================================================================

/*
 * Collections are commonly represented as arrays of objects. Access a single
 * object by index first, then its properties. map, filter, and reduce are the
 * standard ways to derive values from the collection.
 */

const wishlist = [
    { gadget: "iphone15", price: 800, qty: 2 },
    { gadget: "appleTV", price: 150, qty: 1 },
    { gadget: "starlink", price: 600, qty: 1 },
];

const gadgetNames = wishlist.map((item) => item.gadget).join(", ");
console.log(gadgetNames); // Output: iphone15, appleTV, starlink

const wishlistTotal = wishlist.reduce((total, item) => total + item.price * item.qty, 0);
console.log(wishlistTotal); // Output: 2350

// ============================================================================
// 9. Common errors and edge cases
// ============================================================================

/*
 * 1. Reading a property of undefined throws; use optional chaining or a guard.
 * 2. Arrow functions do not bind `this` to the object that contains them.
 * 3. Object.freeze is shallow; freeze nested objects separately.
 * 4. for...in includes inherited enumerable properties; filter with
 *    Object.hasOwn or use Object.keys.
 * 5. Destructuring a missing property yields undefined; defaults apply only to
 *    undefined, not to null.
 * 6. Spread copies references for nested objects; use structuredClone for a
 *    deep copy of supported values.
 * 7. Two objects with equal properties are not equal with ===.
 * 8. Deleting a non-configurable property fails; in strict mode it throws.
 */

// ============================================================================
// 10. References
// ============================================================================

/*
 * MDN: Working with objects
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects
 *
 * MDN: Property accessors
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Property_accessors
 *
 * MDN: Object.freeze
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/freeze
 *
 * MDN: Optional chaining
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Optional_chaining
 *
 * MDN: Destructuring assignment
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring_assignment
 *
 * MDN: Classes
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes
 *
 * ECMA-262: Ordinary object internal methods
 * https://tc39.es/ecma262/#sec-ordinary-object-internal-methods-and-internal-slots
 */

// ============================================================================
// 11. Review questions
// ============================================================================

/*
 * 1. When is bracket notation required instead of dot notation?
 * 2. What does Object.freeze prevent, and why is it not a deep freeze?
 * 3. Explain how `this` is determined for `obj.method()` and for a detached
 *    function reference.
 * 4. Why does an arrow function defined in an object literal not see the
 *    object as `this`?
 * 5. What is the difference between `?.` and `??`?
 * 6. Which properties are returned by Object.keys, and how does that differ
 *    from for...in?
 * 7. Why does spreading one object into another not isolate nested objects?
 * 8. What is the purpose of the constructor in a class?
 */
