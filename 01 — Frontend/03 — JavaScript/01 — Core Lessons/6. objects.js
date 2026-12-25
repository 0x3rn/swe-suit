/**
 * JAVASCRIPT LESSON 6: OBJECTS
 *
 * This lesson teaches how to group related data and behavior as key-value
 * pairs inside objects. You will learn property access, shallow freezing, how
 * `this` behaves in methods, optional chaining, destructuring, and classes.
 */

// ============================================================================
// 1. Creation and property access
// ============================================================================

/*
 * An object groups related values under named keys (properties). Keys are
 * strings or symbols. You will usually create objects with `{ }` literals,
 * `Object.create()`, or `class` constructors.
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
// Dot notation (`obj.brand`) works for plain fixed key names. Bracket
// notation (`obj[key]`) accepts variables or any expression that gives a key.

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
// If the variable name matches the property name, you can write it once.
// Wrap a variable in `[ ]` to use its value as the key name.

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
 * By default, you can add, change, or delete any object property.
 * `Object.freeze()` and `Object.seal()` lock down those edits. Blocked edits
 * throw a TypeError in strict mode and fail silently in sloppy mode.
 */

let account = { score: 100 };

account.score = 90; // update
account.country = "Nigeria"; // add
delete account.country; // delete
console.log(account); // Output: { score: 90 }

// ---------------------------------------------------------
// 2.1 Object.freeze
// ---------------------------------------------------------
// `Object.freeze()` blocks adding, removing, and editing top-level keys.
// It is shallow, so objects nested inside can still be modified.

const config = Object.freeze({ theme: "dark", version: "1.0" });
config.theme = "light"; // ignored in sloppy mode; TypeError in strict mode
console.log(config.theme); // Output: dark

const nested = Object.freeze({ settings: { mode: "dark" } });
nested.settings.mode = "light"; // allowed: the nested object is not frozen
console.log(nested.settings.mode); // Output: light

// ---------------------------------------------------------
// 2.2 Object.seal and Object.preventExtensions
// ---------------------------------------------------------
// `Object.seal()` lets you edit existing keys but blocks adding or deleting.
// `Object.preventExtensions()` only blocks adding new keys.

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
 * A method is a function saved on an object property. When called as
 * `obj.method()`, `this` points to the object before the dot. What `this`
 * refers to depends on how the function is called, not where it was written.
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
// Arrow functions do not create their own `this`; they inherit it from the
// enclosing scope. Avoid using an arrow function as an object method.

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
// `call`, `apply`, and `bind` let you choose `this` manually. `call` and
// `apply` run the function right away; `bind` returns a new function locked
// to that `this` value.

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
 * Reading a property on `null` or `undefined` crashes with a TypeError.
 * Optional chaining (`?.`) safely stops and returns `undefined` if the left
 * side is `null` or `undefined`.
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
 * `for...in` walks an object's enumerable string keys, including inherited
 * ones. `Object.keys()`, `Object.values()`, and `Object.entries()` return only
 * the object's own string keys. Use `Object.getOwnPropertySymbols()` for symbols.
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
 * Destructuring pulls properties into variables (use `key: newName` to rename).
 * Defaults only trigger when the value is `undefined`. Spread (`...`) copies
 * top-level own properties into a new object — nested objects remain shared.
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

// Later keys overwrite earlier ones with the same name. Nested objects still
// point to the same object in memory.

// ============================================================================
// 7. Classes
// ============================================================================

/*
 * A class is a blueprint for creating objects that share the same structure
 * and methods. Calling it with `new` creates an instance and runs its
 * `constructor`. Calling a class without `new` throws a TypeError.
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
 * Real-world data often arrives as an array of objects (like products or
 * users). Use `map`, `filter`, and `reduce` to extract or total their fields.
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
