interface info {
    name: string;
    age: number;
    college: string;
}
interface TeacherType extends info {
    subject: string;
}
declare var studentObj: info;
declare var teacherObj: TeacherType;
declare var managment: info;
