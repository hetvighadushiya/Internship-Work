// LOOP

// for	(Fixed number)
for(let i=1; i<=5; i++){
    console.log(i);
}
// while	(Condition based)
let a = 1;
while(a<=5){
    console.log(a);
    a++;
}
// do...while	(Runs once)
let b = 0;
do{
    console.log(b);
    b++;
}while(b<=5);

// for...of	(Array values)
let arr = [11, 22, 33];
for(let p of arr){
    console.log(p);
}

// for...in	(Object keys)
let obj = { name: "Hetvi", age: 21 };

for (let key in obj) {
  console.log(key, obj[key]);
}

// forEach	(Array only)
let n = [1, 2, 3];
n.forEach(function(n){
    console.log(n);
})
