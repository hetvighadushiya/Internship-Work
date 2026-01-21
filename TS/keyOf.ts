// KEYOF IN TYPESCRIPT 

//WHAT IS keyof?
// keyof extracts ALL property names of an interface/object type.
//It returns them as a UNION of string literal types.
interface User {
    name: string;
    age: number;
    email: string;
}
type UserKeys = keyof User;
//UserKeys = "name" | "age" | "email"

console.log("Keys of User:", "name | age | email");

//WHY USE keyof?
// To create functions that accept ONLY valid keys and reject invalid ones.
//It gives type-safety and prevents mistakes.

function getValue(obj: User, key: keyof User) {
    // key can only be "name", "age", or "email"
    return obj[key];
}

const u1: User = {
    name: "Hetvi",
    age: 20,
    email: "hetvi@gmail.com"
};

console.log("Value (name):", getValue(u1, "name"));
console.log("Value (age):", getValue(u1, "age"));
//getValue(u1,"xyz"); //Error cause "xyz" is not a valid key


//keyof WITH OBJECTS USING `typeof`
// keyof works on interfaces AND normal objects using typeof.

const car = {
    model: "BMW",
    year: 2023
};

type CarKeys = keyof typeof car;
// CarKeys = "model" | "year"

console.log("Keys of car object:", "model | year");


//keyof WITH ARRAYS
// Arrays are objects = so keyof number[] gives array property keys.

type ArrayKeys = keyof number[];
console.log("Keys of array type include:", "length, push, pop, map, ...");

//keyof FOR NESTED INTERFACES
// keyof extracts only TOP-LEVEL keys.

interface Product {
    title: string;
    price: number;
    stock: number;
}

type ProductKeys = keyof Product;

console.log("Keys of Product:", "title | price | stock");


//keyof WITH FUNCTIONS USING GENERICS (ADVANCED BUT EASY)

function pickValue<T>(obj: T, key: keyof T) {
    return obj[key];
}

console.log("Pick from user:", pickValue(u1, "email"));
// pickValue(u1, "unknown"); // error


//WHY keyof IS IMPORTANT
// Prevents wrong key usage
// Gives auto-complete for keys
// Helps create dynamic + type-safe functions
//Useful for form handling, APIs, dynamic UI, etc.
