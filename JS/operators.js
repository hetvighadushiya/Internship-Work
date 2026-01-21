// OPERSTORS

// 1.arithmatic
var a = 5;
var b = 3;
console.log(a+b);
console.log(a-b);
console.log(a/b);
console.log(a*b);
console.log(a%b);

// 2.Logical
let YouAre = 55;

console.log( YouAre > 44 && YouAre < 65);
console.log( YouAre > 3 || YouAre >99 );
console.log(!true)

// 3.comparison
let x = 5;
let y = "5";

console.log(x == y);
console.log(x === y);
console.log(x != y);
console.log(x > 3);
console.log(x <= 5);

// 4.Assignment
var z = 5;

z+=3;
console.log(z);
z-=5;
console.log(z);
z*=5;
console.log(z);

// 5.Ternary
// A shorthand for an if-else statement. 
var BAC = 0.07;

var AreYouDrunk = BAC > 0.08 ? "Drunk" : "NotDrunk";
console.log(AreYouDrunk);

// 6.Nullish Coalescing
// Returns the right-hand operand when the left-hand operand is null or undefined.
let username = null;

let name = username ?? "Guest";
console.log(name);

// 7.Optional Chaining (?.)
// Allows you to read the value of a property located deep within a chain
const user = { profile : {name : "hetvi"}};

console.log(user.profile?.name);

// 8.Spread Operator ...x
const arr = [11, 22, 33];
const arr0 = [...arr, 44, 55];

console.log(arr0);

const obj = { name : "Hetvi"};
const obj0 = { ...obj, age : 20 };

console.log(obj0);

//  9.Rest Operator (...)
// for reduce((acc, val) => acc + val, 0);

function sum(...nums) {
  let total = 0;
  for (let n of nums) {
    total += n;
  }
  return total;
}
console.log(sum(2, 3, 4, 5));

function sum(...n) {
  return n.reduce((acc,val)=>acc+val,0);
}
console.log(sum(1, 2, 3, 4));


// Primitive = single value, stored directly in memory (thats why immutable)
// Non-primitive = collection of values, stored by reference(thats why mmutable)

const o = "Kunal"; // it wont give error butb wont change cause strings are immutable
console.log(o[1]);
o[1]='b';
console.log(o);

const p = [1,2]; // p and q are stored in different memory locations
const q = [1,2]; // js compares references,not values
console.log(p==q); // false  // checks for value 
console.log(p===q); //false   // checs for value and type both


// ==
// 1) Converts data types before comparing
// 2) Compares only values
// 3) Easier but unsafe
// 4) Used rarely in modern JS

// ===
// 1) Does NOT convert data types
// 2) Compares value AND data type
// 3) Safer and recommended
// 4) Used in real projects and interviews
