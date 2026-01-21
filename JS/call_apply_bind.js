// call
// Borrow a function(name=e.g.) from another object
// Pass arguments normally
// Useful when arguments are known

function show(a, b) {
  console.log(this.name, a + b);
}
const obj = { name: "Hetvi" };

show.call(obj, 2, 3);

// apply()
// Same as call
// Best when arguments are in *array* form
// Useful with Math methods
function sum(a, b, c) {
  console.log(this.label, a + b + c);
}
const obj5 = { label: "Total =" };
sum.apply(obj5, [2, 3, 5]);


// bind
// Fix this for later use
// Very useful in callbacks, events, setTimeout
// Prevents this loss (uh cant change once its bound)
// bind does not run the function..It creates a NEW function..so thats why we need to store in variable
const user = {
  name: "Hetvi"
};
function hName() {
  console.log(this.name);
}
const fixedFn = hName.bind(user);
fixedFn(); 

//-----------------------------------------------------------------------------------------

// call + NORMAL FUNCTION + class + constructor 
// Why:normal functions have dynamic "this"

class CN{
  constructor(name){
    this.name = name;
  }
  show(city){                 
    console.log(this.name, city);
  }
}

const cn = new CN("Hetvi");
cn.show.call({ name:"hetvi"}, "Rajkot"); 



// call + ARROW FUNCTION + class + constructor
// Why: arrow function has lexical "this", ignores call()

class CA{
  constructor(name) {
    this.name = name;
  }
  show = (city) => {      
    console.log(this.name, city);
  };
}

const ca = new CA("Hetvi");
// ca.show.call({ name: "Other" }, "Rajkot"); //wont work

//-----------------------------------------------------------------------------------------


// apply + NORMAL FUNCTION + class + constructor 
// Why: normal functions have dynamic "this"

class AN{
  constructor(name){
    this.name = name;
  }
  show(city){
    console.log(this.name, city);
  }
}

const an = new AN("Hetvi");
an.show.apply({ name:"purvi"},["surat"]);



// apply + ARROW FUNCTION + class + constructor 
// Why: arrow ignores apply()

class AA{
  constructor(name){
    this.name = name;
  }
  show=(city) => {
    console.log(this.name, city);
  };
}

const aa = new AA("Hetvi");
// aa.show.apply({name:"Other"},["Rajkot"]);

//-----------------------------------------------------------------------------------------

// bind + NORMAL FUNCTION + class + constructor 
// Why: bind returns new function with fixed "this"

class BN {
  constructor(name){
    this.name = name;
  }
  show(city){
    console.log(this.name,city);
  }
}

const bn = new BN("Hetvi");
const goodBind = bn.show.bind({name:"aashwi"}, "ahmedabad");
goodBind(); 




// bind + ARROW FUNCTION + class + constructor
// Why: arrow ignores bind()

class BA{
  constructor(name){
    this.name = name;
  }
  show = (city) =>{
    console.log(this.name,city);
  };
}

const ba = new BA("Hetvi");
const badBind = ba.show.bind({name:"mahi"},"vadodara");
// badBind();

//-----------------------------------------------------------------------------------------
// how to make it work

//  wraping in normal func

class P{
  constructor(name){
    this.name = name;
  }
  show(city) {
    const arrow = () => console.log(this.name,city);
    arrow();
  }
}

const p =new P("Hetvi");
p.show.call({name:"nisarg"},"ahmedabad");


//  without class and constructor 

const arrow = () => {
  console.log(this.name);
};

// arrow.call({name:"Hetvi" }); //ndefined
// arrow.apply({name:"Hetvi" }); //undefined
// arrow.bind({name:"Hetvi" })(); //undefined

class One{

  constructor(name) {
    this.name = name;
  }
  sayAbout() {
    console.log(this.name);
  }
}

const ex = new One("Hetvi Ghadushiya");
const fn = ex.sayAbout;
// fn();


class Person{
    constructor(name) {
    this.name = name;
  }
  sayAbout = () => {
    console.log(this.name);
  }
}

const ex1 = new Person("Hetvi Ghadushiya");
const fn1 = ex1.sayAbout;
fn1();


//---------------------------------------------------

class BU{
  constructor(name){
    this.name=name;
    this.show=this.show.bind(this);
  }
  show(city){
    console.log(this.name, city);
  }
}
const ab = new BU("hetvi");
const fn7 = ab.show; 
fn7("surat");


