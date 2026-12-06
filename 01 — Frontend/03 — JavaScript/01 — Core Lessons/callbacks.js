/**
 * ============================================================================
 * JAVASCRIPT CALLBACKS: AN EXTENSIVE STUDY FOR BEGINNERS
 * ============================================================================
 * 
 * Welcome to the world of JavaScript! You are about to learn one of the most 
 * fundamental and important concepts in the entire language: Callbacks.
 * 
 * We are going to build this up step-by-step using real-life analogies, simple 
 * code, and deeper mechanics. By the end, you will understand what callbacks 
 * are, why we need them, and how to use them like a pro.
 */


/*
 * ----------------------------------------------------------------------------
 * 1. WHAT IS A CALLBACK? (THE REAL-LIFE ANALOGY)
 * ----------------------------------------------------------------------------
 * Imagine you go to a restaurant and order a pizza. 
 * Does the cashier make you stand frozen at the counter for 20 minutes? No. 
 * They give you a pager and say, "Go sit down. When the pizza is ready, 
 * I WILL CALL YOU BACK."
 * 
 * In JavaScript:
 * - You = the JavaScript program.
 * - Baking the pizza = a task that takes time (like downloading an image).
 * - The pager = the Callback Function.
 * 
 * TECHNICAL DEFINITION: A callback is simply a function that you pass into 
 * *another* function as an argument, to be executed (called back) later.
 */


/*
 * ----------------------------------------------------------------------------
 * 2. THE GOLDEN RULE: FUNCTIONS ARE "VALUES"
 * ----------------------------------------------------------------------------
 * To understand callbacks, you must know: Functions are treated just like 
 * any other value (like strings, numbers, or arrays). You can save them in 
 * variables, and you can pass them into other functions.
 */

// A normal variable
const myName = "Alice";

// A function saved in a variable
const sayHello = function() {
    console.log("Hello there!");
};


/*
 * ----------------------------------------------------------------------------
 * 3. WRITING YOUR FIRST CALLBACK
 * ----------------------------------------------------------------------------
 * Let’s write code for our pizza restaurant. We need a main function that 
 * makes pizza, and a callback function that runs when it's done.
 */

// Step 1: We create our callback function
function eatPizza() {
    console.log("Yay! I am eating the pizza!");
}

// Step 2: We create the main function with a parameter called 'callback'
function orderPizza(pizzaType, callback) {
    console.log(`Baking a ${pizzaType} pizza...`);
    
    // Once the pizza is baked, we execute the callback!
    callback(); 
}

// Step 3: Let's run it!
orderPizza("Pepperoni", eatPizza);

/*
 * 🚨 CRITICAL BEGINNER MISTAKE:
 * Notice there are NO parentheses after `eatPizza` when we pass it above.
 * - eatPizza()  => Executes the function immediately.
 * - eatPizza    => Passes the instructions to be run later.
 */


/*
 * ----------------------------------------------------------------------------
 * 4. ANONYMOUS FUNCTIONS (THE SHORTHAND)
 * ----------------------------------------------------------------------------
 * If we only use a callback once, we don't bother naming it. We create it 
 * directly inside the parentheses. This is an "anonymous function".
 */

orderPizza("Mushroom", function() {
    console.log("Yay! I am eating the mushroom pizza!");
});

// Today, modern JavaScript uses Arrow Functions to make this even shorter:
orderPizza("Mushroom", () => {
    console.log("Yay! I am eating the mushroom pizza!");
});


/*
 * ----------------------------------------------------------------------------
 * 5. PASSING DATA INTO A CALLBACK
 * ----------------------------------------------------------------------------
 * Often, the main function needs to give data *back* to your callback function.
 */

function calculateSum(num1, num2, callback) {
    let sum = num1 + num2;
    // The main function passes the 'sum' into the callback
    callback(sum); 
}

// We define our callback to EXPECT some data (the result)
calculateSum(5, 10, function(result) {
    console.log("The answer is: " + result); 
    // Output: The answer is: 15
});


/*
 * ----------------------------------------------------------------------------
 * 6. SYNCHRONOUS VS. ASYNCHRONOUS CALLBACKS
 * ----------------------------------------------------------------------------
 * 
 * A. SYNCHRONOUS CALLBACKS (Execute Immediately)
 * JavaScript waits for the callback to finish before moving to the next line.
 */

const numbers = [1, 2, 3];

// 'forEach' takes a callback and runs it for every item immediately.
numbers.forEach(function(number) {
    console.log(number * 2); 
});
console.log("This runs LAST.");
// Output: 2, 4, 6, "This runs LAST."

/*
 * B. ASYNCHRONOUS CALLBACKS (Execute Later)
 * JavaScript is single-threaded. To prevent freezing your website, it pushes 
 * time-consuming tasks to the background and keeps running the rest of the 
 * code. When the task finishes, it runs the callback.
 */

console.log("1. I ordered the pizza.");

// setTimeout waits a certain amount of milliseconds before running its callback
setTimeout(function() {
    console.log("3. The pizza is ready!"); // This is the callback
}, 3000); // Wait 3 seconds (3000 milliseconds)

console.log("2. I am checking my Instagram.");

/*
 * Output:
 * 1. I ordered the pizza.
 * 2. I am checking my Instagram.
 * (3 seconds pass...)
 * 3. The pizza is ready!
 */


/*
 * ----------------------------------------------------------------------------
 * 7. REAL-WORLD PLACES YOU WILL USE CALLBACKS
 * ----------------------------------------------------------------------------
 */

// Example 1. Clicking Buttons (Event Listeners)

const myButton = document.getElementById("submit-btn");
myButton.addEventListener("click", function() {
    console.log("Button was clicked!");
});


// Example 2. Array Operations (Map, Filter, Reduce)
const names = ["John", "Paul", "George"];
const uppercaseNames = names.map((name) => {
    return name.toUpperCase();
});


/*
 * ----------------------------------------------------------------------------
 * 8. THE ERROR-FIRST CALLBACK PATTERN
 * ----------------------------------------------------------------------------
 * When fetching data, things can fail. In this pattern, the first parameter 
 * of the callback is ALWAYS an 'error'. If it's null, it succeeded!
 */

function downloadFile(fileName, callback) {
    console.log(`Downloading ${fileName}...`);
    
    // Simulating a random failure or success
    let didFail = Math.random() > 0.5; 
    
    if (didFail) {
        callback("ERROR: Internet connection lost!", null);
    } else {
        callback(null, "File data goes here!");
    }
}

downloadFile("movie.mp4", function(error, data) {
    if (error) {
        console.log("Uh oh! " + error);
    } else {
        console.log("Success! Here is the data: " + data);
    }
});


/*
 * ----------------------------------------------------------------------------
 * 9. THE DARK SIDE: "CALLBACK HELL"
 * ----------------------------------------------------------------------------
 * If you do many asynchronous things in a row, you have to nest callbacks 
 * inside each other. This sideways pyramid is called "Callback Hell".
 * It is hard to read and extremely difficult to catch errors.
 */

/*
getUserProfile(function(user) {
    getUserPosts(user.id, function(posts) {
        getPostComments(posts[0].id, function(comments) {
            getCommentAuthor(comments[0].authorId, function(author) {
                console.log("Finally got the author: " + author.name);
            });
        });
    });
});
*/


/*
 * ----------------------------------------------------------------------------
 * 10. THE MODERN SOLUTION: PROMISES AND ASYNC/AWAIT
 * ----------------------------------------------------------------------------
 * To fix Callback Hell, JS introduced Promises and Async/Await. 
 * Instead of passing a callback IN, the function RETURNS a Promise.
 * (Note: You don't need to master this today, but you need to know it exists!)
 */


/*
// ❌ The old Callback way:
fetchData(function(error, data) {
    if (error) console.error(error);
    else console.log(data);
});

// ✅ The modern Promise way:
fetchData()
  .then(data => console.log(data))
  .catch(error => console.error(error));

// 🔥 The ultra-modern Async/Await way:
async function getMyData() {
    try {
        const data = await fetchData();
        console.log(data);
    } catch (error) {
        console.error(error);
    }
}
*/


/**
 * ============================================================================
 * SUMMARY CHECKLIST FOR BEGINNERS
 * ============================================================================
 * 1. Definition: A function passed to another function to be run later.
 * 2. Passing, not executing: Pass `myFunc`, not `myFunc()`. No parentheses!
 * 3. Synchronous: Happens immediately (like looping through an array).
 * 4. Asynchronous: Happens later so the browser doesn't freeze (like timers).
 * 5. Anonymous: Use `function() {}` or `() => {}` directly in the arguments.
 * 6. Next steps: Once comfortable here, study "JavaScript Promises" next.
 * 
 * You now know everything you need to know about callbacks to write confident 
 * JavaScript code!
 * ============================================================================
 */