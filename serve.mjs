import http from 'node:http';
import fs from 'node:fs';
const ALLOW = new Set(['eporner.com','www.eporner.com','thisvid.com','www.thisvid.com',
'porntrex.com','www.porntrex.com','pornone.com','pornhits.com','anysex.com',
'www.porn300.com','www.tnaflix.com','www.empflix.com','www.drtuber.com',
'www.youjizz.com','www.pornhat.com','porn7.net','netflav.com','kissjav.com',
'www.nudevista.com','porndex.com','sunporno.com','nuvid.com',
'www.sapphicerotica.com','rexxx.com','txxx.com']);
const UA='Mozilla/5.0 (Linux; Android 14; Pixel 9 Pro XL) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36';
http.createServer(async (req,res)=>{
  const u=new URL(req.url,'http://x');
  if(u.pathname==='/'){
    res.writeHead(200,{'content-type':'text/html;charset=utf-8'});
    return res.end(fs.readFileSync('app.html'));
  }
  if(u.pathname==='/p'){
    const t=new URL(u.searchParams.get('u'));
    if(!ALLOW.has(t.hostname)){res.writeHead(403);return res.end('no')}
    try{
      const r=await fetch(t,{signal:AbortSignal.timeout(8000),headers:{'User-Agent':UA,Accept:'text/html,application/json',
        'Accept-Language':'en-US,en;q=0.9'}});
      res.writeHead(r.status,{'content-type':r.headers.get('content-type')||'text/plain',
        'access-control-allow-origin':'*'});
      res.end(Buffer.from(await r.arrayBuffer()));
    }catch(e){res.writeHead(502);res.end(String(e))}
    return;
  }
  if(u.pathname==='/q'){
    try{
      const r=await fetch('http://127.0.0.1:8788/?u='+encodeURIComponent(u.searchParams.get('u')));
      res.writeHead(r.status,{'content-type':r.headers.get('content-type')||'text/plain','access-control-allow-origin':'*'});
      res.end(Buffer.from(await r.arrayBuffer()));
    }catch(e){res.writeHead(502);res.end(String(e))}
    return;
  }
  if(u.pathname==='/m.webmanifest'){
    res.writeHead(200,{'content-type':'application/manifest+json'});
    return res.end(JSON.stringify({name:'tube',short_name:'tube',start_url:'/?v=9',
      display:'standalone',background_color:'#07070a',theme_color:'#07070a',
      icons:[{src:'/i.svg',sizes:'any',type:'image/svg+xml',purpose:'any'}]}));
  }
  if(u.pathname==='/i.svg'){
    res.writeHead(200,{'content-type':'image/svg+xml'});
    return res.end('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 192 192"><rect width="192" height="192" rx="42" fill="#07070a"/><circle cx="96" cy="96" r="34" fill="#ff4d3d"/><circle cx="96" cy="96" r="12" fill="#07070a"/></svg>');
  }
  res.writeHead(404);res.end('404');
}).listen(8787,'0.0.0.0',()=>console.log('http://localhost:8787'));
