// OBJECT TYPES IN TYPESCRIPT
// 1. Basic object type
var user;
user = { name: "Hetvi", age: 20 };
console.log("User:", user);
// 2. Optional properties using ?
var person;
person = { name: "Hetvi" };
console.log("Person 1:", person);
person = { name: "Hetvi", age: 20 };
console.log("Person 2:", person);
// 3. Readonly properties
var account;
account = { id: 1, username: "hetvi" };
console.log("Account:", account);
// 4. Object with function inside
var calc;
calc = {
    add: function (a, b) {
        return a + b;
    }
};
console.log("Calc Add Result:", calc.add(5, 10));
var u1 = { name: "Hetvi", age: 20 };
var u2 = { name: "Aashwi", age: 18 };
console.log("User 1:", u1);
console.log("User 2:", u2);
var c = { brand: "BMW", speed: 150 };
console.log("Car:", c);
// 7. Nested objects
var student;
student = {
    name: "Hetvi",
    address: { city: "Surat", pin: 395006 }
};
console.log("Student:", student);
