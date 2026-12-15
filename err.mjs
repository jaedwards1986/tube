import fs from 'node:fs';
let s = fs.readFileSync('app.html', 'utf8');
if (!s.includes('REJ ')) {
  s = s.replace('</body>', `<script>
addEventListener('error', e => { document.getElementById('out').innerHTML = '<p class=hint>ERR ' + e.message + '</p>'; });
addEventListener('unhandledrejection', e => { const r = e.reason; document.getElementById('out').innerHTML = '<p class=hint>REJ ' + ((r && r.message) || r) + '</p>'; });
</script></body>`);
  fs.writeFileSync('app.html', s);
}
console.log('patched', s.length);
