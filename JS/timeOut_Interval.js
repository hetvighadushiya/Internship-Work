// setTimeOut
setTimeout(()=>{
    console.log("print it after 2 sec");
},2000);

// setIntervel
setInterval(()=>{
    console.log("it should print after 2 sec again and again")
},2000);

// callback hell

// -------------------------------------------------------------
// Callback Hell happens when many asynchronous functions depend
// on each other and are written inside each other (nested deeply).
// -------------------------------------------------------------
// Problems:
// 1) Code becomes messy, hard to read (right-side pyramid).
// 2) Hard to debug because errors are buried deep.
// 3) Difficult to maintain or add new steps.
// 4) Inversion of control — you give control to someone else’s callback.
// -------------------------------------------------------------

function step1(cb) {
setTimeout(() => {
console.log("Step 1 done");
cb();
}, 1000);
}

function step2(cb) {
setTimeout(() => {
console.log("Step 2 done");
cb();
}, 1000);
}

function step3(cb) {
setTimeout(() => {
console.log("Step 3 done");
cb();
}, 1000);
}

step1(() => {
step2(() => {
step3(() => {
console.log("All steps complete");
});
});
});