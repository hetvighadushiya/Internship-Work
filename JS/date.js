//Date — Constructor & Methods

/// 1. Creating Dates
console.log(new Date());
var a = new Date(2026, 0, 8);
console.log(a.toUTCString());

// // year, month(0-11), day
// console.log(new Date("2025-01-15"));// from string

// // 2. Get Methods
// let d = new Date();

// console.log(d.getFullYear());// year
// console.log(d.getMonth());// month 0-11
// console.log(d.getDate());// day
// console.log(d.getDay());// weekday 0-6
// console.log(d.getHours()); // hours
// console.log(d.getMinutes());// minutes
// console.log(d.getSeconds());// seconds
// console.log(d.getTime());// timestamp (ms)

// // 3. Set Methods
// d.setFullYear(2030);
// console.log(d);

// d.setMonth(5);// June
// console.log(d);

// d.setDate(10);
// console.log(d);

// d.setHours(12);
// console.log(d);


// // 4. Formatting Dates
// let f = new Date();

// console.log(f.toDateString());               // "Mon Jan 15 2025"
// console.log(f.toTimeString());               // "10:20:30 GMT+0530"
// console.log(f.toLocaleDateString());         // "15/01/2025"
// console.log(f.toLocaleTimeString());         // "10:20:30 AM"
// console.log(f.toISOString());                // ISO format


// // 5. Manipulating Dates
// let m = new Date();

// m.setDate(m.getDate() + 7);                  // add 7 days
// console.log(m);

// m.setMonth(m.getMonth() - 1);                // subtract 1 month
// console.log(m);

// m.setHours(m.getHours() + 5);                // add 5 hours
// console.log(m);


// // 6. Timezones
// let tz = new Date();

// console.log(tz.getTimezoneOffset());         // timezone difference
// console.log(tz.toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
// console.log(tz.toLocaleString("en-US", { timeZone: "UTC" }));


// // 7. moment.js
// // npm install moment
// // const moment = require("moment");

// console.log(moment().format("YYYY-MM-DD"));
// console.log(moment().add(7, "days").format());
// console.log(moment().subtract(1, "month").format());
// console.log(moment("2025-01-15").fromNow());


// 8. date-fns
// npm install date-fns
// const { format, addDays, subMonths } = require("date-fns");

// console.log(format(new Date(), "yyyy-MM-dd"));
// console.log(addDays(new Date(), 7));
// console.log(subMonths(new Date(), 1));
