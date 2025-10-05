declare class Auth {
    login(name: string, password: string): "Student Login" | "not Login";
}
declare class Student extends Auth {
    result(marks: number): "Pass" | "Failed";
}
declare var s1: Student;
declare class Teacher extends Auth {
    Subjectss(Subject: string): string;
}
declare var t1: Teacher;
