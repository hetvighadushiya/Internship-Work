// TYPE ALIASES
var u = { name: "Hetvi", age: 20, lname: "abc" };
console.log(u);
var userId = 101;
console.log(userId);
var color = [255, 100, 50];
console.log(color);
var p = { name: "Aashwi", age: 18 };
var prod = { id: 1, name: "Bag" };
var b = { x: 10, y: 20 };
var Human = /** @class */ (function () {
    function Human() {
    }
    Human.prototype.speak = function () {
        console.log("Hello, I can speak!");
    };
    return Human;
}());
// Result: Car = { brand: string; speed: number }
var c = { brand: "BMW", speed: 150 };
console.log(c);
