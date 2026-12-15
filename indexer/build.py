import json, re, time, pathlib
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
stepmom latina bbw lesbian blonde brunette redhead petite tattooed stockings lingerie
shower massage office cheating stepsister wife mom masturbation toys facesitting
deepthroat doggy cowgirl fingering public""".split()
UA='Mozilla/5.0 (Linux; Android 14; Pixel 9 Pro XL) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36'
MIN=300
out=pathlib.Path('data'); out.mkdir(exist_ok=True)
img=pathlib.Path('img'); img.mkdir(exist_ok=True)
def dur(txt):
    m=re.search(r'(\d{1,2}):(\d{2})(?::(\d{2}))?', txt or '')
    if not m: return 0
    return int(m.group(3) or 0)*3600+int(m.group(1))*60+int(m.group(2))
def grab(site, tpl, term):
    url=tpl.replace('{q}', quote(term))
    try:
        r=rq.get(url, impersonate='chrome', timeout=20, headers={'Accept-Language':'en-US,en;q=0.9'})
        if r.status_code!=200: return []
    except Exception: return []
    soup=BeautifulSoup(r.text,'html.parser'); rows=[]
    host=re.match(r'https?://([^/]+)',url).group(1)
    for i in soup.find_all('img'):
        a=i.find_parent('a', href=True)
        if not a: continue
        h=a['href']
        if h.startswith('/'): h='https://'+host+h
        src=i.get('data-src') or i.get('data-original') or (i.get('srcset') or '').split(',').pop().strip().split(' ')[0] or i.get('src') or ''
        if not src or re.search(r'logo|sprite|avatar|icon|blank',src): continue
        if len([x for x in h.split('/') if x])<3: continue
        t=(i.get('alt') or a.get('title') or '').strip()
        if len(t)<4: continue
        d=dur(i.find_parent('div').get_text(' ') if i.find_parent('div') else '')
        if d and d<MIN: continue
        v=a.find('video') or a.find('source')
        rows.append({'source':site,'sourceId':h.rstrip('/').split('/')[-1],'title':t,'url':h,
                     'thumb':src,'preview':(v.get('src') if v else ''),'durationSec':d})
        if len(rows)>=10: break
    return rows
def save_img(url, dest):
    try:
        r=rq.get(url, impersonate='chrome', timeout=20, headers={'Referer':url.split('/thumbs')[0]+'/'})
        if r.status_code==200 and len(r.content)>3000:
            dest.write_bytes(r.content); return True
    except Exception: pass
    return False
for term in TERMS:
    slug=re.sub(r'[^a-z0-9]+','-',term.lower()).strip('-')
    for old in img.glob(slug+'-*.jpg'): old.unlink()
    seen=set(); rows=[]
    for site,tpl in SITES.items():
        for r in grab(site,tpl,term):
            if r['url'] in seen: continue
            seen.add(r['url']); rows.append(r)
        time.sleep(0.3)
    rows=rows[:10]
    for n,r in enumerate(rows):
        d=img/(f'{slug}-{n}.jpg')
        if save_img(r['thumb'], d): r['thumb']='img/'+d.name
    (out/(slug+'.json')).write_text(json.dumps({'t':int(time.time()),'term':term,'rows':rows}))
    print(term, len(rows), flush=True)
(out/'terms.json').write_text(json.dumps(TERMS))
