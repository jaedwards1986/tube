#!/data/data/com.termux/files/usr/bin/sh
UA='Mozilla/5.0 (Linux; Android 14; Pixel 9 Pro XL) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36'
B="$HOME/tube/pb.html"; W="${1:-milf}"
probe() {
  id=${1%%|*}; kind=${1#*|}; kind=${kind%%|*}; url=${1##*|}
  code=$(curl -sL --max-time 15 --compressed -A "$UA" \
    -H 'Accept: text/html,application/xhtml+xml' -H 'Accept-Language: en-US,en;q=0.9' \
    -o "$B" -w '%{http_code}' "$url" 2>/dev/null)
  if [ "$kind" = json ]; then n=$(grep -o '"id"' "$B" 2>/dev/null | wc -l)
  else n=$(grep -o '<img' "$B" 2>/dev/null | wc -l); fi
  s=OK; case "$code" in 000) s=CONN ;; 403) s=CF403 ;; 404|410) s=BADPATH ;; esac
  [ "$s" = OK ] && [ "$n" -lt 6 ] && s=NOHITS
  printf '%-14s %-8s code=%-4s hits=%s\n' "$id" "$s" "$code" "$n"
}
cat <<LIST | while read -r l; do [ -n "$l" ] && probe "$l"; done
eporner|json|https://www.eporner.com/api/v2/video/search/?query=$W&per_page=5&format=json
motherless|html|https://motherless.com/search?q=$W&type=0
hqporner|html|https://hqporner.com/?q=$W
heavy-r|html|https://www.heavy-r.com/search/?q=$W&submit=Search
sunporno|html|https://sunporno.com/search/$W/
nuvid|html|https://nuvid.com/search/$W/
lesbea|html|https://lesbea.com/search/$W
sapphicerotica|html|https://www.sapphicerotica.com/
rexxx|html|https://rexxx.com/?q=$W
ixxx|html|https://www.ixxx.com/search/$W/
alohatube|html|https://www.alohatube.com/search?q=$W
beeg|html|https://beeg.com/?q=$W
txxx|html|https://txxx.com/search/$W/
girlsway|html|https://www.girlsway.com/porn-videos?q=$W
LIST
