interface Animal {
    name: string;
    legs: number;
    sound?: string;
    move(): void;
}

class Cat implements Animal {
    name: string;
    legs: number = 4;
    sound: string = "Meow";

    constructor(name: string) {
        this.name = name;
    }

    move(): void {
        console.log(`${this.name} йде на ${this.legs} лапах`);
    }
}

class Bird implements Animal {
    name: string;
    legs: number = 2;
    sound: string = "Chirp";

    constructor(name: string) {
        this.name = name;
    }

    move(): void {
        console.log(`${this.name} літає у небі`);
    }
}

class Fish implements Animal {
    name: string;
    legs: number = 0;

    constructor(name: string) {
        this.name = name;
    }

    move(): void {
        console.log(`${this.name} пливе у воді`);
    }
}

export function runTask1() {
    const animals: Animal[] = [
        new Cat("Мурчик"),
        new Bird("Синиця"),
        new Fish("Золотий карась"),
    ];
    animals.forEach(a => a.move());
}
