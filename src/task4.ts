interface Payable {
    pay(): void;
}

abstract class Employee implements Payable {
    constructor(public name: string, public age: number, public salary: number) {}
    abstract getAnnualBonus(): number;
    abstract pay(): void;
}

class Developer extends Employee {
    getAnnualBonus(): number { return this.salary * 0.1; }
    pay(): void { console.log(`${this.name} отримав зарплату: ${this.salary}`); }
}

class Manager extends Employee {
    getAnnualBonus(): number { return this.salary * 0.2; }
    pay(): void { console.log(`${this.name} отримав зарплату: ${this.salary}`); }
}

export function runTask4() {
    const employees: Employee[] = [
        new Developer("Іван", 25, 3000),
        new Manager("Олена", 30, 5000),
        new Developer("Петро", 28, 4000),
    ];
    let totalBonus = employees.reduce((sum, e) => sum + e.getAnnualBonus(), 0);
    console.log("Загальний бонус:", totalBonus);
}
