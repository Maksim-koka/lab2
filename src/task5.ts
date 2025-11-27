interface Course {
    name: string;
    duration: number;
    students: string[];
}

class OnlineCourse implements Course {
    students: string[] = [];
    constructor(public name: string, public duration: number) {}
    registerStudent(student: string): void {
        if (!this.isStudentRegistered(student)) {
            this.students.push(student);
        }
    }
    isStudentRegistered(student: string): boolean {
        return this.students.includes(student);
    }
}

class CourseManager {
    private courses: Course[] = [];
    addCourse(course: Course): void { this.courses.push(course); }
    removeCourse(courseName: string): void {
        this.courses = this.courses.filter(c => c.name !== courseName);
    }
    findCourse(courseName: string): Course | undefined {
        return this.courses.find(c => c.name === courseName);
    }
    printCourses(): void {
        this.courses.forEach(c => {
            console.log(`Курс: ${c.name}, Студенти: ${c.students.join(", ") || "нема"}`);
        });
    }
}

export function runTask5() {
    const course1 = new OnlineCourse("TypeScript", 40);
    const course2 = new OnlineCourse("Python", 50);

    course1.registerStudent("Анна");
    course1.registerStudent("Іван");
    course2.registerStudent("Марія");

    const manager = new CourseManager();
    manager.addCourse(course1);
    manager.addCourse(course2);

    manager.printCourses();
}
