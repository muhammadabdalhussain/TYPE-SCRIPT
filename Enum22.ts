enum whoType {
    student = "student",
    teacher = "teacher",
    managment = "managment",
    labStaff = "LabStaff",
}

var who: whoType = whoType.teacher;
who = whoType.teacher;

console.log(whoType.teacher);

enum Fruit {
    a = "apple",
    b = "banana",
    c = "cherry",
}

var myFruit: Fruit = Fruit.a
myFruit = Fruit.c
console.log(myFruit);

enum Roles{
    admin,
    manager,
    qa,
    developer,
    user,
}

var userRole:Roles=Roles.admin;
console.log(Roles); 