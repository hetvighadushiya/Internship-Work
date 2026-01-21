// "name" | "age"
function getValue(obj, key) {
    return obj[key];
}
var p = { name: "Hetvi", age: 20 };
console.log(getValue(p, "name"));
console.log(getValue(p, "age"));
/*
keyof = extracts all property names from a type.
Helps in building safe functions that only accept real keys.
*/
