import fs from 'node:fs';
let s = fs.readFileSync('app.html','utf8');
const a = "  const t=pick(TAGS);\n  const s=document.createElement('p');";
console.log(s.split(a).length-1);
s = s.split(a).join("  const t=pick(TAGS);\n  box.value=t;\n  const s=document.createElement('p');");
fs.writeFileSync('app.html', s);
