// BASIC INTERFACE

// Define shape of an object
// Create reusable types
// Supports inheritance "extends"
// Works with classes "implements"
// Interface merging "only interface supports this"
// Clear structure
// Cant represent union types
// Interfaces cannot hold primitive types

interface User {
    name: string;
    age: number;
}

const u1: User = {
    name: "Hetvi",
    age: 20
};

console.log("User:", u1);


// OPTIONAL PROPERTIES
interface Product {
    title: string;
    price?: number;
}

const p1: Product = { title: "Book" };
const p2: Product = { title: "Pen", price: 10 };

console.log("Product 1:", p1);
console.log("Product 2:", p2);


// READONLY PROPERTIES

interface Car {
    readonly model: string;
    year: number;
}
const c1: Car = { model: "BMW", year: 2023 };
console.log("Car:", c1);

// INTERFACE WITH METHODS

interface Person {
    name: string;
    speak(): void;
}
 
const p: Person = {
    name: "Hetvi",
    speak() {
        console.log("Hello I'm speaking!");
    }
};

console.log("Person:", p);
p.speak();


// INTERFACE EXTENDING ANOTHER

interface Animal {
    legs: number;
}

interface Dog extends Animal {
    breed: string;
}

const d: Dog = {
    legs: 4,
    breed: "Lab"
};

console.log("Dog:", d);


// INTERFACE MERGING
interface Student {
    name: string;
}
interface Student {
    rollNo: number;
}
const s: Student = {
    name: "Hetvi",
    rollNo: 10
};
console.log("Student:", s);