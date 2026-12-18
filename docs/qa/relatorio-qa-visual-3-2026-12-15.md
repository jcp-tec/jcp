# Relatório de QA visual (3) — 2026-12-15

VEREDITO: APROVADO COM RESSALVAS
AMBIENTE: file:// (sem servidor), Microsoft Edge headless (Chromium), Windows 11. Sem node/python: harnesses HTML rodados via `--dump-dom`. Nenhum processo deixado ativo. Nenhum arquivo do site alterado (só docs/qa/).
VIEWPORTS: 320, 375, 768, 960, 961, 1280, 1920 (layout, 3 idiomas); screenshots em 1280x720, 768x1000, 375x900.
PÁGINAS: as 8 (index, solutions, team, about, contact, portfolio, privacy, privacy-social-posting-tool). Matriz completa nas 2 de privacidade; rodapé/cabeçalho nas 8.

## Resumo
Nenhuma falha Bloqueante, Alta ou Média. As frases novas/alteradas estão corretas em EN/PT/DE, sem resíduo das frases removidas, `i18n.js` carrega sem erro, sem chaves duplicadas e sem mensagens de console. Sem overflow horizontal e com h1 único em todas as combinações. Rodapé idêntico nas 8 páginas e igual ao commit 4e78587. Ressalva: `[PREENCHER]`/`[AVALIAR GDPR]` restantes (bloqueiam publicação, esperados).

## Falhas
| # | Sev. | Página | Viewport | Descrição | Esperado × Obtido | Evidência |
|---|---|---|---|---|---|---|
| 1 | Baixa (info) | todas | 375 PT/DE | Cabeçalho tem 91px em PT/DE e 73px em EN (320px: 117px em todos). Já registrado no QA 2; HTML do cabeçalho idêntico ao 4e78587 | Sem alteração × sem alteração | results-regress.json (hdRect) |
| 2 | Baixa (info) | todas | todos | `.hero-glow-2` decorativo ultrapassa a largura (41 de 42 combinações), mas `scrollWidth <= innerWidth` (sem rolagem horizontal). Mesmo comportamento do QA 2 | Sem rolagem horizontal × confirmado | results.json (layout.ovfSample) |
| 3 | Baixa (info) | privacy | todos (PT) | Marcador PT `[PREENCHER: base legal, art. 7º]` difere em "º" de EN/DE (inofensivo, marcador interno) | — | já no QA 2 |

## Regressões nas páginas existentes
Nenhuma. Rodapé e cabeçalho (md5 do `<header>` também) das 6 páginas existentes são idênticos ao commit 4e78587. Observação: comparação de pixels contra baseline não foi feita (sem baseline do mesmo motor).

## Resultados por checagem
1. **Traduções/frases:** nós de texto e atributos das 2 páginas contra `i18n.js`: único "faltante" são logo, e-mail, telefone, site, @instagram, emojis e "JCP" (não traduzíveis, idênticos aos do QA 2). Título e meta description com PT/DE nas 2 páginas. Frases verificadas no DOM renderizado:
   - privacy §3: EN "We collect data in four ways." / PT "Coletamos dados de quatro formas." / DE "Wir erheben Daten auf vier Wegen." (4 `<li>` em cada).
   - ferramenta: EN "...on the Just Code People Facebook Page and on Instagram." / PT "A ferramenta publica no LinkedIn (perfil pessoal), na Página da Just Code People no Facebook e no Instagram." / DE "Das Tool veröffentlicht auf LinkedIn (persönliches Profil), auf der Facebook-Seite von Just Code People und auf Instagram."
   - linha Meta: EN "Meta (Facebook and Instagram): receives the posts published on the Facebook Page and on Instagram." / PT "Meta (Facebook e Instagram): recebe os posts publicados na Página do Facebook e no Instagram." / DE "Meta (Facebook und Instagram): erhält die Beiträge, die auf der Facebook-Seite und auf Instagram veröffentlicht werden." Os 2 `<li>` do fluxo das fotos seguem logo abaixo nos 3 idiomas.
   - Resíduo: 0 ocorrências de 'Contact form in the future', 'three ways', 'not in use yet', 'external service for the contact form', 'when Instagram is in production' (e equivalentes PT/DE) em HTML e `i18n.js` (grep). Chaves antigas removidas.
2. **i18n.js:** carrega (`JCP_I18N` definido), 0 erros de sintaxe, 0 duplicadas (meta 16 / pt 364 / de 364 chaves, PT = DE), 0 mensagens de console (`error`/`warn`/`onerror`) nas 2 páginas × 3 idiomas × 7 larguras.
3. **Layout:** 42 combinações (2 páginas × 3 idiomas × 7 larguras): 0 rolagem horizontal, h1 = 1 em todas, `lang` do html correto (en / pt-BR / de).
4. **Screenshots:** 27 imagens em `fase-visual-3-2026-12-15/shots/` (`privacy-sec3-*`, `tool-whatitis-*`, `tool-sharing-*`). Inspecionadas visualmente: privacy §3 (EN 1280, PT 768, DE 375), ferramenta (EN 1280 sharing, PT 768 sharing, PT 375 what-it-is, DE 375 sharing). Quebras de linha normais, espaçamento entre `<li>` e parágrafos consistente, alinhamento à esquerda, sem texto cortado. As demais 20 imagens foram geradas mas não inspecionadas uma a uma (mesma CSS, sem indício de diferença nos testes numéricos).
5. **Rodapé/cabeçalho:** md5 do `<footer>` = `e93de188` nas 8 páginas e igual ao 4e78587 nas 6 existentes; md5 do `<header>` = `9eb087e2` idêntico; 0 `data-lang-select`/`lang-options`; 1 link `privacy.html` por rodapé; textos do rodapé nos 3 idiomas corretos; seletor de idioma do cabeçalho funcional (itens en/pt/de, troca de idioma e persistência em `jcp-lang`, 1280 e 375); 0 rolagem horizontal em 168 linhas (8 páginas × 3 idiomas × 7 larguras); foco por teclado visível no rodapé.
6. **Accordion (privacy.html):** recolhido por padrão; abre/fecha por clique; abre por `#internal-tools`; link leva a `privacy-social-posting-tool.html`; summary 770x58 (1280) e 310x84 (375), link 44px de altura; breadcrumb/voltar apontam para `privacy.html` e `privacy.html#internal-tools`; tabulação sem tabindex positivo.
7. **Cache-busting:** `style.css?v=757194ff`, `i18n.js?v=dea79b38`, `main.js?v=6062f836` conferem com o md5 atual em todas as páginas (8/9/16 ocorrências; as extras são referências em comentários de index/portfolio, e todas usam o valor atual).
8. **Consistência:** §3 de privacy.html lista exatamente 4 itens e a frase diz "quatro/four/vier". Na ferramenta, Instagram aparece como ativo em todas as menções (frase de abertura, linha da Meta, 2 itens do fluxo das fotos); sem contradição. O rodapé tem o link do perfil Instagram (@just.code.people), coerente.
9. **Contagem (só reporte):** privacy.html: 33 `[PREENCHER]` + 2 `[AVALIAR GDPR]`; privacy-social-posting-tool.html: 13 `[PREENCHER]` + 1 `[AVALIAR GDPR]`; as 6 páginas existentes: 0.

## Matriz de resultados (layout: sem overflow horizontal, h1 único, console limpo)
| Página / idioma | 320 | 375 | 768 | 960 | 961 | 1280 | 1920 |
|---|---|---|---|---|---|---|---|
| privacy EN | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| privacy PT | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| privacy DE | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| ferramenta EN | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| ferramenta PT | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| ferramenta DE | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 6 páginas existentes (rodapé/cabeçalho, 3 idiomas) | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |

## Não verificado
- Bandeiras em emoji aparecem como letras (ex.: "US EN") no Edge/Windows: limitação conhecida, fora de escopo.
- Comparação de pixels contra baseline (motor diferente/sem baseline equivalente).
- 20 dos 27 screenshots não foram inspecionados individualmente.
- Servidor HTTP real, rede externa (fontes/imagens remotas), links externos, axe-core, zoom 200%, paisagem, JS desativado: fora desta bateria.
- Conteúdo jurídico (depende de revisão jurídica/DPO).

## Como repetir
Na raiz do site, com Git Bash:
```
bash docs/qa/fase-visual-3-2026-12-15/scripts/run.sh          # textos/layout/accordion -> results.json
bash docs/qa/fase-visual-3-2026-12-15/scripts/run-regress.sh   # rodapé/cabeçalho nas 8 páginas -> results-regress.json
bash docs/qa/fase-visual-3-2026-12-15/scripts/shots-v3.sh      # screenshots -> shots/
```
Resumos: `powershell -NoProfile -Command "<conteúdo de scripts/summarize.txt>"` (idem `summarize-regress.txt`, `summ-reg.ps1.txt`).
