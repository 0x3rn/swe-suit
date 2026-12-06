// to get the product of numbers from 1 to 10 multiplied by 5
for(let i = 1; i <= 10; i++){
    let product = i * 5;
    console.log('The product of ' + i + ' and 5 is: ' + product);
}
// to find the sum of all the products from 1 to 10 multiplied by 5
let sum = 0;
for(let i = 1; i <= 10; i++){
    let product = i * 5;
    sum += product; // sum = sum + product
}
console.log('The sum of all products from 1 to 10 multiplied by 5 is: ' + sum);

// to skip iterations 4 and 7
for(let i = 1; i <= 10; i++){
    if(i === 4 || i === 7){
        continue;
    }
    console.log(i);
}

// to skip iterations when the number is even
for(let i = 1; i <= 10; i++){
    if(i % 2 === 0){
        continue;
    }
    console.log(i);
}

// to skip iterations when the number is odd
for(let i = 1; i <= 10; i++){
    if(i % 2 !== 0){
        continue;
    }
    console.log(i);
}
