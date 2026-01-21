import * as rl from "readline";

const io = rl.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function ask(q: string){
  return new Promise<string>(res=>io.question(q, res));
}
async function start(){
  const nums=await ask("Enter numbers separated by comma: ");
  const arr=nums.split(",").map(n => Number(n.trim()));
  const result = [...new Set(arr)];

  console.log("after removing duplicates:", result);
  io.close();
}

start();
