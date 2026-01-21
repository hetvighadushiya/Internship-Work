// premitive
// data types: string, number, boolean, null, undefined, symbol, BigInt

var name= "Hetvi";
var CGPA= 8.55;
var ate= false;
var okay = null;
var nothing;
var any = Symbol(222);
var BNum = 980587803889890n;

console.log(typeof name);
console.log(typeof CGPA);
console.log(typeof ate);
console.log(typeof okay);
console.log(typeof nothing);
console.log(typeof any);
console.log(typeof BNum);

// Reference type

// 1.Object
// let user = {
//   name: "Hetvi",
//   age: 21
// };

// 2.array
let marks = [80, 85, 90];

// 3.Function
function greet() {
  console.log("Hello");
}
greet();


// Diffrences

// Primitive:
// Stores value directly
// Immutable (cannot change)
// Copied by value
// Change does NOT affect other
// Example: number, string

// Reference:
// Stores address (reference)
// Mutable (can change)
// Copied by reference
// Change affects other
// Example: object, array

// 1.string
let str = "Hello Hetvi 🌍";
console.log(str);

console.log(str.length);
console.log(str.charAt(2));
console.log(str.charCodeAt(12)); // sometimes does not work for special character or emoji (old version)
console.log(str.codePointAt(12)); // works for emoji
console.log("Hello".concat(" ", "JS")); // work with string only
console.log(str.at(-4));
console.log(str[3]); // does not work with minus
console.log(str.slice(2, 7));
console.log(str.substring(2, 7)); // does not support neg indexing
console.log(str.substr(2, 5)); // second perameter is not end it is length
console.log(str.toUpperCase());
console.log(str.toLowerCase());
console.log("Hello".isWellFormed()); // checks if its correct
console.log("Hello".toWellFormed()); // if its not correct it corrects it
console.log(str.trim()); //Removes spaces from BOTH sides not from middle
console.log(str.trimStart()); // remove space from starting 
console.log(str.trimEnd()); // remove space from ending
console.log("5".padStart(3, "0")); // add char to fix length from starting
console.log("5".padEnd(3, "0")); // add char to fix length from ending
console.log("Hi ".repeat(3));
console.log("apple apple".replace("apple", "banana")); // replace only first match
console.log("apple apple".replaceAll("apple", "banana")); // replace all matches
console.log("a,b,c".split(",")); // split string into array


// 2.Number

let a = 10;
let b = 10.5;

console.log(1/0);//infinity    
console.log(-1/0);//-infinity  
console.log("a"*5);// Not a Number
console.log(typeof 10);
console.log(typeof NaN);  //JavaScript has only ONE numeric type thats why NaN is number
console.log(Number.isNaN(NaN));
console.log(Number.isFinite(10));
console.log(Number.isFinite(Infinity));
console.log(Number.isInteger(10));
console.log(Number.isInteger(10.5));
console.log(Number("10"));
console.log(Number("10a"));
console.log(parseInt("10.5")); //stops at point
console.log(parseInt("10px")); //stops at integer
console.log(parseFloat("10.5")); //allows .
console.log(Math.round(4.6)); //nearest whole number
console.log(Math.floor(4.9)); //Always goes DOWN
console.log(Math.ceil(4.1)); //Always goes UP
console.log(Math.trunc(4.9)); //Cuts the decimal part
let n = 10.567;
console.log(n.toFixed(2)); //Keeps 2 digits after decimal
console.log(Number.MAX_VALUE); //Largest number JS can store
console.log(Number.MIN_VALUE);//Smallest POSITIVE number (not neg)
console.log(Number.MAX_SAFE_INTEGER);//Largest safe integer JS can correctly calculate
console.log(Number.MIN_SAFE_INTEGER);//Smallest safe integer
console.log(0.1 + 0.2);//JS stores numbers in binary (0s and 1s) //Some decimals cannot be represented exactly
console.log(Math.abs(-5));    //Absolute value
console.log(Math.max(1, 2, 3));
console.log(Math.min(1, 2, 3));
console.log(Math.sqrt(16));
console.log(Math.pow(2, 3));
console.log(Math.random());
console.log(Math.floor(Math.random() * 10) + 1);


// Boolean 
let isLogin = true;
let isAdmin = false;

console.log(isLogin);
console.log(isAdmin);
console.log(Boolean(1));
console.log(Boolean(0));
console.log(Boolean(""));
console.log(Boolean("Hi"));

// null
let data = null;
console.log(data);
console.log(typeof data);

// undefined
let x;
console.log(x);

//SYMBOL
let id1 = Symbol("id");
let id2 = Symbol("id");

console.log(id1 === id2);
console.log(typeof id1);

//Symbol as object key 
let user = {
    name: "Hetvi",
    [id1]: 101
}; // [] shows that key is symbol id

console.log(user[id1]);

// Why Symbol? 
// Avoid key collision (same name but different symbol)

// BIGINT 
let big1 = 9007199254740991n;
let big2 = BigInt("9007199254740992");

console.log(typeof big1);

console.log(big1+1n);
console.log(big1>1000);
console.log(Number.MAX_SAFE_INTEGER); 


// non primitive

// array
console.log("array");
let s = [1, 2, 3];
let t = new Array(4, 5, 6); 


console.log(s.length);//number of elements
console.log(s.toString());//converts array to string
console.log(s.at(1));//supports negative index
console.log(s.join("-"));//array to string with separator
s.push(4); //add at end
console.log(s)
s.pop();//remove from end
console.log(s)
s.unshift(0);//add at start
console.log(s)
s.shift();//remove from start
console.log(s)
console.log(Array.isArray(s));//heck array or not
delete s[1];//leaves empty hole
let c = [7,8];
console.log(s.concat(c));//merge arrays
let d = [1, 2, 3, 4, 5, 6, 7, 8];
console.log(d.copyWithin(1, 4));// copyWithin(whome to replace, with whome)
let e = [1, [2, [3]]];
console.log(e.flat(2));//flatten nested arrays (does not change original array)
let f = [10, 20, 30, 40];
console.log(f.slice(1, 3));//no change to original
console.log(f.splice(1, 1, 99));//changes original //(start index,remove no. of element,insert this value)
console.log(f)//splice does not show updated array
let g = [1, 2, 3];
console.log(g.toSpliced(1, 1, 8)); //same as splice but DOES NOT change original
let h = [5, 6, 7, 6];
console.log(h.indexOf(6));         //match index with first ones
console.log(h.lastIndexOf(6));     //match index with last ones
console.log(h.includes(7));        // true/false
console.log(h.find(x=>x>5));           // first value
console.log(h.findIndex(x=>x>5));      // first index
console.log(h.findLast(x=>x>5));       // last value
console.log(h.findLastIndex(x=>x>5));  // last index
let names = ["Banana", "Apple", "Cherry"];
console.log(names.sort());     // changes original array           
console.log(names.reverse()); // ''
let nums1 = [3, 1, 2];
console.log(nums1.toSorted()); //does not change original array
console.log(nums1.toReversed()); // ''
let nums = [10, 2, 5];
console.log(nums.sort((s,t)=>s-t));      // ascending numeric sort
console.log(nums.sort((s,t)=>t-s));      // descending
console.log(nums.sort(()=>Math.random()-0.5));
console.log(Math.min(...nums));  // Math.min()
console.log(Math.max(...nums));  // Math.max()
console.log("foreach,map and all")
 console.log(nums.map(x => x * 2));       //returns new array
console.log(nums.flatMap(x => [x, x]));  //map + flat
console.log(nums.filter(x => x > 2));    //filter
console.log(nums.reduce((s, x) => s + x, 0)); // left to right work kare
console.log(nums.reduceRight((s, x) => s - x)); // right to left work kare
console.log(nums.every(x => x > 0));     // all true
console.log(nums.some(x => x > 8));      // any true
console.log(Array.from("ABC"));           //string to array
console.log([...nums.keys()]);            //indexes
console.log([...nums.entries()]);         //[index, value]
let w = [1, 2, 3];
console.log(w.with(1, 99));               // replace index, does not cchange original array
let m = [...nums];                        // copy array

