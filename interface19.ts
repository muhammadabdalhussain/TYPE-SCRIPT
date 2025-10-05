interface info {
    name: string,
    age: number,
    college: string,
}

interface TeacherType extends info {
    subject: string,
}
var studentObj: info = {
    name: "Abdal",
    age: 22,
    college: "jinnah govt",
}

var teacherObj: TeacherType = {
    name: "Fozia",
    age: 42,
    college: "jinnah govt",
    subject: "Mathamatics",
}

var managment: info = {
    name: "Abdal",
    age: 22,
    college: "jinnah govt",
}