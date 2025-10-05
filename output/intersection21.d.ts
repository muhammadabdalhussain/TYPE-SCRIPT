interface personTA {
    name: string;
}
interface personTB {
    age: number;
}
type personTC = personTA & personTB;
declare var personDataA: personTA;
declare var personDataB: personTB;
declare var personDataC: personTC;
