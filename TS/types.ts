// PRIMITIVE TYPES

//number
let num: number =25;
console.log(num,typeof num);

// string
let str: string="Hetvi";
console.log(str,typeof str);

// boolean
let isFun: boolean=true;
console.log(isFun,typeof isFun);

//undefined
let a: undefined=undefined;
console.log(a,typeof a);

//null
let b: null=null;
console.log(b,typeof b);

//bigint
let big: bigint=12345678901234567890n;
console.log(big,typeof big);

//symbol
let sym: symbol=Symbol("id");
console.log(sym,typeof sym); 



// NON-PRIMITIVE TYPES
//object
let obj:{name:string;age:number}={name:"Hetvi",age:20};
console.log(obj,typeof obj);

// array
let arr:number[]=[1,2,3];
console.log(arr, typeof arr); 

//tuple
let tup:[string,number]=["Hetvi",20];
console.log(tup, typeof tup); 

// function
let fun=():string=>"Hello";
console.log(fun(), typeof fun); 

//enum
enum Color{Red,Green,Blue }
console.log(Color.Green,typeof Color);

//date
let today:Date=new Date();
console.log(today, typeof today); 

//map
let mp: Map<string,string>= new Map();
mp.set("key","value");
console.log(mp,typeof mp); 

//set
let st: Set<number>= new Set([1, 2, 3]);
console.log(st,typeof st); 