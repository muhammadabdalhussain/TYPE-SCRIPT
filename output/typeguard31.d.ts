interface NewData {
    name: string;
    city: string;
}
interface NewData1 {
    id: number;
    email: string;
}
declare var Dattas: NewData | NewData1;
declare var Dattas1: NewData | NewData1;
declare function checkDetails(data: NewData | NewData1): void;
