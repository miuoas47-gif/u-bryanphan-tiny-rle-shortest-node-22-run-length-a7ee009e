import F from"fs"
let{MAKEFUN_INPUT_DIR:i="/input",MAKEFUN_OUTPUT_DIR:o="/output"}=process.env,f=F.readdirSync(i)[0],l=(F.readFileSync(i+"/"+f)+"").split(/\s+/)
F.mkdirSync(o,{recursive:!0})
F.writeFileSync(o+"/"+f.slice(0,-2)+"out",l.slice(1,-~l[0]).map(s=>s.replace(/(.)\1*/g,m=>m.length+m[0])).join("\n")+"\n")
