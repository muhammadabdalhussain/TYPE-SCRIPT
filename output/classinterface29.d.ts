interface collegeDataType {
    name: string;
    displayTeachersName(): void;
    getStudentsList(): string[];
}
declare class collegeData implements collegeDataType {
    name: string;
    constructor(cName: string);
    displayTeachersName(): void;
    getStudentsList(): string[];
}
declare var college1: collegeData;
