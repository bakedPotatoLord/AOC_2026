import { dispMatrix, getInput, numberSum, convertSign, v2, vectorEquals, vec2, abs, max, min, ceil, floor } from './helpers'
import Matrix2 from './helpers/matrix2';

const raw = (await getInput(6) )
  .split("\n")
  .map(l=>l.split('-'))
  .map(([a,b])=>[Number(a),new Set(b.split(",").map(Number))])

//@ts-ignore
let m = new Map<number,Set<number>>(raw);

let mc = new Map<number,Set<number>>()


//convert to undirected graph
for(const [k,v] of m){
  for(const n of v.values()){
    if(!m.has(n)) m.set(n,new Set())
    m.get(n)?.add(k)
  }
}

for(let [k,v] of m){
  mc.set(k, new Set(v.values()))
}


while(m.size>1){

  //get nodes without 4 connections
  let toRemove = [...m.entries()].filter(([n,s])=>s.size !=4).map(([n])=>n)


  // console.log(toRemove.length)
  //remove nodes without 4 connections
  for(let r of toRemove){
    m.get(r).forEach(k=>m.get(k)?.delete(r))
    m.delete(r)
  }

  // console.log(m.size)
  // break
}
// console.log(m)

let corners = mc.entries().filter(([k,v])=>v.size==2).map(([k])=>k).toArray()

console.log(corners)


console.log(mc.size,Math.sqrt(mc.size))

let sideln = Math.sqrt(mc.size)
let mx:number[][] = Array(sideln).fill(0).map(_=>Array(sideln).fill(0))

let topLeft = corners[0]

//right of top left
let tlr:number= mc.get(topLeft).values().next().value

mx[0][0] = topLeft
mx[0][1] = tlr

let visited = new Set<number>([topLeft, tlr])
let current = tlr;
//iterate over the top row
for(let i=2;i<sideln;i++){
  let next = mc.get(current).values().filter(n=>mc.get(n).size!=4 && !visited.has(n)).next().value
  mx[0][i] = next
  current = next
  visited.add(next)
}


//iterate over each row now
for(let r=1;r<sideln;r++){
  for(let c=0;c<sideln;c++){
    //for each col,
    let above = mx[r-1][c]
    let next = mc.get(above).values().filter(n=>!visited.has(n)).next().value
    mx[r][c] = next
    visited.add(next)
  }
}

// console.log(topLeft,tlr)
// dispMatrix(mx)

let initialmx = new Matrix2(mx)
let flippedmx = new Matrix2(structuredClone(mx))

//rotate each 4 times and check if the ids match
for(let i=0;i<4;i++){

  let id1:number[];
  let id2:number[];
  let id3:number[];
  let id2026:number[];

  for(let r=0;r<sideln;r++){
    for(let c=0;c<sideln;c++){
      let n = initialmx.mx[r][c]
      if(n == 1) id1 = [r,c]
      if(n == 2) id2 = [r,c]
      if(n == 3) id3 = [r,c]
      if(n == 2026) id2026 = [r,c]
    }
  }

  if(id1[0] - id2[0] == 47-29 && id1[1] - id2[1] == 30-59){
    console.log("found match")

    let xoff = id1[0] - 47
    let yoff = id1[1] - 30

    console.log('p2',id2026[0]-xoff,id2026[1]-yoff)
    break
  }
  // console.log("id1",id1)
  // console.log("id2",id2)
  // console.log("id3",id3)

  flippedmx.rotate90()
  initialmx.rotate90()
}
