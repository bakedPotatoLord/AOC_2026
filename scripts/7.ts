import { dispMatrix, getInput, numberSum, convertSign, v2, vectorEquals, vec2, abs, max, min, ceil, floor } from './helpers'

const inst = new Map<string,any[]>()

const iinst = new Map<string,any[]>()

const raw = (await getInput(7) )
  .split("\n")
  .map(l=>{
    if(l.includes("is at",2)){
      return ["at", ...l.split(/\,| is at/)]
    }
    else if(l.includes("is bet",2)){
      return ["bet", ...l.split(/\,| is between | and /)]
    }
    else if(l.includes("is",2)){
      return ["is", ...l.split(/\,| is| from /)]
    }
  })

for(let i of raw){
  inst.set(i[1], i)

  let type = i[0]

  if(type == "at"){
    iinst.set(i[1], i)
  }else if(type == "is"){
    //is from
    iinst.set(i[3],i)
  }else if(type == "bet"){
    iinst.set(i[2],i)
    iinst.set(i[3],i)
  }
}


console.log("raw", raw)

let memo = new Map<string,vec2>()

function getPos(key:string):vec2{

  if(memo.has(key)) return memo.get(key)

  let insts = inst.get(key)

  let type = insts[0]

  // console.log(type)

  if(type == "at"){
    let pos = v2(parseInt(insts[2]), parseInt(insts[3]))
    memo.set(key, pos)
    return pos
  }else if(type == "is"){
    let other = insts[4]
    let pos = getPos(other)
    let offset = v2(parseInt(insts[2]), parseInt(insts[3]))
    let finalPos = pos.cadd(offset)
    memo.set(key, finalPos)
    return finalPos
  }else if(type == "bet"){
    let other1 = insts[2]
    let other2 = insts[3]
    let pos1 = getPos(other1)
    let pos2 = getPos(other2)
    let finalPos = pos1.cadd(pos2).div(2)
    memo.set(key, finalPos)
    return finalPos
  }

}


console.log(getPos("SHOVEL").join(","))   

let imemo = new Map<string,vec2>()
function getInversePos(key:string):vec2{

  if(imemo.has(key)) return imemo.get(key)

  let insts = inst.get(key)
  
  let type = insts[0]


}