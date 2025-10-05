type personType = {
    name: string,
    age: number,
    Empolay: boolean
}

let personData: personType = {
    name: "Abdal Hussain",
    age: 22,
    Empolay: true,
}

type typePersonX = keyof personType;
// let  personDataX:typePersonX;
let personDataX:keyof personType;
personDataX="name";
personDataX="age";
personDataX="Empolay";