interface LibraryItem {
    title: string;
    author: string;
    borrow(): void;
}

class Book implements LibraryItem {
    constructor(public title: string, public author: string, public pages: number) {}
    borrow(): void { console.log(`Книга "${this.title}" позичена`); }
}

class Magazine implements LibraryItem {
    constructor(public title: string, public author: string, public issue: number) {}
    borrow(): void { console.log(`Журнал "${this.title}" (№${this.issue}) позичений`); }
}

class DVD implements LibraryItem {
    constructor(public title: string, public author: string, public duration: number) {}
    borrow(): void { console.log(`DVD "${this.title}" (${this.duration} хв) позичений`); }
}

class Library {
    private items: LibraryItem[] = [];
    addItem(item: LibraryItem): void { this.items.push(item); }
    findItemByName(name: string): LibraryItem | undefined {
        return this.items.find(i => i.title === name);
    }
    listItems(): void {
        this.items.forEach(i => console.log(`${i.title} - ${i.author}`));
    }
}

export function runTask6() {
    const library = new Library();
    library.addItem(new Book("Гаррі Поттер", "Дж. К. Роулінг", 500));
    library.addItem(new Magazine("Наука і життя", "Редакція", 12));
    library.addItem(new DVD("Inception", "Nolan", 148));

    library.listItems();
    const item = library.findItemByName("Гаррі Поттер");
    item?.borrow();
}
