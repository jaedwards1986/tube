import fs from 'node:fs';
const edits = [
  ['app.html', 'fetch(px(url),{headers:', 'fetch(px(url),{signal:AbortSignal.timeout(6000),headers:'],
  ['app.html', 'fetch(u,{headers:', 'fetch(u,{signal:AbortSignal.timeout(6000),headers:'],
  ['app.html', 'setTimeout(run,350)', 'setTimeout(run,500)'],
  ['serve.mjs', 'fetch(t,{headers:', 'fetch(t,{signal:AbortSignal.timeout(8000),headers:'],
];
for (const [f, a, b] of edits) {
  let s = fs.readFileSync(f, 'utf8');
  console.log(f, s.split(a).length - 1);
  fs.writeFileSync(f, s.split(a).join(b));
}
