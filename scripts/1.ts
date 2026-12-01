import { dispMatrix, getInput, numberSum, convertSign, v2, vectorEquals, vec2, abs, max, min, ceil, floor } from './helpers'

const raw = (await getInput(1) )
  .split("\n")

let m=Array(1000).fill(0)

for(let i of raw.map(Number)){
  m[i]++
}

let s = m.toSorted().reverse()

let thirdLowest = s.filter((n)=>n!=0).at(-3)
let thirdHighest = s.at(2)

let indicies = m.map((v,i)=>v>=thirdHighest?i:1)

console.log("p1:",indicies.reduce((a:number,b:number)=>a*b,1))

let indicies2 = m.map((v,i)=>v<=thirdLowest && v!=0?i:1)

console.log("p2:",indicies2.reduce((a:number,b:number)=>a*b,1))