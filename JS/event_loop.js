// The Event Loop enables asynchronous programming by handling tasks efficiently
// -------------------------------------------------------------------------
// JS is single-threaded → one line runs at a time
// Event Loop decides what runs next
// Manages sync, async, microtasks, macrotasks
// -------------------------------------------------------------------------

// ORDER OF EXECUTION:
// Execute the main script (synchronous code)
// Process any microtasks (Promises, process.nextTick)
// Execute timers (setTimeout, setInterval)
// Run I/O callbacks (file system, network operations)
// Process setImmediate callbacks
// Handle close events (like socket.on('close'))

// --------------------------------------------------------------------------

// Basic Example of Event Loop
// MICROTASK always runs BEFORE any macrotask

console.log("Start");

setTimeout(() => {
  console.log("setTimeout"); //macrotask
}, 0);
Promise.resolve().then(() => {
  console.log("Promise then"); //microtask
});
console.log("End");

// ========================================================================

// MACROTASKS (Task Queue):
// - setTimeout
// - setInterval
// - setImmediate (Node)
// - DOM events
// - AJAX callbacks
// - MessageChannel

// ========================================================================

// MICROTASKS (Microtask Queue):
// - Promise then/catch/finally
// - queueMicrotask()
// - MutationObserver

// ========================================================================

// HEAVY SYNC CODE BLOCKS event loop (BAD PRACTICE)

console.log("Start");
for (let i = 0; i < 5000000000; i++) {} // heavy block
console.log("End");

// Any async tasks (timeouts/promises) are WAITING until sync finishes

// ========================================================================

// Timers Phase = runs setTimeout & setInterval callbacks.
// I/O Callbacks = runs callbacks from file read, network, etc.
// Prepare Phase = internal work (you can ignore).
// Poll Phase = waits for new events and executes their callbacks.
// Check Phase = runs setImmediate callbacks.
// Close Callbacks = runs things like socket.on("close").
// Microtasks = after EACH phase, Promise .then() & queueMicrotask() run first.


// Event Loop with nested microtasks inside macrotask

setTimeout(() => {
  console.log("Timeout");

  Promise.resolve().then(() => {
    console.log("Promise inside Timeout");
  });
}, 0);

Promise.resolve().then(() => console.log("Promise first"));

// -------------------------------------------------------------------

// ZERO DELAY DOES NOT MEAN IMMEDIATE EXECUTION

console.log("Start");

setTimeout(() => {
  console.log("Timeout 0ms");
}, 0);

console.log("End");

// Still waits for:
// 1. Main thread
// 2. Microtasks (if any)
// 3. THEN timeout runs

// ========================================================================

// REAL-LIFE USE CASE: Promise vs setTimeout SPEED

console.log("Script");

setTimeout(() => console.log("Timeout"), 0);
Promise.resolve().then(() => console.log("Promise"));

console.log("Done");


// -------------------------------------------------------------------------

// JS runs sync code first (main thread)
// Microtasks (Promises, queueMicrotask) run next
// Macrotasks (setTimeout, events) run after microtasks
// Zero-delay timeout still waits
// Promises ALWAYS run before timeouts
// Event loop keeps cycling forever


// // anology
// The Chef = Call Stack
// There is only one chef, and he can cook only one dish at a time.
// Whatever dish he starts, he must finish before touching the next one.

// Kitchen Helpers = Web APIs
// When an order needs extra time (like boiling, baking, or waiting 5 seconds),
// the chef gives that task to a kitchen helper and continues cooking other dishes.

// Pickup Counter = Callback Queue
// When the helpers finish their task, they place the ready dish on the counter.

// the Waiter = Event Loop
// The waiter keeps checking:
// “Is the chef free?”
// If yes, the waiter brings the next ready dish from the counter to the chef.

// VIP Counter = Microtask Queue (Promises)
// Some dishes are VIP orders.
// These go on a special priority counter, and the waiter gives these to the chef before normal dishes.

// How a Browser Works (Simple)
//  You type a URL = checking (request respose by browser to ip addresss) = Browser sends a request to the server.
//  Server sends back HTML, CSS, JS, images.
//  Browser builds the page using:
//    HTML Parser = creates DOM
//    CSS Parser = creates CSSOM
//   JS Engine = runs your JavaScript
// DOM + CSSOM → Render Tree → Layout → Paint → Screen.
