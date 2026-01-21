// Difference between Function Declaration and Function Expression

// 1.Syntax(defined directly using function keyword)
function add(a,b){
  return a + b;
}

//////////

// (function stored inside a variable)
const add1 = function (a,b){
  return a+b;
};


// 2.Hoisting
hello();
function hello(){
  console.log("Hi");
}

//////////

// hello();
const Hi = function (){
  console.log("Hi");
};


// 3.Name Requirement(function name is mandatory)
function greet() {
  console.log("Hello");
}

//////////

// (function name is optional)
const greetExp = function () {
  console.log("Hello");
};


//-----------------------------------------------------------------------------------------------


// diffrence between simple func and arrow func
// 1.syntax
function add(a, b){
  return a + b;
}
//////////
const addition = (a, b) => a + b;//implicit return



// 2.Hoisting
hello();
function hello(){
  console.log("Hi");
}

//////////
// hello();
const Hii=()=>{
  console.log("Hi");
};


// argument obj
function show(){
  console.log(arguments);
}
show(1,2,3);

//////////
// const show =()=>{
//   console.log(arguments);
// };


//this Keyword
const obj1 ={
  name:"Hetvi",
  show(){
    console.log(this.name);
  }
};
obj1.show(); 

////////// call apply bind
// const obj2 ={
//   name: "Hetvi",
//   show: () =>{
//     console.log(this.name);
//   }
// };
// obj2.show();

//------------------------------------------------------------------------------------------

//function parameters & default values
function add(a, b){ 
    return a + b;
}
console.log(add(2, 3));

//single par
function greet(name){
    console.log("Hello "+name);
}
greet("Hetvi");

//multi par
function sum(a,b,c){
    console.log(a+b+c);
}
sum(1, 2, 3);

// Missing Par
function sub(a, b) {
    console.log(a-b);
}
sub(10); //nan

// Default Par
function welcome(name = "User") {
    console.log("Welcome " + name);
}
welcome();    
welcome("Hetvi");   

// Default with Multiple Parameters
function bill(amount,tax=5) {
    console.log(amount+tax);
}
bill(100);
bill(100,10);

// Default works only for undefined
function test(x = 10) {
    console.log(x);
}
test();           
test(undefined); 
test(null);

//---------------------------------------------------------------------------------

// pure nd inpure func

// 1pure func
// same input = same output
// doesn't touch or change anything outside its curly braces

function add(a, b) {
  return a+b;
}
console.log(add(4,5));
//2.impure func
//unpredictable Output
//modifies external variables, files, or databases

let total =0;
function addT(amount) {
  total += amount; 
  return total;
}
console.log(addT(40));
console.log(addT(40));

//random Eg
function greet() {
  return Math.random() > 0.5 ? "Hello!" : "Hi!";
}
console.log(greet());

//-------------------------------------------------------------------------------------------
//closures

// Definition:
// A closure is created when an inner function remembersand can access variables of its outer functioneven after the outer function has finished execution.


function counter(){
  let count=0;
  return function () {
    count++;
    console.log(count);
  };
}

const c1 = counter();
c1();
c1(); 
c1(); 

//---------------------------------------------------------------------

// high order function and callback

// Takes one or more functions as arguments those are high order functions
// A callback is a function you give to another function and uh have to
// Call this when you are done.
function hof (a,b,cb){
    let result= a+b;
    cb(result);
}

hof(2,9,function(ans){
    console.log(ans);
});

// ----------------------------------------------------------------------------------

// IIFE (Immediately Invoked Function Expression)
// runs immediately
// creates private scope
// avoids global variables
// no reuse (runs once)

(function (){
    console.log("immidiately invoke function epression ");
})();

// Arrow IIFE

(() => {
    console.log("hetvi");
})();

//----------------------------------------------------------------------------------

// curry function
// Each function takes one argument

function cf(d) {
  return function (e) {
    return function (f) {
      return d * e + f;
    };
  };
}

console.log(cf(9)(5)(3));

//===========================================================================

// Constructor Function
function Student(name, age) {
  this.name = name;
  this.age = age;
}

const s1 = new Student("Hetvi", 21);
const s2 = new Student("Aman", 22);

console.log(s1.name); // Hetvi


// -----------------------------------------------------

// class, constrctor, func
class One{
  constructor(name, roll) {
    this.name = name;
    this.roll = roll;
  }
  sayAbout() {
    console.log(this.name);
    console.log(this.roll);
  }
}

const ex = new One("Hetvi Ghadushiya","AI developer");
ex.sayAbout();

// class , constructor , arrow func

class Person{
  constructor(name,roll) {
    this.name = name;
    this.roll = roll;
  }
  sayAbout = () => {
    return (this.name);
  }
}

const ex1 = new Person("Hetvi Ghadushiya","AI developer");
ex1.sayAbout( );
console.log(ex.roll);

// using setter

class gold{
  constructor(name, roll) {
    this.name = name;
    this.roll = roll;
  }

  set yellow(n) {
    this.name = n;
  }

  set blue(r) {
    this.roll = r;
  }
}

const setter1 = new gold("Hetvi", 25);

setter1.yellow = "Hetvi Ghadushiya";
setter1.blue = 22;

console.log(setter1.name);
console.log(setter1.roll);

