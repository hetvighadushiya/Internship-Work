// TypeScript Casting 
// to manually tell TS the correct type when it cannot infer it.
// ------------------------------
// 1) Casting with <Type>
//use: “Treat this value as this specific type.”
var aa = "Hetvi";
var len1 = aa.length;
console.log("Using <> :", len1);
// ------------------------------
// 2) Casting with 'as Type'
// Same meaning as <Type>, just a different syntax.
var bb = "TypeScript";
var len2 = bb.length;
console.log("Using as :", len2);
// ------------------------------
// 3) Casting 'unknown' to specific type
// unknown = safer than any (TS forces you to check)
var data = "hello";
// Type narrowing before casting
if (typeof data === "string") {
    var upper = data.toUpperCase();
    console.log("Unknown cast:", upper);
}
// ------------------------------
// Casting DOES NOT convert data.
// It only tells TS how to *treat* the value.
