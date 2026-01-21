// types of variable

// var // we can re-assign and re-declare it
var x = 10;
var x = 20; // re-declare
x = 30; // re-assign

// let // we can re-assign but can not re-declare
let y = 10;
y = 20;

// const // we can not re-assign or re-declare
const z = 50;


//  SCOPE ------------------------------------------------
// Scope is the area of your code where a specific variable is visible and accessible.

// 1.Globle
const s = 10;
function learn(){
    console.log(s);
}
learn();

// 2.function/local scope
let p = "hello outside";
function outside(){
   // console.log(p);
}
outside(); // will not throw  output

// 3.block scope {}
if(true){
    //let q = "hello q"; 
    var r = "hello r";
}
//console.log(q); // throw an error
console.log(r);

// 4.scope chain / lexical scope
function one(){
    let abba = "abba";
    function two(){
        let dabba = "dabba";
        function three(){
            let jabba = "jabba";
            console.log(abba,dabba,jabba);
        }
        three()
    }
    two()
}
one()

// HOISTING -------------------------------------------
// Hoisting is JavaScript's behavior of processing declarations before execution, making them "exist" at the top of their scope.

// 1.Variable Hoisting

// a. for var (undefined,not throwing any error)
console.log(g);
var g = 99;

// b. for let and const (can not access variables befor initialization,throw an error)
// console.log(k);
// let k = 55;

// 2.Function Hoisting
// a.function declaration
Gold ();
function Gold(){
    console.log("it's 2-1-26 and today's gold rate is: 137555 inr ")
}

// b.function expression and arrow function
Silver ();
var Silver = function(){
    console.log("it's 2-1-26 and today's silver rate is: 242000 inr ")
}

Price ();
let Price = () => {
    console.log("going to increase more ");
}
