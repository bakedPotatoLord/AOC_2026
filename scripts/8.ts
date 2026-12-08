import { dispMatrix, getInput, numberSum, convertSign, v2, vectorEquals, vec2, abs, max, min, ceil, floor } from './helpers'

const raw = (await getInput(8) )
  .split("\n")
.map(n=>n.split(": ").at(-1))

let [seed,st,ln] = raw

let stn = Number(st);
let lnn = Number(ln);

// console.log(stn,lnn)

let s = seed
let seedLen = s.length
let i =0
// console.log(seed)
while(s.length < stn+ lnn){
  s = s+ s.substring(i,i+i+1)
  .split('').reverse().join('')
  i++
}

console.log("p1:",s.substring(stn-1,stn+lnn-1))

stn += 100_000_000_000_000
if(stn > Number.MAX_SAFE_INTEGER) throw Error("need bigint")
let acc = ""

for(let n = stn-1;n<(stn+lnn)-1;n++){
  let num = n
  
  while(num >= seedLen ){
    let off = num -seedLen
    //f is the bottom of the range to map to
    let f = Math.floor((-1 + Math.sqrt(1+8*(off+0.1)))*0.5) 

    //f0 is top of map-to range
    let f0 = f+f
    
    //base is bottom of range to map from
    let base = (f * (f+1))*0.5

    //dist from bottom of map-from range
    let xoff = base - off

    //final pick from map-to
    let fin = (f0 + xoff)

    // console.log("n",n, "off", off,"f",f,"f0",f0, "base", base, "xoff",xoff,"fin",fin )
    num = fin
  }
  acc+= s.charAt(num)
}

console.log("p2:",acc)

/**
 * 0 -> 0
 * 1 -> 1
 * 2 -> 2
 * 3 -> 2
 * 4 -> 3
 * 5 -> 4
 * 6 -> 3
 */