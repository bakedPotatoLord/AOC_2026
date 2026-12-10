import { all } from 'mathjs';
import { dispMatrix, getInput, numberSum, convertSign, v2, vectorEquals, vec2, abs, max, min, ceil, floor } from './helpers/index.ts'
import Matrix2 from './helpers/matrix2.ts';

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

// part 2

/*
 bfs to find distinct groups of un-set nodes
 for each group
  for each vector
    find possible characters options
    for each character option
      set character option
      attempt to fill rest with basic rules. 
      if fail: reset all, try next char option
      if success: continue to next group
*/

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

let visited = new Set<string>()
let discovered = new Set<string>()

let starts = new Set<string>()
let children = new Map<string,vec2[]>()

let stk:vec2[] = []

mxx.forIndices((i,j)=>{
  let v = v2(i,j)
  stk.push(v)

})

//actual bfs now
while(stk.length> 0){
  let v = stk.pop()
  // console.log(v)

  if(mxx.get(v) != '.') continue
  let h = v.toHash()

  if(visited.has(h)) continue
  visited.add(h)

  if(!discovered.has(h) ){
    starts.add(h)
  }

  let ch = v.neighbors4
  .map(v => v2(v[0],v[1]))
  .filter(cv => mxx.inBounds(cv) && mxx.get(cv) == '.')

  ch.forEach(cv=>discovered.add(cv.toHash()))
  children.set(h,ch)
  stk.push(...ch)
}

dispMatrix(mxx.mx)

// console.log(starts)

//now use children to find contigous groups

let groups = starts.values().toArray().map(h=>{

  // console.log(h)
  //do dfs
  let st = [h]
  let visited = new Set<string>()

  while(st.length >= 1){
    let h0 = st.pop()

    if(visited.has(h0)) continue
    visited.add(h0)

    children.get(h0).forEach(c=>{
      // console.log("child",c)
      st.push(c.toHash())
    })
  }
  return visited
})

// console.log(groups)

function getPossible(v:vec2){

  let all = new Set(['7','J','-','L','F','|'])
  let bl = blocks(v)  
  let cn = connects(v)

  if (bl.length >= 3 || cn.length>= 3) return []
  
  for(let [a,b] of bl){
    //for blocks
    if(a == -1){
      //up
      all.delete('|')
      all.delete('L')
      all.delete('J')
    }else if(a == 1){
      //down
      all.delete('|')
      all.delete('7')
      all.delete('F')
    }
    else if(b == -1){
      //left
      all.delete('J')
      all.delete('7')
      all.delete('-')
    }else if(b == 1){
      //right
      all.delete('F')
      all.delete('L')
      all.delete('-')
    }
  }
  for(let [a,b] of cn){
    //connections
    if(a == -1){
      //up
      all.delete('-')
      all.delete('7')
      all.delete('F')
    }else if(a == 1){
      //down
      all.delete('-')
      all.delete('J')
      all.delete('L')
    }
    else if(b == -1){
      //left
      all.delete('F')
      all.delete('L')
      all.delete('|')
    }else if(b == 1){
      //right
      all.delete('J')
      all.delete('7')
      all.delete('|')
    }
  }

  return all
}

for(let g of groups){
  // for(let vh of g.values()){
  // let v = vec2.fromHash(vh)
  let v = vec2.fromHash(g.values().next().value)
  
    for(let c of getPossible(v).values()){
      //for each possible character opt
      console.log(v,c)
      mxx.set(v,c)

      //attempt to fill in the rest
      while(true){
        edited = false
        
        for(let vh of g.values()){
          //for vectors in this group  
          let vi = vec2.fromHash(vh)
          applyRules(vi)
        }
        // console.log("G",g)
        if(!edited){
          //done applying rules
          let s = g.values().find((vh)=>mxx.get(vec2.fromHash(vh)) == '.')
          console.log('no editing',s)

          if(!s){
            //if fully filled in (no dots)
            break;
          }else{
            let vh = vec2.fromHash(s)
            let poss:string = getPossible(vh).values().next().value as string
            mxx.set(vh,poss)

            console.log("poss",poss)
          }
        }
      }
      console.log('done')
      dispMatrix(mxx.mx)
    }


  //   break
  // }
  // break
}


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
