# Relatório de QA visual (2) — 2026-12-15

VEREDITO: APROVADO COM RESSALVAS
AMBIENTE: file:// (sem servidor), Microsoft Edge headless 158/159 (Chromium), Windows 11. Sem node/python: harnesses HTML rodados via `--dump-dom`. Nenhum processo deixado ativo.
VIEWPORTS: 320, 375, 768, 960, 961, 1280, 1920 (layout/rodapé, 3 idiomas); screenshots em 1280x720, 768x1024, 375x667.
PÁGINAS: as 8 (index, solutions, team, about, contact, portfolio, privacy, privacy-social-posting-tool). Matriz completa (layout) nas 2 de privacidade; rodapé/cabeçalho nas 8.

## Resumo
Nenhuma falha Bloqueante ou Alta. Traduções PT/DE completas, frase nova do idioma correta nos 3 idiomas, rodapé idêntico nas 8 páginas e igual ao commit 4e78587, `?v=` conferem, sem overflow horizontal. Ressalvas: marcadores `[PREENCHER]` restantes (bloqueiam publicação, esperados), comparação de pixels contra baseline não foi possível (motor diferente), observações Baixas abaixo.

## Falhas
| # | Sev. | Página | Viewport | Descrição | Esperado × Obtido | Evidência |
|---|---|---|---|---|---|---|
| 1 | Baixa | privacy | todos (PT) | Marcador PT `[PREENCHER: base legal, art. 7º]` tem "º"; EN/DE usam "art. 7" | Texto idêntico entre idiomas × PT difere por 1 caractere (inofensivo, é marcador interno) | results-extra.json (art7) |
| 2 | Baixa (info) | todas | 375 (PT/DE) | Cabeçalho tem 91px em PT/DE e 73px em EN (320px: 117px em todos). HTML do cabeçalho e CSS idênticos ao commit 4e78587, logo é pré-existente | n/a | results-regress.json (hdRect) |
| 3 | Info | todas | todos | `.hero-glow-2` ultrapassa a largura do viewport (elemento decorativo); `scrollWidth <= innerWidth` em 100% das combinações, sem barra horizontal | n/a | results.json (layout) |

Limitação conhecida, fora de escopo: bandeiras em emoji aparecem como letras (ex.: "US EN", "BR PT") no Edge/Windows.

## Resultados por checagem
1. **Traduções**: nós de texto e atributos de `privacy.html` (169) e da ferramenta (97) contra `i18n.js`. As únicas cadeias sem chave são não traduzíveis (JCP, Just Code People, e-mail, telefone, site, @instagram, ícones). `<title>` e `meta description` traduzidos nas 2 páginas. Frase nova da seção 12 (`#atualizacoes`, após "A versão atual..."):
   - EN "This policy is available in Portuguese, English and German. If the versions differ, the Portuguese version prevails."
   - PT "Esta política está disponível em português, inglês e alemão. Se houver diferença entre as versões, prevalece a versão em português."
   - DE "Diese Richtlinie ist auf Portugiesisch, Englisch und Deutsch verfügbar. Bei Abweichungen zwischen den Fassungen gilt die portugiesische Fassung."
   Seis itens `art. 7` (privacy) traduzidos em PT e DE (marcador mantido); frase editada da ferramenta (LinkedIn) correta em EN/PT/DE; marcador removido da ferramenta ausente nos 3 idiomas. Resíduo de chaves antigas: pt e de têm as mesmas 367 chaves; chaves sem uso em nenhuma das 8 páginas são só 24 de páginas about/contact/portfolio/WhatsApp/status do formulário (texto montado por JS ou normalizado). Nenhuma relacionada a privacidade. Nenhum texto novo cai em EN.
2. **i18n.js**: carrega (`JCP_I18N` definido), 0 erros de sintaxe, 0 chaves duplicadas em meta/pt/de. Console: 0 mensagens (error/warn/onerror) nas 42 combinações.
3. **Layout** (2 páginas x 3 idiomas x 7 larguras = 42): 0 rolagem horizontal; h1 = 1 em todas; `html lang` en / pt-BR / de correto.
4. **Screenshots** lidos: seção 12 (9 imagens), seção de dados da ferramenta (9), rodapé (18), topo (18). Parágrafo novo quebra bem em 375/768/1280 nos 3 idiomas (DE ocupa 4 linhas em 375, sem corte), espaçamento e alinhamento iguais aos parágrafos vizinhos. Rodapé em 375/768/1280: colunas Contato e Legal alinhadas, link "Privacy Policy/Política de Privacidade/Datenschutzerklärung" visível, sem sobreposição.
5. **Rodapé/cabeçalho**: md5 do `<footer>` = `e93de188` nas 8 páginas e igual ao de 4e78587 nas 6 existentes; md5 do `<header>` = `9eb087e2` idêntico. 0 `data-lang-select`/`lang-options`/select no rodapé (168 combinações). 1 link `privacy.html` por rodapé; texto do h4 e do link correto em EN/PT/DE. Seletor do cabeçalho: troca EN/PT/DE funciona em 1280 e 375 nas 8 páginas (html lang, h4 do rodapé e localStorage atualizam). Menu: hambúrguer <=960, nav completa >=1280 (961 testado: hambúrguer). Foco visível (outline 1px auto) no link do rodapé.
6. **Accordion** (`#internal-tools`): recolhido por padrão; abre/fecha por clique; abre por `#internal-tools`; link `privacy-social-posting-tool.html` resolve; summary 770x58 (1280) e 310x84 (375); foco visível (3px azul) e ordem de tabulação lógica; breadcrumb/voltar da ferramenta apontam para `privacy.html` e `privacy.html#internal-tools`.
7. **`?v=`**: style.css `757194ff`, i18n.js `fc28cb84`, main.js `6062f836` (md5 dos arquivos, bytes brutos) em todas as 8 páginas; hero-motion.js `0653bbd8` confere.
8. **Regressão vs baseline**: comparação de pixels com `docs/qa/baseline` (Chromium/Linux, página inteira) não é válida em Edge/Windows. Substituída por: (a) diff de HTML de cada página existente contra 1c9f6a6 (pré-privacidade): só mudam o bloco "Language / Idioma / Sprache" → "Legal & Privacy" no rodapé e os `?v=`; (b) diff de style.css: 77 linhas adicionadas no fim, só classes `.policy*`, nenhuma regra existente alterada; main.js: só o `?v=` do hero-motion; (c) inspeção visual de rodapé em 3 viewports contra baseline (team 768: só o bloco de idioma foi trocado pela coluna Legal). Sem regressão encontrada.
9. **Marcadores** (atual; HEAD 4e78587 entre parênteses): privacy `[PREENCHER]` 34 (35), `[AVALIAR GDPR]` 2; ferramenta `[PREENCHER]` 13 (16), `[AVALIAR GDPR]` 1; páginas existentes 0. Privacy caiu 1 como esperado; a ferramenta caiu 3 em relação ao commit, que inclui os ajustes do dia (B2-B4/A/C) além do marcador removido. Bloqueiam publicação até o Checkpoint 2.

## Matriz (página x idioma x viewport): layout sem overflow, 1 h1, sem erro de console
| Página | Idioma | 320 | 375 | 768 | 960 | 961 | 1280 | 1920 |
|---|---|---|---|---|---|---|---|---|
| privacy | EN | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| privacy | PT | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| privacy | DE | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| privacy-social-posting-tool | EN | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| privacy-social-posting-tool | PT | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| privacy-social-posting-tool | DE | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 6 páginas existentes (rodapé/cabeçalho) | EN/PT/DE | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |

## Não verificado
- Diferença de pixels contra o baseline (motor/SO diferentes); mitigado por diff de código e inspeção visual.
- Layout completo (overflow/h1/console) das 6 páginas existentes foi medido só quanto a rodapé/cabeçalho/rolagem horizontal; o conteúdo interno delas não mudou (diff de HTML).
- Nenhuma checagem de rede, links externos, axe-core, contraste AA, 200% de zoom, paisagem, teclado real (foco testado via `.focus()`), `<details>` com JS desativado, canonical/sitemap (fora do pedido).
- Bandeiras em emoji (limitação conhecida).

## Como repetir
```
cd docs/qa/fase-visual-2-2026-12-15/scripts
bash run.sh; bash run-regress.sh; bash shots.sh; bash shots-regress.sh; bash shots-sec12.sh
# harness-extra.html: frases editadas e chaves órfãs (rodar com msedge --headless=new --dump-dom)
# resumos: summarize.txt e summ-reg.ps1.txt (colar em powershell -NoProfile -Command)
```
Artefatos: `docs/qa/fase-visual-2-2026-12-15/` (results*.json, raw-*.html, scripts/, shots/, 74+9 imagens em shots/ da fase 1 e esta pasta em `fase-visual-2-2026-12-15/shots/`).
