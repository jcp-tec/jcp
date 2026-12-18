# Relatorio de QA visual 5 - 2026-12-15

VEREDITO: APROVADO COM RESSALVAS
AMBIENTE: file:// (sem servidor), Edge headless (--headless=new), Windows 11. Scripts reaproveitados da fase 4 (pasta fase-visual-5-2026-12-15/scripts/). stamp-assets.sh nao executado; codigo do site nao alterado.
VIEWPORTS: 320, 375, 768, 960, 961, 1280, 1920 (iframe), EN/PT/DE. Screenshots da secao 4: 375, 768, 1280 x 3 idiomas.
PAGINAS: as 8 (index, solutions, team, about, contact, portfolio, privacy, privacy-social-posting-tool).

## Resultado por checagem
1. Traducao das 7 strings novas: PT e DE completas (p1, p2 e 6 li; 8 textos na secao, todos traduzidos, 0 faltando). Cobertura das 2 paginas de privacidade: unicas "faltas" sao 16 itens nao traduziveis (JCP, nome, e-mail, telefone, site, @handle, icones). Residuo: 'still to be defined by the legal team' = 0. '[PREENCHER: base legal, art. 7]' = 0 no HTML e na secao renderizada (stale=false nos 3 idiomas), MAS ver Falha 1.
2. i18n.js: 0 erro de sintaxe (carrega, JCP_I18N ok), 0 chaves duplicadas (meta 16 / pt 367 / de 367 chaves, paridade PT=DE).
3. 0 rolagem horizontal em 168 combinacoes (8 paginas x 3 idiomas x 7 larguras). h1 = 1 em todas. html lang: en / pt-BR / de corretos. 0 erros/avisos de console nas 2 paginas de privacidade. Elementos "fora" da viewport: apenas .hero-glow-2 (decorativo, nao gera scroll), igual as fases anteriores.
4. Screenshots vistos (en 1280, pt 375, de 768): secao 4 sem corte, sem sobreposicao, lista legivel; fonte/espacamento iguais as demais secoes. Arquivos em fase-visual-5-2026-12-15/shots/privacy-sec4-bases-{en,pt,de}-{1280x900,768x1300,375x1800}.png (os 6 restantes gerados, nao abertos).
5. Rodape md5 e93de188 e cabecalho 9eb087e2 identicos nas 8 paginas. 0 seletor de idioma no rodape; 1 link privacy.html por rodape com rotulo traduzido; seletor do cabecalho funciona nas 8 paginas em 1280 e 375 (0 falhas).
6. Accordion #internal-tools: inicia fechado, abre/fecha por clique, #internal-tools abre o grupo, link "Social Posting Tool" -> privacy-social-posting-tool.html (resolve). Breadcrumb/voltar da ferramenta: privacy.html e privacy.html#internal-tools. Summary mobile 310x84.
7. ?v= em todas as 8 paginas: style.css=757194ff, main.js=6062f836, i18n.js=dd786dd1; batem com md5 atual dos arquivos. Observacao: o md5 atual do i18n.js (dd786dd1) e IGUAL ao "antes" informado; as traducoes novas estao no arquivo, entao ou o valor "antes" estava desatualizado ou o ?v= ja tinha sido carimbado. Nao ha inconsistencia funcional (HTML = arquivo), mas confirme que nao ha cache antigo de dd786dd1 em producao com conteudo diferente.
8. Contagem (HTML estatico): [PREENCHER] / [AVALIAR GDPR]: privacy.html 26 / 2; privacy-social-posting-tool.html 13 / 1; demais 6 paginas 0 / 0. Secao 4 de privacy.html = 0 / 0 (nos 3 idiomas). Os placeholders restantes bloqueiam publicacao (pendencias juridicas), nao este lote.

## Falhas
| # | Sev. | Local | Descricao | Evidencia |
|---|---|---|---|---|
| 1 | Baixa | assets/js/i18n.js linhas 434 (PT) e 832 (DE) | Chaves orfas antigas 'Legal basis (LGPD, art. 7): [PREENCHER: base legal a ser definida pelo jurídico/DPO]' permanecem; nao usadas por nenhuma pagina (0 ocorrencias em privacy.html), nao aparecem na tela. Contam como "residuo" do padrao '[PREENCHER: base legal'. Sugestao ao frontend-senior: remover as 2 linhas (e recarimbar ?v=). | grep no arquivo |
| 2 | Baixa | i18n.js ~741-742 (DE) | Apenas relato: 'Vom Anbieter Google öffentlich genannter Übermittlungsmechanismus' (741) vs 'Von Hostinger öffentlich genannter Übermittlungsmechanismus' (742). Ambas gramaticalmente corretas; so difere o estilo (Google com "Anbieter", Hostinger sem; Hostinger termina com "des Anbieters" na AV). Sem impacto funcional; uniformizar e opcional. | leitura do arquivo |

Observacoes pre-existentes (nao regressao): o "[PREENCHER: confirmar que o site em producao..." na secao 5 aparece em portugues dentro de EN/DE; area de toque do link do rodape tem altura minima 23px (inalterado desde fases anteriores).

## Regressoes nas paginas existentes
Nenhuma: rodape/cabecalho com md5 identico nas 8, 0 hscroll, 0 mudanca de layout/estrutura no rodape (colunas e alturas consistentes entre as paginas).

## Matriz (hscroll / h1 / lang)
Todas as 8 paginas x EN/PT/DE x 320, 375, 768, 960, 961, 1280, 1920: ✅ (168/168).

## Nao verificado
- Teste via file:// (sem http): sem checagem de 4xx/5xx de servidor, sitemap/canonical nao reverificados nesta fase.
- Contraste AA/axe-core, orientacao paisagem, zoom 200%: nao reexecutados (fora do escopo da mudanca).
- Navegacao real por Tab/Enter/Espaco: foco simulado via .focus(); cliques via .click() sintetico.
- 6 dos 9 screenshots da secao 4 nao abertos visualmente (gerados; mesma pagina/estilo).
- Edge apenas; Firefox/Safari nao testados.

## Como repetir
bash docs/qa/fase-visual-5-2026-12-15/scripts/run.sh ; bash .../run-regress.sh ; bash .../shots-v5.sh
Resumo: summarize5.txt / summarize-regress.txt (PowerShell). Saidas: summary.txt, summary-regress.txt, results*.json.
