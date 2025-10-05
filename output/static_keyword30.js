"use strict";
class company {
    static name = "Google";
    location = "Noidea";
    static getName() {
        return "this.location";
    }
}
var c1 = new company();
// console.log(c1.name);
console.log(company.name);
// console.log(c1.getName());
console.log(company.getName());
