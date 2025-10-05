function fruites1<T>(name: T): T {
    return name
}

let onlyFruit = fruites1("Apple");
let onlyNum = fruites1(4343);
let onlyBoolean = fruites1(true);


// generics jb use kary ga to ya sb ka actual type batay ga if we are using any type so ya sb ma any show kary ga

function fruites(name: any): any {
    return name
}

let onlyFruitt = fruites("Apple");
let onlyNumm = fruites(4343);
let onlyBooleann = fruites(true);


function users23<T>(data:T):T{
    return data
}

let userColllection = users23([34,343,4343]);