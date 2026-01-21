// What is a Tuple?
// A tuple is just an array with a fixed size and fixed types in order.
// Array = any length, same-type items
// Tuple = exact length, each position has its own type

// Why Tuples?
// To store structured data with fixed positions
// Useful when each index has a meaning 

// 1. Tuple with fixed order and types
let user: [string, number] = ["Hetvi", 20];
console.log(user);
user = ["Aashwi", 18];
console.log(user);

// -------------------------------------------------

// 2. Tuple with optional elements
let rgb: [number, number, number, number?];
rgb = [255, 100, 50]; 
console.log(rgb);
rgb = [255, 100, 50, 0.5];
console.log(rgb);

// -------------------------------------------

// 3. Tuple with rest elements
let names: [string, ...string[]];
names = ["Hetvi"];
console.log(names);
names = ["Hetvi", "Aashwi", "Khushi"];
console.log(names);

// ---------------------------------------------

// 4. Using tuple in functions
function useCoords(): [number, number] {
  return [10, 20];
}

const [x, y] = useCoords();
console.log(x, y);

// -------------------------------------------

// 5. Tuple with labels (improves readability)
type UserTuple = [name: string, age: number];
let u: UserTuple = ["Hetvi", 20];
console.log(u);