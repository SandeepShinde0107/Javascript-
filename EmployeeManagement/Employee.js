class Employee {
    constructor(name, baseSalary) {
        this.name = name;
        this.baseSalary = baseSalary;
        this.netSalary = 0;
        this.salarySlip = "";
    }

    calculateSalary() {
        const taxRate = 0.1; // 10% tax
        this.netSalary = this.baseSalary * (1 - taxRate);
        this.salarySlip = `Salary Slip for ${this.name}\nBase Salary: ₹${this.baseSalary}\nTax Deduction: ₹${this.baseSalary * taxRate}\nNet Salary: ₹${this.netSalary}`;
        return this.netSalary;
    }

    generateSalarySlip() {
        if (!this.salarySlip) {
            console.log("Please calculate salary first!");
            return;
        }
        console.log(this.salarySlip);
    }
}

export default Employee;
