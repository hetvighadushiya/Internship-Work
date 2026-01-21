//  SPECIAL TYPES IN TYPESCRIPT

// // 1) ANY
// // Use: It essentially tells the compiler to skip type checking for a particular variable.
// let a: any = 10;
// a = "hello";
// console.log(a);
// a = true;
// console.log(a);
// // Limitation: No type safety, TS can't catch errors


// // 2) UNKNOWN
// // Use:this could be anything, so you must perform some type of checking before you use it
// let b: unknown = 20;
// // console.log(b + 1); //  Error (must check type)

// if(typeof b === "number") {
//   console.log(b + 1); // Safe
// }
// // Limitation: Must type-check before use



// // 3) NEVER
// // Use: Functions that never return (throw error or infinite loop)
// function throwError(msg: string): never {
//   throw new Error(msg);
// }
// // throwError("Something went wrong!");
// // Limitation: Used only in rare cases



// // 4) NULL
// // Use: Intentional empty value
// let emptyValue: null = null;
// // Limitation: Need strictNullChecks to avoid bugs



// // 5) UNDEFINED
// // Use: Variable declared but not assigned
// let notAssigned: undefined = undefined;
// // Limitation: Can cause confusion if overused
