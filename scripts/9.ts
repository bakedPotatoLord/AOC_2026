import { all } from 'mathjs';
import { dispMatrix, getInput, numberSum, convertSign, v2, vectorEquals, vec2, abs, max, min, ceil, floor } from './helpers/index.ts'
import Matrix2 from './helpers/matrix2.ts';
import { idText } from 'typescript';

const raw = (await getInput(9) )
  .split("\n")
  .map(l=>l.split(''))


// console.log(raw)

let mx = raw;


let len = raw[0].length
let hei = raw.length

const dirs4 = vec2.dirs4


console.log({len,hei})

let mxx = new Matrix2 (mx)

let connectsarr = [
  new Set(['7','J','-']),
  new Set(['F','L','-']),
  new Set(['7','F','|']),
  new Set(['J','L','|']),
]

//r,l ,u,d
let blocksarr = [
  new Set(['F','L','|','#']),
  new Set(['7','J','|','#']),
  new Set(['J','L','-','#']),
  new Set(['7','F','-','#']),
]

let blocksMap = new Map(dirs4.map((d,i)=>([d,blocksarr[i]])) )
let connectsMap = new Map(dirs4.map((d,i)=>([d,connectsarr[i]])) )

let edited = true

while(edited){
  edited= false
  for(let i = 0;i<hei; i++){
    for(let j = 0;j<len; j++){
      let v = v2(i,j)

      if(i == 8 && j == 1){
        debugger;
      }
      applyRules(v)
      
    }
  }
}

function applyRules(v: vec2){
  if(mxx.get(v) == '.'){
    //real stuff happens here
    let bl = blocks(v);
    let cn = connects(v)


    if(bl.length == 2){
      // console.log(v,bl)
      let [[a,b],[c,d]] = bl;
      // console.log(v,cn)
      if (abs(b) == 1 && abs(d) == 1 ){
        mxx.set(v,'|')
      }else if(abs(a) == 1 && abs(c) == 1){
        mxx.set(v,'-')
      }else if(b == -1){
        if(c== -1){
          mxx.set(v,'F')
        }else{
          mxx.set(v,'L')
        }
      }else{
        if(c== -1){
          mxx.set(v,'7')
        }else{
          mxx.set(v,'J')
        }
      }
      edited = true
      return;
    }

    if(cn.length ==2){
      edited = true
      // console.log("connects", v,cn)
      let [[a,b],[c,d]] = cn;

      if (abs(b) == 1 && abs(d) == 1){
        mxx.set(v,'-')
      }else if(abs(a) == 1 && abs(c) == 1){
        mxx.set(v,'|')
      }else{
        if(b == -1){
          if(c== -1){
            mxx.set(v,'J')
          }else{
            mxx.set(v,'7')
          }
        }else{
          if(c== -1){
            mxx.set(v,'L')
          }else{
            mxx.set(v,'F')
          }
        }
      }
    }
  }
}


function blocks(v:vec2){
  return dirs4.filter(d=>
    !mxx.inBounds(d.cadd(v)) 
    || blocksMap.get(d).has(mxx.get(v.cadd(d))) 
  )
}

function connects(v:vec2){
  return dirs4.filter(d=>{
    return mxx.inBounds(v.cadd(d)) 
      && mxx.get(d.cadd(v)) != '#'
      && connectsMap.get(d).has(mxx.get(v.cadd(d)));
  })
}


let printLUT = new Map([
  ['|',2],
  ['-',3],
  ['F',5],
  ['7',7],
  ['L',11],
  ['J',13],
])

/*
let totalTime = 0
for(let i = 0;i<len; i++){
  for(let j = 0;j<hei; j++){
    let v = v2(i,j)
    let char = mxx.get(v)
    // console.log(v)
    if(char == "#" || char == '.') continue;
    let posfactor = 1 + (i) + ((j)*1e3)
    let partTime = printLUT.get(char)
    let total = partTime * posfactor
    totalTime+=total
  }
}
console.log(totalTime)
*/

//find goupings

let edges = new Map<string,string[]>()


mxx.forIndices((i,j)=>{
  let v = v2(i,j)
  let h = v.toHash()
  let c = mxx.get(v)

  let arr = []
  if(c== "F"){
    arr.push(v.cadd(vec2.right),v.cadd(vec2.down))
  }else if(c == 'L'){
    arr.push(v.cadd(vec2.up),v.cadd(vec2.right))
  }else if(c == '7'){
    arr.push(v.cadd(vec2.down),v.cadd(vec2.left))
  }else if(c == 'J'){
    arr.push(v.cadd(vec2.up),v.cadd(vec2.left))
  }else if(c == '-'){
    arr.push(v.cadd(vec2.left),v.cadd(vec2.right))
  }else if(c == '|'){
    arr.push(v.cadd(vec2.up),v.cadd(vec2.down))
  }else if(c == '|'){
    arr.push(v.cadd(vec2.up),v.cadd(vec2.down))
  }else if(c == '.'){
    let around = dirs4.forEach((a=>{
      let aVec = v.cadd(a);
      if(mxx.inBounds(aVec)){
        let aChar = mxx.get(aVec)
        if(!blocksMap.get(a).has(aChar)){
          arr.push(aVec)
        }
      }
      
    }))
  }

  // edges.set(h,arr)
  if(arr.length) edges.set(h,arr.map(v=>v.toHash()))
})

console.log("num nodes",edges.size)
console.log("average edges",edges.values().map(a=>a.length).reduce((a,b)=>a+b,0) / edges.size  )
console.log("num with 2 edges",edges.values().reduce((a,b)=>a+(b.length == 2 ? 1 : 0),0) )
console.log("num with 3 edges",edges.values().reduce((a,b)=>a+(b.length == 3 ? 1 : 0),0) )
console.log("num with 4 edges",edges.values().reduce((a,b)=>a+(b.length == 4 ? 1 : 0),0) )

//contract the graph

function hamCycle() {
  const verts = [...edges.keys()];
  if (verts.length === 0) return null;

  let i = 0

  const start = verts[0];
  const path: string[] = [start];
  const visited = new Set<string>([start]);

  // Each frame represents one recursive DFS call.
  const stack: { current: string; neighbors: string[]; index: number }[] = [
    {
      current: start,
      neighbors: edges.get(start) ?? [],
      index: 0
    }
  ];

  while (stack.length > 0) {
    // console.log(stack.length)
    i++
    if(i %10_000_000 == 0) console.log(path.length,stack.length,i)

    const frame = stack[stack.length - 1];

    // Have we visited every vertex?
    if (path.length === verts.length) {
      if (edges.get(frame.current)?.includes(start)) {
        return [...path, start];
      }
    }

    // Exhausted all neighbors: backtrack.
    if (frame.index >= frame.neighbors.length || path.length === verts.length) {
      stack.pop();

      const removed = path.pop()!;
      visited.delete(removed);

      continue;
    }

    // Try the next neighbor.
    const neighbor = frame.neighbors[frame.index++];

    if (visited.has(neighbor)) continue;

    visited.add(neighbor);
    path.push(neighbor);

    stack.push({
      current: neighbor,
      neighbors: edges.get(neighbor) ?? [],
      index: 0
    });
  }

  return null;
}

// Check if it's valid to place vertex at current position

let h = hamCycle()
console.log("h,",h)



let totalTime = 0
for(let i = 0;i<len; i++){
  for(let j = 0;j<hei; j++){
    let v = v2(i,j)
    let char = mxx.get(v)
    // console.log(v)
    if(char == "#" || char == '.') continue;
    let posfactor = 1 + (i) + ((j)*1e3)
    let partTime = printLUT.get(char)
    let total = partTime * posfactor
    totalTime+=total
  }
}
console.log(totalTime)


// F7F-.....7
// |||F..|L..
// ..||FJL-..
// ...LJF-..J
// L..7#L..-7
// F..JF-.F7|
// |F7#L..|||
// |||F...JLJ
// ||||..---7
// LJLJL----J

// F7F-7F7F-7
// |||FJ||L7|
// ||||FJL-J|
// |LJLJF---J
// L--7#L---7
// F--JF-7F7|
// |F7#L7||||
// |||F7|LJLJ
// |||||L---7
// LJLJL----J