//OOPS CONCEPTS IN TYPESCRIPT

//CLASS
// Definition: Class = Blueprint/template for objects.
// Limitation: Does nothing until an object is created.

class Person {
  name: string;
  age: number;

  // 2. CONSTRUCTOr
  //Constructor sets initial values when object is created.
  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  speak(): void {
    console.log(`${this.name} says hello`);
  }
}

//3. OBJECT / INSTANCE 
// Object = Real usable copy of class.
const p1 = new Person("Hetvi", 21);
p1.speak(); 



//4. ENCAPSULATION 
//  Encapsulation = Hiding data using access modifiers.
// private → cannot access outside class.
//Use: Protect sensitive data.
//  Limitation: Must use getters & setters.

class BankAccount {
  private balance: number = 0; // hidden

//5. GETTER / SETTER 
//  Getter: Only read private data.
// Setter: Safe update with validation.
  get getBalance(): number {
    return this.balance;
  }

  set deposit(amount: number) {
    if (amount > 0) this.balance += amount;
    else console.log("Invalid amount");
  }
}

const acc = new BankAccount();
acc.deposit = 500;
console.log(acc.getBalance); 



 //6. INHERITANCE 
//  Inheritance = Child class gets parent class features.
//  Use: Reuse code & avoid duplication.
//  Limitation: Too much inheritance → complex code.
class Animal {
  move() {
    console.log("Animal moving...");
  }
}

class Dog extends Animal {
  bark() {
    console.log("Dog barking...");
  }
}

const d = new Dog();
d.move(); // Parent method
d.bark(); // Child method



// // 7. POLYMORPHISM 
//  Polymorphism = Same method name, different behavior.
//  Use: Flexible and extendable code.
 
// load

// Same function name → different behavior
function show(x: number): void;
function show(x: string): void;

function show(value: any) {
  console.log("Value is:", value);
}

show(10);       // Value is: 10
show("Hetvi");  // Value is: Hetvi

// ride
class Parent {
  show() {
    console.log("This is Parent show()");
  }
}

class Child extends Parent {
  show() {
    console.log("This is Child show() (Overridden)");
  }
}

const obj1 = new Child();
obj1.show();   // Parent


// 8. ABSTRACTION 
//  Abstraction = Show only important things,
//                 hide internal complexity.
//   abstract class = cannot make object directly.
//   Use: Force child classes to implement certain methods.
//  Limitation: Needs more structure (abstract keyword).

abstract class Vehicle {
  abstract start(): void; 
}

class Car extends Vehicle {
  start(): void {
    console.log("Car starts with a button");
  }
}

class Bike extends Vehicle {
  start(): void {
    console.log("Bike starts with a kick");
  }
}

const v: Vehicle = new Car();
v.start(); // Car starts with a button
