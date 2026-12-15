import fs from 'node:fs';
let s = fs.readFileSync('app.html','utf8');
const P = [
['</style></head>', `.rail{grid-column:1/-1;display:flex;gap:8px;overflow-x:auto;padding:2px 0 6px}
.rail::-webkit-scrollbar{display:none}
.rail .card{flex:0 0 45%}
.rowhead{grid-column:1/-1;display:flex;align-items:baseline;gap:9px;padding:16px 4px 0}
.rowhead h2{margin:0;font:400 20px/1 var(--serif);flex:1}
.rowhead span{font-size:9px;letter-spacing:.18em;text-transform:uppercase;color:var(--hot)}
</style></head>`],
['async function eporner(q){','async function eporner(q,order){'],
["u.searchParams.set('thumbsize','big');u.searchParams.set('format','json');",
 "u.searchParams.set('thumbsize','big');u.searchParams.set('order',order||'top-weekly');u.searchParams.set('format','json');"],
["    const src=img.getAttribute('src')||img.dataset.src||'';",
 `    const src=img.dataset.src||img.dataset.original||img.dataset.lazy||
      (img.getAttribute('srcset')||'').split(',').pop().trim().split(' ')[0]||img.getAttribute('src')||'';`],
['function place(r,i){','function place(r,i,par){'],
['  const after=[...out.querySelectorAll(\'.card\')].find(c=>+c.dataset.sc<r.sc);\n  out.insertBefore(el, after||null);',
 '  const p=par||out;\n  const after=[...p.querySelectorAll(\'.card\')].find(c=>+c.dataset.sc<r.sc);\n  p.insertBefore(el, after||null);'],
];
for (const [a,b] of P){ const c=s.split(a).length-1; console.log(c, a.slice(0,30)); s=s.split(a).join(b) }
const feed = `async function feedView(){
  out.innerHTML=''; seen.clear(); n=0;
  const rows=[['Top this week','sex','top-weekly'],['Just added','hd','latest'],
    ['Milf','milf','top-monthly'],['Teen','teen','top-monthly'],
    ['Lesbian','lesbian','top-monthly'],['Amateur','amateur','top-monthly']];
  for(const [label,q,order] of rows){
    const h=document.createElement('div'); h.className='rowhead';
    h.innerHTML='<h2></h2><span>see all</span>';
    h.querySelector('h2').textContent=label;
    h.onclick=()=>{box.value=q;setView('search');go()};
    out.append(h);
    const rail=document.createElement('div'); rail.className='rail'; out.append(rail);
    eporner(q,order).then(list=>{
      list.slice(0,14).forEach((r,i)=>{r.sc=sc(r,i);place(r,i,rail)});
    }).catch(()=>{});
  }
}
`;
const before=s.length;
s = s.replace(/async function feedView\(\)\{[\s\S]*?\n\}\n/, feed);
console.log('feed', s.length-before);
fs.writeFileSync('app.html', s);
