import fs from 'node:fs';
let s = fs.readFileSync('app.html','utf8');
const B = "https://raw.githubusercontent.com/jaedwards1986/tube/master/";
const P = [
["const T=7000;", "const T=7000; const BASE='"+B+"';"],
["  if(r.thumb){\n    im.src='/i?u='+encodeURIComponent(r.thumb);",
 "  if(r.thumb){\n    im.src=r.thumb.startsWith('img/')?BASE+r.thumb:'/i?u='+encodeURIComponent(r.thumb);"],
["  const jobs=[eporner(term).then(handle), ...SITES.map(s=>scrape(s,term).then(handle))];",
`  const slug=term.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
  fetch(BASE+'data/'+slug+'.json',{signal:AbortSignal.timeout(T)})
    .then(r=>r.ok?r.json():null)
    .then(j=>{ if(j&&j.rows&&mine===run) handle(j.rows) }).catch(()=>{});
  const jobs=[eporner(term).then(handle), ...SITES.map(s=>scrape(s,term).then(handle))];`],
];
for (const [a,b] of P){ console.log(s.split(a).length-1); s=s.split(a).join(b) }
const feed = `async function feedView(){
  out.innerHTML=''; seen.clear(); n=0;
  savedRail();
  let tags=TAGS;
  try{
    const r=await fetch(BASE+'data/terms.json',{signal:AbortSignal.timeout(T)});
    if(r.ok){ const j=await r.json(); if(Array.isArray(j)&&j.length) tags=j }
  }catch{}
  const pickN=[...tags].sort(()=>Math.random()-.5).slice(0,8);
  for(const q of pickN){
    const h=document.createElement('div'); h.className='rowhead';
    h.innerHTML='<h2></h2><span>see all</span>';
    h.querySelector('h2').textContent=q;
    h.onclick=()=>{box.value=q;setView('search');go()};
    out.append(h);
    const rail=document.createElement('div'); rail.className='rail'; out.append(rail);
    const slug=q.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
    fetch(BASE+'data/'+slug+'.json',{signal:AbortSignal.timeout(T)})
      .then(r=>r.ok?r.json():null)
      .then(j=>{ if(!j||!j.rows) return;
        j.rows.slice(0,14).forEach((r,i)=>{r.sc=sc(r,i);place(r,i,rail)}) })
      .catch(()=>{});
  }
}
`;
s = s.replace(/async function feedView\(\)\{[\s\S]*?\n\}\n/, feed);
fs.writeFileSync('app.html', s);
console.log('done');
