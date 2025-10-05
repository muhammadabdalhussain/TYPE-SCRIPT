"use strict";
var sym = Symbol("adf");
var sym2 = Symbol("adf");
console.log(sym);
console.log(sym2);
console.log(sym == sym2);
const dId = Symbol("id");
const obj = {
    [dId]: 133,
    name: "Abdal Hussain",
};
console.log(obj[dId]);
console.log(obj.name);
