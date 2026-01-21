// cYPESCRIPT
// 1) BASIC ARRAY (number[])
var nums = [1, 2, 3, 4];
console.log(nums);
// Limitation: Only numbers allowed
// nums.push("a");  //  Error
// 2) STRING ARRAY (string[])
var names = ["Hetvi", "Aashwi", "Riya"];
console.log(names);
// Limitation: Cannot add other types
// 3) BOOLEAN ARRAY (boolean[])
var flags = [true, false, true];
console.log(flags);
// 4) ARRAY USING GENERICS (Array<number>)
var marks = [90, 85, 78];
console.log(marks);
// Same as number[]
// 5) MIXED ARRAY (using union types)
var mix = ["Hetvi", 20, "Aashwi", 30];
console.log(mix);
// Limitation: Only string or number allowed
// 6) ANY ARRAY (unsafe)
var anything = [1, "a", true, { x: 10 }];
console.log(anything);
// Limitation: No type safety (avoid)
// 7) UNKNOWN ARRAY (safer mixed array)
var safeMix = [1, "a", true];
console.log(safeMix);
// 8) TUPLE (fixed length + fixed type order)
var user = ["Hetvi", 20];
console.log(user);
// Limitation: Order must match
// 9) ARRAY OF OBJECTS
var students = [
    { name: "Hetvi", age: 20 },
    { name: "Aashwi", age: 22 },
];
console.log(students);
// 10) READONLY ARRAY (cannot modify)
var readonlyArr = [10, 20, 30];
console.log(readonlyArr);
// readonlyArr.push(40); //  Error: cannot modify
// SHORT SUMMARY
// number[]               → array of numbers
// string[]               → array of strings
// Array<T>               → generic array
// (type1 | type2)[]      → mixed type array
// any[]                  → unsafe array
// unknown[]              → safe flexible array
// [T1, T2]               → tuple (fixed format)
// readonly T[]           → unchangeable array
//
