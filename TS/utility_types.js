// Partial: all fields become optional
var u1 = { name: "Hetvi" };
console.log("Partial User:", u1);
// Required: everything must be present
var u2 = { name: "H", age: 20, email: "h@gmail.com" };
console.log("Required User:", u2);
// Readonly: cannot change values
var u3 = { name: "Hetvi", age: 21, email: "a@gmail.com" };
console.log("Readonly User:", u3);
// u3.name = "New"; // ❌ Error: cannot modify readonly property
// Pick: only selected keys
var u4 = { name: "H", email: "h@gmail.com" };
console.log("Pick User (name & email):", u4);
// Omit: remove selected keys
var u5 = { name: "H", email: "h@gmail.com" };
console.log("Omit User (without age):", u5);
// Utility Types = built-in shortcuts to modify existing types
// without rewriting them.
