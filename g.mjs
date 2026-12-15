import fs from 'node:fs';
let s = fs.readFileSync('index.html','utf8');
const P = [
['.strip{display:flex;',
`#sug{display:none;background:#050507;border-bottom:1px solid var(--ln)}
#sug.on{display:block}
#sug div{padding:12px 16px;font-size:14px;color:#cfcfd6;border-bottom:1px solid #0d0d11}
#sug div span{color:var(--dim);font-size:10px;margin-left:8px;letter-spacing:.12em;text-transform:uppercase}
#sug div.hit{color:var(--hot)}
.vert{grid-column:1/-1;display:flex;align-items:center;gap:12px;padding:11px;background:var(--sf);
 border:1px solid var(--ln);border-radius:13px}
.vert .av{flex:0 0 46px;width:46px;height:46px;border-radius:50%;background:center/cover var(--sf);
 border:1px solid var(--ln);display:grid;place-items:center;font:400 18px/1 var(--serif);color:#6d6d78}
.vert b{display:block;font:400 16px/1.2 var(--serif)}
.vert em{font-style:normal;font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:var(--dim)}
.rel{grid-column:1/-1;display:flex;gap:7px;flex-wrap:wrap;padding:12px 2px 2px}
.rel b{font-weight:400;font-size:12px;padding:8px 13px;border-radius:99px;border:1px solid var(--ln);color:#a9a9b1}
.strip{display:flex;`],
['<div class=strip id=strip></div>','<div id=sug></div>\n<div class=strip id=strip></div>'],
['async function go(silent){',
`const SORTS=['rel','new','long'];
let SORT=localStorage.getItem('sort')||'rel';
function sc(r,i){
  let v=Math.random()*4;
  if(SORT==='long') v+=r.durationSec/60;
  else if(SORT==='new') v+=(1000-i)/10;
  else v+=(r.durationSec>1200?40:Math.min(r.durationSec/60,25));
  return v;
}
function cacheGet(k){try{const o=JSON.parse(localStorage.getItem('c:'+k)||'null');
  if(!o||Date.now()-o.t>9e5)return null; return o.rows}catch{return null}}
function cacheSet(k,rows){try{localStorage.setItem('c:'+k,JSON.stringify({t:Date.now(),rows:rows.slice(0,80)}))}catch{}}
function hist(t){let h=[];try{h=JSON.parse(localStorage.getItem('h')||'[]')}catch{}
  localStorage.setItem('h',JSON.stringify([t,...h.filter(x=>x!==t)].slice(0,14)))}
const SYM={milf:['mom','mature'],teen:['18','young'],anal:['assfuck'],creampie:['internal'],
 squirt:['squirting'],pov:['point of view'],stepmom:['step mom'],pawg:['big ass'],
 outdoor:['public'],solo:['masturbation'],orgy:['group'],gym:['workout']};
let pageN=1;
async function go(silent){`],
['  const term=box.value.trim(), mine=++run;\n  if(term.length<2) return;\n  seen.clear(); n=0; out.innerHTML=\'\';',
`  const term=box.value.trim(), mine=++run;
  if(term.length<2) return;
  hist(term); pageN=1;
  seen.clear(); n=0; out.innerHTML='';
  const hit=cacheGet(term);
  if(hit){ hit.forEach((r,i)=>{r.sc=sc(r,i);place(r,i)}); rel(term,hit); return }`],
['    rows.forEach((r,i)=>{r.sc=Math.random()*4+(r.durationSec>1200?40:Math.min(r.durationSec/60,25));place(r,i)});',
 '    rows.forEach((r,i)=>{r.sc=sc(r,i);place(r,i)});'],
['  if(!out.querySelector(\'.card\')) st.textContent=\'Nothing came back.\';\n  else st.remove();',
`  if(!out.querySelector('.card')) st.textContent='Nothing came back.';
  else { st.remove(); cacheSet(term, all); rel(term, all); }`],
['  const jobs=[eporner(term).then(handle), ...SITES.map(x=>scrape(x,term).then(handle))];',
 '  const all=[]; const jobs=[eporner(term).then(handle), ...SITES.map(x=>scrape(x,term).then(handle))];'],
['function save(r,b,fid){',
`function rel(term,rows){
  const t=[...new Set(rows.flatMap(r=>r.tags||[]))].filter(x=>x.toLowerCase()!==term.toLowerCase()).slice(0,8);
  for(const k of (SYM[term.toLowerCase()]||[])) if(!t.includes(k)) t.push(k);
  if(!t.length) return;
  const d=document.createElement('div'); d.className='rel';
  d.innerHTML='<b style="border:0;color:#5f5f68;padding-left:0">Related</b>';
  for(const x of t){const b=document.createElement('b');b.textContent=x;
    b.onclick=()=>{box.value=x;go()};d.append(b)}
  out.append(d);
}
function vert(term){
  const nm=term.replace(/"/g,'').trim();
  if(!/^[a-z]+ [a-z]+$/i.test(nm)) return;
  const d=document.createElement('div'); d.className='vert';
  d.innerHTML='<div class=av>'+nm[0].toUpperCase()+'</div><div><b></b><em>Performer</em></div>';
  d.querySelector('b').textContent=nm;
  const p=starSet.get(nm); if(p) d.querySelector('.av').style.backgroundImage='url('+p+')';
  else fetch('https://boobpedia.com/boobs/'+nm.replace(/ /g,'_')).then(r=>r.ok?r.text():'')
    .then(h=>{const m=/<img[^>]+src="([^"]+\.(?:jpg|jpeg|png|webp)[^"]*)"/i.exec(h);
      if(!m)return; starSet.set(nm,m[1].startsWith('http')?m[1]:'https://boobpedia.com'+m[1]);
      d.querySelector('.av').style.backgroundImage='url('+starSet.get(nm)+')'}).catch(()=>{});
  d.onclick=()=>{box.value='"'+nm+'"';go()};
  out.insertBefore(d, out.firstChild);
}
function save(r,b,fid){`],
['function place(r,i){',
`let perSrc={};
function place(r,i){`],
['  if(!k||seen.has(k)) return; seen.add(k);',
`  if(!k||seen.has(k)) return;
  perSrc[r.source]=(perSrc[r.source]||0)+1;
  if(perSrc[r.source]>11 && !r.big) return;
  seen.add(k);`],
['  seen.clear(); faces.clear(); n=0; out.innerHTML=\'\';','  seen.clear(); n=0; out.innerHTML=\'\';'],
['box.addEventListener(\'input\',()=>{clearTimeout(box._t);box._t=setTimeout(go,500)});',
`const sug=document.getElementById('sug');
box.addEventListener('input',()=>{
  clearTimeout(box._t);
  const v=box.value.trim().toLowerCase();
  if(v.length<1){sug.classList.remove('on');return}
  let h=[];try{h=JSON.parse(localStorage.getItem('h')||'[]')}catch{}
  const pool=[...new Set([...TAGS,...h,...[...starSet.keys()]])];
  const m=pool.filter(x=>x.toLowerCase().includes(v)&&x.toLowerCase()!==v).slice(0,7);
  if(!m.length){sug.classList.remove('on')}else{
    sug.innerHTML=''; 
    for(const x of m){const d=document.createElement('div');
      if(!TAGS.includes(x)) d.className='hit';
      d.textContent=x;
      d.onclick=()=>{sug.classList.remove('on');box.value=x;go()};
      sug.append(d)}
    sug.classList.add('on');
  }
  box._t=setTimeout(go,500);
});`],
['  out.innerHTML=\'\'; seen.clear(); n=0;\n  const t=pick(TAGS);','  out.innerHTML=\'\'; seen.clear(); n=0; perSrc={};\n  const t=pick(TAGS);'],
];
for (const [a,b] of P){ const c=s.split(a).length-1; console.log(c, a.slice(0,34)); s=s.split(a).join(b) }
s = s.replace("  const hit=cacheGet(term);", "  perSrc={}; const hit=cacheGet(term);");
fs.writeFileSync('index.html', s);
