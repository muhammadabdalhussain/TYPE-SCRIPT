class EmpInfo {
    _name: string = "Abdal Hussain";
    _email: string = "abdal@gmail.com";

    get name(): string {
        return "MR. " + this._name;
    }

    set email(val: string) {
        this._email = "emp_" + val;
    }

    get email(): string {              // Ye getter hai
        return this._email;
    }
}

var emp1 = new EmpInfo();
emp1.email = "talentedtalha@gmail.com";

console.log(emp1._name);    // Abdal Hussain
console.log(emp1.name);     // MR. Abdal Hussain
console.log(emp1._email);   // emp_talentedtalha@gmail.com
console.log(emp1.email);    // emp_talentedtalha@gmail.com

