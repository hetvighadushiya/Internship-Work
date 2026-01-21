//-----------------------------------------
// 1) Class Members + Type Annotations
//-----------------------------------------
// Each property/method has a type, same syntax as variables.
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
var Person1 = /** @class */ (function () {
    function Person1() {
    }
    return Person1;
}());
var p1 = new Person1();
p1.name1 = "Hetvi"; // works because name is public by default
console.log(p1.name1);
//-----------------------------------------
// 2) Visibility Modifiers: public / private / protected
// public    = accessible everywhere (default)
// private   = accessible ONLY inside the class
// protected = accessible inside class + subclasses
var Person2 = /** @class */ (function () {
    function Person2(name) {
        this.name = name;
    }
    Person2.prototype.getName = function () {
        return this.name; // allowed
    };
    return Person2;
}());
var p2 = new Person2("Hetvi");
// console.log(p2.name);  it will show an error cause of private name
console.log(p2.getName()); // correct way
//-----------------------------------------
// 3) Parameter Properties
// Shortcut to declare + assign property directly in constructor
// No need to write: private name: string; this.name = name;
var Person3 = /** @class */ (function () {
    function Person3(name) {
        this.name = name;
    } // TS auto-creates property
    Person3.prototype.getName = function () {
        return this.name;
    };
    return Person3;
}());
var p3 = new Person3("Aashwi");
console.log(p3.getName());
//-----------------------------------------
// 4) Readonly Property
//-----------------------------------------
// readonly → value can be set only once (at declaration or constructor)
var Person4 = /** @class */ (function () {
    function Person4(name) {
        this.name = name;
        // this.name = "xyz"; ❌ cannot reassign (readonly)
    }
    Person4.prototype.getName = function () {
        return this.name;
    };
    return Person4;
}());
var p4 = new Person4("Jane");
console.log(p4.getName());
var Rectangle1 = /** @class */ (function () {
    function Rectangle1(width, height) {
        this.width = width;
        this.height = height;
    }
    Rectangle1.prototype.getArea = function () {
        return this.width * this.height;
    };
    return Rectangle1;
}());
var r1 = new Rectangle1(10, 5);
console.log(r1.getArea());
//-----------------------------------------
// 6) Class Inheritance (extends)
//-----------------------------------------
// Subclass inherits properties + methods from parent class.
var Square1 = /** @class */ (function (_super) {
    __extends(Square1, _super);
    function Square1(size) {
        return _super.call(this, size, size) || this; // calling parent constructor
    }
    return Square1;
}(Rectangle1));
var sq1 = new Square1(6);
console.log(sq1.getArea()); // inherited from Rectangle1
//-----------------------------------------
// 7) Method Override (replace parent method)
//-----------------------------------------
// override keyword is optional but good practice.
var Rectangle2 = /** @class */ (function () {
    function Rectangle2(width, height) {
        this.width = width;
        this.height = height;
    }
    Rectangle2.prototype.toString = function () {
        return "Rectangle width=".concat(this.width, ", height=").concat(this.height);
    };
    return Rectangle2;
}());
var Square2 = /** @class */ (function (_super) {
    __extends(Square2, _super);
    function Square2(size) {
        return _super.call(this, size, size) || this;
    }
    Square2.prototype.toString = function () {
        return "Square size=".concat(this.width);
    };
    return Square2;
}(Rectangle2));
var sq2 = new Square2(8);
console.log(sq2.toString());
//-----------------------------------------
// 8) Abstract Classes
//-----------------------------------------
// abstract class → cannot be instantiated directly
// must be extended
// abstract methods → must be implemented by child class
var Polygon = /** @class */ (function () {
    function Polygon() {
    }
    Polygon.prototype.toString = function () {
        return "Polygon area = ".concat(this.getArea());
    };
    return Polygon;
}());
var Rectangle3 = /** @class */ (function (_super) {
    __extends(Rectangle3, _super);
    function Rectangle3(width, height) {
        var _this = _super.call(this) || this;
        _this.width = width;
        _this.height = height;
        return _this;
    }
    Rectangle3.prototype.getArea = function () {
        return this.width * this.height; // implementing abstract method
    };
    return Rectangle3;
}(Polygon));
var poly = new Rectangle3(4, 6);
console.log(poly.toString());
