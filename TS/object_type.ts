// OBJECT TYPES IN TYPESCRIPT

//basic object type
let user: {name:string; age:number;};
user = { name:"Hetvi", age:20 };
console.log("User:", user);

// optional properties using ?
let person: { name: string; age?: number;};
person = { name: "Hetvi" };
console.log("Person 1:", person);

person = { name: "Hetvi", age: 20 };
console.log("Person 2:", person);

// readonly properties
let account: {
  readonly id: number;
  username: string;
};
account = { id: 1, username: "hetvi" }; // uh can set it once and cant modify it later 
console.log("Account:", account);

//reusable object type using 'type'
type User = {
  name: string;
  age: number;
};
let u1: User = { name: "Hetvi", age: 20 };
let u2: User = { name: "Aashwi", age: 18 };
console.log("User 1:", u1);
console.log("User 2:", u2);

//Using interface
interface Car {
  brand: string;
  speed: number;
}
let c: Car = { brand: "BMW", speed: 150 };
console.log("Car:", c);

// 7. Nested objects
let student: {
  name: string;
  address: {
    city: string;
    pin: number;
  };
};
student = {
  name: "Hetvi",
  address: { city: "Surat", pin: 395006 }
};
console.log("Student:", student);
