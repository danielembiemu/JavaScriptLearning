import BankAccount from './bankAccount.js';

//Instance of Bank Accounts

const account1 = new BankAccount (123456, 'Jude Black');
const account2 = new BankAccount (654321, 'Jack Daniel', 1000);

//Deposit
account1.deposit(2000);
account2.deposit(500);

//Withdraw

account1.withdraw(500);
account2.withdraw(250);

//Balance Check

account1.checkBalance();
account2.checkBalance();
