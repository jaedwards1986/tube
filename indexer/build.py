import json, re, time, pathlib, sys
from urllib.parse import quote
from curl_cffi import requests as rq
from bs4 import BeautifulSoup

SITES = {
 'thisvid':'https://thisvid.com/search/?q={q}','porntrex':'https://www.porntrex.com/search/{q}/',
 'pornone':'https://pornone.com/search/?q={q}','pornhits':'https://pornhits.com/search/?q={q}',
 'anysex':'https://anysex.com/search/?q={q}','porn300':'https://www.porn300.com/search/?q={q}',
 'tnaflix':'https://www.tnaflix.com/search.php?what={q}','empflix':'https://www.empflix.com/search.php?what={q}',
 'drtuber':'https://www.drtuber.com/search/{q}','youjizz':'https://www.youjizz.com/search/{q}-1.html',
 'pornhat':'https://www.pornhat.com/?q={q}','porn7':'https://porn7.net/search?q={q}',
 'netflav':'https://netflav.com/search?q={q}','kissjav':'https://kissjav.com/search/{q}',
 'nudevista':'https://www.nudevista.com/?q={q}','porndex':'https://porndex.com/?q={q}',
 'sunporno':'https://sunporno.com/search/{q}/','nuvid':'https://nuvid.com/search/{q}/',
 'rexxx':'https://rexxx.com/?q={q}','txxx':'https://txxx.com/search/?q={q}',
 'motherless':'https://motherless.com/search?q={q}&type=0','hqporner':'https://hqporner.com/?q={q}',
 'sxyprn':'https://sxyprn.com/blog/all/{q}.html','missav':'https://missav.ws/en/search/{q}',
 'supjav':'https://supjav.com/?s={q}','spankbang':'https://spankbang.com/s/{q}/',
 'porndoe':'https://porndoe.com/search?q={q}',
}
TERMS = """milf teen anal creampie squirt pov amateur big tits pawg solo orgy outdoor gym
stepmom latina bbw lesbian ebony blonde brunette redhead petite tattooed stockings
lingerie shower massage office cheating stepsister wife mom masturbation toys
facesitting deepthroat doggy cowgirl missionary fingering eating out public""".split()
UA='Mozilla/5.0 (Linux; Android 14; Pixel 9 Pro XL) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36'
MIN=300
out = pathlib.Path('data'); out.mkdir(exist_ok=True)

def dur(txt):
    m = re.search(r'(\d{1,2}):(\d{2})(?::(\d{2}))?', txt or '')
    if not m: return 0
    return int(m.group(3) or 0)*3600 + int(m.group(1))*60 + int(m.group(2))

def grab(site, tpl, term):
    url = tpl.replace('{q}', quote(term))
    try:
        r = rq.get(url, impersonate='chrome', timeout=20,
                   headers={'Accept-Language':'en-US,en;q=0.9'})
        if r.status_code != 200: return []
    except Exception:
        return []
    soup = BeautifulSoup(r.text, 'html.parser')
    rows, host = [], re.match(r'https?://([^/]+)', url).group(1)
    for img in soup.find_all('img'):
        a = img.find_parent('a', href=True)
        if not a: continue
        href = a['href']
        if href.startswith('/'): href = 'https://' + host + href
        src = img.get('src') or img.get('data-src') or ''
        if not src or re.search(r'logo|sprite|avatar|icon', src): continue
        if len([x for x in href.split('/') if x]) < 3: continue
        title = (img.get('alt') or a.get('title') or '').strip()
        if len(title) < 4: continue
        d = dur(img.find_parent('div').get_text(' ') if img.find_parent('div') else '')
        if d and d < MIN: continue
        pv = ''
        v = a.find('video') or a.find('source')
        if v: pv = v.get('src') or ''
        rows.append({'source':site,'sourceId':href.rstrip('/').split('/')[-1],'title':title,
                     'url':href,'thumb':src,'preview':pv,'durationSec':d})
        if len(rows) >= 25: break
    return rows

for term in TERMS:
    slug = re.sub(r'[^a-z0-9]+','-',term.lower()).strip('-')
    f = out / (slug + '.json')
    merged = {}
    if f.exists():
        try:
            for r in json.loads(f.read_text())['rows']: merged[r['url']] = r
        except Exception: pass
    got = 0
    for site, tpl in SITES.items():
        for r in grab(site, tpl, term):
            if r['url'] not in merged: merged[r['url']] = r; got += 1
        time.sleep(0.4)
    f.write_text(json.dumps({'t':int(time.time()),'term':term,'rows':list(merged.values())}))
    print(term, len(merged), '+%d' % got, flush=True)

(out / 'terms.json').write_text(json.dumps(TERMS))
