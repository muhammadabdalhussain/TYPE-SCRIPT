interface collegeType {
    name: string;
    location: string;
    students: number;
    branches?: number;
}
declare function getCollegeData(data: Partial<collegeType>): Partial<collegeType>;
declare function getCollegeDataToo(data: Required<collegeType>): Required<collegeType>;
declare var CollegeData2: Readonly<collegeType>;
