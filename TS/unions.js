// UNION TYPES IN TYPESCRIPT
// Union Type = value can be Type A OR Type B.
// Used when a variable/function accepts multiple types safely.
// Basic union
var value;
value = "Hetvi";
value = 20;
// Union in functions
function printId(id) {
    console.log("ID:", id);
}
printId(101);
printId("ABC101");
// Union with arrays
var data = ["Hetvi", 20, "Aashwi", 18];
var pet;
pet = { bark: function () { console.log("Woof!"); } };
pet = { meow: function () { console.log("Meow!"); } };
// Narrowing a union (important!)
function show(x) {
    if (typeof x === "string") {
        console.log("String length:", x.length);
    }
    else {
        console.log("Number squared:", x * x);
    }
}
show("Hello");
show(5);
