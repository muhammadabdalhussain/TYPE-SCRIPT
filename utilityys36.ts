interface abdalUtility {
    name: string,
    location: string,
    students: number,
    branches: number,
}

var DataAbdal: Omit<abdalUtility, "branches" | "name"> = {
    location: "string",
    students: 32,
}



type APIstatus = "loading" | "error" | "pending" | "success";
var APICall: Exclude<APIstatus, "pending"> = "success";
APICall = "loading";
// APICall="pending" 


var APICall2: Extract<APIstatus, "error" | "success">;
APICall2 = "error";
// APICall2="Pending";

type randomType = string | number | undefined | null | string[];
var randomData: NonNullable<randomType> = 34


type siteRole = "Admin" | "user" | "guest";
var siteRoleOption: siteRole = "guest";
var RoleName: Record<siteRole, string> = {
    Admin: "Abdal Hussain",
    user: "Talha Iqbal",
    guest: "Ahtasham Farhad",
}