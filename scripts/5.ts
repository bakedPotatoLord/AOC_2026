import { dispMatrix, getInput, numberSum, convertSign, v2, vectorEquals, vec2, abs, max, min, ceil, floor } from './helpers'

const raw = (await getInput(5) )
  .split(" ")
  .map(l=>l.replaceAll(/\]/g,'').replaceAll(/\[/g,''))

let set = new Set<number>()

function iter(n:number,i=0){
  if(i == 3){
    set.add(n)
    return;
  }
  let out:number;
  for(let op of raw){
    if(op == 'bksp'){
      out = floor(n/10)
    }else if(op == 'oct'){
      out = parseInt(n.toString(8),10)
    }else if(op.startsWith('*') ){
      out = n * Number(op.substring(1))
    }else if(op.startsWith('/')){
      out = floor(n / Number(op.substring(1)))
    }else if(op.search("->") != -1){
      let [a,b] = op.split('->')
      out = Number(n.toString().replaceAll(a,b))
    }else{
      //addnum
      out = n == 0 ? Number(op) : parseInt( String(n)+op);
    }
    iter(out,i+1)
  }
}

let memo = new Map<number,Set<number>>(Array(10_000).fill(0).map( (n,i)=> [i,new Set<number>()]))
let que = [0]
while(que.length >0){
  let n = que.shift()
  if(memo.get(n).size >0) continue;
  
  let out:number;
  for(let op of raw){
    if(op == 'bksp'){
      out = Math.floor(n/10)
    }else if(op == 'oct'){
      out = parseInt(n.toString(8),10)
    }else if(op.startsWith('*') ){
      out = n * Number(op.substring(1))
    }else if(op.startsWith('/')){
      out = Math.floor(n / Number(op.substring(1)))
    }else if(op.search("->") != -1){
      let [a,b] = op.split('->')
      out = Number(n.toString().replaceAll(a,b))
    }else{
      //addnum
      out = n == 0 ? Number(op) : parseInt( String(n)+op);
    }
    if(out > 9999){
      memo.get(n).add(n)
    }else{
      memo.get(n).add(out)
      que.push(out)
    }
  }
}

iter(0,0)
console.log("p1", set.values().toArray().reduce((a,b)=>a+b,0))

console.log("p2",memo.entries().filter(([i,s])=>s.size > 1).map(([i,s])=>i).reduce((a,b)=>a+b,0))