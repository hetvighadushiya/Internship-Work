// TYPE ANNOTATIONS (You tell TS the type)
var age = 20;
var name = "Hetvi";
var isDeveloper = true;
function add(a, b) {
    return a + b;
}
console.log(age, typeof age);
console.log(name, typeof name);
console.log(isDeveloper, typeof isDeveloper);
console.log(add(2, 3));
    
// TYPE INFERENCE (TS guesses the type automatically)
// ---------------------------------------------------
var city = "Ahmedabad";
// TS infers: string
var score = 99;
// TS infers: number
var awesome = true;
// TS infers: boolean
function multiply(x) {
    if (x === void 0) { x = 10; }
    return x * 2;
}
// TS infers x: number and return: number
console.log(city);
console.log(score);
console.log(awesome);
console.log(multiply());
