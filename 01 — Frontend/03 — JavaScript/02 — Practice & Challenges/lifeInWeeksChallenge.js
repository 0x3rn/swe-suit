// 1. Define the functions strictly to RETURN values, not assign them.
function calculateWeeks(age){
    return (90 - age) * 52;
}

function calculateDays(age){
    return (90 - age) * 365;
}

function calculateMonths(age){
    return (90 - age) * 12;
}

// 2. Call the functions and STORE the results in new variables.
var weeksLeft = calculateWeeks(24);
var daysLeft = calculateDays(24);
var monthsLeft = calculateMonths(24);

// 3. Use the variables in the console log.
console.log('You have ' + daysLeft + ' days, ' + weeksLeft + ' weeks, and ' + monthsLeft + ' months left.');



// how to put everything under one function

function lifeRemaining(age) {
    // 1. Calculate the years remaining first
    var yearsLeft = 90 - age;
    
    // 2. Calculate the other units based on yearsLeft
    // (It's cleaner to use yearsLeft rather than (90-age) every time)
    var days = yearsLeft * 365;
    var weeks = yearsLeft * 52;
    var months = yearsLeft * 12;

    // 3. Log the final string directly
    console.log("You have " + days + " days, " + weeks + " weeks, and " + months + " months left.");
}

// Usage
lifeRemaining(24);