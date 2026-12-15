# Baseline visual (antes das alterações de privacidade)

Capturado em 2026-12-11 a partir da árvore atual (nenhum arquivo do site alterado; `git status` só mostra `CLAUDE.md` e `docs/`). Navegador: Chromium 159.0.8154.6 (Playwright 1.65, headless), Linux.

## Conteúdo
- `<pagina>/<LxA>.png`: página inteira, EN, em 1280x720, 768x1024 e 375x667 (6 páginas: index, solutions, team, about, contact, portfolio = 18 imagens).
- `<pagina>/{pt,de}-header-<LxA>.png`: topo (viewport) em PT-BR e DE; `<pagina>/{pt,de}-footer-<LxA>.png`: elemento `<footer>` em PT/DE (nos 3 viewports). Total: 90 imagens.
- `findings.json`: erros de console, respostas HTTP >=400, requests falhos, links, métricas por página/idioma/viewport (scrollWidth x innerWidth, lang, title, font-family, nº de h1).
- Idioma forçado via `localStorage['jcp-lang']` (init script) e `reducedMotion: reduce`; a página é rolada até o fim antes do screenshot para disparar reveals.

## Achados pré-existentes (baseline)
- Erros/avisos de console: 0. Respostas HTTP >=400: 0. Requests falhos: 0.
- Links internos quebrados (arquivos e âncoras): 0 (115 links coletados em 1280 EN).
- Rolagem horizontal: nenhuma nas 54 combinações página x idioma x viewport.
- Todas as páginas com 1 `h1`; `html lang` muda para `pt-BR`/`de` conforme idioma; `font-family` computada do body: Inter, com fallbacks do sistema.
- Links externos (não verificados, sem rede garantida): wa.me, instagram.com/just.code.people, linkedin.com/company/just-code-people, www.justcodepeople.com, ohlandbotanica.com, mariacafareli.com.br, crm.justcodepeople.com.

## Limitações
- Só 3 viewports (pedido da fase baseline); a matriz completa (320, 414, 1024, 1440, 1920, breakpoints 1010/960/720/560/480/380/360 ±1) deve ser acrescentada em `VIEWPORTS` de `scripts/capture.js` e recapturada nos dois estados.
- Menu hambúrguer aberto e dropdown de idioma não foram capturados.
- Não há `sitemap.xml`, `canonical` nem `hreflang` hoje (ver docs/discovery/stack.md).
- Imagens/fonts remotas: nenhuma falha observada neste ambiente, mas não foi confirmado se há recursos externos.

## Como reproduzir
```bash
# 1) Playwright fora do repo (Chromium do cache ~/.cache/ms-playwright exige playwright@1.65)
mkdir -p /tmp/pw && cd /tmp/pw && npm init -y && npm i playwright@1.65
# (se faltar navegador: npx playwright install chromium)
# 2) Servir o site
cd /caminho/jcp && python3 -m http.server 8080 --bind 127.0.0.1 &
# 3) Capturar (baseline: usar checkout limpo/stash; depois: 'atual')
cd docs/qa/scripts && NODE_PATH=/tmp/pw/node_modules node capture.js baseline   # ou: atual
# 4) Parar o servidor
kill %1
```
Opções: `--pages index,about` e `--base http://127.0.0.1:8080`. A execução completa leva ~3 min. Páginas novas são detectadas automaticamente (todo `.html` na raiz); subpastas não são varridas, ajuste o script se as páginas de política ficarem em subpasta.
