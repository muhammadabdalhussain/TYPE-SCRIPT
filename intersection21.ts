// type personTA = { name: string };
// type personTB = { age: number };
// type personTC = personTA & personTB   // intersection is combining a two data types 
// type union = string | number       // union is a select one data type in this 


interface personTA { name: string };
interface personTB  { age: number };
type personTC = personTA & personTB  

var personDataA: personTA = { name: "Talha Iqbal" };
var personDataB: personTB = { age: 21 };

var personDataC: personTC = {
    name: "Talha Iqbal",
    age: 22,
}

