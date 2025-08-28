console.log("welcome to wscube")
var a = 1;
var b =  3;
console.log(a / b);
var c = 5;
var d = 6;
console.log(c * d);
var n = 5;
var m = 6;
//exports.module = n;
//exports.module = {n,m}
const data = () => {
    return "hello";
}
exports.module = {data};
