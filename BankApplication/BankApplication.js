import Account from "../BankApplication/Account.js";
import readline from "readline";

class Bank {
    constructor() {
        this.accounts = [];
    }

    // create acccount
    createAccount(name, initialDeposit) {
        const existingAccount = this.accounts.find(a => a.name === name);
        if (existingAccount) {
            console.log('Account already exists!');
            return;
        }
        const account = new Account(name, initialDeposit);
        this.accounts.push(account);
        console.log("Account Created Successfully!");
    }

    // find acc by name
    findAccount(name) {
        const existingAccount = this.accounts.find(f => f.name === name);
        if (!existingAccount) {
            console.log("Account not found!");
            return;
        }
        return existingAccount;
    }

    // Deposit
    depositToAccount(name, amount) {
        const acc = this.findAccount(name);
        if (!acc) return console.log(" Account not found!");
        acc.deposit(amount);
        console.log(`₹${amount} deposited to ${name}`);
    }

    // Withdraw
    withdrawFromAccount(name, amount) {
        const acc = this.findAccount(name);
        if (!acc) return console.log("Account not found!");
        acc.withdraw(amount);
        console.log(`₹${amount} withdrawn from ${name}`);
    }

    // Show balance
    showBalance(name) {
        const acc = this.findAccount(name);
        if (!acc) return console.log(" Account not found!");
        acc.getBalance();
    }

    // Transaction history
    showTransactionHistory(name) {
        const acc = this.findAccount(name);
        if (!acc) return console.log("Account not found!");
        acc.getHistory();
    }

    // Search accounts
    searchAccount(name) {
        const found = this.accounts.filter(acc =>
            acc.name.toLowerCase().includes(name.toLowerCase())
        );
        if (found.length === 0) console.log("No accounts found!");
        else {
            console.log("Accounts found:");
            found.forEach(acc => console.log(`${acc.name}`));
        }
    }

}

// --- Interactive Input (Node.js) ---
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
const bank = new Bank();

function showMenu() {
    console.log("Banking System Menu:");
    console.log("1. Create Account");
    console.log("2. Deposit Money");
    console.log("3. Withdraw Money");
    console.log("4. Show Balance");
    console.log("5. Show Transaction History");
    console.log("6. Search Account");
    console.log("7. Exit");

    rl.question("Enter choice (1-7): ", (choice) => handleChoice(choice));
}
function handleChoice(choice) {
    switch (choice) {
        case "1":
            rl.question("Enter Name: ", (name) => {
                rl.question("Initial Deposit: ", (amount) => {
                    bank.createAccount(name, parseFloat(amount));
                    showMenu();
                });
            });
            break;

        case "2":
            rl.question("Enter Account Name: ", (name) => {
                rl.question("Enter Amount: ", (amount) => {
                    bank.depositToAccount(name, parseFloat(amount));
                    showMenu();
                });
            });
            break;

        case "3":
            rl.question("Enter Account Name: ", (name) => {
                rl.question("Enter Amount: ", (amount) => {
                    bank.withdrawFromAccount(name, parseFloat(amount));
                    showMenu();
                });
            });
            break;

        case "4":
            rl.question("Enter Account Name: ", (name) => {
                bank.showBalance(name);
                showMenu();
            });
            break;

        case "5":
            rl.question("Enter Account Name: ", (name) => {
                bank.showTransactionHistory(name);
                showMenu();
            });
            break;

        case "6":
            rl.question("Enter Name to Search: ", (name) => {
                bank.searchAccount(name);
                showMenu();
            });
            break;

        case "7":
            console.log(" Thank you for using the Banking System!");
            rl.close();
            break;

        default:
            console.log("Invalid choice! Try again.");
            showMenu();
    }
}

// Start the app
showMenu();