import { dispMatrix, getInput, numberSum, convertSign, v2, vectorEquals, vec2, abs, max, min, ceil, floor } from './helpers'


const allkeys = new Set<string>()
const keys = new Map<string,vec2>()

let keyGetters: [string[],()=>void][] = [];


/*
  define key->position memo

  define (inkey) -> (outkey, value)[] map

  fill key->position with known positions
  until no movement
    for all keyGetter functions
      if keys exist
        get outkeys from
*/

const raw = (await getInput(7) ).split('\n').map(l=>{
    if(l.includes("is at",2)){
      return ["at", ...l.split(/\,| is at/)] 
    }
    else if(l.includes("is bet",2)){
      return ["bet", ...l.split(/\,| is between | and /)]
    }
    else if(l.includes("is",2)){
      return ["is", ...l.split(/\,| is| from /)]
    }
  });

// console.log(raw)

for(let i of raw){

  let type = i[0]

  if(type == "at"){
    keys.set(i[1],v2(parseInt(i[2]), parseInt(i[3])) )
    allkeys.add(i[1])
  }else if(type == "is"){
    //is from
    let [a,x,y,b] = i.slice(1)
    allkeys.add(a)
    allkeys.add(b)
    let v = v2(x,y)
    
    //requires b, sets a = b+v
    keyGetters.push([[b],()=>keys.set(a,keys.get(b).cadd(v))])
    
    //requires a, sets b = a-v
    keyGetters.push([[a],()=>keys.set(b,keys.get(a).csub(v))])
    
  }else if(type == "bet"){
    
    let [a,b,c] = i.slice(1)
    allkeys.add(a);
    allkeys.add(b);
    allkeys.add(c);

    //requires b and c, sets a = (b+c)* 0.5
    keyGetters.push([[b,c],()=> keys.set(a,keys.get(b).cadd(keys.get(c)).cmul(0.5))])
    
    //requires b and a, sets c = 2a - b 
    keyGetters.push([[b,a],()=>keys.set(c,keys.get(a).cmul(2).csub(keys.get(b)))])

    //requires c and a, sets b = 2a - c
    keyGetters.push([[a,c],()=>keys.set(b,keys.get(a).cmul(2).csub(keys.get(c)))])

  }
}

while(true){
  let initialKeys = keys.size

  for(let [s,f] of keyGetters){
    if(s.every(k=>keys.has(k))) f();
  }

  console.log(keys.size,allkeys.size)
  //break if no movement
  if(initialKeys == keys.size) break
}

console.log("SHOVEL",keys.get("SHOVEL"))
console.log("X",keys.get("X"))