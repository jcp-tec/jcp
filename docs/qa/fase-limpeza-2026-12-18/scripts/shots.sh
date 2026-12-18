#!/usr/bin/env bash
# uso: shots.sh <pasta-saida> [lang]
OUT=$1; LANGC=${2:-en-US}; mkdir -p "$OUT"
CH="/c/Program Files/Google/Chrome/Application/chrome.exe"
ROOT="C:/Users/ronal/OneDrive/Documentos/jcp"
for p in index solutions team about portfolio contact privacy privacy-social-posting-tool; do
 for w in 375 768 1280; do
  "$CH" --headless=new --disable-gpu --hide-scrollbars --force-prefers-reduced-motion --lang=$LANGC \
    --window-size=$w,4000 --virtual-time-budget=4000 --screenshot="$(cygpath -w "$OUT/$p-$w.png")" "file:///$ROOT/$p.html" >/dev/null 2>&1
 done
done
ls "$OUT" | wc -l
