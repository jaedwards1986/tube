import fs from 'node:fs';
let s = fs.readFileSync('index.html','utf8');
for (const [a,b] of [
  ["route+encodeURIComponent(url)", "url"],
  ["href=/m.webmanifest", "href=m.webmanifest"],
]) { console.log(s.split(a).length-1); s = s.split(a).join(b); }
fs.writeFileSync('index.html', s);
