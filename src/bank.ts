class bank
{
    private balance: number;

    constructor(initialBalance: number) {
        this.balance = initialBalance;
    }

    deposit(amount: number) {
        this.balance += amount;
    }

    withdraw(amount: number) {
        this.balance -= amount;
    }

    getBalance() {
        return this.balance;
    }
}
let atm=new bank(1000);
atm.deposit(500);
console.log(atm.getBalance());