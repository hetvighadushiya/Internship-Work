import * as rl from "readline";

const io = rl.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function ask(q: string){
  return new Promise<string>(res => io.question(q, res));
}

async function start() {
  const text = await ask("Enter text: ");
  const clean = text.toLowerCase();
  const rev = clean.split("").reverse().join("");
  if(clean===rev){
    console.log("it is a palindrome");
  }else{
    console.log("its not a palindrome");
  }
  io.close();
}

start();
