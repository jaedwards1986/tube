import fs from 'node:fs';
let s = fs.readFileSync('serve.mjs','utf8');
if (!s.includes("'/q'")) {
  s = s.replace("  res.writeHead(404);res.end('404');",
`  if(u.pathname==='/q'){
    try{
      const r=await fetch('http://127.0.0.1:8788/?u='+encodeURIComponent(u.searchParams.get('u')));
      res.writeHead(r.status,{'content-type':r.headers.get('content-type')||'text/plain','access-control-allow-origin':'*'});
      res.end(Buffer.from(await r.arrayBuffer()));
    }catch(e){res.writeHead(502);res.end(String(e))}
    return;
  }
  res.writeHead(404);res.end('404');`);
  fs.writeFileSync('serve.mjs', s);
}
console.log('ok');
