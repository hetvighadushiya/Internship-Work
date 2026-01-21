// 1. COLLECTIONS (Arrays, Maps, Sets)
// 1. Collections
// Examples: Array, Map, Set.
// Purpose → organize & access data easily.

// Array
const nums: number[] = [10, 20, 30];
console.log("Array nums:", nums);

// Map 
const studentMap = new Map<string, number>();
studentMap.set("Hetvi", 90);
studentMap.set("Meet", 85);
console.log("Map studentMap:", studentMap); 

// Set
const uniqueVals = new Set<number>([1, 2, 2, 3]); 
console.log("Set uniqueVals:", uniqueVals);



// 2. FILTERS
// Used Filters to extract specific items from arrays.

const scores = [10, 25, 40, 50];
const highScores = scores.filter(s=>s > 25); 
console.log("Filtered highScores:", highScores);


// 3. PROMISE 
// Understood Promise & async/await for handling asynchronous tasks.

// Function that returns a Promise
function fetchData(): Promise<string> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Data loaded successfully!");
    }, 1000);
  });
}

// Using async/await
async function showData() {
  const data = await fetchData();
  console.log("Promise Result:", data);
}

showData();



// 4. ERROR HANDLING (try → catch)
// Practiced Error Handling using try–catch blocks.

function divide(a: number, b: number) {
    try {
        if (b === 0) throw new Error("Cannot divide by zero!");
        return a / b;
    } catch (err) {
        if (err instanceof Error) {
            // console.log("Error:", err.message);
            return err.message;
        } else {
            return err;
        }
    }
}
const w = divide(10, 2);
const f = divide(10, 0);
console.log("Divide Output:",w);
console.log("Divide Error:", f);


// 5.Date
// Worked with Date object to manage real-world date/time.

const today = new Date();
console.log("Current:", today.toDateString());

// Custom date
const dob = new Date("2002-05-10");
console.log("DOB:", dob.toDateString());



// 6. DEBUGGING (console, breakpoints)
// Saw Debugging techniques like console logs & breakpoints.

// console.log debugging
const x = 10;
console.log("Value of x =", x);

// You can also use debugger;
function testDebug() {
  let a = 5;
  debugger; 
  a += 10;
  return a;
}
console.log("Debug test result:", testDebug());



// 7. GETTER & SETTER
// class properties should not be changed directly, especially private ones

class Person {
  private _name: string = "";

  get name(): string {
    return this._name;
  }

  set name(value: string) { 
    if (value.length < 3) {
      throw new Error("Name must be at least 3 characters!");
    }
    this._name = value;
  }
}

const p = new Person();
p.name = "Hetvi";      // setter called
console.log("Getter Output:", p.name);   // getter called


// 1.Collections
//eg.:Array,Map,Set.
//Purpose = organize & access data easily.

// 2.filters
// Used to select specific elements from an array.
// Works only on arrays.
//eg.: arr.filter(x => x > 10)

// 3.promise
//Used for async work (network calls, timers, file operations).
//Represents a value that will come later.
//Works with then() or async/await.

// 4.error Handling
// Used to catch and manage errors so app doesn’t crash.
// Uses try{} catch{}.
// Helps handle situations like division by zero, API failure, etc.

// 5. Date
// Built-in object to work with dates & time.
// Used for timestamps, birthday, logs, deadlines, etc.

// 6. Debugging
// Used to find problems/bugs in code.
// Tools: console.log, debugger keyword, breakpoints.

// 7. Getter & Setter
// Used in classes to safely read (get) and update (set) private properties.
// Helps maintain encapsulation and validation.
