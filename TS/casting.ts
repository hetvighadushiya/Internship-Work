// TypeScript Casting 
// to manually tell TS the correct type when it cannot infer it.

// ------------------------------
// 1) Casting with <Type>
//use: “Treat this value as this specific type.”
let aa: any = "Hetvi";
let len1 = (<string>aa).length; 
console.log("Using <> :", len1);

// ------------------------------
// 2) Casting with 'as Type'
// Same meaning as <Type>, just a different syntax.
let bb: any = "TypeScript";
let len2 = (bb as string).length; 
console.log("Using as :", len2);

// ------------------------------
// 3) Casting 'unknown' to specific type
// unknown = safer than any (TS forces you to check)
let data: unknown = "hello";

// Type narrowing before casting
if (typeof data === "string") {
  let upper = (data as string).toUpperCase();
  console.log("Unknown cast:", upper);
}

// ------------------------------
// Casting DOES NOT convert data.
// It only tells TS how to *treat* the value.
