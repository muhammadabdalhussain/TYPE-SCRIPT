type DataType = {
    name: string;
    email: string;
};
type e = {
    name: string;
};
type g = {
    email: string;
};
interface a {
    name: string;
}
interface b extends a {
    email: string;
}
declare var empData1: DataType;
declare var studentData1: DataType;
