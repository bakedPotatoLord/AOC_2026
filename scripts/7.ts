import { dispMatrix, getInput, numberSum, convertSign, v2, vectorEquals, vec2, abs, max, min, ceil, floor } from './helpers'

import { solveSystem } from 'nerdamer/solve';

const allkeys = new Set<string>()
const keys = new Map<string,vec2>()

let keyGetters: [string[],()=>void][] = [];

let eqs:string[] = []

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

    eqs.push(`${i[1]}x=${parseInt(i[2])}`)
    eqs.push(`${i[1]}y=${parseInt(i[3])}`)
    allkeys.add(i[1])
  }else if(type == "is"){
    //is from
    let [a,x,y,b] = i.slice(1)
    allkeys.add(a)
    allkeys.add(b)

    eqs.push(`${a}x=${b}x${x}`)
    eqs.push(`${a}y=${b}y${y}`)
    
  }else if(type == "bet"){
    
    let [a,b,c] = i.slice(1)
    allkeys.add(a);
    allkeys.add(b);
    allkeys.add(c);

    // a = 0.5b + 0.5c

    eqs.push(`${a}x=0.5*${b}x+0.5*${c}x`)
    eqs.push(`${a}y=0.5*${b}y+0.5*${c}y`)

  }
}
console.log(raw)

console.log(eqs)

console.log('starting solve')
let s = solveSystem(eqs,)

let text = s.elements[0].text()
text = text.substring(1,text.length -1)

let map = new Map(text.split(', ').map(e=>e.split(' => ')).map(([a,b])=>([a,Number(b)])))


console.log(map.get('SHOVELx'))
console.log(map.get('SHOVELy'))
console.log(map.get('Xx'))
console.log(map.get('Xy'))
