const ALLOW = new Set(['eporner.com','www.eporner.com','thisvid.com','www.thisvid.com',
'porntrex.com','www.porntrex.com','pornone.com','pornhits.com','anysex.com',
'www.porn300.com','www.tnaflix.com','www.empflix.com','www.drtuber.com',
'www.youjizz.com','www.pornhat.com','porn7.net','netflav.com','kissjav.com',
'www.nudevista.com','porndex.com','sunporno.com','nuvid.com',
'www.sapphicerotica.com','rexxx.com','txxx.com']);

const SITES = [
  ['thisvid','https://thisvid.com/search/?q={q}'],
  ['porntrex','https://www.porntrex.com/search/{q}/'],
  ['pornone','https://pornone.com/search/?q={q}'],
  ['pornhits','https://pornhits.com/search/?q={q}'],
  ['anysex','https://anysex.com/search/?q={q}'],
  ['porn300','https://www.porn300.com/search/?q={q}'],
  ['tnaflix','https://www.tnaflix.com/search.php?what={q}'],
  ['empflix','https://www.empflix.com/search.php?what={q}'],
  ['drtuber','https://www.drtuber.com/search/{q}'],
  ['youjizz','https://www.youjizz.com/search/{q}-1.html'],
  ['pornhat','https://www.pornhat.com/?q={q}'],
  ['porn7','https://porn7.net/search?q={q}'],
  ['netflav','https://netflav.com/search?q={q}'],
  ['kissjav','https://kissjav.com/search/{q}'],
  ['nudevista','https://www.nudevista.com/?q={q}'],
  ['porndex','https://porndex.com/?q={q}'],
  ['sunporno','https://sunporno.com/search/{q}/'],
  ['nuvid','https://nuvid.com/search/{q}/'],
  ['rexxx','https://rexxx.com/?q={q}'],
  ['txxx','https://txxx.com/search/?q={q}'],
  ['sapphicerotica','https://www.sapphicerotica.com/'],
];

const HTML = `<!doctype html><html><head><meta charset=utf-8>
<meta name=viewport content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name=theme-color content="#0c0c0d"><link rel=manifest href=/m.webmanifest><title>tube</title>
<style>
:root{--bg:#0c0c0d;--fg:#e8e8ea;--dim:#8a8a90;--line:#1e1e21}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
body{margin:0;background:var(--bg);color:var(--fg);font:15px/1.35 system-ui,sans-serif}
header{position:sticky;top:0;z-index:9;background:var(--bg);padding:14px 14px 10px;
 display:flex;flex-wrap:wrap;gap:8px;border-bottom:1px solid var(--line)}
header input{flex:1 1 100%;background:#151517;border:1px solid var(--line);color:var(--fg);
 padding:13px 14px;border-radius:10px;font-size:16px;outline:none}
.sd{font-size:11px;color:var(--dim)}.sd.down{opacity:.3;text-decoration:line-through}
main{padding:10px 14px 60px;display:grid;gap:14px;grid-template-columns:repeat(2,1fr)}
.hint{color:var(--dim);grid-column:1/-1}
.card{position:relative}
.art{aspect-ratio:16/9;background:#151517;border-radius:8px;overflow:hidden}
.art img{width:100%;height:100%;object-fit:cover;display:block}
.t{margin:6px 0 0;font-size:13px;font-weight:500;line-height:1.25;
 display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.meta{display:flex;gap:6px;font-size:11px;color:var(--dim);margin-top:3px}
.why{font-size:11px;color:#b9b9c0}
.save{position:absolute;top:6px;right:6px;width:28px;height:28px;border:0;border-radius:50%;
 background:#000000b0;color:#fff;font-size:14px}
.save[aria-pressed=true]{background:#c0392bcc}
</style></head><body>
<header><input id=q placeholder=Search autocomplete=off spellcheck=false></header>
<main id=out></main><script>
const px=u=>'/p?u='+encodeURIComponent(u);
const abs=(h,b)=>{try{return new URL(h,b).href}catch{return null}};

async function eporner(q){
  const u=new URL('https://www.eporner.com/api/v2/video/search/');
  u.searchParams.set('query',q);u.searchParams.set('per_page','30');
  u.searchParams.set('thumbsize','big');u.searchParams.set('format','json');
  const r=await fetch(u,{headers:{Accept:'application/json'}});
  if(!r.ok) throw new Error(r.status);
  const j=await r.json();
  return (j.videos||[]).map(v=>({source:'eporner',sourceId:v.id,title:v.title,url:v.url,
    embedUrl:'https://www.eporner.com/embed/'+v.id+'/',thumb:v.default_thumb?.src||null,
    durationSec:(+v.length_min||0)*60+(+v.length_sec||0),res:null,
    stars:(v.pornstars||[]).map(p=>p.pornstar_name).filter(Boolean)}));
}

async function scrape(site,q){
  const [id,tpl]=site;
  const url=tpl.replace('{q}',encodeURIComponent(q));
  const r=await fetch(px(url),{headers:{Accept:'text/html'}});
  if(!r.ok) throw new Error(r.status);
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

const DB='tube',ST=['favs','stars','health'];
const mk=(s,m,f)=>new Promise((res,rej)=>{const r=indexedDB.open(DB,1);
  r.onupgradeneeded=()=>{for(const x of ST)if(!r.result.objectStoreNames.contains(x))
    r.result.createObjectStore(x,{keyPath:'id'})};
  r.onsuccess=()=>{const t=r.result.transaction(s,m),o=t.objectStore(s),q=f(o);
    t.oncomplete=()=>res(q?.result);t.onerror=()=>rej(t.error)};r.onerror=()=>rej(r.error)});
const get=(s,i)=>mk(s,'readonly',o=>o.get(i));
const set=(s,i,v)=>mk(s,'readwrite',o=>o.put({id:i,...v}));
const del=(s,i)=>mk(s,'readwrite',o=>o.delete(i));
const all=s=>mk(s,'readonly',o=>o.getAll());

const out=document.getElementById('out'), box=document.getElementById('q');
let favStars=[];
const norm=r=>(r.title||'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim().slice(0,60);

async function run(){
  const term=box.value.trim();
  if(!term){out.innerHTML='<p class=hint>Type something.</p>';return}
  out.innerHTML='<p class=hint>Searching…</p>';
  const health=Object.fromEntries((await all('health')).map(x=>[x.id,x]));
  const live=SITES.filter(([id])=>(health[id]?.fails??0)<3);
  const saved=new Set((await all('favs')).map(f=>f.id));
  const rs=await Promise.allSettled([eporner(term),...live.map(s=>scrape(s,term))]);
  const raw=rs.flatMap(r=>r.status==='fulfilled'?r.value:[]);
  if(!raw.length){out.innerHTML='<p class=hint>Nothing. Check the dots.</p>';return}
  const seen=new Map();
  for(const r of raw){const k=norm(r);if(k&&!seen.has(k))seen.set(k,r)}
  const rows=[...seen.values()].map(r=>{
    let sc=Math.min(r.durationSec/60,25);
    if(r.durationSec>1200)sc+=40;
    if(r.stars.some(s=>favStars.includes(s)))sc+=15;
    sc-=((health[r.source]?.fails)??0)*12; sc+=Math.random()*4;
    return {...r,sc};
  }).sort((a,b)=>b.sc-a.sc);
  out.innerHTML='';
  for(const r of rows){
    const el=document.createElement('article');el.className='card';
    el.innerHTML='<div class=art><img loading=lazy></div><h3 class=t></h3>'+
      '<div class=meta><span class=dur></span><span class=src></span></div>'+
      '<button class=save></button>';
    if(r.thumb)el.querySelector('img').src=r.thumb;
    el.querySelector('.t').textContent=r.title;
    el.querySelector('.dur').textContent=r.durationSec?Math.round(r.durationSec/60)+' min':'';
    el.querySelector('.src').textContent=r.source;
    const id=r.source+':'+r.sourceId,b=el.querySelector('.save');
    b.setAttribute('aria-pressed',saved.has(id));b.textContent=saved.has(id)?'♥':'♡';
    b.onclick=e=>{e.stopPropagation();save(r)};
    el.onclick=()=>r.embedUrl?location.hash='#p='+encodeURIComponent(r.embedUrl)
      :window.open(r.url,'_blank');
    out.append(el);
  }
}
async function save(r){
  const id=r.source+':'+r.sourceId;
  if(await get('favs',id))await del('favs',id);else await set('favs',id,{...r,savedAt:Date.now()});
  run();
}
box.addEventListener('input',()=>{clearTimeout(box._t);box._t=setTimeout(run,350)});
(async()=>{
  favStars=(await all('stars')).map(s=>s.name);
  for(const [id] of SITES){
    const rec=(await get('health',id))||{id,fails:0,at:0};
    if(Date.now()-rec.at>864e5){
      const r=await fetch(px(SITES.find(s=>s[0]===id)[1].replace('{q}','milf'))).catch(()=>null);
      rec.fails=r&&r.ok?0:rec.fails+1; rec.at=Date.now(); await set('health',id,rec);
    }
    const d=document.createElement('span');
    d.className='sd'+(rec.fails>=3?' down':'');d.textContent=id;
    document.querySelector('header').append(d);
  }
})();
</script></body></html>`;

export default {
  async fetch(req){
    const u=new URL(req.url);
    if(u.pathname==='/') return new Response(HTML,{headers:{'content-type':'text/html;charset=utf-8'}});
    if(u.pathname==='/m.webmanifest') return new Response(JSON.stringify({name:'tube',
      short_name:'tube',start_url:'/',display:'standalone',background_color:'#0c0c0d',
      theme_color:'#0c0c0d'}),{headers:{'content-type':'application/manifest+json'}});
    if(u.pathname==='/p'){
      const t=new URL(u.searchParams.get('u')||'');
      if(!ALLOW.has(t.hostname)) return new Response('no '+t.hostname,{status:403});
      const r=await fetch(t,{headers:{'User-Agent':'Mozilla/5.0 (Linux; Android 14; Pixel 9 Pro XL) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36',
        Accept:'text/html,application/json','Accept-Language':'en-US,en;q=0.9'}});
      return new Response(r.body,{status:r.status,headers:{
        'content-type':r.headers.get('content-type')||'text/plain',
        'access-control-allow-origin':'*'}});
    }
    return new Response('404',{status:404});
  },
};
