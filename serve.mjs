import http from 'node:http';
import fs from 'node:fs';
const ALLOW = new Set(['eporner.com','www.eporner.com','thisvid.com','www.thisvid.com',
'porntrex.com','www.porntrex.com','pornone.com','pornhits.com','anysex.com',
'www.porn300.com','www.tnaflix.com','www.empflix.com','www.drtuber.com',
'www.youjizz.com','www.pornhat.com','porn7.net','netflav.com','kissjav.com',
'www.nudevista.com','porndex.com','sunporno.com','nuvid.com',
'www.sapphicerotica.com','rexxx.com','txxx.com','boobpedia.com','motherless.com',
'hqporner.com','sxyprn.com','missav.ws','supjav.com','spankbang.com','porndoe.com']);
const UA='Mozilla/5.0 (Linux; Android 14; Pixel 9 Pro XL) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36';
const H={'User-Agent':UA,Accept:'text/html,application/json','Accept-Language':'en-US,en;q=0.9'};
http.createServer(async (req,res)=>{
  const u=new URL(req.url,'http://x');
  if(u.pathname==='/'){
    res.writeHead(200,{'content-type':'text/html;charset=utf-8','cache-control':'no-store'});
    return res.end(fs.readFileSync('app.html'));
  }
  if(u.pathname==='/p'||u.pathname==='/q'){
    let t; try{ t=new URL(u.searchParams.get('u')); }catch{ res.writeHead(400); return res.end('bad'); }
    const base = u.pathname==='/q' ? 'http://127.0.0.1:8788/?u='+encodeURIComponent(t.href)
                                   : (ALLOW.has(t.hostname) ? t.href : null);
    if(!base){ res.writeHead(403); return res.end('no '+t.hostname); }
    try{
      const r=await fetch(base,{signal:AbortSignal.timeout(9000),headers:H});
      res.writeHead(r.status,{'content-type':r.headers.get('content-type')||'text/plain',
        'access-control-allow-origin':'*'});
      res.end(Buffer.from(await r.arrayBuffer()));
    }catch(e){ res.writeHead(502); res.end(String(e)); }
    return;
  }
