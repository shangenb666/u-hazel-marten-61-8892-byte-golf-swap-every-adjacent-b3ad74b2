import fs from"fs";
let[n]=fs.readdirSync("/input");
fs.writeFileSync("/output/"+n.slice(0,-3)+".out",(fs.readFileSync("/input/"+n)+"").replace(/(.)(.)/gu,"$2$1").replace(/\n*$/,"\n"));
