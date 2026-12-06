// loops are used to repeat a block of statements for a certain number of time or until a certain condition is met
// for loop has 3 arguments: initialization, condition, and increment/decrement
// initialization is where you set a starting point for your loop counter variable
// e.g let i = 0; (this initializes the loop counter variable i to start from 0)
// condition is where you set the condition that must be true for the loop to continue executing
// e.g i < 5; (this means the loop will continue executing as long as i is less than 5)
// increment/decrement is where you specify how the loop counter variable should change after each iteration
// e.g i++ (this increments the value of i by 1 after each iteration)
// the loop will stop executing when the condition evaluates to false
for (let i = 0; i < 5; i++) {
    console.log('This is loop number ' + i);
}
// the loop will print the message 5 times with the current loop number from 0 to 4

// you can have an inner loop inside an outer loop, this is called a nested loop, the inner loop will complete all its iterations for each iteration of the outer loop
for (let i = 1; i <= 3; i++) { // outer loop
    console.log('Outer loop iteration: ' + i);
    for (let j = 1; j <= 2; j++) { // inner loop
        console.log('  Inner loop iteration: ' + j);
    }
}
// the outer loop runs 3 times, and for each iteration of the outer loop, the inner loop runs 2 times

// you can skip certain iterations using the 'continue' statement, which will skip the current iteration and move to the next one
for (let i = 0; i < 10; i++) {
    if (i % 2 === 0) { // check if i is even
        continue; // skip the rest of the loop for even numbers
    }
    console.log('Odd number: ' + i);
}
// this loop will only print odd numbers from 0 to 9

// you can also exit a loop prematurely using the 'break' statement, which will terminate the loop entirely
for (let i = 0; i < 10; i++) {
    if (i === 5) {
        break; // exit the loop when i equals 5
    }
    console.log('Number: ' + i);
}
// this loop will print numbers from 0 to 4 and then exit when i reaches 5

// another example of a loop is when a variable is redeclared inside the loop
/* what happens when you put a variable in a block?
    A block is defined by curly braces {}. Variables declared with let or const inside a block are scoped to that block. This means they cannot be accessed outside of it. In the example above, the variable 'test' declared inside the loop is separate from the 'test' declared outside the loop. Each iteration of the loop creates a new instance of 'test' scoped to that iteration.*/
for (let i = 0; i < 5; i++) {
    let test = 0;
    test++;
    console.log('The value of test is: ' + test);
}

let test = 0; // Declared once, outside the loop
for (let i = 0; i < 5; i++) {
    test++;
    console.log('The value of test is: ' + test);
}

