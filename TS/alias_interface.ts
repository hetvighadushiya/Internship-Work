// TYPE ALIASES

// A nickname for any type.
// Can be used for objects, unions, primitives, tuples, anything.


// 1. Type alias for objects

type User = {
  name: string;
  age: number;
};
type Use1r = {
  lname: string;
};
type use2 =Use1r | User ;
let u: use2 = { name: "Hetvi", age: 20, lname: "abc" };
console.log(u);

// 2. Type alias for primitives

type ID = number;
let userId: ID = 101;
console.log(userId);

// 3. Type alias for unions
type Status = "success" | "error" | "loading";

// 4. Type alias for tuples
type RGB = [number, number, number];
let color: RGB = [255, 100, 50];
console.log(color);

// INTERFACES

// A blueprint mainly for object shapes and classes.
// Used when defining object structures and when using extends.


// 1. Basic interface
interface Person {
  name: string;
  age: number;
}

let p: Person = { name: "Aashwi", age: 18 };

// 2. Interface with readonly and optional
interface Product {
  readonly id: number;
  name: string;
  price?: number;     
}

let prod: Product = { id: 1, name: "Bag" };

// 3. Interface extends another interface (inheritance)
interface A {
  x: number;
}
interface B extends A {
  y: number;
}

let b: B = { x: 10, y: 20 };

// 4. Interface used in class 
interface CanSpeak {
  speak(): void;
}

class Human implements CanSpeak {
  speak() {
    console.log("Hello, I can speak!");
  }
}

// DIFFERENCES (code-based)

// Interfaces merge automatically
interface Car {
  brand: string;
}
interface Car {
  speed: number;
}
// Result: Car = { brand: string; speed: number }

let c: Car = { brand: "BMW", speed: 150 };
console.log(c);

// Types do NOT merge
// type Car = { brand: string };
// type Car = { speed: number }; // Error: duplicate type

// Types allow unions, primitives, tuples — interfaces don't
type Response = string | number | boolean;
