// BASIC GENERICS

// Generics = create reusable code that works with ANY type
// but still keeps TypeScript type-safety.

function box<T>(value: T): T {
    //T is a placeholder = actual type will be decided later
    return value;
}

const n = box<number>(10);  
const s = box<string>("Hetvi");
const b = box<boolean>(true);

console.log("box<number>:", n);
console.log("box<string>:", s);
console.log("box<boolean>:", b);

// TypeScript automatically detects the type of T.

const x = box(100);     
const y = box("hello"); 

console.log("Inferred number:", x);
console.log("Inferred string:", y);


//  FUNCTION WITH ARRAY
// Generics allow array of any type

function firstElement<T>(arr: T[]): T | undefined {
    return arr[0];
}

console.log("First of [1,2,3]:", firstElement([1, 2, 3]));
console.log("First of ['a','b']:", firstElement(["a", "b"]));


// GENERICS WITH INTERFACE 

interface ResponseData<T> {
    data: T;
    success: boolean;
}

const res1: ResponseData<string> = {
    data: "Done",
    success: true
};

const res2: ResponseData<number> = {
    data: 100,
    success: true
};

console.log("Response (string):", res1);
console.log("Response (number):", res2);


//  GENERIC CLASS

class Store<T> {
    private item: T;

    constructor(value: T) {
        this.item = value;
    }

    getItem(): T {
        return this.item;
    }
}

const s1 = new Store<number>(20);
const s2 = new Store<string>("Hetvi");

console.log("Store<number>:", s1.getItem());
console.log("Store<string>:", s2.getItem());


// BENEFITS OF GENERICS
// eusable functions/classes for any type
// Type-safe 
// Auto-complete works perfectly


// Cannot do operations if type is unknown
// Cannot create objects directly from generic type

// GENERIC NAMING CONVENTIONS
// T = Type
// U = Another type
// K = Key
// V = Value

