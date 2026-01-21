function add(a: number, b: number){
  console.log("calculating...");
  return a+b;
}

function memoAdd(){
  const store:any ={};
  return (a:number,b:number) => {
    const key=a+"-"+b;
    if (store[key]) {
        return store[key];}
    const ans=add(a,b);
    store[key] = ans;
    console.log(store);
    return ans;
  };
}

const fastAdd =memoAdd();

console.log(fastAdd(3,4)); 
console.log(fastAdd(3,0));
console.log(fastAdd(3,0));