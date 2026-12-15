import fs from 'node:fs';
let s = fs.readFileSync('index.html','utf8');
const P = [
 ["const id=s[0], tpl=s[1], route=s[2]?'/q?u=':'/p?u=';", "const id=s[0], tpl=s[1];"],
 ["fetch(route+encodeURIComponent(url),", "fetch(url,"],
 ["fetch('/q?u='+encodeURIComponent('https://boobpedia.com/boobs/'", "fetch('https://boobpedia.com/boobs/'"],
 ["<link rel=manifest href=/m.webmanifest>", "<link rel=manifest href=m.webmanifest>"],
 [",'q'", ""],
];
for (const [a,b] of P) {
  const n = s.split(a).length - 1;
  console.log(n, a.slice(0,30));
  s = s.split(a).join(b);
}
fs.writeFileSync('index.html', s);
