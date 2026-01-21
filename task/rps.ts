import * as rl from "readline";

const io = rl.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function ask(q: string) {
  return new Promise<string>(res => io.question(q, res));
}

async function start(){
  while(true){
    const user=(await ask("rock, paper, scissor: ")).toLowerCase();
    if (user!=="rock" && user!=="paper" && user!=="scissor"){
      console.log("invalid choice");
      continue;
    }
    const num=Math.floor(Math.random()*3);
    const comp=num === 0? "rock": num===1? "paper" : "scissor";
    console.log("Computer:", comp);

    if(user===comp){
      console.log("Draw!");
    }else if(
      (user==="rock" && comp==="scissor") ||
      (user==="paper" && comp==="rock") ||
      (user==="scissor" && comp==="paper")
    ){
      console.log("you win");
    }else{
      console.log("you lose");
    }

    const again = (await ask("uh want to play again? y or n:")).toLowerCase();
    if (again !== "y") break;
  }

  io.close();
}

start();
