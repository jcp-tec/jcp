# Relatório de QA — 2026-12-11 (Fase 5)

VEREDITO: **APROVADO COM RESSALVAS**
AMBIENTE: servidores estáticos locais `python3 -m http.server` nas portas 8811 (cópia de `git archive HEAD` em pasta temporária fora do repo) e 8812 (working tree); Chromium 159 headless via Playwright 1.65 (Linux, Fedora); `axe-core` 4.14 (instalado só no scratchpad, fora do repo). A porta 8765 não foi tocada. Rede externa disponível (Google Fonts carregou; o site publicado foi acessível).
VIEWPORTS TESTADOS (páginas novas, 32 tamanhos × 3 idiomas × 2 páginas = 192 combinações): 320×568, 359/360/361, 375×667, 379/380/381, 414×896, 479/480/481, 559/560/561, 640×720 (equivale a zoom 200% em 1280), 719/720/721, 768×1024, 820×1180, 959/960/961, 1009/1010/1011, 1024×768, 1280×720, 1440×900, 1920×1080, 2560×1440. Paisagem: 667×375, 812×375, 896×414, 1024×768. Mobile emulado (toque/`pointer: coarse`): 320, 375, 414, 768. Páginas existentes (regressão): 1280×720, 768×1024, 375×667.
PÁGINAS TESTADAS: index, solutions, team, about, contact, portfolio, privacy (nova), privacy-social-posting-tool (nova).

## Resumo
Nenhuma regressão nas 6 páginas existentes: acima do rodapé, 0 pixels diferentes em 18/18 comparações contra o baseline; a única mudança é a linha extra do rodapé (+35 px em desktop, +44 px em tablet/mobile). O link "Privacy Policy" está presente, traduzido (EN/PT/DE) e leva a `privacy.html` nas 8 páginas, em desktop e mobile (48/48). Páginas novas: 14 seções, índice, accordion (recolhido, mouse/Enter/Espaço, âncora, sem JS), i18n completo, 0 rolagem horizontal em 192 combinações, 0 alvos de toque <44 px, 0 erros de console/rede e 0 links internos quebrados (115 links). **Item 8: não há diferença** nos cards "Nossas soluções" da home em PT entre o último commit, o working tree e o site publicado (0 px de diferença, todas as medidas idênticas). As ressalvas são os `[PREENCHER]` (bloqueiam publicação, esperados antes do Checkpoint 2) e os hashes `?v=` não carimbados.

## Falhas / achados
| # | Severidade | Página | Viewport | Descrição | Esperado × Obtido | Evidência |
|---|---|---|---|---|---|---|
| 1 | Alta p/ publicação (não é defeito de código) | privacy, privacy-social-posting-tool | todos | 66 + 22 ocorrências de `[PREENCHER...]` (e 4 + 2 `[AVALIAR GDPR]`). Razão social, DPO, bases legais, retenção etc. pendentes. | Esperado antes do Checkpoint 2; bloqueia publicação | `grep -c PREENCHER privacy*.html`; `funcional.json` |
| 2 | Média | todas | n/a | Cache-busting não carimbado. `style.css?v=fb6d0991` e `i18n.js?v=2c0ad064` são os hashes do HEAD, mas os arquivos mudaram (md5 atual: `7c9384b7` e `940cdd15`). O servidor de produção manda `max-age=604800` (ver `stamp-assets.sh`). Visitantes recorrentes receberiam HTML novo com CSS/JS antigos (accordion sem estilo, rótulo do rodapé sem tradução). | `?v=` = md5 do arquivo atual × `?v=` = hash antigo | `md5sum` (comando na seção Como repetir). Correção: rodar `stamp-assets.sh` (o `deploy.sh` já chama e aborta). Esta fase não alterou código, por isso não foi corrigido. |
| 3 | Baixa | privacy | n/a | Só existe 1 grupo no accordion; "vários abertos ao mesmo tempo" não é demonstrável pela UI. Estruturalmente OK: `<details>` sem atributo `name` e sem JS de exclusão. | n/a | `funcional.json` (`nameAttr:[null]`) |
| 4 | Baixa | privacy | n/a | Sem JS, `#internal-tools` não abre o grupo (o clique abre normalmente). Limitação aceita no plano. | n/a | `funcional.json` (`noJs`) |
| 5 | Baixa (pré-existente) | todas | n/a | axe-core: 4 violações idênticas às de `contact.html` (modelo): `color-contrast` do botão WhatsApp flutuante (4,13:1), `heading-order` (h4 do rodapé), `label-content-name-mismatch` (`.lang-switch`), `region` (botão WhatsApp). Todas em header/rodapé/componentes já existentes. Nenhuma violação nos componentes novos. | n/a | `funcional.json` chave `axe` |
| 6 | Baixa (pré-existente) | index (PT) | 1280/1024/375 | "Saiba mais →" não fica alinhado na base entre os 4 cards (varia com a quebra de linha do título/parágrafo). Existe igual no HEAD e no site publicado. É provável origem da percepção de "desalinhado" (ver item 8). | n/a | `item8-cards.json` |
| 7 | Baixa (pré-existente) | todas | n/a | Sem `sitemap.xml`, `canonical` ou `hreflang` (também ausentes no baseline). As URLs novas não têm sitemap onde entrar. | n/a | `ls sitemap.xml` |

Nenhum achado Bloqueante de código.

## Resultados por item
| # | Item | Resultado | Evidência |
|---|---|---|---|
| 1 | Link do rodapé: 8 páginas × EN/PT/DE × desktop/mobile | ✅ 48/48: 1 link por página, texto "Privacy Policy" / "Política de Privacidade" / "Datenschutzerklärung", clique leva a `privacy.html`, `html lang` correto após navegar. Contraste do link: 5,87:1 (`#cbd5e1` sobre `#1e40af`, AA). Alvo em mobile: 44 px de altura (igual aos demais links do rodapé). | `funcional.json` (`footer`) |
| 2a | privacy.html: estrutura | ✅ 1 h1, 14 `.policy-section` (h2 numerados 1 a 14), 14 links no índice, todos com destino existente. "14. Specific policies" é a última seção e o accordion está dentro dela, depois de todas as outras. | `funcional.json` (`privacy`) |
| 2b | Âncoras do índice | ✅ 28/28 (14 × 1280 e 375): o alvo para em `top=96px`, abaixo do header sticky (75/73 px), hash na URL. (Uma primeira medição de 250 ms deu falso "não visível" por causa do scroll suave; refeita aguardando o fim do scroll.) | `ancoras.json`, `scripts/ancoras.js` |
| 2c | Accordion | ✅ Inicial recolhido, lista oculta. Abre e fecha por clique, **Enter** e **Espaço** (3×2 transições). Lista aparece logo abaixo do summary (`listTop = summaryBottom = 429`). `#internal-tools` abre o grupo (carga e `hashchange`). Link "Social Posting Tool" leva a `privacy-social-posting-tool.html`. Sem JS: clique abre e o link fica visível. Vários abertos: ver achado 3. | `funcional.json`; `screenshots/privacy-accordion-aberto-1280.png`, `privacy-hash-internal-tools-1280.png` |
| 2d | Página da ferramenta | ✅ breadcrumb (Privacy Policy › Internal Tools › Social Posting Tool, com `aria-current`), clique no breadcrumb e no "Back to Privacy Policies" volta a `privacy.html` (`#internal-tools` abre o grupo), 7 seções + "Updates to this policy" (8 h2), link "Read the General Privacy Policy" leva a `privacy.html`. | `funcional.json` (`tool`) |
| 3 | i18n EN/PT/DE | ✅ `html lang`, `title` e meta traduzem nas 8 páginas. Nas páginas novas só ficam em EN: marca "Just Code People", CNPJ, e-mail, site, `@just.code.people`, "Language / Idioma / Sprache", "WhatsApp", "Social Posting Tool" (nome próprio, DE) e os marcadores `[PREENCHER]`/`[AVALIAR GDPR]` (esperados). Nenhuma chave de conteúdo sem tradução. "Team" no menu em DE e alguns alt/nomes são pré-existentes. Persistência: escolhendo DE na home e navegando (solutions, privacy, ferramenta, contact, clique no rodapé), o idioma permanece; trocar para PT na privacy persiste na ferramenta. | `funcional.json` (`i18n`, `persist`); `screenshots/i18n-*-pt/de-1280-topo.png` |
| 4 | Responsividade (páginas novas) | ✅ Rolagem horizontal: 0/192 e 0/8 em paisagem. Elementos além da borda: 0. Texto cortado: 0 (único "clipped" é o `overflow:hidden` do `.hero`, por desenho). Hambúrguer ativo em ≤1010 e desligado em ≥1011; abre/fecha com `aria-expanded` em 320/375/414/768. Alvos de toque (mobile emulado): 0 elementos <44×44 em main/rodapé/header nos 4 viewports × 2 páginas. Fonte do texto: 16 px em ≤720, até 19,2 px em desktop. Largura de leitura: coluna máx. 820 px (~92 caracteres) em telas grandes. 640 px (zoom 200%): sem perda. | `responsivo.json`; `screenshots/privacy*/<LxA>.png` (7 por página); `menu-aberto-*.png`; `paisagem-*.png` |
| 5 | Acessibilidade | ✅ 1 h1 por página, sem saltos de nível no conteúdo (rodapé usa h4, igual ao site), 0 imagens sem alt, `lang` correto. Summary exposto como `DisclosureTriangle` com `expanded=true/false` (AX tree do Chromium). Foco visível: `outline: solid 3px rgb(37,99,235)`, offset 3 px, `:focus-visible` verdadeiro; 33 paradas de Tab, 0 sem indicador, sem armadilha, termina saindo do documento; ordem lógica (header, índice 1..14, summary, rodapé, WhatsApp). Contraste AA: 0 reprovações nos textos do conteúdo e do rodapé (hero excluído da medição; é o mesmo componente das outras páginas). axe-core: sem violações novas (achado 5). | `funcional.json` (`a11y`, `axe`, `privacy.tabOrder`); `screenshots/privacy-foco-summary-1280.png` |
| 6 | Console/rede/links | ✅ 8 páginas × 3 idiomas: 0 erros/avisos de console, 0 respostas ≥400, 0 requests falhos. 115 links coletados, 0 quebrados (arquivos e âncoras). Links externos não verificados. | `funcional.json` (`net`); `atual/findings.json` (`console:0 http:0 failed:0 brokenLinks:0 hscroll:0`) |
| 7 | Regressão visual | ✅ Ver seção abaixo. | `regressao.json`, `footer_tops.json` |
| 8 | Home PT, cards "Nossas soluções" | ✅ **Sem diferença.** Ver seção abaixo. | `item8-cards.json`, `item8-publicado-vs-local.json`, `screenshots/item8-*` |
| 9 | git | ✅ `git diff --stat`: about, contact, index, portfolio, solutions, team (+1 linha cada, o `<li>` do rodapé), `assets/css/style.css` (+77), `assets/js/i18n.js` (+2). 85 inserções, 0 remoções. Novos (não rastreados): `privacy.html`, `privacy-social-posting-tool.html`, `CLAUDE.md`, `docs/`. `main.js`, `hero-motion.js`, `deploy.sh`, `stamp-assets.sh` não foram alterados. Matriz de arquivos do plano: respeitada. | `git diff --numstat` |

## Regressões nas páginas existentes
**Nenhuma.**
- Região acima do rodapé, EN página inteira, baseline × atual: **0 pixels diferentes em 18/18** (6 páginas × 3 viewports).
- Altura da página: +35 px (1280) e +44 px (768 e 375) em todas as 6 páginas, exatamente a linha extra do rodapé. A barra de copyright (últimos 60 px) é idêntica nas 18 imagens. O primeiro pixel diferente no rodapé fica na posição da nova linha (por ex. contact 1280: y=1588, rodapé começa em 1304).
- DOM: `diff` de cada página contra HEAD = 1 linha (`<li>🔒 <a href="privacy.html">Privacy Policy</a></li>`). O CSS novo só acrescenta seletores `.policy*` (nenhum seletor do site foi tocado).
- **Flakiness do hero animado (não é regressão):** nos cabeçalhos PT/DE, 7 de 36 diferem do baseline, todos a 768×1024 (e 1 caso em 375, `index` EN, região 96×96 px em y≈4406). A prova de que é ruído: recapturei o **HEAD limpo** (porta 8811) e ele também difere do baseline (`about` DE 768: baseline×HEAD-recapturado 39 652 px, baseline×atual 98 052 px, mesma ordem de grandeza e mesmo hero). Em HEAD×HEAD a diferença aparece com código idêntico. No `index` 375, baseline×HEAD-recapturado = 8 990 px e atual = baseline (0 px). Conclusão: oscilação de animação, não alteração.
- Limitação: o baseline cobre só 3 viewports e a página inteira só em EN; PT/DE só topo e rodapé. Hambúrguer aberto e dropdown de idioma das páginas existentes não estão no baseline.

## Item 8: home em PT, cards "Nossas soluções"
Método: `git archive HEAD` extraído em `/tmp/claude-1001/s/595127868421/scratchpad/head` (fora do repo), servido na 8811; working tree na 8812; e, como terceira referência, o site publicado `https://www.justcodepeople.com`. Idioma PT via `localStorage`, `reducedMotion: reduce`, mesmo script nos três (`scripts/item8-cards.js`, `scripts/item8-publicado.js`). Medidos com `getBoundingClientRect` + `getComputedStyle`: seção, grid, e por card o `top`, altura, `h3`, `p`, "Saiba mais" e `transform`.

Resultado: **0 diferenças** em todas as propriedades medidas, nos 4 viewports × (normal e hover no 2º card), nas duas comparações (HEAD × working tree e publicado × working tree). Pixels diferentes nos recortes da seção: **0** nas 16 imagens.

| Viewport | grid (colunas) | top card (HEAD = atual = publicado) | altura card | "Saiba mais" top relativo ao card (cards 1..4) |
|---|---|---|---|---|
| 1280 | 4 × 262 px | 1077,02 | 347,02 | 291,2 / 291,2 / 291,2 / **266,4** |
| 1024 | 4 × 223 px | 1024,36 | 371,81 | **316,0** / 291,2 / 291,2 / 291,2 |
| 768 | 2 × 346 px | 896,84 e 1237,75 | 312,91 | 235,9 em todos |
| 375 | 1 × 327 px | 916,34 / 1285,77 / 1626,67 / 1967,58 | 341,42 e 3 × 312,91 | 264,4 / 235,9 / 235,9 / 235,9 |

Hover (1280, 2º card): `transform: matrix(1,0,0,1,0,-6)`, ou seja, sobe 6 px (top 1071,02 contra 1077,02) e a altura se mantém em 347,02; igual no HEAD e no publicado. Regra: `.card:hover { transform: translateY(-6px) ... }` (style.css linha 219, já existente).

Causa da percepção de desalinhamento (se houver): **não é regressão desta entrega**. A "variação" do "Saiba mais" entre cards (24,8 px em 1280 no 4º card; 24,8 px no 1º card em 1024; 28,5 px no 1º card em 375) existe de forma idêntica no último commit e no site publicado. A regra efetiva é `.card` (`display: block`, `padding: 2rem 1.75rem`) dentro de `.grid.grid-4`: o link `.btn-link` segue o fluxo do texto e não é empurrado para a base do card, então a posição varia conforme o título/parágrafo do PT quebre em 2 ou 3 linhas (`h3` de 57,03 px contra 28,52 px; `p` de 99,19 contra 74,39 px). Nenhuma regra do bloco `.policy*` (linhas 1178-1254) toca `.card`, `.grid` ou `.btn-link` fora de `.policy`. Se o usuário vê um desalinhamento, a hipótese mais forte é essa característica antiga, ou cache do navegador. Isto não foi corrigido (regra do QA).
Observação: "versão publicada" = o que `www.justcodepeople.com` serviu em 2026-12-11 18:17 UTC; igual ao HEAD.
Imagens: `screenshots/item8-lado-a-lado-<vp>[-hover].png` (HEAD | atual) e `screenshots/item8-publicado-vs-local-<vp>[-hover].png`.

## Matriz de resultados (páginas novas, rolagem horizontal e layout; EN/PT/DE)
| Página \ Viewport | 320 | 359-361 | 375 | 379-381 | 414 | 479-481 | 559-561 | 640 | 719-721 | 768 | 820 | 959-961 | 1009-1011 | 1024 | 1280 | 1440 | 1920 | 2560 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| privacy | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| privacy-social-posting-tool | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| index, solutions, team, about, contact, portfolio (regressão) | ➖ | ➖ | ✅ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ✅ | ➖ | ➖ | ➖ | ➖ | ✅ | ➖ | ➖ | ➖ |

## Não verificado
- Links externos (wa.me, Instagram, LinkedIn, sites de clientes): fora do escopo, sem checagem.
- Regressão visual das páginas existentes fora de 1280/768/375 (a matriz completa só foi medida nas páginas novas; as existentes só têm baseline em 3 viewports). Também não verifiquei o menu aberto e o dropdown de idioma nelas.
- Zoom 200% real do navegador: aproximado com viewport de 640 px.
- Safari/Firefox, aparelhos reais e leitor de tela real (só a árvore de acessibilidade do Chromium).
- Contraste do texto sobre o hero (fundo com gradiente) não calculado; é o mesmo componente das demais páginas.
- Conteúdo jurídico: correção e completude dos textos não avaliadas (depende do jurídico/DPO).
- Comportamento com `max-age` em produção (achado 2) e carregamento a partir de subpasta (as páginas novas estão na raiz).
- Múltiplos grupos abertos na UI: só existe 1 grupo.

## Como repetir
```bash
S=/tmp/claude-1001/s/595127868421/scratchpad
export NODE_PATH=$S/pw/node_modules
cd /home/estagio01/Documents/jcp
python3 -m http.server 8812 --bind 127.0.0.1 &            # working tree
mkdir -p $S/head && git archive HEAD | tar -x -C $S/head
(cd $S/head && python3 -m http.server 8811 --bind 127.0.0.1 &)   # ultimo commit
cd docs/qa/fase5
node scripts/funcional.js          # itens 1,2,3,5,6  -> funcional.json
node scripts/ancoras.js            # item 2b
node scripts/responsivo.js         # item 4           -> responsivo.json
node scripts/item8-cards.js        # item 8 (HEAD x atual); item8-publicado.js (publicado x atual)
cd ../scripts && node capture.js fase5/atual --base http://127.0.0.1:8812
node capture.js fase5/head-recaptura --base http://127.0.0.1:8811 --pages about,contact,index,portfolio,solutions,team
cd ../fase5 && node scripts/footer_tops.js && python3 scripts/regressao.py
md5sum ../../assets/css/style.css ../../assets/js/i18n.js | cut -c1-8   # compare com ?v= nos HTML
kill %1 %2                         # encerre apenas os servidores iniciados por voce
```
Artefatos em `docs/qa/fase5/`: `funcional.json`, `ancoras.json`, `responsivo.json`, `item8-cards.json`, `item8-publicado-vs-local.json`, `regressao.json`, `footer_tops.json`, `atual/`, `head-recaptura/`, `screenshots/`, `scripts/`.
