"use strict";
// var value:string | number |boolean |string[] = "Abdal Hussain";
// value =  100;
// value = true
// value=["abdal"]
var value = "Abdal Hussain";
value = 100;
value = true;
value = ["abdal"];
// unknown
var value1 = "Abdal";
value1 = 122;
value1 = {};
if (typeof value1 == 'string') {
    console.log(value1.toUpperCase());
}
