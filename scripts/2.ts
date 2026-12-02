import { dispMatrix, getInput, numberSum, convertSign, v2, vectorEquals, vec2, abs, max, min, ceil, floor } from './helpers'

const map = new Map()
"roygbv".split('').forEach((c, i) => map.set(c, i))

const raw = (await getInput(2) )
  .split("")

let curr = 'r'
let acc = 0

for(let c of raw){
  let n1 = map.get(c)
  let n2 = map.get(curr)
  if(n1 > n2){
    acc+= n1 - n2
  }else{
    acc+= n1 - n2 +6
  }
  curr = c
}
console.log("p1",acc)

let s = new Map()
for(let c of raw){
  s.set(c, (s.get(c) || 0) + 1)
}

let jumps = [...s.values()].map(n=>(n-1)*6).reduce((a,b)=>a+b,0)
console.log("p2",jumps+(5*5))
