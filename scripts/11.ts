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
let ps:[number,number][] = [[2026,1]]


for(let [i,inst] of raw.reverse().entries()){
  console.log(i)
  let a = inst[2]
  let op = inst[3]
  let opPlus = op == '+'
  let opm = opPlus ? 1 : -1
  let b = inst[4]

  let cond = inst[7]
  let condn = Number(inst[8])

  //cond is ">" (greater than)
  let cgt = cond == '>'

  //a = b+ c

  if(!cond ){
    ps.forEach(([p,l],i)=>{
      let lo = p
      let hi = p+l-1
      let o1;
      let o2;
      if(a == 'acc'){
        //new = old + <op> * <b>
        //old = new - <op> * <b>
        o1 = lo - (opm * Number(b))
        o2 = hi - (opm * Number(b))
      }else{
        //new = a + <op> * <old>
        //old =  <op> (new - a)
        o1 = opm  * ( lo - Number(a))
        o2 = opm  * ( hi - Number(a))
      }

      ps[i][0] = min(o1,o2)
      ps[i][1] = abs(o1 - o2)+1
    })
  }else{
    //if conditional

    let newps = []
    ps.forEach(([p,l],i)=>{

      let ins = p;
      let ine = p+l -1;

      let out1:number;
      let out2:number;
      if(a == 'acc'){
        //new = old + <op> * <b>
        //old = new - <op> * <b>
        out1 = p - (opm * Number(b))
        out2 = (p+l-1) - (opm * Number(b))
      }else{
        //new = a + <op> * <old>
        //old =  <op> (new - a)
        out1 = opm  * ( p - Number(a))
        out2 = opm  * ( (p+l-1) - Number(a))
      }

      //start of range
      let outs = out1 < out2 ? out1 : out2;
      //end of range
      let oute = out1 < out2 ? out2 : out1;
      let outl = oute- outs +1

      //save the portion of the transformed array that fits the condition
      if( cgt? ( outs > condn) : ( oute < condn) ){
        //if fully inside
        newps.push([outs,outl])
      }else if( cgt? ( oute <= condn) : ( outs >= condn) ){
        //if fully outside
        // nothing meets condition
      }else{
        if(cgt){
          //condn is lower bound
          let low = condn+1
          let hi = oute
          let len = hi - low+1
          newps.push([low,len])
        }else{
          let low = outs
          let hi = condn -1
          let len = hi - low +1
          newps.push([low,len])
        }

      }
      
      //only keep portion of current that does not overlap condition
      if(cgt? ( ine <= condn) : ( ins >= condn)){
        //none is contained!
        newps.push([p,l])
      }else if(cgt? ( ins > condn) : ( ine < condn)){
        //all contained
      }else{
        //partially contained
        if(cgt){
          // save at or below condn
          let low = ins
          let hi = condn
          let len = hi - low+1
          newps.push([low,len])
        }else{
          //save at or above condn
          let low = condn
          let hi = ine
          let len = hi - low +1
          newps.push([low,len])
        }
      }
    })
    ps = newps

    //merge
    ps.sort((a,b)=>a[0]- b[0]);

    const merged: [number, number][] = [ps[0]];

    for (const [start, length] of ps.slice(1)) {
      const end = start + length;
      const last = merged[merged.length - 1];
      const lastEnd = last[0] + last[1];

      if (start <= lastEnd) {
        // Extend the previous range if necessary.
        last[1] = Math.max(lastEnd, end) - last[0];
      } else {
        merged.push([start, length]);
      }
    }
    ps = merged

    
  }
  // console.log(a, op, b, "cond:", cond, condn, "ps:", ps.sort((a,b)=>a[0]-b[0]).join(' '))
}

console.log("p2",ps.map(l=>l[1]).reduce((a,b)=>a+b,0))

//not 17277857