import * as rl from "readline";

const io= rl.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function ask(q:string) {
  return new Promise<string>(res => io.question(q,res));
}

function toRoman(num:number):string {
  const values = [1000,900,500,400,100,90, 50, 40,10,9,5,4,1];
  const symbols = ["M","CM","D","CD","C","XC","L","XL","X","IX","V","IV","I"];

  let result = "";
  for (let i=0;i<values.length;i++) {
    while (num>=values[i]){
      result+=symbols[i];
      num-=values[i];
    }
  }
  return result;
}

async function start(){
  const n=Number(await ask("enter a number"));
  if(n<1 || n>3999){
    console.log("enter number between 1 to 3999");
  }else{
    console.log("roman no. is - ",toRoman(n));
  }
  io.close();
}

start();
