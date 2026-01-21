// cYPESCRIPT

// 1) BASIC ARRAY (number[])
let nums: number[] = [1, 2, 3, 4];
console.log(nums);
// Limitation: Only numbers allowed
// nums.push("a");  //  Error

// 2) STRING ARRAY (string[])
let names: string[] = ["Hetvi","Aashwi","Riya"];
console.log(names);
// Limitation: Cannot add other types

// 3) BOOLEAN ARRAY (boolean[])
let flags: boolean[] = [true, false, true];
console.log(flags);

// 4) ARRAY USING GENERICS (Array<number>)
let marks: Array<number> = [90, 85, 78];
console.log(marks);
// Same as number[]

// 5) MIXED ARRAY (using union types)
let mix: (string | number)[] = ["Hetvi", 20, "Aashwi", 30];
console.log(mix);
// Limitation: Only string or number allowed

// 6) ANY ARRAY (unsafe)
let anything: any[] = [1, "a", true, { x: 10 }];
console.log(anything);
// Limitation: No type safety (avoid)

// 7) UNKNOWN ARRAY (safer mixed array)
let safeMix: unknown[] = [1, "a", true];
console.log(safeMix);

// 8) TUPLE (fixed length + fixed type order)
let user: [string, number] = ["Hetvi", 20];
console.log(user);
// Limitation: Order must match

// 9) ARRAY OF OBJECTS
let students: { name: string; age: number }[] = [
  { name: "Hetvi", age: 20 },
  { name: "Aashwi", age: 22 },
];
console.log(students);

// 10) READONLY ARRAY (cannot modify)
let readonlyArr: readonly number[] = [10, 20, 30];
console.log(readonlyArr);
// readonlyArr.push(40); //  Error: cannot modify