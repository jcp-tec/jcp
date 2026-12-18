# Relatório de QA — Rodapé (seletor de idioma + link Privacy Policy) — 2026-12-15

VEREDITO: APROVADO COM RESSALVAS
AMBIENTE: file:// via iframes, Microsoft Edge headless (Chromium) no Windows 11; sem node/python. Rodapé testado com a árvore de trabalho atual (branch feat/privacypage, não commitada).
VIEWPORTS: 320, 375, 768, 960, 961, 1280, 1920 (largura; altura 800 nos testes de layout)
PÁGINAS: index, about, solutions, team, portfolio, contact, privacy, privacy-social-posting-tool
IDIOMAS: en, pt, de (jcp-lang no localStorage) — 8 páginas × 3 idiomas × 7 viewports = 168 casos + 8 páginas × 6 trocas de idioma.

## Resumo
O bloco `<footer>` é byte-idêntico nas 8 páginas (md5 `5fe17ce4...`). Comparado com o rodapé de antes da iniciativa de privacidade (commit 1c9f6a6), a única diferença é o novo `<li>` Privacy Policy. Seletor de idioma, rótulos traduzidos, sincronização com o cabeçalho, ausência de overflow e alvos de toque ≥44px passaram em todos os 168 casos. O cabeçalho é idêntico ao do HEAD. Ressalvas: premissa do commit-base e flags não renderizáveis neste ambiente (ver abaixo).

## Resultados por checagem
1. **Rodapé idêntico**: md5 do bloco `<footer>…</footer>` igual nas 8 páginas. PASSOU.
   - Atenção (premissa): o commit 4e78587 NÃO contém o rodapé original; foi justamente ele que trocou o seletor por uma coluna "Legal & Privacy" (`git show 4e78587:contact.html`). O rodapé original é o do commit 1c9f6a6 (anterior). `diff` de `git show 1c9f6a6:contact.html` × atual: única diferença = linha `<li>🔒 <a href="privacy.html">Privacy Policy</a></li>` adicionada (contact.html:153). Confirmado nas 6 páginas existentes: md5 do rodapé de 1c9f6a6 × atual, ignorando a linha privacy.html, é igual (f71a3f90). privacy.html e a página de ferramenta não existiam em 1c9f6a6, mas têm rodapé idêntico ao das demais. PASSOU contra 1c9f6a6.
2. **Bandeiras + rótulo**: em 168/168 casos os 3 labels contêm 🇺🇸 🇧🇷 🇩🇪 e h4 "Language / Idioma / Sprache" presente. Textos: EN "English / Portuguese (BR) / German"; PT "Inglês / Português (BR) / Alemão"; DE "Englisch / Portugiesisch (BR) / Deutsch". Radio correto marcado (exatamente 1) em 168/168. PASSOU.
3. **Sincronização**: por página, clique em radio pt→de→en: `html lang` (pt-BR/de/en), botão do cabeçalho (🇧🇷 PT / 🇩🇪 DE / 🇺🇸 EN), radios, localStorage e título mudam juntos; e menu do cabeçalho de→pt→en atualiza os radios. 8/8 páginas, 0 divergências (results.json, chave `sync`). PASSOU.
4. **Link Privacy Policy**: exatamente 1 `a[href="privacy.html"]` no rodapé em 168/168 casos, último `<li>` de "Contact Information" (e das traduções "Informações de Contato"/"Kontaktinformationen"). Rótulo: EN "Privacy Policy", PT "Política de Privacidade", DE "Datenschutzerklärung". href=privacy.html (arquivo existe na raiz). Obs.: clique/navegação real não foi executado (só href verificado). PASSOU.
5. **Layout**: 0 casos com rolagem horizontal (scrollWidth ≤ innerWidth) e 0 elementos do rodapé fora da largura. ≤960px: 1 coluna, labels 44px de altura, link Privacy 97–158×44px, li 44px, radios 20×20 (dentro de label de 44px). ≥961px: 3 colunas (ex. 1280: x=67/521/880), labels 23px (desktop, não é alvo móvel). Transição 960→961 correta (1 coluna → 3 colunas). PASSOU.
6. **Comparação visual** com `docs/qa/baseline/contact/{pt,de}-footer-{1280x720,375x667}.png`: única diferença visível = nova linha "🔒 Política de Privacidade / Datenschutzerklärung" no fim da lista de contato (altura do rodapé +~35px desktop). Colunas, cores, tipografia, rodapé inferior iguais. Evidências: `fase-rodape-2026-12-15/shots/`.
7. **Cabeçalho**: md5 do `<header>…</header>` idêntico nas 8 páginas e idêntico a `git show HEAD:<pagina>` (9eb087e2) e a 1c9f6a6 (páginas existentes). Sem regressão. PASSOU.

## Matriz (✅ passou: sem overflow, 1 link, rótulos e radios corretos, alvos ≥44 ≤960px)
| Página \ idioma / viewport | 320 | 375 | 768 | 960 | 961 | 1280 | 1920 |
|---|---|---|---|---|---|---|---|
| index (en/pt/de) | ✅✅✅ | ✅✅✅ | ✅✅✅ | ✅✅✅ | ✅✅✅ | ✅✅✅ | ✅✅✅ |
| about (en/pt/de) | ✅✅✅ | ✅✅✅ | ✅✅✅ | ✅✅✅ | ✅✅✅ | ✅✅✅ | ✅✅✅ |
| solutions | ✅✅✅ | ✅✅✅ | ✅✅✅ | ✅✅✅ | ✅✅✅ | ✅✅✅ | ✅✅✅ |
| team | ✅✅✅ | ✅✅✅ | ✅✅✅ | ✅✅✅ | ✅✅✅ | ✅✅✅ | ✅✅✅ |
| portfolio | ✅✅✅ | ✅✅✅ | ✅✅✅ | ✅✅✅ | ✅✅✅ | ✅✅✅ | ✅✅✅ |
| contact | ✅✅✅ | ✅✅✅ | ✅✅✅ | ✅✅✅ | ✅✅✅ | ✅✅✅ | ✅✅✅ |
| privacy | ✅✅✅ | ✅✅✅ | ✅✅✅ | ✅✅✅ | ✅✅✅ | ✅✅✅ | ✅✅✅ |
| privacy-social-posting-tool | ✅✅✅ | ✅✅✅ | ✅✅✅ | ✅✅✅ | ✅✅✅ | ✅✅✅ | ✅✅✅ |
Sincronização radio↔cabeçalho: ✅ nas 8 páginas.

## Falhas
| # | Severidade | Página | Viewport | Descrição | Evidência |
|---|---|---|---|---|---|
| 1 | Baixa (ressalva de processo, não defeito do site) | todas | — | Premissa da tarefa incorreta: 4e78587 já continha a coluna "Legal & Privacy" sem seletor; o rodapé original está em 1c9f6a6. Comparação feita contra 1c9f6a6. | `git show 4e78587:contact.html` linhas do footer; diff em `fase-rodape-2026-12-15/analysis.txt` e acima |
| 2 | Baixa | todas | — | Fora do escopo do rodapé, a árvore de trabalho tem outras alterações não commitadas: i18n.js (razão social "JCP - JUST CODE PEOPLE LTDA" substitui [PREENCHER], frase nova em privacy-social-posting-tool.html:68, remoção de um [PREENCHER]), `?v=` de style.css/i18n.js/main.js e hero-motion.js trocados em todas as páginas. Não afetam o rodapé; só sinalizo para o orquestrador conferir o escopo (regra 5) e o conteúdo jurídico (regra 6). | `git diff HEAD` |

Nenhuma falha Bloqueante/Alta.

## Regressões nas páginas existentes
Nenhuma no rodapé além do item esperado (Privacy Policy) e no cabeçalho (idêntico ao HEAD). Regressão de conteúdo do corpo das páginas não foi reexaminada nesta rodada.

## Não verificado
- **Renderização das bandeiras**: o Edge/Windows deste ambiente exibe 🇺🇸🇧🇷🇩🇪 como letras "US/BR/DE" (limitação de fonte; nos screenshots-baseline aparecem como bandeiras). O DOM contém os emojis corretos (verificado por texto), mas a aparência gráfica das bandeiras não pôde ser confirmada aqui; verificar em navegador com suporte (macOS/Android/Chrome OS).
- Comparação pixel a pixel automatizada: não feita (sem ferramenta de imagem); comparação visual manual em 1280/375 PT/DE, mais 320 e 961 apenas do estado atual. Baseline só existe em 1280x720, 375x667, 768x1024.
- Clique real no link Privacy Policy e navegação (apenas href/arquivo verificados); navegação por teclado nos radios e foco visível; Safari/Firefox; servidor HTTP (testado em file://).
- Rodapé 2560px não testado (não pedido).
- Em screenshots o cabeçalho sticky sobrepõe o topo da captura por causa do scrollIntoView (artefato do harness, não defeito).

## Como repetir
```
bash docs/qa/fase-rodape-2026-12-15/scripts/run.sh      # gera raw-dom.html e results.json
# results.js = "window.R=" + results.json ; abrir scripts/analyze.html no Edge --dump-dom (ver analysis.txt)
bash docs/qa/fase-rodape-2026-12-15/scripts/shots.sh     # screenshots em shots/
```
