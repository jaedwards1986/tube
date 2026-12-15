import fs from 'node:fs';
let s = fs.readFileSync('app.html','utf8');
const P = [
 ['const T=6000;',
  `const T=6000; let MIN=+(localStorage.getItem('min')||300);`],
 ['tags:(v.tags||[]).map(t=>t.name).slice(0,2)}));',
  `tags:(v.tags||[]).map(t=>t.name).slice(0,2)})).filter(v=>v.durationSec>=MIN);`],
 ['    if(title.length<4) continue;',
  `    if(title.length<4) continue;
    const wrap=a.closest('div')||img.parentElement;
    const dm=/(\\d{1,2}):(\\d{2})(?::(\\d{2}))?/.exec(wrap?wrap.textContent:'');
    const dur=dm?((+dm[3]||0)*3600+(+dm[1])*60+(+dm[2])):0;
    if(dur&&dur<MIN) continue;`],
 ['durationSec:0,res:null,stars:[],tags:[]});',
  'durationSec:dur,res:null,stars:[],tags:[]});'],
 ['for(const t of TAGS){',
  `for(const [l,v] of [['5m+',300],['10m+',600],['20m+',1200],['any',0]]){
  const b=document.createElement('b');b.textContent=l;
  if(v===MIN)b.style.color='#fff';
  b.onclick=()=>{MIN=v;localStorage.setItem('min',v);go()};
  document.getElementById('chips').append(b)}
for(const t of TAGS){`],
];
for (const [a,b] of P) {
  const n = s.split(a).length - 1;
  console.log(n, a.slice(0,28));
  s = s.split(a).join(b);
}
fs.writeFileSync('app.html', s);
