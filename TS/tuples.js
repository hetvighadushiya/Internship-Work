// What is a Tuple?
// A tuple is just an array with a fixed size and fixed types in order.
// Array = any length, same-type items
// Tuple = exact length, each position has its own type
// Why Tuples?
// To store structured data with fixed positions
// Useful when each index has a meaning 
// 1. Tuple with fixed order and types
var user = ["Hetvi", 20];
console.log(user);
user = ["Aashwi", 18];
console.log(user);
// -------------------------------------------------
// 2. Tuple with optional elements
var rgb;
rgb = [255, 100, 50];
console.log(rgb);
rgb = [255, 100, 50, 0.5];
console.log(rgb);
// -------------------------------------------
// 3. Tuple with rest elements
var names;
names = ["Hetvi"];
console.log(names);
names = ["Hetvi", "Aashwi", "Khushi"];
console.log(names);
// ---------------------------------------------
// 4. Using tuple in functions
function useCoords() {
    return [10, 20];
}
var _a = useCoords(), x = _a[0], y = _a[1];
console.log(x, y);
var u = ["Hetvi", 20];
console.log(u);
