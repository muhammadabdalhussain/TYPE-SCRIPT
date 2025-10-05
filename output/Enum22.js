"use strict";
var whoType;
(function (whoType) {
    whoType["student"] = "student";
    whoType["teacher"] = "teacher";
    whoType["managment"] = "managment";
    whoType["labStaff"] = "LabStaff";
})(whoType || (whoType = {}));
var who = whoType.teacher;
who = whoType.teacher;
console.log(whoType.teacher);
var Fruit;
(function (Fruit) {
    Fruit["a"] = "apple";
    Fruit["b"] = "banana";
    Fruit["c"] = "cherry";
})(Fruit || (Fruit = {}));
var myFruit = Fruit.a;
myFruit = Fruit.c;
console.log(myFruit);
var Roles;
(function (Roles) {
    Roles[Roles["admin"] = 0] = "admin";
    Roles[Roles["manager"] = 1] = "manager";
    Roles[Roles["qa"] = 2] = "qa";
    Roles[Roles["developer"] = 3] = "developer";
    Roles[Roles["user"] = 4] = "user";
})(Roles || (Roles = {}));
var userRole = Roles.admin;
console.log(Roles);
