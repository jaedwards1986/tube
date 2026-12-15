import fs from 'node:fs';
let s = fs.readFileSync('serve.mjs','utf8');
if (!s.includes('m.webmanifest')) {
  s = s.replace("  res.writeHead(404);res.end('404');",
`  if(u.pathname==='/m.webmanifest'){
    res.writeHead(200,{'content-type':'application/manifest+json'});
    return res.end(JSON.stringify({name:'tube',short_name:'tube',start_url:'/?v=9',
      display:'standalone',background_color:'#07070a',theme_color:'#07070a',
      icons:[{src:'/i.svg',sizes:'any',type:'image/svg+xml',purpose:'any'}]}));
  }
  if(u.pathname==='/i.svg'){
    res.writeHead(200,{'content-type':'image/svg+xml'});
    return res.end('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 192 192"><rect width="192" height="192" rx="42" fill="#07070a"/><circle cx="96" cy="96" r="34" fill="#ff4d3d"/><circle cx="96" cy="96" r="12" fill="#07070a"/></svg>');
  }
  res.writeHead(404);res.end('404');`);
  fs.writeFileSync('serve.mjs', s);
}
s = fs.readFileSync('serve.mjs','utf8');
s = s.replace(".listen(8787,'127.0.0.1'", ".listen(8787,'0.0.0.0'");
fs.writeFileSync('serve.mjs', s);
let a = fs.readFileSync('app.html','utf8');
if (!a.includes('m.webmanifest')) {
  a = a.replace('<title>tube</title>', '<link rel=manifest href=/m.webmanifest><title>tube</title>');
  fs.writeFileSync('app.html', a);
}
console.log('ok');
