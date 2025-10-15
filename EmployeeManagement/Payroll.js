import readline from "readline";
import Employee from "../EmployeeManagement/Employee.js";

class PayrollSystem {
    constructor() {
        this.employees = [];
    }

    addEmployee(name, baseSalary) {
        const exists = this.employees.find(emp => emp.name === name);
        if (exists) {
            console.log("Employee already exists!");
            return;
        }
        const emp = new Employee(name, baseSalary);
        this.employees.push(emp);
        console.log(`Employee ${name} added with salary ₹${baseSalary}`);
    }

    findEmployee(name) {
        let emp = this.employees.find(emp => emp.name.toLowerCase() === name.toLowerCase());
        if (!emp) {
            console.log("Employee does not exists");
            return;
        }
        return emp;
    }

    calculateSalary(name) {
        const emp = this.findEmployee(name);
        console.log(emp);
        if (!emp) return console.log("Employee not found!");
        const net = emp.calculateSalary();
        console.log(`Salary calculated for ${name}. Net Salary: ₹${net}`);
    }

    showSalarySlip(name) {
        const emp = this.findEmployee(name);
        if (!emp) return console.log("Employee not found!");
        emp.generateSalarySlip();
    }

    searchEmployee(name) {
        const found = this.employees.filter(emp =>
            emp.name.toLowerCase().includes(name.toLowerCase())
        );
        if (found.length === 0) console.log("No employees found!");
        else {
            console.log("Employees found:");
            found.forEach(emp => console.log(`${emp.name}`));
        }
    }
}

// --- Interactive CLI ---
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const payroll = new PayrollSystem();

function showMenu() {
    console.log("Payroll System Menu:");
    console.log("1. Add Employee");
    console.log("2. Calculate Salary");
    console.log("3. Show Salary Slip");
    console.log("4. Search Employee");
    console.log("5. Exit");

    rl.question("Enter choice (1-5): ", (choice) => handleChoice(choice));
}

function handleChoice(choice) {
    switch (choice) {
        case "1":
            rl.question("Enter Employee Name: ", (name) => {
                rl.question("Enter Base Salary: ", (salary) => {
                    payroll.addEmployee(name, parseFloat(salary));
                    showMenu();
                });
            });
            break;

        case "2":
            rl.question("Enter Employee Name: ", (name) => {
                payroll.calculateSalary(name);
                showMenu();
            });
            break;

        case "3":
            rl.question("Enter Employee Name: ", (name) => {
                payroll.showSalarySlip(name);
                showMenu();
            });
            break;

        case "4":
            rl.question("Enter Employee Name: ", (name) => {
                payroll.searchEmployee(name);
                showMenu();
            });
            break;

        case "5":
            console.log("Thank you for using Payroll System!");
            rl.close();
            break;

        default:
            console.log("Invalid choice! Try again.");
            showMenu();
    }
}

showMenu();
