import * as rl from "readline";

const io=rl.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function ask(q:string) {
  return new Promise<string>(res=>io.question(q,res));
}

function caesar(str:string,shift:number):string{
  let result = "";
  for(let ch of str){
    let code = ch.charCodeAt(0);
    if (code>=65 && code<=90){
      result += String.fromCharCode((code-65+shift)%26+65);
    }
    else if(code>=97 && code<=122){
      result += String.fromCharCode((code-97+shift) %26+97);
    }
    else{
      result += ch; 
    }
  }
  return result;
}

async function start() {
  const text =await ask("enter txt- ");
  const shift =Number(await ask("enter shift number: "));
  console.log("encrypted:", caesar(text, shift));
  io.close();
}
start();
