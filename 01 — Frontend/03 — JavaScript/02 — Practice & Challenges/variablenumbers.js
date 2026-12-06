let num1 = 10.6;
let num2 = 4;

let sum = num1 + num2;
console.log('The sum of ' + num1 + ' and ' + num2 + ' is: ' + sum);

let difference = num1 - num2;
console.log('The difference when ' + num2 + ' is subtracted from ' + num1 + ' is: ' + difference);

let product = num1 * num2;
console.log('The product of ' + num1 + ' and ' + num2 + ' is: ' + product);

let divide = num1 / num2;
console.log('The quotient when ' + num1 + ' is divided by ' + num2 + ' is: ' + divide);

let remainder = num1 % num2;
console.log('The remainder when ' + num1 + ' is divided by ' + num2 + ' is: ' + remainder);

let exponentiation = num1 ** num2;
console.log(num1 + ' raised to the power of ' + num2 + ' is: ' + exponentiation);

let incrementNum1 = ++num1;
console.log('After incrementing, num1 is: ' + incrementNum1);

let decrementNum2 = --num2;
console.log('After decrementing, num2 is: ' + decrementNum2);

let floorNum1 = Math.floor(num1);
console.log('The largest integer less than or equal to num1 (' + num1 + ') is: ' + floorNum1);

let ceilNum2 = Math.ceil(num2);
console.log('The smallest integer greater than or equal to num2 (' + num2 + ') is: ' + ceilNum2);

let roundNum1 = Math.round(num1);
console.log('num1 (' + num1 + ') rounded to the nearest integer is: ' + roundNum1);

let maxNum = Math.max(num1, num2);
console.log('The maximum of num1 (' + num1 + ') and num2 (' + num2 + ') is: ' + maxNum);

let minNum = Math.min(num1, num2);
console.log('The minimum of num1 (' + num1 + ') and num2 (' + num2 + ') is: ' + minNum);   

/* more operators include:
num1 += num2; (this adds the value of num2 to num1 and reassigns the result to num1 to replace its original value)
num1 -= num2; (this subtracts the value of num2 from num1 and reassigns the result to num1 to replace its original value)
num1 *= num2; (this multiplies the value of num1 by num2 and reassigns the result to num1 to replace its original value)
num1 /= num2; (this divides the value of num1 by num2 and reassigns the result to num1 to replace its original value)
num1 %= num2; (this gets the remainder of num1 divided by num2 and reassigns the result to num1 to replace its original value)
num1 **= num2; (this raises num1 to the power of num2 and reassigns the result to num1 to replace its original value)
the ? : operator (ternary operator) which is a shorthand for an if-else statement. e.g let result = (condition) ? value1 (display if the condition is true) : value2 (else display this message/string if the condition is false);
*/