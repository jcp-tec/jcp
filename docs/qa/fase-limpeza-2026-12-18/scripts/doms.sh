#!/usr/bin/env bash
OUT=$1; mkdir -p "$OUT"; CH="/c/Program Files/Google/Chrome/Application/chrome.exe"; ROOT="C:/Users/ronal/OneDrive/Documentos/jcp"
for l in pt-BR de en-US; do for p in index solutions team about portfolio contact privacy privacy-social-posting-tool; do
 "$CH" --headless=new --disable-gpu --lang=$l --virtual-time-budget=4000 --dump-dom "file:///$ROOT/$p.html" 2>/dev/null > "$OUT/$p.$l.html"; done; done; ls "$OUT" | wc -l
