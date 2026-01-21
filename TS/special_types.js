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
// 3) NEVER
// Use: Functions that never return (throw error or infinite loop)
function throwError(msg) {
    throw new Error(msg);
}
// throwError("Something went wrong!");
// Limitation: Used only in rare cases
// // 5) NULL
// // Use: Intentional empty value
// let emptyValue: null = null;
// // Limitation: Need strictNullChecks to avoid bugs
// // 6) UNDEFINED
// // Use: Variable declared but not assigned
// let notAssigned: undefined = undefined;
// // Limitation: Can cause confusion if overused
// // 7) ANY[] (Array of mixed values)
// // Use: When array can contain anything (unsafe)
// let mix1: any[] = [1, "a", true];
// // Limitation: No type safety
// // 8) UNKNOWN[] (Safer mixed array)
// // Use: Flexible array with type-check safety
// let mix2: unknown[] = [1, "a", true];
// for (let item of mix2) {
//   if (typeof item === "string") {
//     console.log(item.toUpperCase()); // ✔️ Safe
//   }
// }
// // Limitation: Must check each item type
// // 9) NEVER in switch-case (impossible cases)
// type Shape = "circle" | "square";
// function area(shape: Shape): number {
//   switch (shape) {
//     case "circle": return 10;
//     case "square": return 20;
//     default:
//       const _exhaustive: never = shape; // ensures type completeness
//       return _exhaustive;
//   }
// }
// // Limitation: Advanced use only
// // ===============================
// // SHORT SUMMARY FOR QUICK REVISION
// // ===============================
// //
// // any      → no type checking (unsafe)
// // unknown  → must check type before use (safe)
// // void     → no return
// // never    → never returns (error/infinite loop)
// // null     → intentionally empty
// // undefined → not assigned
// // any[]    → mixed values (unsafe)
// // unknown[] → mixed values (safe)
// //
