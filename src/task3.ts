abstract class Car {
    constructor(
        protected brand: string,
        protected model: string,
        private year: number
    ) {}
    abstract displayInfo(): void;
}

class Toyota extends Car {
    constructor(model: string, year: number, public color: string) {
        super("Toyota", model, year);
    }
    displayInfo(): void {
        console.log(`Марка: ${this.brand}, Модель: ${this.model}, Колір: ${this.color}`);
    }
}

class BMW extends Car {
    constructor(model: string, year: number, private engine: string) {
        super("BMW", model, year);
    }
    displayInfo(): void {
        console.log(`Марка: ${this.brand}, Модель: ${this.model}, Двигун: ${this.engine}`);
    }
}

export function runTask3() {
    const cars: Car[] = [
        new Toyota("Corolla", 2020, "Red"),
        new Toyota("Camry", 2022, "Black"),
        new BMW("X5", 2021, "V8"),
        new BMW("M3", 2023, "V6"),
    ];
    cars.forEach(c => c.displayInfo());
}
