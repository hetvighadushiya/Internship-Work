// PRIMITIVE TYPES
// number
var num = 25;
console.log(num, typeof num);
// string
var str = "Hetvi";
console.log(str, typeof str);
// boolean
var isFun = true;
console.log(isFun, typeof isFun);
// undefined
var a = undefined;
console.log(a, typeof a);
// null
var b = null;
console.log(b, typeof b);
// bigint
var big = 12345678901234567890n;
console.log(big, typeof big);
// symbol
var sym = Symbol("id");
console.log(sym, typeof sym);
// NON-PRIMITIVE TYPES (OBJECT TYPES)
// object
var obj = { name: "Hetvi", age: 20 };
console.log(obj, typeof obj);
// array
var arr = [1, 2, 3];
console.log(arr, typeof arr);
// tuple
var tup = ["Hetvi", 20];
console.log(tup, typeof tup);
// function
var fun = function () { return "Hello"; };
console.log(fun(), typeof fun);
// enum
var Color;
(function (Color) {
    Color[Color["Red"] = 0] = "Red";
    Color[Color["Green"] = 1] = "Green";
    Color[Color["Blue"] = 2] = "Blue";
})(Color || (Color = {}));
console.log(Color.Green, typeof Color);
// date
var today = new Date();
console.log(today, typeof today);
// map
var mp = new Map();
mp.set("key", "value");
console.log(mp, typeof mp);
// set
var st = new Set([1, 2, 3]);
console.log(st, typeof st);
