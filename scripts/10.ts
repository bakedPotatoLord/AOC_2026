import { map } from 'mathjs'
import { dispMatrix, getInput, numberSum, convertSign, v2, vectorEquals, vec2, abs, max, min, ceil, floor } from './helpers'
import Matrix2 from './helpers/matrix2'

const raw = (await getInput(10) )
  .split("\n\n")
  .map(mx=>mx.split('\n').map(l=>l.split('')))

let acc = 1

for(let mx of raw){

  dispMatrix(mx)
  let iacc = 0

  let robots = new Set<vec2>()
  let shelters = new Set<string>()

  let mxx = new Matrix2(mx)

  let weights = new Map<string,number>()

  mxx.forIndices((i,j)=>{
    let v = v2(i,j)
    if(mxx.get(v) == '@') robots.add(v)
    else if(mxx.get(v) == 'S') shelters.add(v.toHash())
  })

  robots.forEach(r=>weights.set(r.toHash(),0))

  for(let r of robots){

    //do bfs
    let q = [r.copy()]
    let visited = new Set<string>()

    while(q.length > 0){
      let v = q.shift()
      // console.log(v)
      let h = v.toHash()

      if(visited.has(h)) continue
      visited.add(h)

      let n = v.neighbors4.map(v=>v2(v[0],v[1]))
      .filter(v=>(mxx.get(v) == '.' || mxx.get(v) == 'S' )  && !visited.has(v.toHash()))

      n.forEach(v=>{
        weights.set(v.toHash(),weights.get(h)+1)
      })

      q.push(...n)

      if(mxx.get(v) == "S"){
        console.log("S", weights.get(h) )
        iacc+= weights.get(h)
        break
      }

    }

  }
  acc *= iacc;

}

console.log(acc)

//DDDDRRRR
// RRRRDDDD
// DDDDRRUURRDD

// RRRRDLLLLDDDDRRUURRDD

