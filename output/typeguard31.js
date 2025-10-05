"use strict";
// let userData20: number | string | boolean = "Abdal Hussain";
var Dattas;
Dattas = {
    name: "Abdal Hussain",
    city: "Karachi",
};
var Dattas1;
Dattas1 = {
    id: 5454,
    email: "abdalhussain@gmail.com",
};
function checkDetails(data) {
    if (data.name != undefined) {
        console.log("This is a new data");
    }
    else {
        console.log("This is a information");
    }
}
checkDetails(Dattas);
