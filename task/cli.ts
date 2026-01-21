import * as fs from "fs";
import * as rl from "readline";

const f ="data.json";
function r(){
  try{
    return JSON.parse(fs.readFileSync(f,"utf-8"));
  }catch{
    fs.writeFileSync(f,"[]");
    return [];
  }
}

function s(d:string[]){
  fs.writeFileSync(f,JSON.stringify(d,null,2)); //value,replacer,space
}

function m() {
  console.log("\n-TASK APP---");
  console.log("1 for list");
  console.log("2 for add");
  console.log("3 for update");
  console.log("4 for  remove");
  console.log("5 for exit");
}

const io=rl.createInterface({
  input: process.stdin, //read from terminal
  output: process.stdout, //terminal me print karne
});

function ask(q:string){
  return new Promise<string>(res => io.question(q, res));
}

async function start() {
  while (true) {
    m();
    const c = await ask("Choose: ");
    let d = r();

    if (c==="1"){d.length === 0 ? console.log("No tasks"): d.forEach((t, i) => console.log(`${i + 1}. ${t}`));}

    else if (c==="2"){
      const t = await ask("Write task: ");
      d.push(t);
      s(d);
      console.log("Added");
    }

    else if (c==="3"){
      const n = Number(await ask("Task number: ")) - 1;
      if (!d[n]) console.log("Task not found");
      else {
        d[n] = await ask("New text: ");
        s(d);
        console.log("Updated");
      }
    }

    else if (c==="4"){
      const n=Number(await ask("Task number: ")) - 1;
      if (!d[n]) console.log("Task not found");
      else{
        d.splice(n,1);
        s(d);
        console.log("Removed");
      }
    }

    else if (c==="5"){
      console.log("Bye!");
      io.close();
      break;
    }

    else console.log("Wrong option");
  }
}

start();
