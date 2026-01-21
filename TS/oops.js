//OOPS CONCEPTS IN TYPESCRIPT
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
//CLASS
// Definition: Class = Blueprint/template for objects.
// Limitation: Does nothing until an object is created.
var Person = /** @class */ (function () {
    // 2. CONSTRUCTOr
    //Constructor sets initial values when object is created.
    function Person(name, age) {
        this.name = name;
        this.age = age;
    }
    Person.prototype.speak = function () {
        console.log("".concat(this.name, " says hello"));
    };
    return Person;
}());
//3. OBJECT / INSTANCE 
// Object = Real usable copy of class.
var p1 = new Person("Hetvi", 21);
p1.speak();
//4. ENCAPSULATION 
//  Encapsulation = Hiding data using access modifiers.
// private → cannot access outside class.
//Use: Protect sensitive data.
//  Limitation: Must use getters & setters.
var BankAccount = /** @class */ (function () {
    function BankAccount() {
        this.balance = 0; // hidden
    }
    Object.defineProperty(BankAccount.prototype, "getBalance", {
        //5. GETTER / SETTER 
        //  Getter: Only read private data.
        // Setter: Safe update with validation.
        get: function () {
            return this.balance;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(BankAccount.prototype, "deposit", {
        set: function (amount) {
            if (amount > 0)
                this.balance += amount;
            else
                console.log("Invalid amount");
        },
        enumerable: false,
        configurable: true
    });
    return BankAccount;
}());
var acc = new BankAccount();
acc.deposit = 500;
console.log(acc.getBalance);
/********************** 6. INHERITANCE ****************
 * Inheritance = Child class gets parent class features.
 * Use: Reuse code & avoid duplication.
 * Limitation: Too much inheritance → complex code.
 ******************************************************/
var Animal = /** @class */ (function () {
    function Animal() {
    }
    Animal.prototype.move = function () {
        console.log("Animal moving...");
    };
    return Animal;
}());
var Dog = /** @class */ (function (_super) {
    __extends(Dog, _super);
    function Dog() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Dog.prototype.bark = function () {
        console.log("Dog barking...");
    };
    return Dog;
}(Animal));
var d = new Dog();
d.move(); // Parent method
d.bark(); // Child method
function show(value) {
    console.log("Value is:", value);
}
show(10); // Value is: 10
show("Hetvi"); // Value is: Hetvi
// ride
var Parent = /** @class */ (function () {
    function Parent() {
    }
    Parent.prototype.show = function () {
        console.log("This is Parent show()");
    };
    return Parent;
}());
var Child = /** @class */ (function (_super) {
    __extends(Child, _super);
    function Child() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Child.prototype.show = function () {
        console.log("This is Child show() (Overridden)");
    };
    return Child;
}(Parent));
var obj1 = new Child();
obj1.show(); // Parent
/********************** 8. ABSTRACTION ****************
 * Abstraction = Show only important things,
 *               hide internal complexity.
 * abstract class → cannot make object directly.
 * Use: Force child classes to implement certain methods.
 * Limitation: Needs more structure (abstract keyword).
 ******************************************************/
var Vehicle = /** @class */ (function () {
    function Vehicle() {
    }
    return Vehicle;
}());
var Car = /** @class */ (function (_super) {
    __extends(Car, _super);
    function Car() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Car.prototype.start = function () {
        console.log("Car starts with a button");
    };
    return Car;
}(Vehicle));
var Bike = /** @class */ (function (_super) {
    __extends(Bike, _super);
    function Bike() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Bike.prototype.start = function () {
        console.log("Bike starts with a kick");
    };
    return Bike;
}(Vehicle));
var v = new Car();
v.start(); // Car starts with a button
