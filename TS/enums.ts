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
enum Direction {
  Up,
  Down,
  Left,
  Right
}

console.log(Direction.Up); 
console.log(Direction.Right);

// 2. Numeric Enum
enum StatusCode {
  Success = 200,
  NotFound = 404,
  BadRequest = 400
}
console.log(StatusCode.NotFound);

// 3. String Enum
enum Roles {
  Admin = "ADMIN",
  User = "USER",
  Guest = "GUEST"
}
console.log(Roles.Admin); // "ADMIN"

// 4. Mixed Enum 
enum Mix {
  A = 1,
  B = "Hello"
}
console.log(Mix.B); // "Hello"

// 5. Using enums
function checkRole(role: Roles) {
  if (role === Roles.Admin) {
    console.log("Welcome Admin!");
  } else {
    console.log("Normal user");
  }
}

checkRole(Roles.Admin);

// 6. Reverse mapping (only works for numeric enums)
console.log(Direction[0]); // "Up"

// 7. Const Enum (faster, removed in compiled JS)
const enum Color {
  Red,
  Green,
  Blue
}
let c = Color.Green;
console.log(c); 