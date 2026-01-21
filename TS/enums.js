// ENUMS IN TYPESCRIPT
// What is an Enum?
// enum = a way to define a group of related constant values
// (so you don’t have to remember magic numbers or strings)
// Why use Enums?
// Makes code more readable
// Avoids mistakes in string/number values
// Gives fixed allowed values
// Used a LOT for status, roles, directions, modes
// 1. Numeric Enum (default starts at 0)
var Direction;
(function (Direction) {
    Direction[Direction["Up"] = 0] = "Up";
    Direction[Direction["Down"] = 1] = "Down";
    Direction[Direction["Left"] = 2] = "Left";
    Direction[Direction["Right"] = 3] = "Right";
})(Direction || (Direction = {}));
console.log(Direction.Up);
console.log(Direction.Right);
// 2. Numeric Enum
var StatusCode;
(function (StatusCode) {
    StatusCode[StatusCode["Success"] = 200] = "Success";
    StatusCode[StatusCode["NotFound"] = 404] = "NotFound";
    StatusCode[StatusCode["BadRequest"] = 400] = "BadRequest";
})(StatusCode || (StatusCode = {}));
console.log(StatusCode.NotFound);
// 3. String Enum
var Roles;
(function (Roles) {
    Roles["Admin"] = "ADMIN";
    Roles["User"] = "USER";
    Roles["Guest"] = "GUEST";
})(Roles || (Roles = {}));
console.log(Roles.Admin); // "ADMIN"
// 4. Mixed Enum 
var Mix;
(function (Mix) {
    Mix[Mix["A"] = 1] = "A";
    Mix["B"] = "Hello";
})(Mix || (Mix = {}));
console.log(Mix.B); // "Hello"
// 5. Using enums
function checkRole(role) {
    if (role === Roles.Admin) {
        console.log("Welcome Admin!");
    }
    else {
        console.log("Normal user");
    }
}
checkRole(Roles.Admin);
// 6. Reverse mapping (only works for numeric enums)
console.log(Direction[0]); // "Up"
var c = 1 /* Color.Green */;
console.log(c);
