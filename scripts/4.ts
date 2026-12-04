import { dispMatrix, getInput, numberSum, convertSign, v2, vectorEquals, vec2, abs, max, min, ceil, floor } from './helpers'

const raw = (await getInput(4) );

let s=raw.split("\n")
  .map(l=>l.split(''));


let f = s.filter(l=>l.filter(c=>c!="?").length >1)


// console.log(raw.length, f.length)
console.log("working")

let noqs = []

function replaceqs(s:string[]){
  let q = s.findIndex(c=>c== '?')
  if(q == -1) noqs.push(s)
  else{
    ['r','o','y','g','b','v'].forEach(el=>{
      let copy = [...s]
      copy[q] = el
      replaceqs(copy)
    })
  }
}

function findminlength(l:string[]){
  let foundLength:number
  let lenTry = 1
  
  while(lenTry < l.length){
    //current ptr in string
    let curr = 0
    // console.log("lt=", lenTry)
    let i:number;
    for(i =0; i<l.length;i++){
      //iterate over barcode
      if(l[i] != l[curr]){
        break;
      }
      curr = (curr +1) % lenTry
      
    }
    // console.log(i)
    if(i == l.length){
      foundLength = lenTry
      break
    }
    lenTry++
  }

  if(foundLength == undefined) foundLength = l.length
  // console.log("foundlen",foundLength)
  return(foundLength)
}


let acc = ( raw.length - f.length)
for(let l of f){
  // console.log(l)

  noqs = []

  replaceqs(l)

  // console.log(noqs)

  let min = Math.min(...noqs.map((l0)=>findminlength(l0)?? Infinity))

  // console.log(min)
  acc+= min;

  // break
}

console.log("p1",acc)


let combined = raw.split('\n').join('')

for(let len = 1; len<combined.length; len++){
  let reqs = Array(len).fill(undefined)
  let ptr = 0
  // console.log("len: ",len)
  let err = false;
  trylen:{
    while(ptr < combined.length){
  
      for(let charI =0 ;charI < len; charI++){
        //iterate over all indicies in this len
        let char = combined.charAt(ptr+charI)
        // console.log(ptr,charI,char,)
        if(char == undefined) break
        if( char != '?'  ){
          if(reqs[charI] == undefined){
            reqs[charI] = char
          }else if (reqs[charI] == char){
            continue
          }else{
            err = true;
            // console.log("breaking")
            break trylen;
          }
        }
      }
      ptr+= len
    }
  }

  if(!err){
    console.log("p2",len)
    break;
  }
}



