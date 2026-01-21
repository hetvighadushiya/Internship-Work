// The Promise object represents the eventual completion (or failure) of an asynchronous operation and its  resulting value.
// -------------------------------------------------------------
// A Promise is in one of these states:
// pending: initial state, neither fulfilled nor rejected.
// fulfilled: meaning that the operation was completed successfully.
// rejected: meaning that the operation failed.
// -------------------------------------------------------------

//creating a promise
const a = new Promise((resolve, reject) => {
  resolve("Done");   // success
  // reject("Error"); // failure
});

// --------------------------------------------------------------

// then() = runs on success
// catch() = runs on error
// finally() = always runs

//consuming a promise 
a.then(result => {
  console.log(result);
})
.catch(err => {
  console.log(err);
})
.finally(() => {
  console.log("Always runs");
});

// ---------------------------------------------------------------

// Promise Chaining 
// Promise chaining means using multiple .then() one after another so output of one step goes to the next step.

const p = new Promise((resolve, reject) => {
  resolve(10);
});

p
  .then(v => {
    console.log("Step 1:", v);
    return v + 5;
  })
  .then(v => {
    console.log("Step 2:", v);
    return v * 2;
  })
  .then(v => {
    console.log("Final Output:", v);
  })
  .catch(err => {
    console.log("Error:", err);
  });

//-----------------------------------------------------------------

// Executor Function (the function uh pass inside a promise)
// Runs immediately
// Runs only once
// Used to start async work
// Its return is ignored

console.log("Start");

const s = new Promise((resolve, reject) => {
  console.log("Executor running");
  resolve("Done");
});

console.log("End");

// -----------------------------------------------------------------------

// resolve()
// marks promise as successful
// sends value to .then()
// called only once
// first call wins
// if passed a promise (outer waits for inner)

const p1 = new Promise((resolve, reject) => {
  resolve("Task completed");
});

p1.then(result => {
  console.log(result);
});

// -----------------------------------------------------------------------

// reject() 
// marks promise as failed
// sends reason to .catch()
// can be called only once
// stops success path
// best to reject with Error

const p2 = new Promise((resolve, reject) => {
  reject("Task failed");
});

p2.catch(error => {
  console.log(error);
});

// ----------------------------------------------------------------------

// only  first will execute

const p3 = new Promise((resolve, reject) => {
  resolve("Success");
  reject("Error"); 
});

p3
  .then(res => console.log(res))
  .catch(err => console.log(err));

// ----------------------------------------------------------------------

//  outer promise will run after inner promise is done 

const inner = new Promise(res => {
  setTimeout(() => res("Inner finished"), 1000);
});

const outer = new Promise(res => {
  res(inner);
});

outer.then(result => console.log(result));

// ----------------------------------------------------------------------------------

//promise.all()
// runs multiple promises together
// waits for ALL to succeed
// if any one fails so whole thing fails

Promise.all([
  Promise.resolve(10),
  Promise.resolve(20),
  Promise.resolve(30)
])
.then(res => console.log(res))
.catch(err => console.log(err));

const pr8 = new Promise(res => setTimeout(() => res("Aa"), 1000));
const pr9 = new Promise(res => setTimeout(() => res("Bb"), 2000));
const pr10 = new Promise(res => setTimeout(() => res("Cc"), 3000));

Promise.all([p8, pr9, pr10])
  .then(res => console.log(res))
  .catch(err => console.log(err));


// ----------------------------------------------------------------------------------

// promise.allSettled()

// runs all promises
// waits for ALL to finish
// never fails
// returns status and  value/reason
// use when you want result of every task
// you must manually check success/failure

Promise.allSettled([
  Promise.resolve(10),
  Promise.reject("Fail"),
  Promise.resolve(30)
])


const pr6 = new Promise(res => setTimeout(() => res("Success all setteled"), 1000));
const pr7 = new Promise((res, rej) => setTimeout(() => rej("Fail all settled"), 2000));

Promise.allSettled([pr6, pr7])
  .then(res => console.log(res));


// ----------------------------------------------------------------------------------

// Promise.any()

// returns first SUCCESS (Use when any one success is enough)
// ignores failures
// fails only if ALL fail (Errors are hidden unless all fail)

Promise.any([
  Promise.reject("Fail 1"),
  Promise.resolve("Success"),
  Promise.reject("Fail 2")
])
.then(res => console.log(res))
.catch(err => console.log(err));

const pr3 = new Promise((res, rej) => setTimeout(() => rej("Fail 1 yes"), 2000));
const pr4 = new Promise(res => setTimeout(() => res("Success yes"), 1000));
const pr5 = new Promise((res, rej) => setTimeout(() => rej("Fail 2 yes"), 3000));

Promise.any([pr3, pr4, pr5])
  .then(res => console.log(res))
  .catch(err => console.log(err));


// ----------------------------------------------------------------------------------

// Promise.race()

// Returns first settled promise
// Success OR failure (Fastest one wins)
// Use for timeouts / fastest response
// Doesn’t care about others

Promise.allSettled([
  Promise.resolve(10),
  Promise.reject("Fail"),
  Promise.resolve(30)
])


.then(res => console.log(res));

    const pr1 = new Promise((res, rej) =>
    setTimeout(() => rej("Error is here"), 2000) //it willfail
    );

    const pr2 = new Promise(res =>
    setTimeout(() => res("Success "), 1000) // it will run 
    );

    Promise.race([pr1, pr2])
    .then(r => console.log(r))
    .catch(e => console.log(e));


// ----------------------------------------------------------------------------------


