import f from'fs'
let[n]=f.readdirSync('/input')
f.writeFileSync('/output/'+n.replace(/in$/,'out'),(f.readFileSync('/input/'+n)+'').replace(/.*\n/,'').replace(/(.)\1*/g,m=>m.length+m[0]))