function a() {
  return new Promise(res => setTimeout(() => res("A done"), 1000));
}

function b() {
  return new Promise(res => setTimeout(() => res("B done"), 1500));
}

function c() {
  return new Promise(res => setTimeout(() => res("C done"), 500));
}

async function run() {
  console.log("start");

  const out = await Promise.all([a(), b(), c()]);

  console.log(out); // ["A done","B done","C done"]
}

run();
