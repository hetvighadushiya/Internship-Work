// TYPE ANNOTATIONS (You tell TS the type)

let age: number = 20;
let name: string = "Hetvi";
let isDeveloper: boolean = true;

function add(a: number, b: number): number {
  return a + b;
}

console.log(age, typeof age);
console.log(name, typeof name);
console.log(isDeveloper, typeof isDeveloper);
console.log(add(2, 3));


// TYPE INFERENCE (TS guesses the type automatically)
let city = "Ahmedabad"; 
// TS infers: string

let score = 99;
// TS infers: number

let awesome = true;
// TS infers: boolean

function multiply(x = 10) {
  return x * 2;
}

console.log(city);
console.log(score);
console.log(awesome);
console.log(multiply());
