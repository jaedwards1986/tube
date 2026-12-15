import fs from 'node:fs';
let s = fs.readFileSync('app.html','utf8');
const feed = `function savedRail(){
  const keys=Object.keys(localStorage).filter(k=>k.startsWith('f:'));
  if(!keys.length) return false;
  const h=document.createElement('div'); h.className='rowhead';
  h.innerHTML='<h2>Yours</h2><span>all</span>';
  h.onclick=()=>setView('saved'); out.append(h);
  const rail=document.createElement('div'); rail.className='rail'; out.append(rail);
  keys.map(k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}})
    .filter(Boolean).reverse().slice(0,14)
    .forEach((r,i)=>{r.sc=0;place(r,i,rail)});
  return true;
}
async function feedView(){
  out.innerHTML=''; seen.clear(); n=0;
  savedRail();
  const rows=[['Milf','milf'],['Lesbian','lesbian'],['Amateur','amateur'],
    ['Anal','anal'],['Creampie','creampie'],['POV','pov'],['Big tits','big tits'],
    ['Teen','teen'],['Outdoor','outdoor']];
  for(const [label,q] of rows){
    const h=document.createElement('div'); h.className='rowhead';
    h.innerHTML='<h2></h2><span>see all</span>';
    h.querySelector('h2').textContent=label;
    h.onclick=()=>{box.value=q;setView('search');go()};
    out.append(h);
    const rail=document.createElement('div'); rail.className='rail'; out.append(rail);
    eporner(q,'latest').then(list=>{
      list.slice(0,14).forEach((r,i)=>{r.sc=sc(r,i);place(r,i,rail)});
    }).catch(()=>{});
  }
}
`;
s = s.replace(/function savedRail\(\)\{[\s\S]*?\n\}\n/, '');
const before=s.length;
s = s.replace(/async function feedView\(\)\{[\s\S]*?\n\}\n/, feed);
console.log('feed', s.length-before);
fs.writeFileSync('app.html', s);
