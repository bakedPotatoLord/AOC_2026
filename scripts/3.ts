import { dispMatrix, getInput, numberSum, convertSign, v2, vectorEquals, vec2, abs, max, min, ceil, floor } from './helpers'
import fs from "node:fs/promises"

const raw = (await getInput(3) )
  .split("\n")
  .map(line => line.split("").map(c=> c === "#" ? 1 : 0))


// console.log(raw)

let trees = []

for(let [i, line] of raw.entries()){
  for(let [j, char] of line.entries()){
    if(char === 1){
      trees.push(v2(i, j))
    }
  }
}
// console.log(trees.length)

let squares = 0

for(let t of trees){
  // console.log("tree",t)
  //only get trees right of t in the mx
  let right = trees.filter(other => other[1] > t[1] && other[0] === t[0])
  // console.log("right",right)
  let below = trees.filter(other => other[0] > t[0] && other[1] === t[1])
  // console.log("below",below)
  for(let r of right){
    for(let b of below){
      //check if something completes the square

      let eqLen = Math.abs(r[1] - t[1]) === Math.abs(b[0] - t[0])
      if(raw[b[0]][r[1]] === 1 && eqLen){
        // console.log("square found", t, r, b, v2(b[0], r[1]) )
        squares++
      }
    }
  }
}

console.log("p1", squares)

let rsq=0;
let rtrees = [];

for(let t0 of trees){
  for( let t1 of trees){
    if(t0 === t1) continue;

    let start = t0;
    let diff = t0.csub(t1);
    let downVec = v2(diff[1], -diff[0]) // left rotated 90
    let downTree = start.cadd(downVec)

    // console.log(t0,t1,downTree)

    if(raw[downTree[0]]?.[downTree[1]] !== 1) continue;

    let finalTree = downTree.csub(diff)
    // console.log(t0,t1,downTree,finalTree)

    if(raw[finalTree[0]]?.[finalTree[1]] === 1){
      // console.log("square found", t0, t1, downTree, finalTree)
      rsq++
      rtrees.push([t0, t1, downTree, finalTree])
    }
  }
}
// console.log("done", rsq, rtrees.length)

let s = new Set<string>()

for(let r of rtrees)
  s.add(r.map((v) => v[0] + "," + v[1]).sort().join(' '))

console.log("p2", s.size)


let ends = s.values().map(n=>n.split(' ').map(l=>l.split(',').map(Number))).toArray()

// console.log(ends)


await fs.writeFile('./vis/day3Squares.json',JSON.stringify(ends),"utf-8")
