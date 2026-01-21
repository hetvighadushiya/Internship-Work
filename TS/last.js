// 1. COLLECTIONS (Arrays, Maps, Sets)
// 1. Collections
// Examples: Array, Map, Set.
// Purpose → organize & access data easily.
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
// Array
var nums = [10, 20, 30];
console.log("Array nums:", nums);
// Map 
var studentMap = new Map();
studentMap.set("Hetvi", 90);
studentMap.set("Meet", 85);
console.log("Map studentMap:", studentMap);
// Set
var uniqueVals = new Set([1, 2, 2, 3]);
console.log("Set uniqueVals:", uniqueVals);
// 2. FILTERS
// Used Filters to extract specific items from arrays.
var scores = [10, 25, 40, 50];
var highScores = scores.filter(function (s) { return s > 25; });
console.log("Filtered highScores:", highScores);
// 3. PROMISE 
// Understood Promise & async/await for handling asynchronous tasks.
// Function that returns a Promise
function fetchData() {
    return new Promise(function (resolve, reject) {
        setTimeout(function () {
            resolve("Data loaded successfully!");
        }, 1000);
    });
}
// Using async/await
function showData() {
    return __awaiter(this, void 0, void 0, function () {
        var data;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, fetchData()];
                case 1:
                    data = _a.sent();
                    console.log("Promise Result:", data);
                    return [2 /*return*/];
            }
        });
    });
}
showData();
// 4. ERROR HANDLING (try → catch)
// Practiced Error Handling using try–catch blocks.
function divide(a, b) {
    try {
        if (b === 0)
            throw new Error("Cannot divide by zero!");
        return a / b;
    }
    catch (err) {
        if (err instanceof Error) {
            // console.log("Error:", err.message);
            return err.message;
        }
        else {
            return err;
        }
    }
}
var w = divide(10, 2);
var f = divide(10, 0);
console.log("Divide Output:", f);
console.log("Divide Error:", w);
// 5.Date
// Worked with Date object to manage real-world date/time.
var today = new Date();
console.log("Current:", today.toDateString());
// Custom date
var dob = new Date("2002-05-10");
console.log("DOB:", dob.toDateString());
// 6. DEBUGGING (console, breakpoints)
// Saw Debugging techniques like console logs & breakpoints.
// console.log debugging
var x = 10;
console.log("Value of x =", x);
// You can also use debugger;
function testDebug() {
    var a = 5;
    debugger;
    a += 10;
    return a;
}
console.log("Debug test result:", testDebug());
// 7. GETTER & SETTER
// class properties should not be changed directly, especially private ones
var Person = /** @class */ (function () {
    function Person() {
        this._name = "";
    }
    Object.defineProperty(Person.prototype, "name", {
        get: function () {
            return this._name;
        },
        set: function (value) {
            if (value.length < 3) {
                throw new Error("Name must be at least 3 characters!");
            }
            this._name = value;
        },
        enumerable: false,
        configurable: true
    });
    return Person;
}());
var p = new Person();
p.name = "Hetvi"; // setter called
console.log("Getter Output:", p.name); // getter called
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
