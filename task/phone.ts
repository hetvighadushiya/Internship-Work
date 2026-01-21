import * as rl from "readline";

const io = rl.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function ask(q:string){
  return new Promise<string>(res=>io.question(q, res));
}

function isValidUS(phone:string):boolean{
  const pattern = /^(\+1\s?)?(\(?\d{3}\)?)[-\s]?\d{3}[-\s]?\d{4}$/;
  return pattern.test(phone);
}

async function start(){
  const num = await ask("enter US phone number: ");
  if (isValidUS(num))   
    console.log("valid US number");
  else
    console.log("invalid number");
  io.close();
}
start();

