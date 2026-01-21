// async makes a function return a Promise
// await makes a function wait for a Promise
// await pauses the function until the Promise settles (fulfilled/rejected).
// Helps write async code in a clean, readable, top-to-bottom style.
// Avoids callback hell.
// Easy error handling using try…catch.

// async_await.js

async function hiiiiiiiiiiiii() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts/1");
    const data = await res.json();
    console.log("Data:",data);
  } catch (err) {
    console.log("Error:",err);
  }
}
hiiiiiiiiiiiii();
