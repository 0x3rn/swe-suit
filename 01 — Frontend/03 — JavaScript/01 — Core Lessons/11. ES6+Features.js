/**
 * ============================================================================
 * JAVASCRIPT MASTERCLASS: TOPIC 11 - ES6+ FEATURES
 * ============================================================================
 * JavaScript's official name is ECMAScript (ES). 
 * In 2015, the language received a monumental update known as ES6 (ES2015). 
 * It revolutionized how we write JavaScript, making it cleaner and more powerful.
 * "ES6+" refers to that massive update and every annual update since.
 * 
 * In this exhaustive guide, we cover Template Literals, Advanced Destructuring,
 * Spread vs. Rest mechanics, Default Parameters, Optional Chaining, Nullish 
 * Coalescing, Logical Assignment, and a brief intro to Maps & Sets.
 * 
 * No external tutorials needed. Let's write modern, professional JavaScript.
 */


// ============================================================================
// PART 1: TEMPLATE LITERALS (String Interpolation)
// ============================================================================
/*
 * Before ES6, combining strings and variables required messy plus signs (+).
 * Now, we use Backticks ( ` ` ) and the Dollar-Curly syntax ( ${} ) to inject 
 * variables and even run JavaScript logic directly inside strings!
 */

let hero = "Batman";
let city = "Gotham";

// 1. Variable Injection
let greeting = `I am ${hero}, the protector of ${city}.`; 
console.log(greeting); // Output: I am Batman, the protector of Gotham.

// 2. Multi-line Strings
// Backticks respect the "Enter" key! No need for the old '\n' newline character.
let emailBody = `
    Hello Bruce,
    
    The Joker has escaped.
    
    Regards,
    Gordon
`;

// 3. Expression Interpolation
// You can put ANY valid JavaScript expression inside the ${} (Math, Ternary operators, Functions).
let price = 10;
let tax = 0.05;
console.log(`Your total is $${price + (price * tax)}.`); 
// Output: Your total is $10.5.

console.log(`Are you an admin? ${hero === "Batman" ? "Yes" : "No"}`); 
// Output: Are you an admin? Yes


// ============================================================================
// PART 2: ADVANCED DESTRUCTURING (Unpacking the Boxes)
// ============================================================================
/*
 * Destructuring instantly extracts values from Objects and Arrays and assigns 
 * them to variables in a single, incredibly clean line of code.
 */

// ---------------------------------------------------------
// 2A. Object Destructuring (Extract by Key Name)
// ---------------------------------------------------------
const laptop = { brand: "Apple", model: "MacBook Pro", year: 2024, color: "Space Gray" };

// Basic Extraction:
const { brand, model } = laptop;
console.log(`Brand: ${brand}, Model: ${model}`); 

// Renaming Variables (Using the colon ':'):
// "Extract 'color' but save it in a variable named 'laptopColor'"
const { color: laptopColor } = laptop;
console.log(`Color: ${laptopColor}`); 

// Default Values (Using the equals '='):
// If the property doesn't exist, use this fallback instead of 'undefined'.
const { storage = "512GB", year } = laptop;
console.log(`Storage: ${storage}, Year: ${year}`); // Storage defaults to "512GB"

// Deeply Nested Destructuring:
const employee = { name: "John", contact: { email: "john@work.com", phone: "555-1234" } };
const { contact: { email, phone } } = employee;
console.log(`Email: ${email}`); // Output: john@work.com

// ---------------------------------------------------------
// 2B. Array Destructuring (Extract by Position)
// ---------------------------------------------------------
const podium =["Gold", "Silver", "Bronze"];

// Basic Extraction (Order matters!):
const [firstPlace, secondPlace] = podium;
console.log(`1st: ${firstPlace}, 2nd: ${secondPlace}`);

// Skipping items (Leave an empty space between commas):
const [gold, , bronze] = podium;
console.log(`1st: ${gold}, 3rd: ${bronze}`);

// Swapping Variables (The ultimate Array Destructuring magic trick):
let a = 10;
let b = 20;
[a, b] = [b, a]; // Instantly swaps their values without a temporary 3rd variable!
console.log(`a is now ${a}, b is now ${b}`); // a is 20, b is 10


// ============================================================================
// PART 3: THE SPREAD OPERATOR (...) (The Unpacker)
// ============================================================================
/*
 * The Spread Operator (...) "pours out" the contents of an Array or Object.
 * It is primarily used to COPY or MERGE data safely without mutating the original.
 */

// ---------------------------------------------------------
// 3A. Array Spread
// ---------------------------------------------------------
const fruits = ["Apple", "Banana"];
const veggies =["Carrot", "Broccoli"];

// Merging arrays
const healthyFoods =[...fruits, ...veggies, "Spinach"];
console.log(healthyFoods); //["Apple", "Banana", "Carrot", "Broccoli", "Spinach"]

// ---------------------------------------------------------
// 3B. Object Spread
// ---------------------------------------------------------
const defaultSettings = { theme: "light", notifications: true };
const userPreferences = { theme: "dark" }; // User wants dark mode!

// Merging Objects (Order matters! The later ones overwrite the earlier ones).
const finalSettings = { ...defaultSettings, ...userPreferences };
console.log(finalSettings); // { theme: 'dark', notifications: true }

// ---------------------------------------------------------
// THE SPREAD TRAP (Shallow vs Deep Copy)
// ---------------------------------------------------------
// Spread creates a "Shallow Copy". If you have an Object INSIDE your Object, 
// the inner object is still passed by reference (shared)!
const user1 = { name: "Alice", stats: { level: 5 } };
const user2 = { ...user1 }; // Shallow copy

user2.name = "Bob";         // Safe! user1 name stays "Alice"
user2.stats.level = 99;     // DANGER! user1 stats.level ALSO becomes 99!
// To do a full "Deep Copy", modern JS provides: structuredClone(user1)


// ============================================================================
// PART 4: THE REST PARAMETER (...) (The Gatherer)
// ============================================================================
/*
 * If you use (...) in a function declaration, it's NOT Spread. It's Rest!
 * It "gathers up" an infinite amount of remaining arguments into an Array.
 */

function calculateTotal(currency, ...prices) {
    // 'currency' gets the first argument ("USD")
    // '...prices' bundles everything else into a real Array:[10, 20, 30]
    
    // We can use Array methods (like reduce) on 'prices' because it's a real Array!
    const total = prices.reduce((sum, price) => sum + price, 0);
    return `${currency} ${total}`;
}

console.log(calculateTotal("USD", 10, 20, 30, 40)); // Output: USD 100


// ============================================================================
// PART 5: DEFAULT PARAMETERS (The Backup Plan)
// ============================================================================
/*
 * Prevent 'undefined' values by assigning defaults right in the function definition.
 */

function createProfile(username = "Guest", role = "User") {
    console.log(`Profile: ${username} | Role: ${role}`);
}

createProfile("AdminSteve", "Admin"); // Output: Profile: AdminSteve | Role: Admin
createProfile();                      // Output: Profile: Guest | Role: User


// ============================================================================
// PART 6: OPTIONAL CHAINING (?.) (The Crash Preventer - ES2020)
// ============================================================================
/*
 * Safely access deeply nested object properties. If the property doesn't exist, 
 * it immediately stops and returns 'undefined' instead of throwing a fatal error.
 */

const gameCharacter = {
    name: "Zelda",
    inventory: {
        sword: "Master Sword"
        // Notice: No 'shield' property exists!
    }
};

// 1. Standard Optional Chaining
console.log(gameCharacter.inventory?.shield?.durability); // Output: undefined (No crash!)

// 2. Optional Chaining with Functions (Method Calls)
// Checks if the function exists before trying to run it.
gameCharacter.attack?.(); // Returns undefined if attack() doesn't exist.

// 3. Optional Chaining with Arrays
const dataList = null;
console.log(dataList?.[0]); // Output: undefined


// ============================================================================
// PART 7: NULLISH COALESCING (??) AND LOGICAL ASSIGNMENT
// ============================================================================

// ---------------------------------------------------------
// 7A. Nullish Coalescing (??) - ES2020
// ---------------------------------------------------------
/*
 * The || operator looks for ANY Falsy value (like 0, "", false).
 * The ?? operator ONLY triggers on EXACTLY `null` or `undefined`.
 * This protects valid Falsy values like a score of 0!
 */

const score = 0;

const badFallback = score || 100; // Sees 0 as Falsy. Replaces with 100. (BUG!)
const goodFallback = score ?? 100; // Sees 0 is not null/undefined. Keeps 0. (CORRECT!)
console.log(`Score: ${goodFallback}`); 

// ---------------------------------------------------------
// 7B. Logical Assignment Operators (??=, ||=, &&=) - ES2021
// ---------------------------------------------------------
// A shorthand way to assign a value conditionally.

let playerConfig = { volume: 0, difficulty: null };

// "If difficulty is null/undefined, assign it 'Normal'."
playerConfig.difficulty ??= "Normal"; 

// "If volume is falsy (it's 0, so it is), assign it 50."
playerConfig.volume ||= 50; 

console.log(playerConfig); // { volume: 50, difficulty: 'Normal' }


// ============================================================================
// PART 8: SETS AND MAPS (Modern Data Structures)
// ============================================================================
/*
 * Beyond Objects and Arrays, ES6 introduced Sets and Maps for specific use cases.
 */

// 1. SET: Like an Array, but it CANNOT contain duplicates. Great for filtering!
const rawData =[1, 1, 2, 2, 3, 4, 4, 5];
const uniqueData =[...new Set(rawData)]; 
console.log("Unique Data:", uniqueData); // Output:[1, 2, 3, 4, 5]

// 2. MAP: Like an Object, but keys can be ANYTHING (even other objects or functions), 
// and it remembers the exact insertion order.
const myMap = new Map();
myMap.set("name", "John");
myMap.set(100, "Number Key"); // The number 100 is the key!

console.log(myMap.get(100)); // Output: "Number Key"


/**
 * ============================================================================
 * SUMMARY OF TOPIC 11
 * ============================================================================
 * 1. TEMPLATE LITERALS: `${var}` makes combining strings/variables effortless.
 * 2. DESTRUCTURING: `{ a, b } = obj` unpacks data instantly. Allows renaming/defaults.
 * 3. SPREAD (...): Expands arrays/objects. Perfect for merging and shallow copying.
 * 4. REST (...): Gathers leftover function arguments into a neat array.
 * 5. DEFAULTS: `func(param = "fallback")` prevents undefined arguments.
 * 6. OPTIONAL CHAINING: `obj?.prop?.nested` prevents "Cannot read property" crashes.
 * 7. NULLISH (??): Replaces data ONLY if it is explicitly `null` or `undefined`.
 * 8. MAPS & SETS: New structures for unique lists (Set) and complex key-values (Map).
 * 
 * Your JavaScript is now modern, elegant, and professional!
 * Whenever you are ready, paste your notes for Topic 12: Web APIs (Fetch, Local Storage).
 */