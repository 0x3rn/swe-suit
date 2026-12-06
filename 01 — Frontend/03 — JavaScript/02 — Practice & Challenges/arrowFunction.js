const add = (num1, num2) => {
  return num1 + num2;
};

// Or, even shorter if it's a single expression:
const addShort = (num1, num2) => num1 + num2;

console.log(add(4, 6)); // Output: 10



const greet = (name) => {
  return `Hello, ${name}!`;
};

// If it's a single line, you can make it even shorter!
const sum = (a, b) => a + b;

greet('Charlie'); // Returns "Hello, Charlie!"
sum(5, 10);     // Returns 15