// let userData20: number | string | boolean = "Abdal Hussain";

// userData20 = true;
// userData20 = 22;
// if (typeof userData20 == "boolean") {
//     console.log("This is a boolean data type");
// }
// else if (typeof userData20 == "string") {
//     console.log("This is a string data type");
// }
// else {
//     console.log("This is a number");
// }



// function checkDataType(data: string | number) {
//     if (typeof data == "number") {
//         console.log("This is a number")
//     } else {
//         console.log("this is string");

//     }
// }
// checkDataType("343");


// class product2 {

// }

// var p2 = new product2()
// class order2 {

// }

// var o2 = new order2()

// function checkDetails(data: order2 | product2) {
//     if (data instanceof order2) {
//         console.log("This is a order");
//     } else {
//         console.log("This is a Product");

//     }
// }
// checkDetails(p2);


// interface userData {
//     name: string,
//     city: string,
// }

// interface userinfo {
//     id: number,
//     email: string,
// }
// var userData3: userData | userinfo;
// userData3 = {
//     name: "ABdal Hussain",
//     city: "karachi",
// }

// var userData4: userData | userinfo;
// userData4 = {
//     id: 34378,
//     email: "abdal023@gmail.com",
// }

// function checlUserinfo(data: userData | userinfo) {
//     if ((data as userData).name != undefined) {
//         console.log("This is a userData");
//     }
//     else {
//         console.log("This is a userInfo");
//     }
// }

// checlUserinfo(userData4);

interface NewData {
    name: string,
    city: string,
}

interface NewData1 {
    id: number,
    email: string,
}

var Dattas: NewData | NewData1;
Dattas = {
    name: "Abdal Hussain",
    city: "Karachi",
}

var Dattas1: NewData | NewData1;
Dattas1 = {
    id: 5454,
    email: "abdalhussain@gmail.com",
}

function checkDetails(data: NewData | NewData1) {
    if ((data as NewData).name != undefined) {
        console.log("This is a new data");
    } else {
        console.log("This is a information");
    }
}

checkDetails(Dattas)