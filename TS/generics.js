// BASIC GENERICS
// Generics = create reusable code that works with ANY type
// but still keeps TypeScript type-safety.
function box(value) {
    // T is a placeholder → actual type will be decided later
    return value;
}
var n = box(10); // T = number
var s = box("Hetvi"); // T = string
var b = box(true); // T = boolean
console.log("box<number>:", n);
console.log("box<string>:", s);
console.log("box<boolean>:", b);
// ----------- TYPE INFERENCE WITH GENERICS --------------
// TypeScript automatically detects the type of T.
var x = box(100); // T = number
var y = box("hello"); // T = string
console.log("Inferred number:", x);
console.log("Inferred string:", y);
// ----------- GENERIC FUNCTION WITH ARRAY ----------------
// Generics allow array of any type
function firstElement(arr) {
    return arr[0];
}
console.log("First of [1,2,3]:", firstElement([1, 2, 3]));
console.log("First of ['a','b']:", firstElement(["a", "b"]));
// ----------- GENERIC CONSTRAINTS ------------------------
// 'extends' restricts what T is allowed to be.
function getLength(item) {
    return item.length;
}
console.log("Length of 'Hetvi':", getLength("Hetvi"));
console.log("Length of array:", getLength([10, 20]));
var res1 = {
    data: "Done",
    success: true
};
var res2 = {
    data: 100,
    success: true
};
console.log("Response (string):", res1);
console.log("Response (number):", res2);
// ----------- GENERIC CLASS ------------------------------
var Store = /** @class */ (function () {
    function Store(value) {
        this.item = value;
    }
    Store.prototype.getItem = function () {
        return this.item;
    };
    return Store;
}());
var s1 = new Store(20);
var s2 = new Store("Hetvi");
console.log("Store<number>:", s1.getItem());
console.log("Store<string>:", s2.getItem());
// ------------------------------------------------------
// BENEFITS OF GENERICS
// ------------------------------------------------------
// 1. Reusable functions/classes for any type
// 2. Type-safe (better than 'any')
// 3. Auto-complete works perfectly
// 4. Flexible + safe
// ------------------------------------------------------
// LIMITATIONS OF GENERICS
// ------------------------------------------------------
// 1. Cannot do operations if type is unknown
// function add<T>(a: T, b: T) { return a + b } // ❌
// 2. Cannot create objects directly from generic type
// function create<T>() { return new T(); } // ❌
// 3. Generics disappear after compile-time (not in JS)
// ------------------------------------------------------
// GENERIC NAMING CONVENTIONS
// ------------------------------------------------------
// T = Type
// U = Another type
// K = Key
// V = Value
function pair(a, b) {
    return { a: a, b: b };
}
var p = pair("Hetvi", 20); // T = string, U = number
console.log("Pair:", p);
