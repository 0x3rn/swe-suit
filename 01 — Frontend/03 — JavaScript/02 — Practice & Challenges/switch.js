// switch structure example

let day = 3;

switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thursday");
        break;
    case 5:
        console.log("Friday");
        break;
    case 6:
        console.log("Saturday");
        break;
    case 7:
        console.log("Sunday");
        break;
    default:
        console.log("Invalid day");
}

// switch structure example for boolean values

let num1 = 10;

switch (true) {
    case (num1 === 15):
        console.log("num1 is equal to 15");
        break;
    case (num1 > 15):
        console.log("num1 is greater than 15");
        break;
    case (num1 < 15):
        console.log("num1 is less than 15");
        break;
    default:
        console.log("Unexpected case");
}

// breaks are needed if you only want one argument output, don't use the break if you want more than one argument output i.e it will output all arguments that fall within your argument.

//switch structure exercise for grading system
// Fixed: use && (both bounds must be true) and add break so it stops at the matching grade!

let grade = 90;

switch (true){
    case (grade >= 90):
        console.log("A");
        break;
    case (grade >= 80 && grade < 90):
        console.log("B");
        break;
    case (grade >= 70 && grade < 80):
        console.log("C");
        break;
    case (grade >= 60 && grade < 70):
        console.log("D");
        break;
    default:
        console.log("F");
}

// switch (true) is used when you're not trying to match your set of arguments against a fixed variable rather you're trying to know which of the arguments value is true, this turns the switch statement into a chain of "if-else-if" conditions, this also a tool to use for complex decision making based on various criteria 