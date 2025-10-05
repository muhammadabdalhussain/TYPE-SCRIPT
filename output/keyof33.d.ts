type personType = {
    name: string;
    age: number;
    Empolay: boolean;
};
declare let personData: personType;
type typePersonX = keyof personType;
declare let personDataX: keyof personType;
