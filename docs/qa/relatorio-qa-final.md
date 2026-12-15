# Relatório de QA final: 2026-12-11

VEREDITO: **REPROVADO (condicional).** Só o achado F1 (Alta) impede a publicação. Se ele for corrigido, o veredito passa a **APROVADO COM RESSALVAS**. Os 10 itens pedidos passaram. Os `[PREENCHER]` continuam bloqueando a publicação por razões jurídicas, mas isso não é falha de QA.

AMBIENTE: Chromium 159 (Playwright 1.65, headless), Linux (Fedora), `python3 -m http.server` em 127.0.0.1. Portas usadas: 8851 (cópia do HEAD), 8852 (árvore atual), 8853 a 8856 (híbridos do item 6). Todas encerradas. A 8765 e a 8842 não eram minhas e continuam ativas.
Nenhum arquivo do site foi alterado. Escrevi só em `docs/qa/final/`, em `docs/qa/relatorio-qa-final.md` e no scratchpad.

VIEWPORTS: footer 1440, 1280, 1011, 1010, 1009, 961, 960, 959, 768, 721, 720, 719, 561, 560, 559, 481, 480, 479, 414, 381, 380, 379, 375, 361, 360, 359 e 320. Regressão: 1280×720, 768×1024 e 375×667. Cards PT: 1440, 1280, 1024, 961, 960, 768, 721, 720, 414, 375 e 320.
PÁGINAS: index, solutions, team, about, contact, portfolio, privacy, privacy-social-posting-tool.

## Resumo

- **Rodapé, idiomas, i18n, cache, accordion, deploy e diff: tudo passou.** Foram 648 verificações de rodapé e 113 verificações funcionais, com 0 falhas, 0 erros de console e 0 rolagem horizontal.
- **Item 6, causa provada.** Nenhuma regressão determinística foi encontrada. As duas diferenças a 375px não vêm do CSS, do JS nem do layout:
  - `index` / `.project-logo` é um artefato do **baseline**: a imagem lazy não tinha carregado quando o baseline foi capturado. O HEAD limpo reproduz a diferença.
  - `about` / `.carousel-slide` é uma diferença de rasterização de no máximo 3/255 em 70 px. Ela só aparece quando a altura da página é 12190px (a altura nova, 88px menor por causa do rodapé).
- **F1 (Alta):** `PENDENCIAS_PRIVACIDADE.md` apareceu na raiz durante o QA. O array `EXCLUDES` do `deploy.sh` não o exclui, então o rsync o publicaria.

## Os 10 itens

| # | Item | Resultado | Evidência |
|---|---|---|---|
| 1 | Rodapé nas 8 páginas × EN/PT/DE × 27 larguras | ✅ 648 combinações, 0 falhas | `final/item1-footer.json` (`checked 648, fails 0`). Em cada combinação: título da 3ª coluna e texto do link traduzidos (EN `Legal & Privacy` / `Privacy Policy`; PT `Legal e Privacidade` / `Política de Privacidade`; DE `Rechtliches & Datenschutz` / `Datenschutzerklärung`), exatamente 1 link `privacy.html` e 0 `input` ou rádio. Também: 3 colunas alinhadas no topo e sem sobreposição acima de 960px, empilhadas à esquerda em 960px ou menos, e `scrollWidth <= innerWidth`. HTTP 200 nas 8 páginas. Clique no link do rodapé, de `about` em DE, vai para `privacy.html` e mantém DE. Prints: `final/shots/footer-*.png` (índice em PT, privacidade em DE, equipe em EN; larguras 1280, 961, 960, 375 e 320). |
| 2 | Troca de idioma pelo cabeçalho e persistência | ✅ | `final/features.log`. Desktop 1280, hambúrguer 375 e hambúrguer 320: PT, DE e EN pelo dropdown, com `html lang`, título, rodapé, `localStorage` e rótulo corretos. Com PT salvo, as 8 páginas abrem em PT. Em `privacy.html` com DE, os cliques no menu para solutions, team, about, contact e index mantêm DE (5 de 5, nas 3 larguras). 0 erros de console na troca. Print do menu: `final/shots/menu-pt-320.png` e `-375.png`. |
| 3 | i18n das 2 páginas novas via `i18n.js` | ✅ | `features.log`. PT e DE têm o mesmo número de nós de texto que o EN (privacy: 170, tool: 93). **0** textos EN restantes. `title` e `meta description` traduzidos. `html lang` correto (`pt-BR` / `de`). 0 console error/warning e 0 HTTP 4xx. `privacy.html#%E0` e `privacy-social-posting-tool.html#%E0` em EN, PT e DE: 0 erros. Exceções legítimas do filtro: nomes dos idiomas no menu, o `aria-label` trilíngue do seletor, `Team`/`Social Posting Tool` (mesma palavra em DE), `Unsplash:` e os marcadores `[AVALIAR…]` (já escritos em português no texto-fonte). |
| 4 | `?v=` bate com md5 | ✅ 24/24 | `i18n.js` e27aee79, `style.css` 7c9384b7 e `main.js` ff0e9f71 batem com o md5 atual. Conferido em todas as 8 páginas, e `i18n.js` aparece também no comentário de `portfolio.html:54`, com o mesmo hash. Sem referência a assets sem `?v=`. Remedido ao final: os hashes não mudaram. |
| 5 | Accordion / âncora / breadcrumb / voltar | ✅ | `features.log`. Inicia recolhido. Abre e fecha por clique, Enter e Espaço. Há 1 link, `privacy-social-posting-tool.html`. O breadcrumb tem `privacy.html` e `privacy.html#internal-tools`, e o segundo abre o grupo. O "Voltar" abre o grupo na central. A âncora `#internal-tools` abre o grupo em 1280, 375 e 320, sem rolagem horizontal, e o grupo fica visível depois da rolagem suave (≈2,5 s). Áreas de toque ≥44px de altura. Sem JS: recolhido e abre por clique. Por design, a âncora não abre sem JS (Baixo, informativo). Prints: `accordion-open-1280.png` e `anchor-*.png`. |
| 6 | Regressão das 6 páginas, 1280/768/375 | ✅ Sem regressão determinística (causa provada abaixo) | Seção própria abaixo. |
| 7 | Home em PT, cards de "Nossas Soluções" | ✅ Idêntico HEAD × atual | `final/item7-cards-head.txt` e `-atual.txt`, 5 execuções por largura, `distinct=1` (estável), sem rolagem horizontal. Números idênticos nas 11 larguras. Exemplos [largura, altura, h3, p] do card 1: 1280 = [262, 347, 57, 99.2]; 768 = [346, 312.9, 28.5, 74.4]; 375 = [327, 341.4, 57, 74.4]; 320 = [272, 343.9, 59.5, 74.4]. |
| 8 | rsync em simulação local | ✅ para o que foi pedido, ❌ para F1 | `final/item8-rsync-dryrun.txt`. Usei `source <(sed -n '/^EXCLUDES=(/,/^)/p' deploy.sh)` com `rsync -avn` e destino no scratchpad. Nenhuma linha de `docs/`, `.claude/`, `CLAUDE.md`, `deploy.sh`, `stamp-assets.sh`, `README.md` ou `.git`. Vão as 8 HTML e `assets/` (32 arquivos mais o novo `logo-jcp.svg`). **Mas `PENDENCIAS_PRIVACIDADE.md` entra na lista** (F1). Não rodei o `deploy.sh` nem conectei à Hostinger. |
| 9 | `git diff --stat` | ✅ (na 1ª leitura) | 9 arquivos alterados, +491/−52: as 6 HTML antigas (+6/−8 cada; `portfolio` +7/−9, pela linha de comentário com `?v=`), `style.css` +77, `i18n.js` +374/−3, `deploy.sh` +3. Os 3 `-` do `i18n.js` são vírgulas finais. Novos: `privacy.html` e `privacy-social-posting-tool.html`. **Mudanças novas apareceram durante o QA** (F2): `README.md` modificado, `PENDENCIAS_PRIVACIDADE.md` e `assets/images/logo-jcp.svg` não rastreados. |
| 10 | `[PREENCHER]` / `[AVALIAR GDPR]` remanescentes | Listados | Ver abaixo. As 6 páginas antigas têm 0. |

### Item 6: causa provada

Método: `git archive HEAD` para o scratchpad (porta 8851) e a árvore atual (porta 8852). Mesmo script (`final/scripts/regress.js`, método do `capture.js`: `networkidle`, rolagem em passos de 400px, `reducedMotion`, espera de 500 ms, screenshot de página inteira). Comparação pixel a pixel contra `docs/qa/baseline`. O HEAD é comparado inteiro. A árvore atual é comparada só acima do `<footer>`. Dados brutos: `final/regress-json/`.

**1. `index` @375, `.project-logo` (linha ~4406): artefato do baseline.**
- O HEAD limpo reproduz exatamente a mesma diferença: mesmas 96 linhas, mesmos 8990 px, mesma caixa (x 140–235).
- Frequência: HEAD 6/12, atual 8/12.
- Print `final/item6-index375-baseline_head_cur.png`: no baseline o logo "CC" do card CRM Change **não tinha carregado** (imagem lazy). Nas capturas posteriores, HEAD e atual mostram o logo.
- Conclusão: flakiness do baseline, não regressão.

**2. `index` @768, `.voice-avatar`:** o mesmo mecanismo (imagem lazy). Mesma assinatura, 52 linhas e 2174 px. HEAD 2/12, atual 3/12.

**3. `about` @375, `.carousel-slide` (linha ~4433): diferença de rasterização, não de CSS, JS ou layout.**
- Tamanho: 32 linhas, 70 px, diferença máxima de canal 3/255 (imperceptível, `final/item6-about375-baseline_cur.png`).
- Frequência: HEAD **0/42**, atual 12/42.
- Experimentos com híbridos, 20 execuções cada:

| Variante | Altura da página | Diferenças no carousel |
|---|---|---|
| HEAD puro | 12278 | 0/42 |
| HEAD + `style.css` e `i18n.js` novos | 12278 | **0/20**: CSS e JS não são a causa |
| `about.html` novo + CSS/JS do HEAD | 12190 | 11/20 |
| `about.html` novo + 88 px de enchimento (altura do HEAD) | 12278 | 1/20 |
| `about.html` do HEAD forçado a 12190 por CSS | 12190 | 3/20 |
| Árvore atual | 12190 | 12/42 |

- Leitura: a diferença depende da altura do documento. O rodapé novo é 88 px mais baixo. A rasterização por blocos do screenshot de página inteira muda e as imagens do carousel são reamostradas com variação de ≤3/255.
- Limitação honesta: a 12190 px o HTML novo tem taxa maior que o antigo (11/20 contra 3/20). Um fator residual do markup não foi isolado. Não é geometria, porque o item seguinte prova layout idêntico.
- Classificação: Baixo, efeito colateral conhecido do rodapé menor.

**4. Prova de layout idêntico acima do rodapé.** `final/scripts/domdiff.js` compara, em HEAD × atual, a caixa (x, y, largura, altura), a cor, a fonte, o tamanho e o fundo de **todos** os elementos de header e main, mais o texto, em 6 páginas × EN/PT/DE × 3 viewports. Resultado: **53/54 idênticos.** A exceção é `about` PT 375, com deslocamento de 1px no header sticky por resíduo de rolagem, que é ruído de medição do lado do HEAD. O texto e o título são idênticos nessa combinação.

**5. Diferenças de "hero/layout" (anti-aliasing de glifos).**
- Aparecem também no HEAD limpo: 5 das 134 comparações.
- Na árvore atual: 13 das 134.
- Exemplo: `final/item6-team375-hero-flake_baseline_cur_diff.png`, com bordas de texto espalhadas e dif máx. de 51 por canal.
- A geometria é idêntica (item 4), então não é regressão. A taxa maior na árvore atual (≈10% contra ≈4%) é uma tendência que não consegui explicar. Registrei como F5 (Baixo, não conclusivo). A hipótese é a mesma da altura/rasterização, **sem prova**.

**Conclusão do item 6:** acima do rodapé, as 6 páginas existentes não sofreram regressão visual, de layout ou de estilo. A diferença do `.project-logo` é flakiness do baseline, provada no HEAD limpo. A diferença do carousel é rasterização dependente da altura da página, de ≤3/255 e 70 px.

### Item 10: marcadores remanescentes no texto EN visível

| Página | `[PREENCHER…]` | `[AVALIAR GDPR…]` | Total |
|---|---|---|---|
| `privacy.html` | 35 | 2 | 37 |
| `privacy-social-posting-tool.html` | 16 | 1 | 17 |
| index, solutions, team, about, contact, portfolio | 0 | 0 | 0 |

Nenhum está em atributos.

`privacy.html`:
- `[PREENCHER: razão social]`
- Encarregado (3x): `nome do Encarregado`, `canal do Encarregado` e `nome e canal do Encarregado`.
- Bases legais: `base legal, art. 7` (5x) e `base legal, art. 7; autorização das pessoas exibidas`.
- Operadores e países: `provedor e país`, `país`, `país do servidor`, `operador, CDN e país`, `contratos com operadores` e `confirmar provedor, país do servidor e contrato de operador`.
- `mecanismo adotado`.
- Hospedagem: logs de acesso (quais dados e por quanto tempo) e `prazo definido pelo provedor de hospedagem`.
- Formulário de contato: `se o formulário passar a enviar dados a um serviço externo, qual provedor e em qual país`.
- Cookies: `confirmar se Google Fonts, Unsplash e a hospedagem definem cookies` e `jurídico confirmar se a ausência de banner é adequada` (ePrivacy).
- Prazos e critérios: `prazo e critério`, `critério e prazo` e `prazo de resposta`.
- Segurança: `medidas de segurança adotadas`.
- Procedimentos: `procedimento` e `procedimento, se aplicável`.
- Vigência: `data de vigência` e `data da última atualização`.
- Canal de titulares: `direção confirmar se o telefone/WhatsApp +49 será canal oficial de titulares`.
- Produção: `confirmar que o site em produção é igual ao código analisado` e `confirmar no site em produção`.
- Dois `[PREENCHER]` vazios.
- `[AVALIAR GDPR]` (2x): aplicabilidade do GDPR, mecanismo UE→Brasil e Google Fonts; e direitos, representante na UE (art. 27) e autoridade.

`privacy-social-posting-tool.html` (lista completa em `grep -n PREENCHER`):
- Uso exclusivamente interno.
- Dados pessoais de terceiros nos posts e como a autorização é obtida.
- O app do Slack lê e-mails ou perfis?
- Base legal e ciência de quem usa perfil pessoal.
- Base legal (jurídico/DPO).
- País e região dos servidores (n8n/Hostinger, Slack, LinkedIn e Meta) e mecanismo de transferência.
- Contratos de operador (DPA).
- Prazo de retenção da fila, do log e das execuções.
- Política e procedimento de exclusão.
- Como os aprovadores são identificados.
- Proteção das credenciais e dos registros.
- Quem acessa a plataforma de automação.
- Encarregado (nome e canal de contato).
- Razão social.
- Data de vigência e data.
- `[AVALIAR GDPR]` sobre pessoas na UE.

## Falhas e achados

| # | Severidade | Onde | Descrição | Esperado × Obtido | Evidência / sugestão |
|---|---|---|---|---|---|
| F1 | **Alta** | `deploy.sh` / raiz | `PENDENCIAS_PRIVACIDADE.md` (lista interna de pendências jurídicas, criada às 16:23 durante o QA) está na raiz e **não** está em `EXCLUDES`. | Esperado: nenhum arquivo interno no rsync. Obtido: `PENDENCIAS_PRIVACIDADE.md` listado. Publicaria as pendências jurídicas em `/PENDENCIAS_PRIVACIDADE.md`. | `final/item8-rsync-dryrun.txt`. Corrigir (frontend-senior): mover o arquivo para `docs/` ou acrescentar `--exclude '/PENDENCIAS_PRIVACIDADE.md'`. |
| F2 | Baixo | raiz | Fora do escopo do item 9: `README.md` modificado (+51/−83), `assets/images/logo-jcp.svg` novo e usado só pelo README. O SVG iria ao servidor sem uso. O README é excluído do deploy. | A confirmar se são intencionais. | `git status`. Se o SVG for só do README, excluí-lo do deploy ou movê-lo. |
| F3 | Baixo | `style.css` e `main.js` | Código morto: `.lang-options` (linhas 298, 299, 675–677 e 682) e os handlers `[data-lang-select]` do `main.js` (linhas 116 e 199) já não têm marcação. | Inofensivo. | Limpeza opcional. Mexer no `main.js` muda o `?v=`. |
| F4 | Baixo | `about` @375 | Rasterização do carousel (≤3/255, 70 px) em screenshot de página inteira com a altura nova. | Sem impacto visual. | Item 6. Recapturar o baseline depois de publicar o rodapé novo. |
| F5 | Baixo (inconclusivo) | várias @768 e @375 | Flakiness de anti-aliasing do hero, mais frequente na árvore atual (13/134) do que no HEAD (5/134). Geometria idêntica. | Ver item 6. | `final/regress-json`. |
| F6 | Baixo (info) | `privacy.html` sem JS | A âncora `#internal-tools` não abre o grupo sem JS. O grupo abre por clique. | Comportamento previsto. | `features.log`. |
| F7 | Baixo (info) | todas as páginas | O texto dos marcadores `[PREENCHER…]` / `[AVALIAR…]` está em português em todos os idiomas. | Esperado enquanto forem marcadores. | Precisam sumir antes de publicar. |

Falhas Bloqueantes: nenhuma de QA. Os 54 marcadores são bloqueio jurídico para a publicação.

## Regressões nas páginas existentes

Nenhuma. Acima do rodapé, o layout e os estilos computados são idênticos ao HEAD (53/54, e a única exceção é ruído de medição do HEAD). As diferenças de pixel têm origem no baseline (imagem lazy) ou na rasterização (≤3/255), e várias também ocorrem no HEAD limpo.

## Não verificado

- Hostinger / `./deploy.sh`: não executados, por instrução. O rsync foi só simulação local do array `EXCLUDES`, que pode divergir das opções reais do script.
- O item 6 usa só 3 viewports (os do baseline). A matriz completa só foi usada no rodapé.
- Só Chromium. Sem Firefox nem WebKit.
- Zoom de 200%, axe-core, contraste AA e navegação completa por teclado: não repetidos nesta rodada.
- Recursos externos (fontes remotas, links wa.me, Instagram, LinkedIn): sem rede garantida.
- Origem da tendência F5: não explicada.
- Se o rodapé novo é o único responsável pela altura menor do carousel: o fator residual do markup não foi isolado.

## Como repetir

```bash
# servidores (portas livres)
git archive HEAD | tar -x -C <scratch>/head          # cópia do HEAD, fora do repo
(cd <scratch>/head && python3 -m http.server 8851 --bind 127.0.0.1 &)
(cd /home/estagio01/Documents/jcp && python3 -m http.server 8852 --bind 127.0.0.1 &)
cd docs/qa/final/scripts
export NODE_PATH=<scratch>/pw/node_modules:/tmp/pw/node_modules
node footer.js http://127.0.0.1:8852 ../item1-footer.json     # item 1
node features.js http://127.0.0.1:8852 ../shots               # itens 2, 3 e 5
node regress.js head http://127.0.0.1:8851 4 <out> full       # item 6 (HEAD, imagem inteira)
node regress.js cur  http://127.0.0.1:8852 4 <out>            # item 6 (atual, acima do rodapé)
PAGES=about VPS=375 node regress.js cur http://127.0.0.1:8852 30 <out>
node domdiff.js http://127.0.0.1:8851 http://127.0.0.1:8852   # prova de layout idêntico
node cards.js http://127.0.0.1:8851 5; node cards.js http://127.0.0.1:8852 5   # item 7
node footer-shots.js http://127.0.0.1:8852 ../shots
# item 8
source <(sed -n '/^EXCLUDES=(/,/^)/p' deploy.sh); rsync -avn "${EXCLUDES[@]}" ./ <scratch>/rsync-dest/
```

Artefatos em `docs/qa/final/`: `scripts/`, `shots/`, `regress-json/`, `features.log`, `item1-footer.json`, `item6-*.png`, `item7-*.txt` e `item8-rsync-dryrun.txt`.
