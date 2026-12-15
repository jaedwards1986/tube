import fs from 'node:fs';
let s = fs.readFileSync('index.html','utf8');
s = s.split('\n').filter(l => !l.trimEnd().endsWith(",'q'],")).join('\n');
s = s.replace("const route=s[2]?'/q?u=':'/p?u=';", "const route='';");
s = s.replace("const r=await fetch(route+encodeURIComponent(url),", "const r=await fetch(url,");
s = s.replace("fetch('/q?u='+encodeURIComponent('https://boobpedia.com/boobs/'+name.trim().replace(/ /g,'_'))",
  "fetch('https://boobpedia.com/boobs/'+name.trim().replace(/ /g,'_')");
s = s.replace('<link rel=manifest href=/m.webmanifest>', '<link rel=manifest href=m.webmanifest>');
s = s.replace("28", "20");
fs.writeFileSync('index.html', s);
