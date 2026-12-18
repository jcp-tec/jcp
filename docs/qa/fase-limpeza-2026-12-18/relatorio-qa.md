# Relatório de QA — 2026-12-18 (fase-limpeza)

VEREDITO: APROVADO COM RESSALVAS
FERRAMENTAL: nível 2 (Chrome headless via file://, --dump-dom, cmp/diff/perl/grep). Sem Node/Python/Playwright: sem axe, sem teclado/JS-off, sem matriz de breakpoints fina.
AMBIENTE: Windows 11, Git Bash, Chrome headless (file://, reduced-motion, virtual-time-budget 4000).
VIEWPORTS: 375, 768, 1280 (altura 4000)   IDIOMAS: EN, PT-BR, DE   PÁGINAS: 8

## Resumo
21 de 24 screenshots idênticos byte a byte ao baseline (incl. solutions SVG, team, contact/honeypot, about). Texto renderizado idêntico em 24 combinações página x idioma (about PT/DE inclusive). Accordion abre por hash. Sem erros JS. Dívida: style= 38→0, scripts inline com lógica 2→0, :root 2→1. Ressalva: 4 PNGs com diferença de bytes (3 esperadas por animação + index-1280, inspecionado: visualmente idêntico).

## Falhas
| # | Sev. | Página | Viewport | Idioma | Descrição | Evidência |
|---|---|---|---|---|---|---|
| 1 | Baixa | index | 1280 | EN | PNG difere ~440 bytes do baseline (determinístico: 2 repetições iguais entre si, baseline a==b). Inspeção visual lado a lado sem diferença perceptível (Our Advantage, títulos iguais). Provável diferença subpixel de antialiasing em texto. Não comprovado pixel a pixel (sem ferramenta de diff). | screenshots/atual/index-1280.png, screenshots/rep/ |

## Regressões nas páginas existentes
Nenhuma detectada. 
- A (visual): igual por cmp: about, contact, privacy, privacy-social-posting-tool, solutions, team (3 larguras) e index-375/768. Diferentes: index-1280 (ver falha 1), portfolio-375, portfolio-768 (marquee/animação, não determinísticos no baseline; mesma classe). portfolio-375/768 NÃO foram inspecionados visualmente por mim: ficam em "Não verificado".
- B (i18n): 8 páginas x pt-BR/de/en-US, texto visível + lang + title + meta description idênticos ao dom-base (0 linhas de diff nas 24 comparações; script scripts/texto.pl). Confirmado que o PT/DE é traduzido de fato (about: "Sobre Nós", "Über uns"), logo o merge do i18n.js rodando em todas as páginas não quebrou nada.
- C (accordion): privacy.html sem hash: `<details id="internal-tools">` sem open; com #internal-tools: `open=""`. Único grupo existente (1 details). Hash de seção fora do accordion não quebra (closest null).
- D (console): 8 páginas com --enable-logging: nenhum erro/aviso de console JS; só ruído do Chrome (registry HKLM). Recursos externos não geraram erro no log.

## Código limpo
check-estrutura.sh: RESULTADO sem falhas (saída em check-estrutura.txt). header/footer/whatsapp idênticos nas 8; `sync-partials.sh --check` ok; ?v= de style.css f604b70c, i18n.js 49f10d1a, main.js d493c8ce em todas. `stamp-assets.sh` rodado: idempotente (git status inalterado, 30 entradas antes/depois; os hashes não mudaram).
| Métrica | Antes | Depois |
|---|---|---|
| style= inline | 38 (solutions 33, team 3, index 1, contact 1) | 0 |
| script inline com lógica | 2 (about, privacy) | 0 (restam 5 ld+json, dados, não lógica) |
| :root | 2 | 1 |
| cor literal fora de token | ~60 | 51 linhas (AVISO do check; 12 convertidas) |
| !important | n/d | 8 (aviso; verificar se são os de reduced-motion/hover) |
Positivo: redução clara de dívida. Pendência: ~51 linhas com cor literal (candidatas a token). Um h1 por página (8/8).
deploy.sh exclui: .git, deploy.sh, stamp-assets.sh, sync-partials.sh, /partials, /README.md, /CLAUDE.md, /docs, /.claude (leitura; não executado; deploy.sh também chama ./sync-partials.sh antes). Nota: o `./sync-partials.sh --check` e stamp-assets.sh foram executados (locais, sem rede).
Observação: o aviso de domínios externos (crm.justcodepeople.com, mariacafareli.com.br, www.ohlandbotanica.com) são links de portfólio, não recursos carregados; sem novo domínio de recurso.

## Matriz de resultados (visual, cmp)
| Página \ Viewport | 375 | 768 | 1280 |
|---|---|---|---|
| index | ✅ | ✅ | ⚠ visual igual, bytes diferentes |
| solutions | ✅ | ✅ | ✅ |
| team | ✅ | ✅ | ✅ |
| about | ✅ | ✅ | ✅ |
| portfolio | ⚠ flaky | ⚠ flaky | ✅ |
| contact | ✅ | ✅ | ✅ |
| privacy | ✅ | ✅ | ✅ |
| privacy-social-posting-tool | ✅ | ✅ | ✅ |
(320, 414, 1024, 1440, 1920 e breakpoints ±1px: ⬜ não testados.)

## Não verificado
- portfolio-375/768 e index-1280: sem diff pixel a pixel (só inspeção visual do index-1280; portfolio não inspecionado).
- Larguras fora de 375/768/1280, breakpoints 360/480/560/720/960/1010, paisagem, zoom 200%, rolagem horizontal medida (scrollWidth) — sem Playwright.
- Idioma por troca no seletor/localStorage (usei --lang do navegador); volta para EN.
- Teclado (Enter/Espaço no accordion), JS desativado, foco, axe/contraste, leitor de tela.
- Performance/Lighthouse, console em pt/de, comportamento do hashchange (só carga inicial testada), servidor http (testado via file://, que pode diferir do HTTP para localStorage/caminhos).
- Pós-deploy; placeholders PREENCHER/AVALIAR (não rodei o grep do item I).

## Como repetir
bash docs/qa/fase-limpeza-2026-12-18/scripts/shots.sh <pasta-abs>; bash .../scripts/doms.sh <pasta>; perl .../scripts/texto.pl < dom.html; bash docs/qa/scripts/check-estrutura.sh; ./sync-partials.sh --check
(use caminhos absolutos como pasta de saída; relativos falham silenciosamente.)

## Adendo (item I)
Placeholders [PREENCHER]/[AVALIAR] existem em privacy.html e privacy-social-posting-tool.html (ex.: privacy.html:98, privacy-social-posting-tool.html:104,135): esperado antes da revisão jurídica, BLOQUEANTE PARA PUBLICAR essas duas páginas (independente desta limpeza).
