import fs from 'node:fs';
let s = fs.readFileSync('app.html', 'utf8');
const fn = `async function scrape(s,q){
  const id=s[0], tpl=s[1];
  const url=tpl.replace('{q}',encodeURIComponent(q));
  const r=await fetch(px(url),{signal:AbortSignal.timeout(6000),headers:{Accept:'text/html'}});
  if(!r.ok) throw new Error(id+' '+r.status);
  const doc=new DOMParser().parseFromString(await r.text(),'text/html');
  const out=[];
  for(const img of doc.querySelectorAll('img')){
    const a=img.closest('a[href]'); if(!a) continue;
    const href=abs(a.getAttribute('href'),'https://'+new URL(url).hostname);
    const src=img.getAttribute('src')||img.dataset.src||'';
    if(!href||/logo|sprite|avatar/i.test(src)) continue;
    if(href.split('/').filter(Boolean).length<3) continue;
    const title=(img.getAttribute('alt')||a.getAttribute('title')||'').trim();
    if(title.length<4) continue;
    out.push({source:id,sourceId:href.split('/').filter(Boolean).pop(),title,url:href,
      embedUrl:null,thumb:abs(src,href),durationSec:0,res:null,stars:[]});
    if(out.length>40) break;
  }
  return out;
}
`;
const before = s.length;
s = s.replace(/async function scrape\([\s\S]*?\n}\n/, fn);
if (s.length === before) console.log('NO MATCH - paste the grep');
fs.writeFileSync('app.html', s);
console.log('len', s.length);
