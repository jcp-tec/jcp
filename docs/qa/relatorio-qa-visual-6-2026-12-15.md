# Relatório de QA visual 6 — 2026-12-15 (privacy.html enxuta: 9 seções; ferramenta: 6 seções)

VEREDITO: APROVADO COM RESSALVAS
AMBIENTE: Edge headless 159 (--allow-file-access-from-files), file://, Windows 11; sem node/python. Harnesses em `docs/qa/fase-visual-6-2026-12-15/scripts/` (reaproveitados da fase 5, adaptados).
VIEWPORTS: 320, 375, 768, 960, 961, 1280, 1920 (EN/PT/DE) nas 8 páginas (168 combinações) + prints.
Nenhum código do site alterado; stamp-assets.sh não executado.

## Resultado por item
1. **Traduções**: 0 strings de `<main>` sem tradução em PT/DE nas 2 páginas. Os únicos "missing" (16 por idioma/página) são do cabeçalho/rodapé não traduzíveis (emoji, e-mail, telefone, URL, @handle, "JCP"). 0 chave EN crua: os textos idênticos ao EN em PT/DE são só "CNPJ: ...", "E-mail: ..." (PT, mesma palavra), "Social Posting Tool" (nome próprio, DE) e os marcadores `[PREENCHER]/[AVALIAR GDPR]` (já em PT por convenção). title e meta description traduzidos em PT/DE nas 2 páginas. PASSOU.
2. **i18n.js**: carrega, 0 erro de sintaxe, 0 chaves duplicadas (meta 16 / pt 338 / de 338), 0 erro/aviso de console em 42 carregamentos. PASSOU.
3. **Layout**: 168 combinações (regress) e 42 (textos): 0 rolagem horizontal, h1 = 1 em todas, `lang` = en / pt-BR / de. Único elemento "fora" da largura: `.hero-glow-2` decorativo (aria-hidden, já existente, sem gerar scroll). PASSOU.
4. **Âncoras**: sumário com 9 itens, todos resolvem (privacy.html: 13 ids únicos; ferramenta: 9 ids únicos; 0 duplicados). Nenhum uso das âncoras antigas (#como-coletamos, #contato, #criancas-adolescentes, etc.) em html/js/css; links entre páginas usam só `privacy.html#internal-tools`. `#purpose-legal-basis` existe agora como h3 da ferramenta, sem links antigos apontando a ele. PASSOU.
5. **h3 com id** (privacy: transferencia-internacional, seguranca; ferramenta: purpose-legal-basis, updates): 18,72px / peso 700 / mt 0 / mb 9,36px / cor #020817 / Inter em 375, 768 e 1280. Coerente com a regra global `h1..h4 {font-weight:700; margin:0 0 .5em}` e menor que o h2 (25,6–35,2px), com aparência de subtítulo (o `.card h3` do site usa 18,4px). **Achado:** os 4 h3 não têm `scroll-margin-top` (0px; h2 e accordion têm 96px). Ao abrir por `#id` o título para em top=0 e fica **atrás do header sticky** (73px em ≤768, 75px em 1280): 4 ids x 3 viewports = 12/12 cobertos (print `shots/h3-privacy-transfer-en-1280.png`). Os 5 ids com scroll-margin ficam em top=96 (OK). Só reporte, conforme pedido.
6. **Prints** (abertos e vistos): `shots/privacy-full-en-1280.png`, `privacy-full-pt-375.png`, `privacy-full-de-768.png`, `tool-full-en-1280.png`, `tool-full-pt-375.png`, além de h3-* e accordion-aberto. Layout íntegro, sem corte/sobreposição, hero, sumário em caixa, accordion recolhido, rodapé azul e botão WhatsApp normais. (O print PT 375 de privacy, 13,8k px, fica pequeno ao visualizar inteiro; leitura de texto feita via DOM.)
7. **Cabeçalho/rodapé**: md5 do `<header>` = 9eb087e2 e do `<footer>` = e93de188 nas 8 páginas. 0 seletor de idioma no rodapé, 1 link Privacy no rodapé (texto traduzido nos 3 idiomas). Seletor do cabeçalho troca EN/PT/DE (html lang, h4 do rodapé, localStorage) em 1280 e 375 nas 8 páginas. Accordion `#internal-tools`: inicia fechado, abre/fecha por clique, abre por hash, único link (Social Posting Tool -> privacy-social-posting-tool.html) resolve; na ferramenta, breadcrumb e Voltar apontam para `privacy.html` / `privacy.html#internal-tools`. Foco visível (outline 3px azul no summary e no link), 0 tabindex positivo, summary 770x58 (1280) e 310x84 (375). Menu hambúrguer ≤961, nav completa em 1280. PASSOU.
8. **?v=**: style.css?v=757194ff (8 páginas), i18n.js?v=9c034b9a (9 ocorrências), main.js?v=6062f836 (16): todos iguais ao md5 atual dos arquivos de trabalho; hero-motion 0653bbd8 também bate. PASSOU, com a nota abaixo (#N1).
9. **Diff das 6 páginas existentes vs HEAD**: apenas linhas `?v=` (style.css, i18n.js, main.js) e 2 comentários que citam esses ?v= em portfolio.html. 0 outra diferença (também `--ignore-cr-at-eol`). PASSOU.
10. **Placeholders** (renderizados, iguais nos 3 idiomas): privacy.html **14 / 2** ([PREENCHER] / [AVALIAR GDPR]); ferramenta **8 / 1**; as outras 6 páginas 0 / 0 (index, about, solutions, team, portfolio, contact: 0 em 168 combinações). Conforme esperado. Fatos confirmados presentes em EN, PT e DE (lidos): CNPJ 67.097.293/0001-48, endereço completo, e-mail info@justcodepeople.com, razão social "JCP - JUST CODE PEOPLE LTDA", 10 direitos do art. 18 (10 itens), prazo de 15 dias (art. 19), incidentes art. 48 / ANPD, 6 finalidades com base legal (art. 7º V, IX x4, I), canal #redes-sociais, prefixo "REDE:", 3 aprovadores, token de acesso da Página do Facebook, n8n/Hostinger "a confirmar", fila/log, exclusão manual. Nada confirmado perdido.

## Falhas
| # | Sev. | Página | Viewport | Descrição | Esperado x Obtido | Evidência |
|---|---|---|---|---|---|---|
| F1 | Média | privacy.html (#transferencia-internacional, #seguranca) e ferramenta (#purpose-legal-basis, #updates) | 375, 768, 1280 (todos) | h3 com id sem `scroll-margin-top` | Título visível abaixo do header sticky (como h2 = 96px) x título em top=0, escondido atrás do header de 73/75px | `shots/h3-privacy-transfer-en-1280.png`, `results-hash.txt` |

Correção sugerida (ao frontend-senior): estender a regra de scroll-margin, p.ex. `.policy-section h3[id] { scroll-margin-top: 96px; }` (valor já usado no site).

## Observações (não bloqueantes)
- N1 (Baixa): os arquivos de trabalho estão em CRLF (core.autocrlf=true; blob no git é LF). Os ?v= atuais são md5 do CRLF (style 757194ff, i18n 9c034b9a, main 6062f836); o md5 do conteúdo LF seria style 7c9384b7, i18n e main diferentes (main LF fbae3042). Antes, HEAD usava hashes de LF (style 7c9384b7). Efeito: só o valor do cache-bust; se o deploy rodar stamp-assets.sh em checkout LF, os valores mudarão (isso exige re-stamp, e o deploy.sh já aborta nesse caso). Também: o ?v= de i18n.js em HEAD era e27aee79; o valor "antes 9c034b9a" citado na tarefa não corresponde ao HEAD (9c034b9a é o hash atual do arquivo editado).
- N2: "Legal name: JCP - JUST CODE PEOPLE LTDA" aparece preenchido em ambas as páginas, enquanto o CLAUDE.md ainda trata razão social como `[PREENCHER]`; origem do dado não verificada por mim.
- N3: os [PREENCHER] continuam bloqueantes para publicação (conteúdo/jurídico), não são falha de QA.
- Rodapé: links com altura mínima 23px (preexistente, igual ao baseline).

## Regressões nas páginas existentes
Nenhuma (diff só em ?v=; cabeçalho/rodapé idênticos; 0 overflow; h1 único).

## Matriz (EN/PT/DE agregados)
| Página \ Viewport | 320 | 375 | 768 | 960 | 961 | 1280 | 1920 |
|---|---|---|---|---|---|---|---|
| index, about, solutions, team, portfolio, contact | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| privacy | ✅ | ✅(F1 em âncora) | ✅(F1) | ✅ | ✅ | ✅(F1) | ✅ |
| privacy-social-posting-tool | ✅ | ✅(F1) | ✅(F1) | ✅ | ✅ | ✅(F1) | ✅ |

## Não verificado
- Comparação de pixels contra baseline das 6 páginas existentes: sem ferramenta de diff de imagem; usei diff de código (só ?v=) e métricas de layout/md5.
- Teste de teclado real (Tab/Enter/Espaço): feito de forma sintética (.focus(), click, ordem do DOM); `<details>` nativo.
- Prints de 320/960/961/1920 e do DE/PT da ferramenta em 768/1280 não foram feitos (apenas métricas); zoom 200%, contraste AA e axe-core não rodados nesta fase.
- Fontes/imagens externas (Google Fonts, Unsplash) por file:// sem rede garantida; fonte computada medida = Inter.
- Rolagem por hash testada com `location.hash` após o load (o iframe não rola com hash no src em file://).

## Como repetir
`bash docs/qa/fase-visual-6-2026-12-15/scripts/run.sh` (textos/i18n/layout/âncoras/h3); `run-regress.sh` (cabeçalho/rodapé/idioma/foco); `harness-hash.html` (via --dump-dom, ver comando no histórico: Edge headless + --allow-file-access-from-files); `shots-v6.sh` (prints). Resumos: `summarize6.txt` / `summarize-regress.txt` via `powershell -NoProfile -Command "<conteudo>"`.
