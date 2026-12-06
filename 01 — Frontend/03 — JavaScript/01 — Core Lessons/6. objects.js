/**
 * ============================================================================
 * JAVASCRIPT MASTERCLASS: TOPIC 6 - OBJECTS
 * ============================================================================
 * Arrays are great for LISTS of things. But Objects are used to represent 
 * a SINGLE, complex entity with specific characteristics and behaviors.
 * 
 * In this exhaustive guide, we cover basic Key-Value pairs, Dot vs Bracket 
 * notation, Methods, the tricky 'this' keyword, ES6 Destructuring, Optional 
 * Chaining, Object Iteration, and the fundamentals of Object-Oriented Programming.
 * 
 * We will also debug and optimize the excellent practice code you wrote!
 * No external tutorials needed. Let's master Objects.
 */

// ============================================================================
// PART 1: CREATION, ACCESS, AND SHORTHAND (ES6)
// ============================================================================

// ---------------------------------------------------------
// 1A. Creating an Object (Object Literal Syntax)
// ---------------------------------------------------------
// Objects are collections of "Key-Value pairs" inside curly braces {}.
let smartphone = {
    brand: "Apple",          // String
    model: "iPhone 15",      // String
    storageGB: 256,          // Number
    isWaterResistant: true   // Boolean
};

// ---------------------------------------------------------
// 1B. Accessing Data (Dot vs Bracket Notation)
// ---------------------------------------------------------
// DOT NOTATION: Best for standard, known keys.
console.log(smartphone.brand); // Output: Apple

// BRACKET NOTATION: Required for dynamic keys or keys with spaces/symbols.
let dynamicKey = "storageGB";
console.log(smartphone[dynamicKey]); // Output: 256
// (If we tried smartphone.dynamicKey, JS looks for a literal key named "dynamicKey")

// ---------------------------------------------------------
// 1C. ES6 Property Value Shorthand
// ---------------------------------------------------------
// If your variable name exactly matches the key name you want to create, 
// you don't have to write it twice!
let username = "coderDude99";
let role = "Admin";

// Old way: { username: username, role: role }
// Modern way:
let user = { username, role }; 
console.log(user); // Output: { username: 'coderDude99', role: 'Admin' }


// ============================================================================
// PART 2: MODIFICATION & IMMUTABILITY (Freeze and Seal)
// ============================================================================
// Objects are mutable by default. You can add, update, or delete properties.

user.score = 100;         // Updating existing
user.country = "Nigeria"; // Adding completely new
delete user.role;         // Deleting completely

// ---------------------------------------------------------
// 2A. Object.freeze() (Total Lockdown)
// ---------------------------------------------------------
// What if you want an object to NEVER change? Use freeze.
const config = { theme: "dark", version: "1.0" };
Object.freeze(config);

config.theme = "light"; // This silently fails (or throws an error in Strict Mode)
console.log(config.theme); // Output: "dark" (Remains unchanged!)

// ---------------------------------------------------------
// 2B. Object.seal() (Partial Lockdown)
// ---------------------------------------------------------
// Allows you to MODIFY existing properties, but PREVENTS adding or deleting.
const profile = { age: 25 };
Object.seal(profile);
profile.age = 26;        // Works!
profile.name = "John";   // Fails! Cannot add new properties to a sealed object.


// ============================================================================
// PART 3: METHODS & THE 'this' KEYWORD TRAP
// ============================================================================
// Methods are functions that live inside an object.

let dog = {
    name: "Rex",
    breed: "Golden Retriever",
    
    // Standard Method (ES6 Shorthand removes the word 'function' and ':')
    bark() {
        // 'this' refers to the object executing the method (the dog itself)
        console.log(`Woof! I am ${this.name}.`);
    },

    // THE ARROW FUNCTION TRAP:
    // Arrow functions DO NOT have their own 'this'. They inherit 'this' from 
    // the surrounding global scope.
    badBark: () => {
        console.log(`Woof! I am ${this.name}.`); 
    }
};

dog.bark();     // Output: Woof! I am Rex.
dog.badBark();  // Output: Woof! I am undefined. (Never use Arrow Functions for Object Methods!)


// ============================================================================
// PART 4: NESTED OBJECTS & OPTIONAL CHAINING (?.)
// ============================================================================

let employee = {
    name: "Michael",
    contactInfo: {
        email: "mike@office.com"
        // Notice: No 'address' property exists here!
    }
};

// If we try to access a deeply nested property that doesn't exist, our app CRASHES!
// console.log(employee.contactInfo.address.city); // TypeError: Cannot read properties of undefined

// THE FIX: Optional Chaining (?.)
// By adding a question mark, JS will check if the property exists before digging deeper.
// If it doesn't exist, it safely returns 'undefined' instead of crashing.
console.log(employee.contactInfo?.address?.city); // Output: undefined (App survives!)


// ============================================================================
// PART 5: ITERATING OVER OBJECTS (Looping through Keys and Values)
// ============================================================================
// You cannot use a standard 'for...of' loop or .forEach() on an Object.
// Instead, we use built-in Object methods or the 'for...in' loop.

let stats = { strength: 90, agility: 80, magic: 50 };

// 1. The 'for...in' loop (Best for simple looping)
for (let key in stats) {
    console.log(`Key: ${key}, Value: ${stats[key]}`);
}

// 2. Object.keys() - Returns an ARRAY of the keys.
console.log(Object.keys(stats)); //[ 'strength', 'agility', 'magic' ]

// 3. Object.values() - Returns an ARRAY of the values.
console.log(Object.values(stats)); //[ 90, 80, 50 ]

// 4. Object.entries() - Returns an ARRAY of Arrays [ [key, value], [key, value] ]
console.log(Object.entries(stats)); 


// ============================================================================
// PART 6: ES6+ MODERN OBJECT FEATURES
// ============================================================================

// ---------------------------------------------------------
// 6A. Object Destructuring (Unpacking variables)
// ---------------------------------------------------------
// We can extract properties into variables instantly.
let hero = { realName: "Bruce", alias: "Batman", city: "Gotham" };

// We pull 'realName' and 'alias' out. We can even rename 'city' to 'location'!
const { realName, alias, city: location } = hero;

console.log(realName); // "Bruce"
console.log(location); // "Gotham"

// ---------------------------------------------------------
// 6B. The Spread Operator (...) for Objects
// ---------------------------------------------------------
// Used to make copies or merge objects together.

let baseStats = { hp: 100, mana: 50 };
let gearStats = { armor: 20, attack: 15 };

// Merge them together into a brand new object!
let completeCharacter = { ...baseStats, ...gearStats, name: "Arthur" };
console.log(completeCharacter); 
// Output: { hp: 100, mana: 50, armor: 20, attack: 15, name: 'Arthur' }


// ============================================================================
// PART 7: OBJECT-ORIENTED BASICS (Classes & Instantiation)
// ============================================================================
/*
 * What if we need to create 100 "User" objects? Writing 100 literals {} is bad.
 * We use a "Class", which acts as a BLUEPRINT for creating multiple objects 
 * that share the same structure.
 */

class User {
    // The constructor is the setup function that runs when we build a new User.
    constructor(username, email) {
        this.username = username;
        this.email = email;
        this.isActive = true;
    }

    // Methods go outside the constructor
    login() {
        console.log(`${this.username} has logged in.`);
    }
}

// We use the 'new' keyword to build objects from our Blueprint.
let user1 = new User("JohnDoe", "john@email.com");
let user2 = new User("JaneSmith", "jane@email.com");

user1.login(); // Output: JohnDoe has logged in.


// ============================================================================
// PART 8: ARRAYS OF OBJECTS (Reviewing Your Practice Code!)
// ============================================================================

/*
 * Your practice code was EXCELLENT. You successfully created objects, methods, 
 * an array of objects, accessed specific indices, and accumulated a total cost!
 * 
 * Let's look at one specific bug you encountered and fix it.
 */

let myWishlist =[
    {gadget: "iphone15", price: 800, qty: 2},
    {gadget: "appleTV", price: 150, qty: 1},
    {gadget: "starlink", price: 600, qty: 1},
    {gadget: "macbookPro", price: 2500, qty: 1},
    {gadget: "solarSetup", price: 3000, qty: 2}
];

// YOUR CODE: console.log(`the gadgets you have are: ${myWishlist.gadget}`);
// WHY IT FAILED: 'myWishlist' is an ARRAY. Arrays do not have a property called 
// 'gadget'. Only the objects *inside* the array have that property.

// THE FIX: We use the Array .map() method we learned in Topic 5 to extract 
// just the names of the gadgets into a new array, and then .join() them!
let justTheGadgetNames = myWishlist.map(item => item.gadget).join(", ");
console.log(`The gadgets you have are: ${justTheGadgetNames}`);
// Output: The gadgets you have are: iphone15, appleTV, starlink, macbookPro, solarSetup

// YOUR REDUCE LOOP (Perfect logic! Let's write it using the modern .reduce() method):
let wishlistTotal = myWishlist.reduce((total, item) => {
    return total + (item.price * item.qty);
}, 0);

console.log(`You ambitious tech bro, your wishlist total is a whopping $${wishlistTotal}`);
// Output: You ambitious tech bro, your wishlist total is a whopping $10850


/**
 * ============================================================================
 * SUMMARY OF TOPIC 6
 * ============================================================================
 * 1. CREATION: Key-Value pairs inside {}.
 * 2. ACCESS: Dot notation (obj.key) vs Bracket notation (obj["key"]).
 * 3. METHODS: Functions inside objects. Never use arrow functions for methods!
 * 4. 'this': Refers to the object itself.
 * 5. SAFE NAVIGATION: Optional Chaining (?.) prevents crashes on undefined data.
 * 6. ITERATION: for...in loop, Object.keys(), Object.values(), Object.entries().
 * 7. ES6 FEATURES: Destructuring to unpack, Spread (...) to merge/copy.
 * 8. CLASSES: Blueprints for creating multiple objects of the same shape.
 * 
 * Your mastery of Data Structures (Arrays & Objects) is complete!
 * Whenever you are ready, paste your notes for Topic 7: DOM Manipulation!
 */