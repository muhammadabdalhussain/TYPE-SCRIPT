interface collegeDataType {
    name: string;
    displayTeachersName(): void;
    getStudentsList(): string[];
}

class collegeData implements collegeDataType {
    name: string;
    constructor(cName: string) {
        this.name = cName;
    }
    displayTeachersName(): void {
        console.log("Anum", "Soniya", "Sawera", "Afiya");
    }
    getStudentsList(): string[] {
        return ["Imran", "Malaika", "Iqra", "Izhan"]
    }
}

var college1 = new collegeData("");
college1.displayTeachersName();
console.log(college1.getStudentsList());
