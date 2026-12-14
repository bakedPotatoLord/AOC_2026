import { dispMatrix, getInput, numberSum, convertSign, v2, vectorEquals, vec2, abs, max, min, ceil, floor } from './helpers'

const raw = (await getInput(11) )
  .split("\n")
  .map(l=>l.split(/ /))

// console.log(raw)


let acc = 2385

for(let inst of raw){
  let a = inst[2]
  let op = inst[3]
  let b = inst[4]

  let cond = inst[7]
  let condn = inst[8]
  if(!cond || eval(`acc ${cond}${condn}`)){
    eval(`acc =${a}${op}${b}`)
  }
}

console.log('p1',acc)

//possible values
let ps = [[2026,1]]


for(let [i,inst] of raw.reverse().entries()){
  console.log(i,raw.length,i/raw.length)
  let a = inst[2]
  let op = inst[3]
  let opPlus = op == '+'
  let opm = opPlus ? 1 : -1
  let b = inst[4]

  let cond = inst[7]
  let condn = inst[8]

  //a = b+ c

  if(!cond ){
    ps.forEach(([p],i)=>{
      if(a == 'acc'){
        //new = old + <op> * <b>
        //old = new - <op> * <b>
        ps[i][0] = p - (opm * Number(b))
      }else{
        //new = a + <op> * <old>
        //old =  <op> (new - a)
        ps[i][0] = opm  * ( p - Number(a))
      }
    })
  }else{
    //if conditional

    let newps = []
    ps.forEach(([p,l],i)=>{
      let out:number;
      if(a == 'acc'){
        //new = old + <op> * <b>
        //old = new - <op> * <b>
        out = p - (opm * Number(b))
      }else{
        //new = a + <op> * <old>
        //old =  <op> (new - a)
        out = opm  * ( p - Number(a))
      }

      //if other meets condition
      if(eval(`${out}${cond}${condn}`)){
        newps.push([out,l])
      }
      
      //only keep current if it also meets condition
      if(!eval(`${p}${cond}${condn}`)){
        newps.push([p,l])
      }
    })
    ps = newps

    ps.sort((a,b)=>a[0]- b[0])

    for(let j = 0;j<ps.length-1;j++){
      if(ps[j+1][0] == ps[j][0] + ps[j][1]){
        
      }
    }
  }
  console.log(a, op, b, ps.sort((a,b)=>a[0]-b[0]).join(' '))


  // if(i == 5) break
}


//acc = acc + -359

//2026 = x - 359

console.log("p2",new Set(ps).size)

//not 17277857