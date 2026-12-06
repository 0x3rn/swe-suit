// create a function to calculate the area of a rectangle
function calculateRectangleArea(length, width) {
    return length * width;
}

// create a function to calculate the area of a circle
function calculateCircleArea(radius) {
    return Math.PI * radius * radius;
}

// create a function to calculate the area of a triangle
function calculateTriangleArea(base, height) {
    return 0.5 * base * height;
}

// export the functions for use in other files
module.exports = {
    calculateRectangleArea,
    calculateCircleArea,
    calculateTriangleArea
};

let length = 5;
let width = 10;
console.log(`Area of Rectangle: ${calculateRectangleArea(length, width)}`);

let radius = 7;
console.log(`Area of Circle: ${calculateCircleArea(radius)}`);

let base = 8;
let height = 6;
console.log(`Area of Triangle: ${calculateTriangleArea(base, height)}`);

function greet(name) {
    return `Hello, ${name}!`;
}

console.log(greet("Alice"));
console.log(greet("Bob"));
console.log(greet("Charlie"));

// create a multiplier function
function createMultiplier(factor){
    return function(number) {
        return number * factor;
    }
}
let triple = createMultiplier(3);
console.log(triple(5));

// convert miles to kilometers
function convertMilesToKilometers(number){
    return number / 0.62137
}
let miles = convertMilesToKilometers(3)
console.log(miles)