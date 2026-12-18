# Relatório de QA visual — 2026-12-15

VEREDITO: APROVADO COM RESSALVAS (do ponto de vista técnico/visual; NÃO publicável enquanto houver [PREENCHER]/[AVALIAR GDPR] e sem revisão jurídica/DPO — regra permanente 6)
AMBIENTE: arquivos `file://` (sem servidor), Microsoft Edge headless (Chromium 158/159, Windows 11), harness em iframes com viewport exato (media queries seguem a largura do iframe). Sem node/python/Playwright.
VIEWPORTS TESTADOS: 320, 375, 768, 960, 961, 1280, 1920 (matriz completa, 3 idiomas); screenshots em 1280x720, 768x1024, 375x667.
PÁGINAS TESTADAS: privacy, privacy-social-posting-tool (bateria completa); index, solutions, team, about, contact, portfolio (cabeçalho/rodapé/regressão).

## Resumo
Nenhuma falha Bloqueante/Alta. Os 3 parágrafos novos (B2-B4) estão corretos em EN/PT/DE, sem texto caindo em EN, sem chaves duplicadas e sem erro de sintaxe no i18n.js. Rodapé idêntico nas 8 páginas e idêntico ao commit 4e78587 nas 6 existentes; cabeçalho inalterado e seletor de idioma funcional. Zero overflow horizontal, 1 h1 por página, zero erros de console. Ressalvas: placeholders restantes (bloqueantes para publicação, esperados) e itens não verificáveis neste ambiente (teclado real, pixel-diff contra baseline).

## Falhas
| # | Severidade | Página | Viewport | Descrição | Esperado × Obtido | Evidência |
|---|---|---|---|---|---|---|
| 1 | Baixa | 8 páginas (rodapé) | >=961 | Links do rodapé com 23px de altura (alvo de toque < 44px). Em <=960 têm 44px. Comportamento herdado do estilo existente. | >=44px em touch × 23px só em desktop (ponteiro) | `results-regress.json` (linkRect) |
| 2 | Informativa | privacy, tool | todos | B4 e demais marcadores `[PREENCHER]` aparecem em português também na versão EN/DE (o marcador é igual nos 3 idiomas, por desenho). Bloqueante para publicação até o preenchimento. | — | `shots/tool-dados-de-375x1500.png`, `tool-dados-en-768x1500.png` |

Não há falhas de layout, tradução, rodapé, cabeçalho ou accordion.

## Resultados por checagem
1. **Tradução (varredura de nós de texto e atributos x i18n.js, `analysis.txt`)**: tool 97 strings, privacy 168. Faltantes em PT e DE = apenas conteúdo não traduzível por natureza (JCP, Just Code People, e-mail, telefone, site, @instagram, emojis). `title` e `meta description` traduzidos nas 2 páginas (PT/DE). B2, B3, B4 presentes e corretos nos 3 idiomas (texto renderizado coletado de `#data-and-subjects p`):
   - EN B2/B3 conforme especificado; PT: "O aplicativo do Slack lê o nome, o usuário e o endereço de e-mail dos membros do workspace." / "…também tem permissão para ler o histórico de mensagens dos canais, públicos e privados, em que atua."; DE: "Die Slack-App liest den Namen, den Benutzernamen und die E-Mail-Adresse der Mitglieder des Workspace." / "…hat außerdem die Berechtigung, den Nachrichtenverlauf der öffentlichen und privaten Kanäle zu lesen, in denen sie aktiv ist."
   - B4 é o marcador `[PREENCHER: informar a finalidade e a base legal da leitura do histórico…]` idêntico nos 3 idiomas (aparece em `identity` por ser chave=valor; esperado).
   - Chaves antigas removidas: nenhum texto de privacy/tool caiu em EN em PT/DE (nenhuma string de conteúdo ausente além dos itens não traduzíveis acima).
2. **i18n.js**: `window.JCP_I18N` carregado, 0 erros de sintaxe (Edge), blocos meta@20 / pt@74 / de@471, 16/366/366 chaves, **0 chaves duplicadas** por bloco (PT e DE com a mesma contagem).
3. **Layout** (2 páginas x 3 idiomas x 7 larguras = 42 combinações): 0 rolagem horizontal (scrollWidth <= innerWidth), h1 = 1 em todas, `html lang` correto (en / pt-BR / de), 0 erros/avisos de console capturados. Único elemento fora da largura: `.hero-glow-2` (decorativo, absoluto, recortado pelo hero; sem efeito no scroll). Limitação: console só é capturado após o início do carregamento da página.
4. **Screenshots** (`docs/qa/fase-visual-2026-12-15/shots/`, 74 imagens): topo, seção de dados (B2-B4), rodapé, nos 3 idiomas em 1280/768/375, e regressão das 6 páginas. Conferência visual: os 3 parágrafos novos têm espaçamento vertical idêntico aos demais `<p>`, sem corte, quebra de linha normal (ex.: DE 375px quebra B3 em 4 linhas sem hifenização estranha), alinhados à esquerda no mesmo contêiner. Rodapé: 3 colunas em >=961, coluna única em <=960, "Legal & Privacy" / "Legal e Privacidade" / "Rechtliches & Datenschutz" com cadeado e link; copyright centralizado. Em PT/375 o copyright ocupa quase toda a largura (igual ao baseline, pré-existente).
5. **Rodapé/cabeçalho**: md5 do `<footer>` = `e93de188…` nas 8 páginas e igual ao do commit 4e78587 nas 6 existentes; cabeçalho md5 `9eb087e2…` nas 8 e igual ao commit 4e78587; 0 `data-lang-select`/`lang-options`/`select`/`.lang-switch` dentro do rodapé; exatamente 1 link `privacy.html` no rodapé de cada página (168 combinações, texto traduzido: Privacy Policy / Política de Privacidade / Datenschutzerklärung). Seletor do cabeçalho: 8 páginas x (1280, 375) — abre, lista en/pt/de, troca idioma (html lang, h4 do rodapé, localStorage) e volta a EN. Diff do commit 4e78587 nas 6 páginas existentes: apenas carimbos `?v=` (e comentários que os citam).
6. **Accordion** (privacy): recolhido por padrão; abre por clique (lista visível abaixo da linha) e fecha no 2º clique; `#internal-tools` abre o grupo; link `privacy-social-posting-tool.html` resolve; breadcrumb/voltar da ferramenta apontam para `privacy.html` / `privacy.html#internal-tools`. Foco: `summary` e links com outline sólido 3px azul (rgb 37,99,235); links do rodapé com anel UA duplo visível (`shots/focus-footerlink-en-1280x720.png`). Sem `tabindex` positivo; ordem de tab lógica (item anterior > summary > link da ferramenta > rodapé). Summary 58px (desktop)/84px (375) de altura; links 44px.
7. **`?v=`**: style.css `757194ff`, i18n.js `46d38059`, main.js `6062f836` nas 8 páginas = md5 atual (8 primeiros caracteres); `hero-motion.js?v=0653bbd8` em main.js também confere.
8. **Baseline** (`docs/qa/baseline`, Chromium/Linux, 2026-12-11): comparação visual 375 e 768 PT/DE e DOM atual. A única diferença no rodapé é a troca da coluna "Language / Idioma / Sprache" (radios) pela coluna "Legal & Privacy"; logo, contato e copyright iguais. Pixel-diff automático não foi feito (ver Não verificado).
9. **Placeholders** (ocorrências por arquivo; iguais nos 3 idiomas renderizados): privacy `[PREENCHER]` 34, `[AVALIAR GDPR]` 2 (linhas 159, 210); privacy-social-posting-tool `[PREENCHER]` 14, `[AVALIAR GDPR]` 1 (linha 139); as 6 páginas existentes: 0 e 0.

## Regressões nas páginas existentes
Nenhuma. Rodapé e cabeçalho idênticos ao commit 4e78587 (md5), sem overflow, 1 h1, seletor de idioma operante, sem erros de console. Diferença visual vs baseline restrita ao esperado (coluna de idioma do rodapé substituída por Legal & Privacy).

## Matriz de resultados
Cada célula cobre overflow, h1 único, lang correto, rodapé (3 colunas/1 coluna, link, sem seletor) e console.

| Página \ Idioma | 320 | 375 | 768 | 960 | 961 | 1280 | 1920 |
|---|---|---|---|---|---|---|---|
| privacy EN | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| privacy PT | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| privacy DE | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| tool EN | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| tool PT | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| tool DE | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| index / solutions / team / about / contact / portfolio (EN, PT, DE) | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |

Screenshots conferidos visualmente (topo / dados / rodapé): 1280, 768, 375 x EN/PT/DE nas 2 páginas: ✅ (rodapé das 6 existentes: EN em todos, PT/DE em index).

## Não verificado
- Teclado real (Tab, Enter, Espaço no `summary`): eventos sintéticos não acionam o comportamento nativo; verificado só `.focus()`, `:focus-visible`, ordem do DOM e ausência de tabindex positivo. Enter/Espaço em `<details>/<summary>` é nativo, mas não foi exercitado.
- Pixel-diff baseline x atual: baseline é Chromium/Linux; atual é Edge/Windows (renderização de fonte difere) e sem ferramenta de imagem; comparação foi visual + DOM.
- Bandeiras em emoji aparecem como letras (🇺🇸 → "US", 🇧🇷 → "BR", 🇩🇪 → "DE") no Edge/Windows: limitação conhecida, fora de escopo.
- Erros de console emitidos durante o parse inicial (antes do hook); requisições 4xx/5xx (file:// não tem status HTTP); links externos (sem rede); breakpoints 1010/720/560/480/380/360 e viewports 414/820/1024/1440/2560, paisagem e zoom 200% (fora do escopo pedido nesta fase; cobertos na fase 2026-12-15 anterior).
- Contraste AA e axe-core (fora do escopo desta fase).
- Captura do chevron do accordion aberto em `shots/focus-accordion-open-en-375x667.png` mostra o ícone em meio à transição (artefato de abrir por script e capturar no mesmo instante); a captura estável está em `docs/qa/fase-2026-12-15/shots/open-focus-en-375x667.png`.

## Como repetir
No Git Bash, a partir de `docs/qa/fase-visual-2026-12-15`:
```
bash scripts/run.sh                 # harness-textos: i18n, tradução, layout, accordion -> results.json
powershell -NoProfile -Command "$(cat scripts/summarize.txt | tail -n +2)" > analysis.txt
bash scripts/run-regress.sh         # rodapé/cabeçalho/idioma/foco nas 8 páginas -> results-regress.json
powershell -NoProfile -Command "$(cat scripts/summarize-regress.txt)" > analysis-regress.txt
bash scripts/shots.sh               # 45 capturas (topo, dados, rodapé) nas 2 páginas
bash scripts/shots-regress.sh       # capturas das 6 páginas existentes + foco
```
Artefatos: `docs/qa/fase-visual-2026-12-15/` (`analysis.txt`, `analysis-regress.txt`, `results*.json`, `shots/`, `scripts/`). Nenhum arquivo do site foi alterado; `stamp-assets.sh` não foi executado; nenhum servidor foi iniciado (processos msedge headless encerraram sozinhos).
