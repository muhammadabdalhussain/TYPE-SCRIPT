// var value:string | number |boolean |string[] = "Abdal Hussain";

// value =  100;
// value = true
// value=["abdal"]

var value:any = "Abdal Hussain";

value =  100;
value = true
value=["abdal"]


// unknown
var value1:unknown = "Abdal";
value1=122;
value1= {};

if(typeof value1=='string'){
    console.log(value1.toUpperCase());
}