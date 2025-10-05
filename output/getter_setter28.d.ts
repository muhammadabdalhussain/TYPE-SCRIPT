declare class EmpInfo {
    _name: string;
    _email: string;
    get name(): string;
    set email(val: string);
    get email(): string;
}
declare var emp1: EmpInfo;
