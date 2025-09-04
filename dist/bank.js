"use strict";
class bank {
    balance;
    constructor(initialBalance) {
        this.balance = initialBalance;
    }
    deposit(amount) {
        this.balance += amount;
    }
    withdraw(amount) {
        this.balance -= amount;
    }
    getBalance() {
        return this.balance;
    }
}
let atm = new bank(1000);
atm.deposit(500);
console.log(atm.getBalance());
