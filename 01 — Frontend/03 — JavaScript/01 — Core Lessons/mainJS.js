/* 
   =================================================================
   JAVASCRIPT ZERO-TO-HERO: THE EXECUTABLE TEXTBOOK
   =================================================================
   Instructions:
   1. Read the comments (grey text) to understand the concept.
   2. Look at the code below the comments to see how it's done.
   3. Check your Console output to see the results of the code!
*/

console.log("%c STARTING JAVASCRIPT TUTORIAL... ", "background: green; color: white; padding: 5px; font-weight: bold;");

// =================================================================
// PHASE 1: VARIABLES & DATA
// =================================================================
console.log("\n--- PHASE 1: VARIABLES ---");

// 1. let: Used for values that change
let score = 10;
console.log("Original Score:", score);
score = 20; // We change the value
console.log("New Score:", score);

// 2. const: Used for values that CANNOT change
const pi = 3.14159;
console.log("Value of PI:", pi);
// pi = 3; // <-- If you uncomment this, the code will crash!

// 3. Data Types
let userName = "Alice";      // String
let userAge = 25;            // Number
let isLearning = true;       // Boolean
let unknownBox;              // Undefined (declared but empty)
let emptyBox = null;         // Null (intentionally empty)

console.log("Types check:", typeof userName, typeof userAge, typeof isLearning);


// =================================================================
// PHASE 2: LOGIC & CONTROL FLOW
// =================================================================
console.log("\n--- PHASE 2: LOGIC ---");

// 1. Comparison
// Always use === (strict equality)
const myNumber = 5;
const myString = "5";

console.log("Is 5 == '5'? ", myNumber == myString);   // true (Bad practice: ignores type)
console.log("Is 5 === '5'?", myNumber === myString);  // false (Good practice: checks type)

// 2. If / Else
let hour = 14; // 2:00 PM

if (hour < 12) {
    console.log("Time check: Good Morning");
} else if (hour < 18) {
    console.log("Time check: Good Afternoon");
} else {
    console.log("Time check: Good Evening");
}

// 3. Logical Operators (&& = AND, || = OR)
let hasLaptop = true;
let hasInternet = false;

if (hasLaptop && hasInternet) {
    console.log("Status: You can code online.");
} else if (hasLaptop || hasInternet) {
    console.log("Status: You have some tools, but not all.");
}


// =================================================================
// PHASE 3: LOOPS
// =================================================================
console.log("\n--- PHASE 3: LOOPS ---");

// 1. For Loop (Runs a specific number of times)
console.log("Counting with For Loop:");
for (let i = 1; i <= 3; i++) {
    console.log(`Count: ${i}`);
}

// 2. While Loop (Runs while a condition is true)
let fuel = 3;
console.log("Driving with While Loop:");
while (fuel > 0) {
    console.log(`Vroom... Fuel left: ${fuel}`);
    fuel--; // Decrease fuel by 1 (Important! or loop never ends)
}


// =================================================================
// PHASE 4: FUNCTIONS
// =================================================================
console.log("\n--- PHASE 4: FUNCTIONS ---");

// 1. Traditional Function
function greetUser(name) {
    return "Hello, " + name + "!";
}
console.log(greetUser("Beginner"));

// 2. Arrow Functions (Modern ES6 syntax)
// This is how you will write functions in React/Modern JS
const multiply = (a, b) => a * b;

let result = multiply(5, 4);
console.log("Arrow Function Result (5 * 4):", result);


// =================================================================
// PHASE 5: ARRAYS & OBJECTS (Complex Data)
// =================================================================
console.log("\n--- PHASE 5: ARRAYS & OBJECTS ---");

// 1. Arrays (Lists)
const techStack = ["HTML", "CSS", "JavaScript"];

// Adding to the list
techStack.push("React"); 

console.log("My Tech Stack:", techStack);
console.log("First item:", techStack[0]); // Computers start at 0

// Looping through an array (The Modern Way)
techStack.forEach((tech) => {
    console.log(`I am learning: ${tech}`);
});

// 2. Objects (Key-Value Pairs)
const hero = {
    name: "Bruce Wayne",
    alias: "Batman",
    gear: ["Cape", "Mask"],
    
    // Method (Function inside object)
    revealIdentity: function() {
        console.log(`I am actually ${this.name}`);
    }
};

console.log("Hero Alias:", hero.alias);
console.log("First Gear Item:", hero.gear[0]);
hero.revealIdentity();


// =================================================================
// PHASE 6: ES6 MODERN FEATURES
// =================================================================
console.log("\n--- PHASE 6: MODERN JS (ES6) ---");

// 1. Template Literals (using backticks ` `)
// Allows variables inside strings easily
const mood = "Happy";
console.log(`I am feeling ${mood} today.`); // No more " + " + " mess

// 2. Destructuring (Unpacking objects)
const person = { firstName: "John", job: "Developer" };

// Instead of: let job = person.job;
const { firstName, job } = person; 
console.log(firstName, "is a", job);

// 3. Map (Transforming arrays)
// Very important for React
const numbers = [1, 2, 3];
const doubled = numbers.map(num => num * 2);
console.log("Original:", numbers);
console.log("Doubled (via Map):", doubled);


// =================================================================
// PHASE 7: ASYNC JAVASCRIPT
// =================================================================
console.log("\n--- PHASE 7: ASYNC/AWAIT ---");

// Simulating fetching data from a server (Mocking an API)
const fakeFetch = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({ data: "Secret Data Loaded!" });
        }, 1500); // Waits 1.5 seconds
    });
};

// Async Function
const getData = async () => {
    console.log("Loading data... (waiting 1.5s)");
    
    try {
        const response = await fakeFetch(); // Code pauses here until done
        console.log("Success:", response.data);
    } catch (error) {
        console.log("Error:", error);
    }
};

// We call it here
getData();


// =================================================================
// PHASE 8: CLASSES (OOP)
// =================================================================
console.log("\n--- PHASE 8: CLASSES ---");

class Car {
    constructor(brand, year) {
        this.brand = brand;
        this.year = year;
    }

    honk() {
        console.log(`${this.brand} goes BEEP BEEP!`);
    }
}

const myRide = new Car("Toyota", 2022);
myRide.honk();


// =================================================================
// PHASE 9: THE DOM (WEB INTERACTION)
// =================================================================
console.log("\n--- PHASE 9: THE DOM ---");

/* 
   NOTE: This part usually requires a webpage (HTML).
   Since this is a script, I will simulate what the code would look like.
*/

// Imagine <button id="btn">Click Me</button> exists on the page.

// 1. Select
// const btn = document.getElementById("btn");

// 2. Listen
// btn.addEventListener("click", () => {
//     alert("You clicked me!");
//     document.body.style.backgroundColor = "pink";
// });

console.log("(DOM code skipped because we might not be in a browser environment, but read the code comments!)");

console.log("%c \nTUTORIAL COMPLETE! ", "background: green; color: white; padding: 5px;");