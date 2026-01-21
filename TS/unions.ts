// UNION TYPES IN TYPESCRIPT

// Union Type = value can be Type A OR Type B.
// Used when a variable/function accepts multiple types safely.

// Basic union
let value: string | number;

value = "Hetvi"; 
value = 20;    

// Union in functions
function printId(id: string | number) {
  console.log("ID:", id);
}

printId(101);
printId("ABC101");


// Union with arrays
let data: (string | number)[] = ["Hetvi", 20, "Aashwi", 18];


//  Union with objects
type Dog = { bark: () => void };
type Cat = { meow: () => void };

let pet: Dog | Cat;

pet = { bark() { console.log("Woof!"); } };
pet = { meow() { console.log("Meow!"); } };

// Narrowing a union 
function show(x: string | number) {
  if (typeof x === "string") {
    console.log("String length:", x.length);
  } else {
    console.log("Number squared:", x * x);
  }
}

show("Hello");
show(5);
