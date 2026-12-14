import f from"fs"
let p="/input/",n=f.readdirSync(p)[0],a=f.readFileSync(p+n)+""
a=a.replace(/.*\n/,"").replace(/(.)\1*/g,m=>m.length+m[0])
f.writeFileSync("/output/"+n.slice(0,-2)+"out",a)
