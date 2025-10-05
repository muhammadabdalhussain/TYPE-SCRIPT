"use strict";
class EmpInfo {
    _name = "Abdal Hussain";
    _email = "abdal@gmail.com";
    get name() {
        return "MR. " + this._name;
    }
    set email(val) {
        this._email = "emp_" + val;
    }
    get email() {
        return this._email;
    }
}
var emp1 = new EmpInfo();
emp1.email = "talentedtalha@gmail.com";
console.log(emp1._name); // Abdal Hussain
console.log(emp1.name); // MR. Abdal Hussain
console.log(emp1._email); // emp_talentedtalha@gmail.com
console.log(emp1.email); // emp_talentedtalha@gmail.com
