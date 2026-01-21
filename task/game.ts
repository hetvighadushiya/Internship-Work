import * as rl from "readline";

const io = rl.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function ask(q: string){
  return new Promise<string>(res => io.question(q,res));
}

async function start(){
  const target=Math.floor(Math.random()*101);
  console.log("Guess the number between 0 and 100");
  while (true){
    const ans = Number(await ask("Your guess: "));
    if (ans>target) console.log("too high");
    else if (ans<target) console.log("too low");
    else {
      console.log("Correct.... You guessed the number");
      io.close();
      break;
    }
  }
}

start();
