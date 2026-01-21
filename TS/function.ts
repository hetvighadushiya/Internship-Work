// FUNCTIONS IN TYPESCRIPT

// 1. Basic function with parameter & return type
function add(a: number, b: number): number {
  return a + b;
}
console.log(add(5, 3));


// 2. Function with optional parameter (using ?)
function greet(name: string, msg?: string) {
  console.log("Hello", name, msg ? msg : "");
}
greet("Hetvi");
greet("Aashwi", "Good Morning!");


// 3. Default parameter
function multiply(a: number, b: number = 2): number {
  return a * b;
}
console.log(multiply(5));
console.log(multiply(5, 4));


// 4. Function type alias
type MathFn = (x: number, y: number) => number;

let sub: MathFn = (x, y) => x - y;
console.log(sub(10, 4));


// 5. Void function (no return)
function logMessage(msg: string): void {
  console.log("Log:", msg);
}
logMessage("Hello world");


// 6. Function that returns never (never ends or always throws)
function throwError(message: string): never {
  throw new Error(message);
}
// throwError("Something went wrong!");


// 7. Rest parameters (...values)
function total(...nums: number[]): number {
  return nums.reduce((sum, n) => sum + n, 0);
}
console.log(total(1, 2, 3, 4));


// 8. Function inside an object (method)
const calculator = {
  divide(a: number, b: number): number {
    return a / b;
  }
};

console.log(calculator.divide(20, 5));


// 9. Function with union type parameter
function printId(id: string | number) {
  console.log("Your ID:", id);
}
printId(101);
printId("ABCD123");


// 10. Arrow function with types
const square = (n: number): number => n * n;
console.log(square(6));
