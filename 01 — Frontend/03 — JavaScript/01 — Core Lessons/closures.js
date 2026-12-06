/* A closure is essentially the ability of a function to "remember" and access variables from its surrounding scope,
 even after that outer function has finished executing.

Why do closures exist?  They're a natural consequence of how JavaScript handles function execution and scope. */

function outerFunction() {
  let outerVariable = "Hello from outer!";

  function innerFunction() {
    console.log(outerVariable); // Accessing outerVariable from the inner function
  }

  return innerFunction; // Returning the inner function
}

let myClosure = outerFunction(); // Calling outerFunction and storing the returned innerFunction in a variable

myClosure();  // Output: Hello from outer!


/* Explanation:

outerFunction() is called, and it declares a variable outerVariable.
innerFunction() is defined inside outerFunction().
 This means innerFunction() has access to the scope of outerFunction(), including outerVariable.
outerFunction() returns innerFunction().
 This is crucial! It's not executing innerFunction() yet; it’s just returning the function itself.
myClosure now holds a reference to innerFunction().
When we call myClosure(), it executes innerFunction().
 Even though outerFunction() has already finished executing (and its scope should be gone),
  innerFunction() still remembers and can access outerVariable because of the closure. */

/* Why are Closures Useful?

Data Encapsulation: Closures allow you to create private variables and methods within a function.
 This helps protect data from being accessed or modified directly from outside the function,
  promoting better code organization and preventing accidental errors.
Event Handling: Closures are commonly used in event handling (e.g., when a button is clicked).
 The closure allows the event handler function to access variables from the scope where it was defined.
Callbacks: Closures are essential when working with asynchronous operations (like AJAX requests)
 where you need to remember variables from the scope where the callback function was defined.
Module Pattern: Closures are a key component of the module pattern,
 which is a way to organize your JavaScript code into reusable modules. */




function calculation(num1){
  let result = num1;
  return{
    add: function(num2){
      result += num2;
    },
    subtraction: function(num2){
      result -= num2;
    },
    multiplication: function(num2){
      result *= num2;
    },
    division: function(num2){
      result /= num2;
    },
    getResult: function(){
      return result;
    }
  }
}

let myCalc = calculation(0);
myCalc.add(43);
console.log(myCalc.getResult())

// Detailed line-by-line annotated version of the calculator closure above:
function createAnnotatedCalculator(num1) { // Takes an initial number as input
  let result = num1; // Private state stored inside the closure
  return {
    add(num2) {
      result += num2; // Mutates the closed-over 'result' variable
      return this;    // Returning 'this' lets you chain calls!
    },
    subtraction(num2) {
      result -= num2;
      return this;
    },
    multiplication(num2) {
      result *= num2;
      return this;
    },
    division(num2) {
      result /= num2;
      return this;
    },
    getResult() {
      return result; // Exposes the private value safely
    }
  };
}

let myCalcII = createAnnotatedCalculator(0);
myCalcII.add(43).subtraction(3); // Chainable because each method returns 'this'!
console.log(myCalcII.getResult()); // Output: 40

/* Key Takeaways from the Comments:**

*   **Closures are Key:** The methods within the returned object (add, subtraction, etc.) form closures. They "remember" and have access to the `result` variable declared within the outer `calculation` function, even after that function has finished executing.
*   **Encapsulation:** The `result` variable is effectively private to the calculator object. You can't directly access or modify it from outside; you must use the provided methods (add, subtraction, etc.).
*   **Chainable Operations:** The calculator allows you to chain operations together. You can call multiple methods in sequence to perform complex calculations. */