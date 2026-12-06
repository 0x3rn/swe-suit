// 1. Create a new JavaScript file called challenge7.js.
// 2. Create a closure called ATM.
// 3. When called it will accept an account number.
// 4. Give the account an opening balance of 0.
// 5. Have a function block for deposits. The deposit must be greater than 0. Also show that the deposit was successful.
// 6. Have a function block for withdrawals. But make sure withdrawals do not bring the balance below 0. 
// Also, the withdrawal must be greater than 0. Finally, remind the user to take their money from the slot.
// 7. Have the ability to retrieve the account number and the balance.


//JavaScript Solution Code

// 2. Create a closure called ATM.
// 3. When called it will accept an account number.

function ATM(accountNumber){

    // 4. Give the account an opening balance of 0.
    // This variable is "private" and can only be changed by the functions below.

    let acctBalance = 0;

    // 5. Have a function block for deposits.

    function deposit(amount){
        // Check if the deposit amount is greater than 0
        if(amount > 0){
            acctBalance += amount // Add amount to balance
            console.log("Your deposit of $" + amount + "was successful")
        }
        else if(amount <= 0){
            console.log("Your deposit of " + amount + "was unsuccessful")
        }
    }

    // 6. Have a function block for withdrawals.

    function withdrawal(amount){
        // Fixed: withdrawal must be > 0 and can bring balance down to 0 (>= 0)
        if(amount <= 0){
            console.log("Your withdrawal must be greater than 0");
        }
        else if(acctBalance - amount >= 0){
            acctBalance -= amount;
            console.log("Your withdrawal of $" + amount + " was successful. Please take your money from the slot.");
        }
        else {
            console.log("Your withdrawal was unsuccessful (insufficient funds)");
        }
    }

    // 7. Have the ability to retrieve the account number and the balance.
    // These are helper functions to "peek" at the private variables.

    function getAccountNumber(){
        return accountNumber;
    }
    function getBalance(){
        return acctBalance;
    }

    // *** CRITICAL STEP ***
    // We must RETURN an object containing the functions we want to expose.
    // This creates the "Public Interface" for my closure.

    return {
        deposit: deposit,
        withdrawal: withdrawal,
        getAccountNumber: getAccountNumber,
        getBalance: getBalance
    };
}

// --- TESTING THE CODE ---

// Create an instance of the ATM closure
let banking = ATM(9876667); 

// Check initial details
console.log("Account Number:", banking.getAccountNumber());
console.log("Current Balance:", banking.getBalance());

console.log("---"); // Separator for readability

// Test Deposit
banking.deposit(100); 
console.log("New Balance:", banking.getBalance());

console.log("---");

// Test Withdrawal
banking.withdrawal(50);
console.log("New Balance:", banking.getBalance());

console.log("---");

// Test Overdraft (Withdraw too much)
banking.withdrawal(1000);