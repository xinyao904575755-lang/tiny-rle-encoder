f=require('fs'),i=f.readdirSync('/input').pop()
f.writeFileSync('/output/'+i.slice(0,-2)+'out',f.readFileSync('/input/'+i,'utf8').replace(/\d+\n|(.)\1*/g,(c,d)=>d?c.length+d:''))