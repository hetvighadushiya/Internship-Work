// FUNCTIONS IN TYPESCRIPT
// 1. Basic function with parameter & return type
function add(a, b) {
    return a + b;
}
console.log(add(5, 3));
// 2. Function with optional parameter (using ?)
function greet(name, msg) {
    console.log("Hello", name, msg ? msg : "");
}
greet("Hetvi");
greet("Aashwi", "Good Morning!");
// 3. Default parameter
function multiply(a, b) {
    if (b === void 0) { b = 2; }
    return a * b;
}
console.log(multiply(5));
console.log(multiply(5, 4));
var sub = function (x, y) { return x - y; };
console.log(sub(10, 4));
// 5. Void function (no return)
function logMessage(msg) {
    console.log("Log:", msg);
}
logMessage("Hello world");
// 6. Function that returns never (never ends or always throws)
function throwError(message) {
    throw new Error(message);
}
// throwError("Something went wrong!");
// 7. Rest parameters (...values)
function total() {
    var nums = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        nums[_i] = arguments[_i];
    }
    return nums.reduce(function (sum, n) { return sum + n; }, 0);
}
console.log(total(1, 2, 3, 4));
// 8. Function inside an object (method)
var calculator = {
    divide: function (a, b) {
        return a / b;
    }
};
console.log(calculator.divide(20, 5));
// 9. Function with union type parameter
function printId(id) {
    console.log("Your ID:", id);
}
printId(101);
printId("ABCD123");
// 10. Arrow function with types
var square = function (n) { return n * n; };
console.log(square(6));
