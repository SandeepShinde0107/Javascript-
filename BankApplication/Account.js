// Account class
class Account {
    constructor(name, initialDeposit) {
        this.name = name;
        this.balance = initialDeposit;
        this.transactions = [`Account created for ${this.name} with InitialDeposit: ₹${this.balance}`];
    }

    // deposit method
    depositAmount(amount) {
        this.balance += amount;
        this.transactions.push(`₹${amount} amount is deposited`);
    }

    // withdraw method
    withdrawAmount(amount) {
        if (amount > this.balance) {
            console.log("Insufficient Balance");
            return;
        }
        this.balance -= amount;
        this.transactions.push(`₹${amount} amount withdrawn`);
    }

    getBalance() {
        console.log(`Current Available Balance is : ${this.balance}`);
    }

    getHistory() {
        this.transactions.forEach(t => {
            console.log(`${t}`);
        });
    }
};

export default Account;