# Relatório de QA — textos da política da Ferramenta de Postagem e rodapé (2026-12-15)

VEREDITO: APROVADO COM RESSALVAS
AMBIENTE: arquivos locais (file://), Microsoft Edge headless (Chromium, instalado em Program Files (x86)), Windows 11; sem node/python. Harness em iframes com `--allow-file-access-from-files`.
VIEWPORTS TESTADOS: 320, 375, 768, 960, 961, 1280, 1920 (largura; altura 800)
IDIOMAS: EN, PT-BR, DE
PÁGINAS TESTADAS: privacy.html e privacy-social-posting-tool.html (layout/idioma/console); as 8 páginas (rodapé, cabeçalho, ?v=, contagens)

## Resumo
Nenhuma falha Bloqueante/Alta. Os textos A/B/C estão corretos em EN, PT e DE, sem chave duplicada e sem erro de sintaxe no i18n.js. Rodapé idêntico nas 8 páginas e igual ao do commit 4e78587 nas 6 existentes. Os `?v=` batem com os md5 atuais. Ressalvas: placeholders `[PREENCHER]`/`[AVALIAR GDPR]` ainda presentes (bloqueiam publicação, esperado) e limites do ambiente (ver "Não verificado").

## Falhas
| # | Severidade | Página | Viewport | Descrição | Esperado × Obtido | Evidência |
|---|---|---|---|---|---|---|
| 1 | Baixa (informativa) | privacy-social-posting-tool, privacy | todos | Marcadores `[PREENCHER: ...]` e `[AVALIAR GDPR: ...]` permanecem escritos em português nas versões EN e DE (a chave PT=EN por desenho) | Esperado: pendências internas antes da publicação; obtido: visíveis ao leitor EN/DE | results.json (texts.*), seção 8 |
| 2 | Baixa (informativa) | ambas | todos | `.hero-glow-2` ultrapassa a borda direita do viewport (elemento decorativo); `scrollWidth <= innerWidth` em todos os casos, sem rolagem horizontal | Sem rolagem horizontal: cumprido | results.json (layout, 42 casos, hscroll=0) |

Nenhum item bloqueante.

## Resultado por checagem

### (1) Tradução PT/DE de toda string de privacy-social-posting-tool.html
Varredura de nós de texto e atributos (regras iguais às do main.js: trim, ignora script/style/svg/translate=no/seletor de idioma) mais title e meta description: 96 strings. Chaves ausentes em PT e em DE: somente itens não linguísticos (logo "JCP", "Just Code People", ☰, emojis, e-mail, telefone, URL, @just.code.people). Nenhuma frase cai em EN. Title e description têm PT e DE. O mesmo vale para privacy.html (168 strings). Lista completa em `fase-textos-2026-12-15/analysis.txt`.
Observação: strings idênticas à chave (PT: marcadores `[PREENCHER...]`, CNPJ, e-mail; DE: também "Social Posting Tool", "Team", "Portfolio" etc.) são intencionais.

### (2) Textos A/B/C (EN / PT / DE)
- A: "Request queue: ..." e "Event log: ..." presentes, "Operation records" ausente; PT "Fila de pedidos" / "Registro de eventos"; DE "Anfragewarteschlange" / "Ereignisprotokoll". OK.
- B: "Team identification" sem marcador; linha "The Slack app has permission to read member profiles. This may include the email address." (PT "O aplicativo do Slack tem permissão para ler perfis de membros. Isso pode incluir o endereço de e-mail."; DE "Die Slack-App hat die Berechtigung, Mitgliederprofile zu lesen. Dies kann die E-Mail-Adresse umfassen."); marcador `[PREENCHER: confirmar se o aplicativo do Slack...]` sozinho em linha própria nos 3 idiomas. OK.
- C: dois `<li>` novos (fotos enviadas antes à Página do Facebook, não publicadas lá; endereço público usado para publicar no Instagram) traduzidos em PT e DE. OK.
- `html lang`: en / pt-BR / de; título da aba traduzido.

### (3) i18n.js
Carrega sem erro de sintaxe (`window.JCP_I18N` definido, 0 erros de script). Varredura por bloco (meta@20, pt@74, de@470): 16 / 365 / 365 chaves, 0 duplicadas. PT e DE com o mesmo número de chaves.

### (4) Layout e console
42 casos (2 páginas x 3 idiomas x 7 larguras): 0 rolagem horizontal, 1 `h1` em todos, `html lang` correto. 0 erros/avisos de console capturados (hook de melhor esforço no iframe; fontes do Google não são carregáveis em file:///offline e não foram tratadas como defeito).

### (5) Rodapé e cabeçalho
- md5 do `<footer>` das 8 páginas: `131dd50cb3a1...` (28 linhas, idêntico).
- Igual ao do commit 4e78587 nas 6 existentes (mesmo md5).
- `data-lang-select`: 0 e `lang-options`: 0 nas 8 páginas.
- Links `privacy.html` no rodapé: 1 em cada. Colunas: "Contact Information" e "Legal & Privacy".
- Cabeçalho (`<header>`, com `lang-switch` e bandeira 🇺🇸 EN) md5 `c7839539` nas 8 páginas e igual ao commit 4e78587 nas 6 existentes.

### (6) Accordion de privacy.html
Recolhido por padrão (`details#internal-tools` fechado, lista invisível); abre por clique e fecha no segundo clique; `privacy.html#internal-tools` abre o grupo; o único link leva a `privacy-social-posting-tool.html` (resolve para o arquivo). Summary em 375px: 310x84. Breadcrumb e "Back" da página da ferramenta apontam para `privacy.html` / `privacy.html#internal-tools`. Teclado (Enter/Espaço) não foi exercitado nesta rodada (comportamento nativo de `<details>`).

### (7) `?v=` dos assets
style.css `757194ff`, i18n.js `106e3e17`, main.js `6062f836`: as 8 páginas usam exatamente esses valores (algoritmo do stamp-assets.sh: primeiros 8 caracteres do md5sum). Import de hero-motion.js no main.js: `0653bbd8` = md5 atual.

### (8) Contagem de pendências (só reporte)
| Página | [PREENCHER] | [AVALIAR GDPR] |
|---|---|---|
| index, about, solutions, team, portfolio, contact | 0 | 0 |
| privacy | 34 | 2 |
| privacy-social-posting-tool | 14 | 1 |

## Regressões nas páginas existentes
Nenhuma detectada no escopo testado: rodapé e cabeçalho idênticos ao commit 4e78587; `?v=` consistentes. Comparação visual por pixels não foi refeita nesta rodada.

## Matriz de resultados (layout: sem rolagem horizontal, h1 único, lang correto, 0 erros de console)
| Página / idioma | 320 | 375 | 768 | 960 | 961 | 1280 | 1920 |
|---|---|---|---|---|---|---|---|
| privacy-social-posting-tool EN | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| privacy-social-posting-tool PT | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| privacy-social-posting-tool DE | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| privacy EN | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| privacy PT | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| privacy DE | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |

## Não verificado
- Aparência visual (texto cortado/sobreposto): só métricas de layout; sem screenshots nem diff de pixels nesta rodada.
- Console: hook de melhor esforço em iframe; erros anteriores ao hook ou de carregamento de fontes externas (offline) não são garantidos.
- Teclado (Enter/Espaço), foco visível, contraste e axe-core: não executados.
- Servidor HTTP real e cabeçalhos de cache: testado só via file://.
- Correção da tradução (qualidade linguística/jurídica): só presença e coerência; revisão por humano/jurídico pendente.
- Nota: o PowerShell bloqueia scripts `.ps1` (política de execução); o resumo é executado inline, ver "Como repetir".

## Como repetir
```
bash docs/qa/fase-textos-2026-12-15/scripts/run.sh     # gera raw-dom.html e results.json
cd docs/qa/fase-textos-2026-12-15
powershell -NoProfile -Command "[Console]::OutputEncoding=[Text.Encoding]::UTF8; $(grep -v '^#' scripts/summarize.txt)"
```
Checagens (5), (7) e (8) são comandos md5sum/grep/perl simples sobre os HTML (footer: `perl -0ne 'print $1 if /(<footer.*?<\/footer>)/s'`).
