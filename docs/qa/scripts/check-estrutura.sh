#!/usr/bin/env bash
#
# Checagens estaticas de estrutura e repeticao (sem Node/Python; so bash + perl + grep).
# Uso: bash docs/qa/scripts/check-estrutura.sh        (rode na raiz do site)
# Saida: OK / FALHA / AVISO por item. Codigo de saida 1 se houver FALHA.
#
cd "$(dirname "${BASH_SOURCE[0]}")/../../.." || exit 2
fail=0
ok()   { echo "OK     $*"; }
warn() { echo "AVISO  $*"; }
bad()  { echo "FALHA  $*"; fail=1; }

pages=(*.html)

# Bloco canonico normalizado (ignora so a marca da pagina ativa)
block() {  # block <arquivo> <regex-inicio> <regex-fim>
  awk "/$2/,/$3/" "$1" | sed -E 's/ aria-current="page"//; s/ class="active"//; s/class="([^"]*) active"/class="\1"/'
}
parity() { # parity <nome> <ini> <fim>
  local ref="" base=""
  for f in "${pages[@]}"; do
    local h; h=$(block "$f" "$2" "$3" | md5sum | cut -c1-8)
    [[ -z "$base" ]] && { base="$h"; ref="$f"; continue; }
    [[ "$h" != "$base" ]] && bad "$1 diverge: $f difere de $ref"
  done
  [[ $fail -eq 0 ]] && ok "$1 identico em ${#pages[@]} paginas"
}
f0=$fail
parity "header"   '<header class="site-header">' '<\/header>'
parity "footer"   '<footer class="site-footer">' '<\/footer>'
parity "whatsapp" '<a class="whatsapp-float"'    '<\/a>'

# Parciais (partials/) sincronizados nas paginas: FALHA se alguma pagina diverge
if ./sync-partials.sh --check >/dev/null 2>&1; then ok "sync-partials --check: paginas iguais a partials/"; else bad "sync-partials --check divergiu (rode ./sync-partials.sh e confira o diff)"; fi

# Versao dos assets (?v=hash) coerente com o conteudo
hash8() { md5sum "$1" | cut -c1-8; }
for a in assets/css/style.css assets/js/i18n.js assets/js/main.js; do
  h=$(hash8 "$a")
  bad_pages=$(grep -L "$a?v=$h" "${pages[@]}")
  if [[ -n "$bad_pages" ]]; then bad "$a: ?v= desatualizado em: $(echo $bad_pages) (rode ./stamp-assets.sh)"; else ok "$a ?v=$h em todas as paginas"; fi
done

# Dividas (aviso, nao bloqueia): inline style, scripts inline, !important, literais de cor
for f in "${pages[@]}"; do
  n=$(grep -o 'style="' "$f" | wc -l); [[ $n -gt 0 ]] && warn "$f: $n atributos style= inline"
  n=$(grep -c '<script>' "$f"); [[ $n -gt 0 ]] && warn "$f: $n <script> inline com logica (mover para assets/js)"
done
n=$(grep -c '!important' assets/css/style.css); warn "style.css: $n usos de !important"
n=$(grep -n -E '#[0-9a-fA-F]{3,8}\b' assets/css/style.css | grep -v -E '^\s*[0-9]+:\s*--' | wc -l)
warn "style.css: $n linhas com cor literal fora da declaracao de token (candidatas a var(--...))"
n=$(grep -c '^:root' assets/css/style.css); [[ $n -gt 2 ]] && bad "style.css tem $n blocos :root (maximo 2)"

# Requisicoes externas permitidas: fonts.googleapis.com, fonts.gstatic.com, images.unsplash.com, wa.me
ext=$(grep -ho -E '(src|href)="https?://[^"/]+' "${pages[@]}" | sed -E 's/.*:\/\///' | sort -u \
  | grep -v -E '^(fonts\.googleapis\.com|fonts\.gstatic\.com|images\.unsplash\.com|wa\.me|www\.justcodepeople\.com|www\.linkedin\.com|www\.instagram\.com|github\.com)$')
[[ -n "$ext" ]] && warn "dominios externos fora da lista conhecida: $(echo $ext)" || ok "dominios externos dentro da lista conhecida"

[[ $fail -eq 0 ]] && echo "RESULTADO: sem falhas" || echo "RESULTADO: HA FALHAS"
exit $fail
