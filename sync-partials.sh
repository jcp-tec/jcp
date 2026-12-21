#!/usr/bin/env bash
#
# Sincroniza os blocos compartilhados (partials/*.html) para dentro das paginas .html da raiz.
#
#   ./sync-partials.sh           atualiza as paginas
#   ./sync-partials.sh --check   nao grava; falha se alguma pagina diverge dos parciais
#
# Como funciona: cada pagina continua sendo UM arquivo completo na raiz (e o que vai ao ar).
# Os trechos comuns ficam entre marcadores:
#
#     <!-- @partial header -->
#     ...conteudo copiado de partials/header.html (NAO edite aqui)...
#     <!-- @end header -->
#
# Para mudar header, footer, botao do WhatsApp ou o <head> comum: edite UMA vez em
# partials/<nome>.html e rode este script. Todo o resto da pagina e editado normalmente.
#
# Depois, rode ./stamp-assets.sh (versao ?v=hash). O deploy.sh faz os dois.
# Sem dependencias alem de bash e perl.
#
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"

CHECK=0; [[ "${1:-}" == "--check" ]] && CHECK=1
status=0

sync_page() {  # sync_page <pagina>  -> HTML sincronizado em stdout
  perl -e '
    use strict; use warnings;
    my ($page) = @ARGV;
    local $/; open my $fh, "<:raw", $page or die "$page: $!\n"; my $t = <$fh>; close $fh;
    my $crlf = ($t =~ /\r\n/) ? 1 : 0; $t =~ s/\r\n/\n/g;   # tolera CRLF (autocrlf no Windows)
    my $seen = 0;
    $t =~ s{(^[ \t]*<!-- \@partial ([a-z0-9-]+) -->\n).*?(^[ \t]*<!-- \@end \2 -->\n)}{
      my ($open, $name, $close) = ($1, $2, $3);
      my $p = "partials/$name.html";
      open my $ph, "<:raw", $p or die "parcial inexistente: $p (usado em $page)\n";
      my $c = <$ph>; close $ph; $c =~ s/\r\n/\n/g; $c .= "\n" unless $c =~ /\n\z/;
      $seen++; $open . $c . $close;
    }gmse;
    die "$page: nenhum marcador <!-- \@partial --> encontrado\n" unless $seen;
    $t =~ s/\n/\r\n/g if $crlf;   # preserva o fim de linha original da pagina
    print $t;
  ' "$1"
}

strip_v() { perl -pe 's/\?v=[0-9a-f]+//g'; }

for page in *.html; do
  if (( CHECK )); then
    if ! diff -q <(sync_page "$page" | tr -d '\r' | strip_v) <(tr -d '\r' < "$page" | strip_v) >/dev/null; then
      echo "DIVERGE: $page tem um bloco comum diferente de partials/ (edite partials/ e rode ./sync-partials.sh)"
      status=1
    fi
  else
    sync_page "$page" > "$page.tmp" && mv "$page.tmp" "$page"
  fi
done

if (( CHECK )); then
  (( status )) && exit 1
  echo "sync-partials --check: ok"
else
  echo "paginas sincronizadas com partials/"
fi
