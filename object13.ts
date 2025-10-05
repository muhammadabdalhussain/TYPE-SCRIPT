// var userData: {
//     name: string
//     age: number
//     company: string
// }={
//     name:"Abdal Hussain",
//     age : 22,
//     company: "Siddiqsons",
// }
// userData.name="Talha Iqbal";
// userData.age = 21.6;
// userData.company = "Talented Dev";

// console.log(userData);

//  jab hamay pata na ho ka konsa data type include karna ha so hm ya key bana skty ha
// var userData: {
//     [key: string]: string | number | undefined
// } = {
//     name: "Abdal Hussain",
//     age: 22,
//     company: "Siddiqsons",
// }


// Nested data type
var userData: {
    name: string,
    age: number,
    company: string,
    address: {}
} = {
    name: "Abdal Hussain",
    age: 22,
    company: "Siddiqsons",
    address: {
        houseNo: "House no 89",
        sector: "70-a",
        city: "Karachi",
    }
}