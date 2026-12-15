#!/data/data/com.termux/files/usr/bin/sh
B="$HOME/tube/sw.html"
t() {
  id=$1; url=$2
  enc=$(python -c "import sys,urllib.parse;print(urllib.parse.quote(sys.argv[1],safe=''))" "$url")
  for r in p q; do
    code=$(curl -s --max-time 12 --compressed -o "$B" -w '%{http_code}' "http://127.0.0.1:8787/$r?u=$enc")
    n=$(grep -o '<img' "$B" 2>/dev/null | wc -l)
    if [ "$code" = 200 ] && [ "$n" -gt 8 ]; then printf '%-14s OK   %s  hits=%s\n' "$id" "$r" "$n"; return; fi
  done
  printf '%-14s FAIL %s\n' "$id" "$code"
}
cat <<LIST | while read -r l; do [ -n "$l" ] && t "${l%%|*}" "${l#*|}"; done
pornzog|https://pornzog.com/search/?q=milf
pornid|https://www.pornid.xxx/search/?q=milf
hdzog|https://hdzog.com/search/?q=milf
upornia|https://upornia.com/search/?q=milf
hclips|https://hclips.com/search/?q=milf
vxxx|https://vxxx.com/search/?q=milf
sexvid|https://sexvid.xxx/search/?q=milf
alohatube|https://www.alohatube.com/search?q=milf
beeg|https://beeg.com/?q=milf
viptube|https://www.viptube.com/search/?q=milf
xxxbunker|https://xxxbunker.com/search?search=milf
heavy-r|https://www.heavy-r.com/search/?q=milf
tubegalore|https://www.tubegalore.com/search/?q=milf
ixxx|https://www.ixxx.com/search/milf/
hotmovs|https://hotmovs.com/search/?q=milf
porn00|https://www.porn00.com/search/?q=milf
pornfd|https://pornfd.com/search?q=milf
hdtube|https://hdtube.porn/search/?q=milf
tubev|https://tubev.sex/search/?q=milf
pornwhite|https://pornwhite.com/search/?q=milf
fullvideos|https://fullvideos.com/search/?q=milf
pornburst|https://pornburst.xxx/search/?q=milf
analdin|https://analdin.com/search/?q=milf
letsjerk|https://letsjerk.tv/search/?q=milf
porn4days|https://porn4days.com/search/?q=milf
pornmz|https://pornmz.com/search/?q=milf
vjav|https://vjav.com/search/milf/
javmix|https://javmix.tv/?s=milf
sextb|https://sextb.net/search?q=milf
javdude|https://javdude.com/search/milf/
javgg|https://javgg.net/?s=milf
xvideos|https://www.xvideos.com/?k=milf
xnxx|https://www.xnxx.com/search/milf
xhamster|https://xhamster.com/search/milf
spankbang|https://spankbang.com/s/milf/
pornhub|https://www.pornhub.com/video/search?search=milf
youporn|https://www.youporn.com/search/?query=milf
redtube|https://www.redtube.com/?search=milf
tube8|https://www.tube8.com/sextubes/search/?q=milf
sexdot|https://www.sex.com/search?q=milf
dino|https://dinotube.com/search/?q=milf
fuq|https://fuq.com/search/?q=milf
pornmd|https://www.pornmd.com/search?q=milf
rexxx2|https://rexxx.com/search/milf/
txxx2|https://txxx.com/search/milf/
sunporno2|https://sunporno.com/search/milf/
LIST
