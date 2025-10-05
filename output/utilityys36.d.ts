interface abdalUtility {
    name: string;
    location: string;
    students: number;
    branches: number;
}
declare var DataAbdal: Omit<abdalUtility, "branches" | "name">;
type APIstatus = "loading" | "error" | "pending" | "success";
declare var APICall: Exclude<APIstatus, "pending">;
declare var APICall2: Extract<APIstatus, "error" | "success">;
type randomType = string | number | undefined | null | string[];
declare var randomData: NonNullable<randomType>;
type siteRole = "Admin" | "user" | "guest";
declare var siteRoleOption: siteRole;
declare var RoleName: Record<siteRole, string>;
