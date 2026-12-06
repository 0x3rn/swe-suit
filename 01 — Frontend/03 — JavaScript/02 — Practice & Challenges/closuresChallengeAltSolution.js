/*Create a factory function atm(accountNumber) that closes over the account number and a private balance.
Expose four methods (deposit, withdraw, getAccountNumber, getBalance) that operate on the closed‑over state.
Validate inputs:
Deposits must be greater than 0.
Withdrawals must be greater than 0 and cannot reduce the balance below 0.
Log clear messages that reference the actual amount, not the function name.
*/


// Factory that creates an ATM instance with a private balance
function atm(accountNumber) {
  // Hidden state: account number and starting balance of 0
  let acctBalance = 0;

  // Public API returned to the caller
  return {
    // Deposit money into the account
    deposit(amount) {
      if (amount > 0) {                     // only accept positive amounts
        acctBalance += amount;              // update the private balance
        console.log(`Your deposit of ${amount} was successful.`);  // success message
      } else {
        console.log(`Deposit failed: amount (${amount}) must be greater than 0.`); // error
      }
    },

    // Withdraw money from the account
    withdraw(amount) {
      if (amount <= 0) {                    // reject non‑positive withdrawals
        console.log(`Withdrawal failed: amount (${amount}) must be greater than 0.`);
      } else if (acctBalance >= amount) {   // sufficient funds?
        acctBalance -= amount;              // deduct the requested sum
        console.log(`Your withdrawal of ${amount} was successful. Please take your money from the slot.`); // success
      } else {
        console.log(`Withdrawal failed: insufficient funds (balance ${acctBalance}).`);
      }
    },

    // Return the stored account number
    getAccountNumber() {
      return accountNumber;
    },

    // Return the current balance
    getBalance() {
      return acctBalance;
    }
  };
}

// Example usage:
const banking = atm(9876667);
banking.deposit(200);        // Successful deposit
banking.withdraw(50);       // Successful withdrawal
console.log(banking.getBalance());   // 150