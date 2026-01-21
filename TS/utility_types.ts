interface User {
    name: string;
    age: number;
    email: string;
}

// Partial: all fields become optional
const u1: Partial<User> = { name: "Hetvi" };
console.log("Partial User:", u1);

// Required: everything must be present
const u2: Required<User> = { name: "H", age: 20, email: "h@gmail.com" };
console.log("Required User:", u2);

// Readonly: cannot change values
const u3: Readonly<User> = { name: "Hetvi", age: 21, email: "a@gmail.com" };
console.log("Readonly User:", u3);
// u3.name = "New"; //Error: cannot modify readonly property

// Pick: only selected keys
const u4: Pick<User, "name" | "email"> = { name: "H", email: "h@gmail.com" };
console.log("Pick User (name & email):", u4);

// Omit: remove selected keysX`
const u5: Omit<User, "age"> = { name: "H", email: "h@gmail.com" };
console.log("Omit User (without age):", u5);

// Utility Types = built-in shortcuts to modify existing types
// without rewriting them.
