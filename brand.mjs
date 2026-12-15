import fs from 'node:fs';
let s = fs.readFileSync('index.html','utf8');
const P = [
['</style></head>',
`</style>
<style>
:root{--bg:#08060a;--sf:#120f14;--ink:#f8f2ec;--dim:#8b8189;--ln:#241e28;--hot:#ff2e52;
 --serif:"Didot","Bodoni MT","Playfair Display",ui-serif,Georgia,serif}
body{background:var(--bg)}
body::after{content:"";position:fixed;inset:0;z-index:90;pointer-events:none;opacity:.05;
 background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)'/%3E%3C/svg%3E")}
header{background:linear-gradient(#08060afc,#08060af0);border-bottom:1px solid var(--ln)}
.search{background:#0e0b11;border-color:#2a2230;border-radius:4px}
.icon{border-radius:4px;border-color:#2a2230}
.strip b{border-radius:2px;font-size:11px;letter-spacing:.12em;text-transform:uppercase;
 padding:8px 11px;color:#8b8189;border-color:#241e28}
.strip b.on{background:var(--hot);border-color:var(--hot);color:#fff}
.card{border-radius:5px;background:#0e0b11}
.card .art{border-radius:5px}
.art img.on{animation:kb 17s cubic-bezier(.15,.6,.3,1) both}
@keyframes kb{from{transform:scale(1.13)}to{transform:scale(1)}}
.scrim{height:74%;background:linear-gradient(transparent,#0a070ccc 46%,#08060af7)}
.t{font:400 12px/1.34 var(--sans);letter-spacing:.02em}
.card.big .t{font:400 23px/1.1 var(--serif);letter-spacing:0}
.meta{letter-spacing:.2em;font-size:9px;color:#c2b6bd}
.save{border-radius:50%;border:1px solid #ffffff2e}
.save[aria-pressed=true]{background:var(--hot);border-color:var(--hot)}
.sect h2{font:400 19px/1 var(--serif)}
.sect span{color:var(--hot);letter-spacing:.22em}
nav{background:#060508f2}
nav button{letter-spacing:.16em;font-size:8.5px;color:#6d636c}
nav button.on{color:var(--ink)}
nav button.on em{color:var(--hot)}
#toast{background:var(--hot);color:#fff;border-radius:2px;letter-spacing:.14em;
 text-transform:uppercase;font-size:10px}
.empty h2{font:400 33px/1.06 var(--serif);letter-spacing:-.01em}
.empty .tg b{border-radius:2px;letter-spacing:.1em;text-transform:uppercase;font-size:10.5px}
.vert{border-radius:4px}
.rel b{border-radius:2px;letter-spacing:.1em;text-transform:uppercase;font-size:10.5px}
.mark{font:400 15px/1 var(--serif);letter-spacing:.26em;text-transform:uppercase;flex:1}
.mark b{color:var(--hot);font-weight:400}
</style></head>`],
['<title>tube</title>','<title>PleasureDen</title>'],
['<div class=mark>tu<b>b</b>e</div>','<div class=mark>Pleasure<b>Den</b></div>'],
['placeholder="Search everything"','placeholder="What do you want tonight"'],
['<em>◉</em>Feed','<em>◉</em>Tonight'],
['<em>★</em>Stars','<em>★</em>Girls'],
['<em>♥</em>Saved','<em>♥</em>Yours'],
["const HEADS=['What are you in the mood for?','Say a word.','Go on, then.','Nothing to be shy about.','Pick a lane.','Any day now.'];",
 "const HEADS=['What do you want tonight?','Say a word.','Go on.','Nobody is watching.','Pick your poison.','Do not be shy.'];"],
["const SUBS=['Twenty-eight sites. One box.','Your history stays on this phone.','Nobody is watching.','Filters exist. So does restraint.'];",
 "const SUBS=['Twenty-eight sites. One box.','Yours. Nobody else\\u2019s.','No account. Nothing in the cloud.','Deeper than Google goes.'];"],
["const KEPT=['Noted.','For the archive.','Filed.','Mine.','Kept.'];",
 "const KEPT=['Mine.','Yours.','Kept.','For later.','Noted.'];"],
];
for (const [a,b] of P){ const c=s.split(a).length-1; console.log(c, a.slice(0,30)); s=s.split(a).join(b) }
fs.writeFileSync('index.html', s);
let c = fs.readFileSync('capacitor.config.json','utf8');
c = c.replace('"appName":"tube"','"appName":"PleasureDen"').replace('com.you.tube','com.you.pleasureden');
fs.writeFileSync('capacitor.config.json', c);
let m = fs.readFileSync('m.webmanifest','utf8');
m = m.replace('"name":"tube"','"name":"PleasureDen"').replace('"short_name":"tube"','"short_name":"Den"');
fs.writeFileSync('m.webmanifest', m);
fs.writeFileSync('i.svg','<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 192 192"><rect width="192" height="192" rx="30" fill="#08060a"/><circle cx="96" cy="96" r="38" fill="#ff2e52"/><circle cx="96" cy="96" r="13" fill="#08060a"/></svg>');
