#!/data/data/com.termux/files/usr/bin/sh
termux-wake-lock
cd "$HOME/tube"
pgrep -f serve.mjs >/dev/null || nohup node serve.mjs >/dev/null 2>&1 &
pgrep -f cffi.py  >/dev/null || nohup python cffi.py >/dev/null 2>&1 &
sleep 2
am start -a android.intent.action.VIEW -d 'http://localhost:8787/?v=9' >/dev/null 2>&1
