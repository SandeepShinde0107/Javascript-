// Basic calculator class
class Calculator {
    // methods for arithmetic calculation
    add(a, b) {
        return a + b;
    }

    // subtract
    subtract(a, b) {
        return a - b;
    }

    // multiply
    multiply(a, b) {
        return a * b;
    }

    // divide 
    divide(a, b) {
        if (b === 0) {
            console.log("Cannot divide as denominator is 0");
            return null;
        }
        return a / b;
    }
}

// polymorphism implementation
class ScientificCalculator extends Calculator {
    sqrt(a) {
        return Math.sqrt(a);
    }
}

// Interactive Part
const readline = require("readline").createInterface({
    input: process.stdin,
    output: process.stdout
});

const calc = new Calculator();

console.log("Choose Operation:");
console.log("1. Addition");
console.log("2. Subtraction");
console.log("3. Multiplication");
console.log("4. Division");

readline.question("Enter choice (1-4): ", (choice) => {
    readline.question("Enter first number: ", (num1) => {
        readline.question("Enter second number: ", (num2) => {
            let a = parseFloat(num1);
            let b = parseFloat(num2);
            let result;

            switch (choice) {
                case "1":
                    result = calc.add(a, b);
                    console.log(`Result: ${result}`);
                    break;
                case "2":
                    result = calc.subtract(a, b);
                    console.log(`Result: ${result}`);
                    break;
                case "3":
                    result = calc.multiply(a, b);
                    console.log(`Result: ${result}`);
                    break;
                case "4":
                    result = calc.divide(a, b);
                    if (result !== null) console.log(`Result: ${result}`);
                    break;
                default:
                    console.log("Invalid choice!");
            }

            readline.close();
        });
    });
});