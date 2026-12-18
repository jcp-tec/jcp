# Relatório de QA: 2026-12-15 (páginas de privacidade + rodapé)

VEREDITO: **APROVADO COM RESSALVAS.** Nenhuma falha Bloqueante ou Alta de QA, nenhum erro de console detectado, nenhuma rolagem horizontal e nenhum link interno quebrado. As ressalvas são os `[PREENCHER]` (bloqueio jurídico para publicar, não falha de QA) e itens não verificados (ver abaixo).

AMBIENTE: Microsoft Edge 159 headless (Chromium), Windows 11, páginas abertas via `file://` com `--allow-file-access-from-files`. O ambiente não tem node nem python e o PowerShell bloqueia scripts, então não usei servidor HTTP nem Playwright. Montei harnesses HTML/JS que carregam cada página em um iframe com a largura exata do viewport. Nenhum arquivo do site foi alterado e nada foi instalado. Escrevi só em `docs/qa/fase-2026-12-15/` e neste arquivo. Nenhum processo ficou ativo (cada execução do Edge termina sozinha).

VIEWPORTS: largura 320, 359, 360, 361, 375, 379, 380, 381, 390, 414, 479, 480, 481, 559, 560, 561, 719, 720, 721, 768, 820, 959, 960, 961, 1009, 1010, 1011, 1024, 1280, 1440, 1920, 2560. Breakpoints reais do site: 360, 380, 480, 560, 720, 960 e 1010 (±1px), mais `pointer: coarse`. Alturas: 568, 667, 844, 896 (mobile), 1024, 1180, 768 (tablet), 720, 900, 1080, 1440 (desktop). Nas demais larguras, 800.
PÁGINAS: privacy, privacy-social-posting-tool (matriz completa × EN/PT/DE × 32 larguras = 192 combinações). Rodapé de index, solutions, team, about, contact, portfolio × EN/PT/DE × 320/721/1280 = 54 combinações.

## Resumo

- 246 combinações medidas: 0 com rolagem horizontal, 1 `h1` em todas, `lang` correto, 1 link `privacy.html` no rodapé em todas (54 em páginas existentes + 192).
- Razão social correta e única em EN/PT/DE nas duas páginas. Parágrafo novo da ferramenta traduzido nos 3 idiomas. Os textos que ficam em EN ou PT nos outros idiomas são só marcadores `[PREENCHER]`/`[AVALIAR GDPR]` e `E-mail: info@...` (ver F1).
- Accordion recolhido por padrão, abre/fecha por clique, `#internal-tools` abre o grupo, o link leva à ferramenta, breadcrumb e "Voltar" corretos, em 1280, 375 e 320 × EN/PT/DE.
- Contagem atual de `[PREENCHER]`: privacy 34, ferramenta 14 (ver abaixo).

## Pontos pedidos

| # | Ponto | Resultado | Evidência |
|---|---|---|---|
| 1a | Razão social EN/PT/DE nas 2 páginas | ✅ 192/192 combinações. Exatamente 1 ocorrência por página. EN `Legal name: JCP - JUST CODE PEOPLE LTDA`, PT `Razão social: ...`, DE `Firmenname: ...`. Página principal: `privacy.html:78`. Ferramenta: `privacy-social-posting-tool.html:125`. Chaves em `i18n.js:293, 454, 684, 845`. | `results.json` (`legalOK`, `legalAny`), `shots/tool-legal-de-1280x720.png`, `shots/privacy-legal-*.png` |
| 1b | Parágrafo novo (`privacy-social-posting-tool.html:68`) em 3 idiomas | ✅ EN presente só em EN, PT `A ferramenta é de uso interno da nossa equipe...` só em PT, DE `Das Tool ist für den internen Gebrauch...` só em DE (`i18n.js:416` e `:807`). Nenhum EN restante em PT/DE fora dos marcadores. | `results.json` (`p68en/pt/de`, `untrans`) |
| 2 | Accordion | ✅ Recolhido ao carregar (192/192, 0 `details` aberto). Clique abre e fecha. Lista abaixo do `summary`. 1 link (`privacy-social-posting-tool.html`), altura 44 px. Clique no link abre a página da ferramenta mantendo o idioma. `#internal-tools` abre o grupo (12/12: 1280, 768, 375, 320 × 3 idiomas). | `analysis.txt` (FUNC), `results2.json`, `shots/open-focus-*.png`, `shots/closed-*.png` |
| 3 | Console / overflow / viewports | ✅ 0 erros de console (hook instalado em 57/57 carregamentos, com ressalva em "Não verificado"). 0 rolagem horizontal nas 246 combinações. 0 imagens quebradas. Hambúrguer até 1010 px, menu desktop a partir de 1011 px (coerente com `@media (max-width: 1010px)`). Toggle 44×44, itens do menu ≥44 px, `aria-expanded` alterna false→true→false em 1010, 768, 375 e 320. | `results.json`, `results3.json`, `shots/header-1010-en.png`, `shots/header-1011-en.png` |
| 4 | Links internos | ✅ Todos os `href` internos e `assets/` existem no disco nas 8 páginas. O sumário de `privacy.html` (13 âncoras) e `#internal-tools` resolvem. Falso positivo descartado: `assets/images/tech/NAME.svg` está em comentário HTML (`index.html:211`). Links externos (wa.me, redes sociais) não testados. `?v=` bate com md5: `i18n.js` 13fcc4e2, `main.js` 6062f836, `style.css` 757194ff, em todas as páginas. | `results.json` (`links`) |
| 5 | Acessibilidade básica | ✅ 1 `h1`/página, títulos sem salto (privacy: h1 e h2; ferramenta: h1 e h2). `alt` presente em todas as imagens. `lang` = `en`/`pt-BR`/`de`. `summary` focável (sem `tabindex`), foco visível `solid 3px rgb(37,99,235)` com `:focus-visible`, nativo `details/summary` anuncia aberto/fechado. Ordem de tabulação lógica, nenhum `tabindex<0` nos elementos de `main`. Contraste: link azul sobre branco 5,17:1, sumário 20:1, sumário/índice 4,94:1, texto do hero 12,6:1 (todos AA). | `results2.json`, `shots/open-focus-pt-375x667.png` |
| 6 | `[PREENCHER]` (só reportar) | `privacy.html`: **34** `[PREENCHER]` + 2 `[AVALIAR GDPR]`. `privacy-social-posting-tool.html`: **14** `[PREENCHER]` + 1 `[AVALIAR GDPR]`. Total 48 + 3. Contagem idêntica nos 3 idiomas. Na rodada anterior (11/12) eram 35+2 e 16+1. A contagem agora é menor (razão social preenchida e outros). Linhas: `grep -n PREENCHER privacy*.html`. | `results.json` (`preencher`) |

## Matriz de resultados

Resultado por página e largura, agrupado por faixa. Cada célula vale para EN, PT e DE (192 combinações iguais nos 3 idiomas). Critérios: sem overflow horizontal, 1 `h1`, `lang` correto, rodapé com 1 link `privacy.html` traduzido, sem imagem quebrada.

| Página \ Largura | 320 | 359-361 | 375-381 | 390-414 | 479-481 | 559-561 | 719-721 | 768/820 | 959-961 | 1009-1011 | 1024 | 1280 | 1440 | 1920 | 2560 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| privacy (EN/PT/DE) | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| privacy-social-posting-tool (EN/PT/DE) | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Rodapé: index, solutions, team, about, contact, portfolio (EN/PT/DE) | ✅ | ➖ | ➖ | ➖ | ➖ | ➖ | ✅ (721) | ➖ | ➖ | ➖ | ➖ | ✅ | ➖ | ➖ | ➖ |

Rodapé nos 3 idiomas, nas 6 páginas existentes: `Legal & Privacy` / `Privacy Policy` (EN), `Legal e Privacidade` / `Política de Privacidade` (PT), `Rechtliches & Datenschutz` / `Datenschutzerklärung` (DE), `href="privacy.html"`, 54/54.

Funcional (accordion, âncora, navegação, breadcrumb e Voltar): 1280, 375 e 320 × EN/PT/DE, todos ✅. "Voltar" mede 20 px de altura em 1280 (link de texto em desktop) e 44-50 px em mobile.

## Falhas

| # | Severidade | Página | Viewport | Descrição | Esperado × Obtido | Evidência |
|---|---|---|---|---|---|---|
| F1 | Baixa (informativa) | privacy, ferramenta | todos, PT e DE | Os marcadores `[PREENCHER...]`/`[AVALIAR GDPR...]` ficam em português mesmo em DE e EN (e `E-mail: info@...` não muda, o que é correto). | Esperado: marcadores somem antes de publicar. Obtido: 48 + 3 presentes. | `results.json` (`untrans`), `shots/tool-legal-de-1280x720.png` |
| F2 | Baixa | privacy, ferramenta | todos | Sem `<link rel="canonical">`. O site não tem `sitemap.xml` nem `robots.txt` no repositório. As páginas existentes (ex.: `about.html`) também não têm canonical, então não é regressão. | A tarefa do prompt de QA pede canonical e URLs no sitemap. Obtido: ausentes no site inteiro. | `results.json` (`hasCanonical:false`) |
| F3 | Baixa (info) | privacy | todos | Sem JS, a âncora `#internal-tools` não abre o grupo (o script está em `privacy.html:299-311`). Por design, o grupo ainda abre por clique. Já registrado em 2026-12-11 (F6). | n/a | `privacy.html:299` |

Falhas Bloqueantes/Altas: **nenhuma**.
`title` e `meta description` únicos nas 8 páginas (0 duplicados). Fidelidade visual: família `Inter, -apple-system, system-ui, Segoe UI...`, `h1` 60 px/700/branco, `p` 19,2 px, rodapé fundo `rgb(30,64,175)` com links `rgb(203,213,225)`, links `rgb(37,99,235)`. Iguais aos de `about.html`. O `h2` das seções da privacidade mede 35,2 px/700, igual a `about.html`. O único `h2` menor é o "Contents/Índice" do sumário (16,8 px), por design. Footer: mesmo tamanho de HTML (1049 caracteres) nas 3 páginas.

## Regressões nas páginas existentes

Nenhuma encontrada no escopo desta rodada: rodapé das 6 páginas com o link correto nos 3 idiomas, sem overflow, `?v=` coerente, `git diff` em `index.html` +4/−4. A comparação pixel a pixel contra `docs/qa/baseline/` **não foi refeita** (ver "Não verificado"). A rodada de 2026-12-11 já a cobriu.

## Não verificado

- **Mensagens de console:** o Edge headless não imprime o console no stderr. Usei um hook instalado no `window` do iframe durante o carregamento (readyState `loading`) para `console.error`, `console.warn` e eventos `error`. Esse hook não teve controle positivo (não provei que ele captura um erro forçado), então vale como "nenhum erro detectado" de melhor esforço.
- **Status HTTP 4xx/5xx:** páginas servidas via `file://`, sem servidor. Verifiquei só existência dos arquivos referenciados e imagens carregadas.
- **Teclado:** Enter e Espaço no `summary` não puderam ser simulados (eventos sintéticos não ativam `<details>`). O comportamento é nativo do `summary` (focável, sem `tabindex`, sem handler customizado). Verifiquei clique e foco; Enter/Espaço dependem do navegador.
- **Rolagem da âncora:** com `scroll-behavior: smooth`, a rolagem até o grupo não completa no modo headless/iframe. Confirmei que o grupo abre (12/12). Em tempo real, a captura mostrou a página rolando (`#internal-tools`), porém no meio da animação. O posicionamento final não foi provado (a rodada de 2026-12-11 o havia verificado em 1280, 375 e 320).
- **Regressão por pixel** das 6 páginas existentes e baseline: não recapturado.
- **Zoom 200%, orientação paisagem, `axe-core`, sem JavaScript real** (o sandbox do iframe não bloqueou scripts, então o teste sem JS não é conclusivo), contraste de todos os elementos (medi só os novos): não executados.
- Um único navegador (Chromium/Edge). Sem Firefox nem WebKit.
- Recursos externos (Google Fonts, wa.me, redes): sem verificação. A fonte Inter carregou.
- Viewports inferiores a 500 px não são suportados pela janela headless; por isso usei iframe com largura exata, o que reproduz as media queries, mas não o comportamento do navegador mobile real (toque, barra de endereço).

## Como repetir

Pré-requisitos: Git Bash e Microsoft Edge (sem node/python). Rode dentro da raiz do site:

```bash
bash docs/qa/fase-2026-12-15/scripts/run.sh
# gera raw-dom.html com o JSON da suite principal (harness.html). Extraia o JSON entre JSONSTART e JSONEND para results.json,
# depois gere results.js (window.RES=<json>;) e abra scripts/analyze.html com --dump-dom para ler o resumo.
# harness2.html (âncora/contraste/ordem de tab), harness3.html (console, hambúrguer) usam o mesmo comando Edge:
msedge --headless=new --allow-file-access-from-files --virtual-time-budget=300000 --dump-dom file:///.../scripts/harness3.html
bash docs/qa/fase-2026-12-15/scripts/shots.sh      # screenshots em shots/ (iframe com viewport exato)
```

Artefatos em `docs/qa/fase-2026-12-15/`: `scripts/` (harness.html, harness2.html, harness3.html, analyze.html, shotframe.html, launcher.html, run.sh, shots.sh), `results.json`, `results2.json`, `results3.json`, `analysis.txt`, `shots/` (48 PNG: `closed-*`, `open-focus-*`, `tool-top-*`, `tool-legal-*`, `privacy-legal-*`, `header-1010/1011-en`, `tool-768-pt`).
