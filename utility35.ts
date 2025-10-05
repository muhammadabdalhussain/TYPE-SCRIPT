interface collegeType {
    name: string,
    location: string,
    students: number,
    branches?: number,
}

// let CollegeData: Partial<collegeType> = {
//     name: "Jinnah Govt College",
//     location: "orangi town karachi",
//     students: 34,
// }

function getCollegeData(data: Partial<collegeType>) {
    return data;
}

getCollegeData({ name: "Abdal Hussain", location: "Karchi" });

function getCollegeDataToo(data: Required<collegeType>) {
    return data;
}
getCollegeDataToo({ name: "Abdal Hussain", location: "Karchi", students: 34, branches: 43 });


var CollegeData2:Readonly<collegeType>={
   name:"Talha",
   location:"Karachi",
   students:434,
   branches:343,
}

// CollegeData2.name="Abdal Hussain";