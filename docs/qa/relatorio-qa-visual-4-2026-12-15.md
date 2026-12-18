# Relatório de QA visual 4 — 2026-12-15

VEREDITO: APROVADO COM RESSALVAS
AMBIENTE: file:// (sem servidor), Microsoft Edge 159.0.4402.55 headless (`--headless=new`), Windows 11. node/python indisponíveis; harness HTML em iframes com viewport exato. Fontes externas (Google Fonts) não carregam em file://; o texto cai na fonte de fallback (Inter local aparece nos screenshots).
VIEWPORTS: 320, 375, 768, 960, 961, 1280, 1920 (layout e regressão); screenshots em 1280, 768 e 375.
PÁGINAS: as 8 (index, solutions, team, about, contact, portfolio, privacy, privacy-social-posting-tool). Idiomas: EN, PT, DE.
Hashes atuais: style.css 757194ff, i18n.js 7a29ccd2, main.js 6062f836.

## Resumo
Nenhuma falha Bloqueante, Alta ou Média. As 7 frases novas/alteradas estão corretas em EN, PT e DE, sem resíduo das chaves antigas. `i18n.js` carrega sem erro, sem chaves duplicadas e sem mensagens de console. Não há overflow horizontal nem h1 duplicado em nenhuma combinação. Rodapé idêntico nas 8 páginas e igual ao commit 4e78587. Os 27 screenshots das seções 6, 9 e 10 não mostram quebra ou corte. Ressalva: os marcadores `[PREENCHER]` e `[AVALIAR GDPR]` seguem no texto (bloqueiam a publicação, esperado) e há uma observação de redação em DE (Baixa).

## Falhas
| # | Severidade | Página | Viewport | Descrição | Esperado × Obtido | Evidência |
|---|---|---|---|---|---|---|
| 1 | Baixa (redação DE) | privacy | todos (DE) | Duas linhas paralelas de mecanismo usam construções diferentes: "Vom Anbieter Google öffentlich genannter Übermittlungsmechanismus" e "Von Hostinger öffentlich genannter Übermittlungsmechanismus" | Mesma construção nas duas (ex.: "Von Google öffentlich genannter ..."). Obtido: "Vom Anbieter Google" × "Von Hostinger" | `shots/privacy-sec6-transfer-de-375x1800.png`, `...de-768x1300.png`; `assets/js/i18n.js` linhas 741-742 |
| 2 | Info | privacy, tool | todos | `div.hero-glow-2` ultrapassa a largura do viewport em todas as combinações, mas não gera rolagem horizontal (scrollWidth <= innerWidth). Elemento decorativo, já presente em fases anteriores | n/a | `results.json` (`layout[].ovfSample`) |

## Checagens pedidas
1. **Tradução**: 0 strings sem tradução PT/DE além das 16 não traduzíveis (marca, e-mail, telefone, emojis, ☰), idênticas às da fase 3. Cobertura: privacy 170 strings (eram 167: +3 `<li>` novos), tool 96. Título e meta description traduzidos nas duas páginas. As 7 frases novas (linha do Google, linha da Hostinger, 3 mecanismos, incidentes, prazo de resposta) estão corretas em EN, PT e DE (texto renderizado em `summary.txt`). Resíduo das 4 chaves antigas: 0 em `privacy.html` e `i18n.js` (grep) e 0 no DOM renderizado.
2. **i18n.js**: carregou (`JCP_I18N` presente), `synErr=0`, 0 chaves duplicadas (blocos meta 16, pt 367, de 367 chaves), 0 mensagens de console (error/warn/onerror) em 42 aberturas.
3. **Layout** (2 páginas × 3 idiomas × 7 larguras = 42): 0 hscroll, 0 casos com h1 diferente de 1, `lang` correto (en / pt-BR / de). Sem overflow de texto ou URL nas seções alteradas; as frases longas em DE quebram dentro do container em 375.
4. **Screenshots** (27, seções 6, 9 e 10 de privacy em 3 idiomas × 1280/768/375): inspecionei os 3 de 375 em DE (seções 6, 9 e 10) e mais 3 (seção 6 em DE 768, EN 1280 e PT 375). Quebras, espaçamento de lista, margens e alinhamento corretos; nenhum texto cortado. Os demais 21 foram gerados mas não abertos um a um.
5. **Rodapé/cabeçalho**: md5 do `<footer>` = e93de188 nas 8 páginas e igual ao do commit 4e78587 nas 6 existentes. md5 do `<header>` = 9eb087e2 nas 8 e igual ao do commit. 0 `data-lang-select`/`lang-options`/seletor no rodapé (168 linhas). 1 link `privacy.html` por rodapé, rótulo traduzido ("Privacy Policy" / "Política de Privacidade" / "Datenschutzerklärung"). Seletor de idioma do cabeçalho funciona nas 8 páginas em 1280 e 375 (menu abre, EN/PT/DE trocam `lang`, h4 do rodapé e `localStorage`). Diff das 6 existentes contra 4e78587: só linhas `?v=` (0 outras). Foco: link e accordion com anel visível, 0 tabindex positivo.
6. **Accordion**: recolhido por padrão; abre e fecha por clique; `#internal-tools` abre o grupo e a lista fica visível; o link resolve para `privacy-social-posting-tool.html`; summary em 375 mede 310x84 (área de toque OK); links do breadcrumb e "voltar" da ferramenta apontam para `privacy.html` e `privacy.html#internal-tools`.
7. **?v=**: as 8 páginas usam style.css 757194ff, i18n.js 7a29ccd2 e main.js 6062f836, iguais ao md5 atual dos arquivos (portfolio.html referencia i18n/main duas vezes, mesmos hashes; o par repetido é o comentário do botão WhatsApp, não duplicação de script).
8. **Consistência da seção de transferência**: sem contradição. A linha da Hostinger lista Reino Unido, Países Baixos, Lituânia e Chipre como locais de tratamento, e Estados Unidos, Brasil, Singapura e Indonésia como servidores existentes, e mantém "país do servidor que hospeda este site" como `[PREENCHER]`. A seção 5 repete o marcador do país do servidor. Os mecanismos informados publicamente (Google: DPF/SCC/adequação; Hostinger: SCC da Comissão Europeia) convivem com "Mecanismo legal (LGPD art. 33): [PREENCHER]" e "Unsplash/e-mail: [PREENCHER: mecanismo]". Observação para o jurídico, não é defeito de layout: as SCC da Comissão Europeia não resolvem sozinhas o art. 33 da LGPD.
9. **Contagem atual**: privacy.html 32 `[PREENCHER]` + 2 `[AVALIAR GDPR]`; privacy-social-posting-tool.html 13 + 1; as 6 existentes 0. Contra a fase 3 (33): -2 (prazo de resposta e procedimento de incidentes) +1 (mecanismo Unsplash/e-mail) = 32, como esperado.

## Regressões nas páginas existentes
Nenhuma. As 6 páginas existentes diferem do commit 4e78587 apenas nos parâmetros `?v=`.

## Matriz de resultados (layout: sem hscroll, h1 = 1, lang correto, console limpo)
| Página × idioma \ Viewport | 320 | 375 | 768 | 960 | 961 | 1280 | 1920 |
|---|---|---|---|---|---|---|---|
| privacy EN | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| privacy PT | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| privacy DE | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| privacy-social-posting-tool EN | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| privacy-social-posting-tool PT | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| privacy-social-posting-tool DE | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Rodapé/cabeçalho nas 6 existentes × 3 idiomas | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Screenshots seções 6/9/10 (privacy, 3 idiomas) | ➖ | ✅ | ✅ | ➖ | ➖ | ✅ | ➖ |

## Não verificado
- Bandeiras em emoji aparecem como letras (ex.: "US EN") no Edge/Windows: limitação conhecida do ambiente, fora do escopo.
- Não abri um a um 21 dos 27 screenshots (vi 6); cobertura dos demais é por métricas do DOM (sem overflow, sem h1 duplicado).
- Fontes externas, 4xx/5xx de rede e axe-core não foram testados (file://, sem rede, sem Playwright). Contraste não medido.
- Aprovação em dispositivo real, Safari e Firefox não verificada; só Edge/Chromium.
- Navegação real por Tab, Enter e Espaço não foi simulada; a checagem de foco é sintética (`.focus()`, `:focus-visible`, ordem do DOM). O accordion foi testado por clique e por hash.
- Conteúdo jurídico (correção das SCC, DPF, prazos da LGPD e do GDPR) não foi validado; depende de revisão jurídica/DPO.
- Não executei `stamp-assets.sh`; nenhum arquivo do site foi alterado.

## Como repetir
Os scripts desta fase estão em `docs/qa/fase-visual-4-2026-12-15/scripts/` e os de fase-visual-3 não foram alterados.
```
bash docs/qa/fase-visual-4-2026-12-15/scripts/run.sh            # harness-textos -> results.json
bash docs/qa/fase-visual-4-2026-12-15/scripts/run-regress.sh    # harness-regress -> results-regress.json
bash docs/qa/fase-visual-4-2026-12-15/scripts/shots-v4.sh       # 27 screenshots em shots/
powershell -NoProfile -Command "Set-Location <pasta da fase>; Invoke-Expression (Get-Content scripts/summarize4.txt -Raw -Encoding UTF8)"
```
Artefatos: `results.json`, `results-regress.json`, `summary.txt`, `summary-regress.txt`, `shots/`.
