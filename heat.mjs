import fs from 'node:fs';
let s = fs.readFileSync('app.html','utf8');
const P = [
['--bg:#0a0a0b;--sf:#141416;--ink:#f5f3f0;--dim:#7e7e87;--ln:#1c1c20;--hot:#e0574a;',
 '--bg:#07070a;--sf:#131317;--ink:#faf7f4;--dim:#84848d;--ln:#1b1b21;--hot:#ff4d3d;'],
['.card.hero .art{aspect-ratio:5/4;border-radius:15px}',
 '.card.hero .art{aspect-ratio:4/5;border-radius:16px}'],
['.art img{width:100%;height:100%;object-fit:cover;display:block;opacity:0;transition:opacity .4s}',
 `.art img{width:100%;height:100%;object-fit:cover;display:block;opacity:0;
 transform:scale(1.03);transition:opacity .5s,transform .9s cubic-bezier(.2,.7,.2,1)}
.art video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:1}
.dur{position:absolute;right:7px;bottom:7px;z-index:2;font:600 10.5px/1 var(--sans);
 letter-spacing:.04em;padding:4px 6px;border-radius:5px;background:#000000b3;color:#fff;font-style:normal}
.card.hero .dur,.card.wide .dur{display:none}`],
['.art img.on{opacity:1}','.art img.on{opacity:1;transform:none}'],
['font:400 21px/1.16 var(--serif);-webkit-line-clamp:3;text-shadow:0 2px 18px #000c}',
 'font:400 26px/1.1 var(--serif);-webkit-line-clamp:3;text-shadow:0 3px 24px #000e}'],
['    rows.push({source:id,',
 `    const pv=(a.querySelector('video,source')||{}).src||a.dataset.preview||img.dataset.preview||'';
    rows.push({source:id,`],
['embedUrl:null,thumb:abs(src,href),durationSec:dur,res:null,stars:[],tags:[]});',
 'embedUrl:null,thumb:abs(src,href),preview:pv,durationSec:dur,res:null,stars:[],tags:[]});'],
["  d.innerHTML='<div class=av>'+name.trim()[0].toUpperCase()+'</div><span></span>';",
`  d.innerHTML='<div class=av>'+name.trim()[0].toUpperCase()+'</div><span></span>';
  fetch('/q?u='+encodeURIComponent('https://boobpedia.com/boobs/'+name.trim().replace(/ /g,'_')))
    .then(r=>r.ok?r.text():'').then(h=>{
      const m=/<img[^>]+src="([^"]+\.(?:jpg|jpeg|png|webp)[^"]*)"/i.exec(h);
      if(!m||/logo|icon|star\\.gif/i.test(m[1])) return;
      const u=m[1].startsWith('http')?m[1]:'https://boobpedia.com'+m[1];
      const av=d.querySelector('.av');
      av.style.background='url('+u+') center/cover'; av.textContent='';
    }).catch(()=>{});`],
["  el.innerHTML='<div class=art><img loading=lazy></div><h3 class=t></h3>'+",
 "  el.innerHTML='<div class=art><img loading=lazy><i class=dur></i></div><h3 class=t></h3>'+"],
["  el.querySelector('.t').textContent=r.title;",
`  el.querySelector('.t').textContent=r.title;
  if(r.durationSec) el.querySelector('.dur').textContent=Math.round(r.durationSec/60)+' min';`],
["  el.onclick=()=>play(r.embedUrl||r.url);",
`  let held=false, ht;
  el.addEventListener('pointerdown',()=>{
    if(!r.preview) return;
    ht=setTimeout(()=>{
      held=true; navigator.vibrate&&navigator.vibrate(8);
      const v=document.createElement('video');
      v.src=r.preview; v.muted=true; v.loop=true; v.playsInline=true; v.autoplay=true;
      el.querySelector('.art').append(v); v.play().catch(()=>{});
    },260)});
  const stop=()=>{clearTimeout(ht); const v=el.querySelector('video');
    if(v) v.remove()};
  el.addEventListener('pointerup',stop);
  el.addEventListener('pointercancel',stop);
  el.addEventListener('pointerleave',stop);
  el.onclick=()=>{ if(held){held=false;stop();return} play(r.embedUrl||r.url) };`],
];
for (const [a,b] of P) {
  const n = s.split(a).length - 1;
  console.log(n, a.slice(0,34));
  s = s.split(a).join(b);
}
fs.writeFileSync('app.html', s);
