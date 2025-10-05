"use strict";
class collegeData {
    name;
    constructor(cName) {
        this.name = cName;
    }
    displayTeachersName() {
        console.log("Anum", "Soniya", "Sawera", "Afiya");
    }
    getStudentsList() {
        return ["Imran", "Malaika", "Iqra", "Izhan"];
    }
}
var college1 = new collegeData("");
college1.displayTeachersName();
console.log(college1.getStudentsList());
