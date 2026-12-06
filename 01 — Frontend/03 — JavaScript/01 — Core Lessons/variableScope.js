/* Variable Scope: Where Can You See a Variable?

"scope" is the visibility or accessibility of a variable. 
It determines where in your code you can use (read and write to) a particular variable.
JavaScript has two main types of scope when it comes to functions:

Global Scope: Variables declared outside any function have global scope. 
 This means they can be accessed from anywhere in your code – inside functions, outside functions, everywhere!
Function Scope (or Block Scope with let and const): Variables declared inside a function have function scope.  
 This means they are only accessible within that function and any functions nested inside it (more on nesting later). 
  With the introduction of let and const in ES6 (modern JavaScript), you also have block scope, 
  which applies to code blocks within curly braces {} (like inside if statements or loops). */


let globalVariable = "I'm a global variable"; // Declared outside any function - Global Scope

function myFunction() {
  let functionVariable = "I'm a function variable"; // Declared inside myFunction - Function Scope
  console.log(globalVariable);   // Accessible: Can read the global variable
  console.log(functionVariable); // Accessible: Can read the function variable

  if (true) {
    let blockVariable = "I'm a block variable"; // Declared inside an if block - Block Scope
    console.log(blockVariable);  // Accessible: Can read the block variable
  }

  //console.log(blockVariable); // Error! blockVariable is not defined here (outside the if block)
}

myFunction(); // Call the function to execute its code

console.log(globalVariable);   // Accessible: Can read the global variable
// console.log(functionVariable); // Error! functionVariable is not defined here (outside myFunction)

/* Key Takeaways about Scope:

Variables declared with var inside a function have function scope.
Variables declared with let or const inside a function (or block) have block scope.
Trying to access a variable outside its scope will result in an error (usually "ReferenceError: [variable name] is not defined"). */

function createMultiplier(factor) {
  // 'factor' exists in this outer scope
  return function(number) {
    // This inner function "remembers" the 'factor'
    return number * factor;
  };
}

const double = createMultiplier(2); // Creates a function where factor is 2
const triple = createMultiplier(3); // Creates a function where factor is 3

console.log(double(10)); // 20
console.log(triple(10)); // 30