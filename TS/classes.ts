//-----------------------------------------
// 1) Class Members + Type Annotations
// Each property/method has a type, same syntax as variables.

class Person1 {
  name1: string | undefined; 
}

const p1 = new Person1();
p1.name1 = "Hetvi"; // works because name is public by default
console.log(p1.name1);

//-----------------------------------------
// 2) Visibility Modifiers: public / private / protected
// public    = accessible everywhere (default)
// private   = accessible ONLY inside the class
// protected = accessible inside class + subclasses

class Person2 {
  private name: string; // cannot be accessed outside the class

  public constructor(name: string) {
    this.name = name;
  }

  public getName(): string {
    return this.name; // allowed
  }
}

const p2 = new Person2("Hetvi");
// console.log(p2.name);  it will show an error cause of private name
console.log(p2.getName()); // correct way

//-----------------------------------------
// 3) Parameter Properties
// Shortcut to declare + assign property directly in constructor
// No need to write: private name: string; this.name = name;

class Person3 {
  public constructor(private name: string) {} // TS auto-creates property

  public getName(): string {
    return this.name;
  }
}

const p3 = new Person3("Aashwi");
console.log(p3.getName());

//-----------------------------------------
// 4) Readonly Property
//-----------------------------------------
// readonly → value can be set only once (at declaration or constructor)

class Person4 {
  private readonly name: string;

  public constructor(name: string) {
    this.name = name;
    // this.name = "xyz"; ❌ cannot reassign (readonly)
  }

  public getName(): string {
    return this.name;
  }
}

const p4 = new Person4("Jane");
console.log(p4.getName());



//-----------------------------------------
// 5) Implements (Class must follow an interface)
//-----------------------------------------
// Interface defines "shape" of a class.
// Class MUST implement all methods of interface.

interface Shape {
  getArea: () => number;
}
 
class Rectangle1 implements Shape {
  public constructor(
    protected readonly width: number,
    protected readonly height: number
  ) {}

  public getArea(): number {
    return this.width * this.height;
  }
}

const r1 = new Rectangle1(10, 5);
console.log(r1.getArea());



//-----------------------------------------
// 6) Class Inheritance (extends)
//-----------------------------------------
// Subclass inherits properties + methods from parent class.

class Square1 extends Rectangle1 {
  public constructor(size: number) {
    super(size, size); // calling parent constructor
  }
}

const sq1 = new Square1(6);
console.log(sq1.getArea()); // inherited from Rectangle1



//-----------------------------------------
// 7) Method Override (replace parent method)
//-----------------------------------------
// override keyword is optional but good practice.

class Rectangle2 {
  public constructor(
    protected readonly width: number,
    protected readonly height: number
  ) {}

  public toString(): string {
    return `Rectangle width=${this.width}, height=${this.height}`;
  }
}

class Square2 extends Rectangle2 {
  public constructor(size: number) {
    super(size, size);
  }

  public override toString(): string {
    return `Square size=${this.width}`;
  }
}

const sq2 = new Square2(8);
console.log(sq2.toString());



//-----------------------------------------
// 8) Abstract Classes
//-----------------------------------------
// abstract class → cannot be instantiated directly
// must be extended
// abstract methods → must be implemented by child class

abstract class Polygon {
  public abstract getArea(): number; // no body → must be implemented

  public toString(): string {
    return `Polygon area = ${this.getArea()}`;
  }
}

class Rectangle3 extends Polygon {
  public constructor(
    private readonly width: number,
    private readonly height: number
  ) {
    super();
  }

  public getArea(): number {
    return this.width * this.height; // implementing abstract method
  }
}

const poly = new Rectangle3(4, 6);
console.log(poly.toString());
