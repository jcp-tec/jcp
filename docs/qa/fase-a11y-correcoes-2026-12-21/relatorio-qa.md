# Relatório de QA — 2026-12-21 (re-teste das correções de acessibilidade)

VEREDITO: **APROVADO COM RESSALVAS**. As 4 falhas Alta da fase anterior estão corrigidas e comprovadas. Não surgiu violação axe nova nem regressão visual além do botão do WhatsApp (um tom mais escuro, como esperado). As ressalvas são 1 regressão Média de feedback de hover do WhatsApp, 1 problema Média que já existia (dropdown de idiomas cortado no mobile) e mudanças de conteúdo jurídico não commitadas que estão fora do escopo deste re-teste.

FERRAMENTAL: nível 1. Node v26.15.1, Playwright 1.66.1 com `channel: 'chrome'` (Chrome 159 do sistema), @axe-core/playwright 4.14.1. Nada foi instalado. Não verificado por esse nível: leitor de tela, Safari/Firefox, dispositivo real (ver "Não verificado").
AMBIENTE: Windows 11, Git Bash, servidor estático Node puro. Working tree em `127.0.0.1:4180`, baseline em `127.0.0.1:4181` (`git archive a837be9` extraído para o scratchpad, sem tocar o working tree; script `scripts/server-root.mjs`). A suíte oficial `npm test` usa a porta 4173. Os 3 servidores foram encerrados (só os que eu iniciei, por PID de porta). `reducedMotion: reduce` na maior parte; locale `en-US`.
VIEWPORTS: 375×667, 768×1024, 1280×800 (visual e DOM); 320, 375, 414, 720, 721, 768, 960, 1280 (WhatsApp e dropdown); suíte completa `npm test` com a matriz de 36 viewports (±1px dos breakpoints, zoom).
IDIOMAS: EN, PT, DE. PÁGINAS: as 8.
CÓDIGO DO SITE: não alterado. Sem checkout, commit ou push.

## Resumo
`npm test` completo: **183 passam, 0 falham** (antes: 182 + 1 falha intencional; a falha de "trocar idioma por teclado" virou passe). Meus testes de comportamento: **372 verificações, 0 falhas** (seletor por teclado/mouse, Esc em camadas, 3 idiomas × desktop/mobile, 8 páginas). axe: as 3 regras serious/Alta com violação (`color-contrast` do WhatsApp, `label-content-name-mismatch` do `.lang-switch`, `aria-input-field-name` do `.lang-menu`) sumiram nos 88 estados; a 4ª Alta era a de teclado, também resolvida. Comparação com o baseline `a837be9`: nas 6 páginas sem mudança de conteúdo × 3 idiomas × 3 viewports (54 combinações) as únicas diferenças computadas são a cor do WhatsApp, o `aria-label` do `.lang-switch` e os `id` novos do menu.

## Verificação das 5 mudanças pedidas

| # | Mudança | Resultado | Evidência |
|---|---|---|---|
| 1 | Seletor por teclado (Enter/Espaço/setas/Home/End/Esc/Tab, foco devolvido, `aria-activedescendant`, `aria-controls`) | **OK** em EN/PT/DE, desktop e mobile, nas 8 páginas. Enter e Espaço abrem e levam o foco à lista; `activedescendant` = idioma atual ao abrir; ↓/↑/Home/End movem e param nos limites; Enter/Espaço selecionam e devolvem o foco ao botão; `html lang` (`pt-BR`/`de`), título, h1, meta description, `aria-selected` e `localStorage["jcp-lang"]` mudam; recarregar mantém; EN→PT→DE→EN reconstitui o texto original (idêntico). Tab e Shift+Tab saem sem armadilha. Mouse (abrir, escolher, clicar fora) ainda funciona. Ressalva Baixa (#B1). | `evidencias/teclado-idioma-atual.json` (checks e log), `evidencias/npm-test-completo.log` |
| 2 | `--color-whatsapp` #0e7a6d | **OK**. Contraste medido do label: **5,22:1** (antes 4,14) em 721, 960 e 1280 (e 375 sem label, glifo). Foco por teclado: outline 3 px navy, presente. **Hover perdeu o feedback** (achado #A1). | `evidencias/whatsapp-contraste-hover.json`, `screenshots/atual/whatsapp-*.png` |
| 3 | `aria-label` do `.lang-switch` "EN, Language"/"PT, Idioma"/"DE, Sprache" | **OK**. Começa com o texto visível (EN/PT/DE); troca junto com o idioma; axe `label-content-name-mismatch` como violação: 0 (antes 62). | `teclado-idioma-atual.json`, `axe-diff.json` |
| 4 | `.lang-menu` com `aria-label` traduzido | **OK** ("Language"/"Idioma"/"Sprache"); `aria-input-field-name`: 0 (antes 17); `aria-controls` aponta o `id="lang-menu"`, `id`s das opções únicos. | idem |
| 5 | Esc fecha o hambúrguer e devolve o foco ao `.nav-toggle` | **OK**. Com o seletor aberto dentro do hambúrguer aberto: o 1º Esc fecha só o seletor (hambúrguer segue aberto, foco no botão de idioma), o 2º fecha o hambúrguer (foco no toggle). Esc com foco num link do menu → foco no toggle; com foco fora do header → fecha sem roubar foco; com tudo fechado → não faz nada. Esc no carrossel não interfere. | `teclado-idioma-atual.json` (grupos `mobile/*` e `laterais`) |

## Falhas e achados

Severidade pelo critério do orquestrador (axe critical/serious → Alta; moderate → Média; minor → Baixa). "Pré-existente" = idêntico no baseline.

| # | Sev. | Página | Viewport | Idioma | Descrição | Esperado × Obtido | Evidência | Sugestão |
|---|---|---|---|---|---|---|---|---|
| A1 | **Média** (regressão introduzida pela correção) | todas (`.whatsapp-float`, `assets/css/style.css:1171-1176`) | todos | todos | O hover do botão do WhatsApp **não tem mais nenhum feedback visual**. A cor de hover foi removida e restou só `transform: scale(1.06)`, mas a animação de entrada `jcpWhatsappIn ... both` (linha 1170) mantém `transform: scale(1)` para sempre (keyframes têm prioridade sobre `:hover`), então o scale nunca aparece. Medido no hover: `transform: matrix(1,0,0,1,0,0)`, cor igual. Com `prefers-reduced-motion: reduce` o scale também é anulado (linha 1189). No baseline o scale já era inerte, mas a cor mudava, então havia feedback. Foco por teclado continua visível (outline). | hover perceptível × nenhum | `evidencias/whatsapp-contraste-hover.json` (`hoverMudaAlgo: false` em todos os viewports; baseline `true`), `evidencias/whatsapp-hover-animacao.json`, `screenshots/atual/whatsapp-hover-*.png` | `animation-fill-mode: backwards` no lugar de `both` (verifiquei em página, sem tocar o arquivo: hover passa a `matrix(1.06,…)`). Para quem usa reduced-motion, um feedback sem movimento (ex.: `filter: brightness(.92)` ou `box-shadow`), que ainda mantém ≥4,5:1 |
| A2 | **Média** (pré-existente, falha #6 da fase anterior; agora mais visível) | todas, ≤960 px com hambúrguer aberto | 320, 375, 414, 768 | todos | Dropdown de idiomas **cortado à esquerda por 85 px** (`left:-85, right:105`, largura 190; ancorado em `right:0` de um botão que fica à esquerda do menu mobile). Ex.: "uês (BR)", "h" no lugar de "Português (BR)", "Deutsch". Com a correção, abrir por teclado/mouse rola o header (`scrollTop` 120) e as 3 opções passam a ser **clicáveis** (3/3; baseline 0/3), mas nenhuma fica totalmente visível (0/3). Quem navega só por teclado não consegue ler as opções no mobile. | opções legíveis × cortadas | `evidencias/menu-mobile-dropdown.json`, `screenshots/atual/menu-mobile-idioma-teclado-375.png` e `screenshots/baseline/menu-mobile-idioma-mouse-375.png` | Em ≤960 px posicionar o menu com `left:0; right:auto` (ou inline no fluxo do menu), validando no 320 |
| A3 | Média (pré-existente, falha #5b) | todas, ≤960 | 375 | EN | Ao abrir o hambúrguer com Enter, o próximo Tab vai para o conteúdo da página ("Explore Our Solutions"), não para os links do menu aberto (o `.nav-toggle` vem depois dos links no DOM). Só o Esc foi corrigido. | foco entra no menu × pula | `evidencias/teclado-suite-original/menu-idioma-skip.json` (`menu.tabAposAbrir`) | Mover o foco ao 1º link ao abrir, ou colocar o botão antes do nav no DOM |
| B1 | Baixa (novo, comportamento) | todas | todos | todos | Shift+Tab de dentro da lista aberta leva o foco ao botão do seletor **com a lista ainda aberta** (`expanded=true`); Tab para frente fecha. Esc fecha. Sem armadilha. | fecha ao sair × continua aberta com foco no botão | `teclado-idioma-atual.json` → `log[*].shiftTabMenuContinuaAberto: true` | `closeMenu()` também em `keydown` Tab/Shift+Tab, ou aceitar |
| B2 | Baixa (informativo) | todas | desktop | todos | Depois de escolher uma opção **com o mouse**, o botão ganha `:focus-visible` (o `focus()` programático após clique). Anel visível ao usuário de mouse; sem impacto funcional. | — | `teclado-idioma-atual.json` → `log['foco-visivel/mouse-apos-selecionar']` | opcional |
| B3 | Baixa (pré-existente) | todas | ≥721 (sobre o rodapé azul) | todos | Anel de foco do WhatsApp (3 px navy `#0f172a`) sobre o rodapé azul `#1e40af`: ~2,1:1 (<3:1, WCAG 1.4.11). Visível a olho nu no screenshot, mas abaixo do limiar. Era igual no baseline. | ≥3:1 | `screenshots/atual/whatsapp-foco-sobre-rodape-1280.png` | outline claro ou `box-shadow` duplo (branco + navy) |
| B4 | Baixa | — | — | PT/DE | Alguns rótulos seguem em inglês em PT/DE (cargos na equipe: "Business Analyst", "Salesforce Developers", "DevOps / Infra", "COO/CMO — Chief …"; termos do diagrama SVG). Provavelmente intencional e pré-existente. Textos novos das páginas de privacidade e `Language` têm entrada pt/de; 0 chaves duplicadas. | — | `evidencias/i18n-cobertura.json` | confirmar com o time |

### Fora do escopo das 5 mudanças, mas relevante para publicar
O working tree tem **alterações de conteúdo não relacionadas à acessibilidade**, não listadas no briefing: (a) `privacy.html`/`privacy-social-posting-tool.html` e as entradas pt/de em `i18n.js` tiveram **todos os placeholders `[PREENCHER]`/`[AVALIAR GDPR]` removidos** e ganharam afirmações novas ("e-mail: guardadas por 30 dias e depois apagadas", "WhatsApp: não há prazo definido", "Alguns serviços podem tratar dados fora do Brasil"); (b) `sync-partials.sh` passou a tolerar CRLF; (c) `docs/prompt-agente-navegador-hostinger.md` apagado; `docs/pendencias-privacidade.md` novo (não rastreado). Consequências: `grep PREENCHER|AVALIAR` agora retorna **0** (o bloqueio de publicação por placeholder deixou de disparar), mas isso não significa revisão jurídica concluída (regra permanente 6 do CLAUDE.md); a origem dos fatos novos (30 dias, etc.) não foi verificada por mim. Isso explica por que as páginas de privacidade diferem do baseline em tamanho (menos parágrafos). Evidência: `evidencias/privacy-text-diff.json`. Recomendo isolar esses itens em outro commit.

## Regressões nas páginas existentes
Única diferença visual: **cor do botão do WhatsApp** (`rgb(18,140,126)` → `rgb(14,122,109)`), esperada. Método:

1. Screenshots fullPage baseline × atual, 8 páginas × 3 idiomas × 3 viewports (72 pares). 46 pares só têm o botão do WhatsApp diferente (bbox idêntica ao botão). Os 8 restantes não-privacy tinham diferenças esparsas; reexecutei com espera maior: 3 viram "só WhatsApp", e para os que persistiram (index pt/de 1280, solutions pt 1280, index de 768, portfolio de 768) vi a imagem de diff e os recortes lado a lado: são tiles de imagem (logos do portfólio) capturados em estados de carregamento diferentes pelo screenshot fullPage, **não** alterações; no recorte direto (`screenshots/{baseline,atual}/index-pt-portfolio-1280.png`) as duas páginas são idênticas exceto o botão (todas as imagens `complete`, 0 falhas de rede). Diff do team/en/375 também só mostra o botão (visto).
2. Para eliminar a dependência de timing: **diff DOM elemento a elemento** (tag, texto, retângulo e 15 estilos computados), 6 páginas × 3 idiomas × 3 viewports = 54 combinações. Únicas diferenças: `.whatsapp-float` `backgroundColor`; `button.lang-switch` `aria-label`; `ul.lang-menu` → `ul#lang-menu`; `li` → `li#lang-option-*`. **Zero** diferenças de posição/tamanho/estilo no resto, incluindo cabeçalho, menu, rodapé e hero. Evidência: `evidencias/dom-diff.json`, `evidencias/visual-diff.json`.
3. privacy e privacy-social-posting-tool: diferem por **conteúdo** (parágrafos removidos/adicionados, tabela acima), não por estilo.

Regressão funcional: A1 (hover) é a única, causada pela correção do contraste.

## Código limpo
`./sync-partials.sh --check`: **ok** (exit 0). `bash docs/qa/scripts/check-estrutura.sh`: **RESULTADO: sem falhas**; header/footer/whatsapp idênticos nas 8 páginas; `?v=` bate com o hash em todas (`style.css?v=a650eb9f`, `i18n.js?v=031e75ac`, `main.js?v=e7dd0ef5`). Avisos inalterados: 8 `!important`, 51 cores literais fora de token, 3 domínios de link de portfólio (links, não recursos). Dívida: `--color-whatsapp-hover` removido (um token a menos, positivo). Sem blocos repetidos novos no diff de `main.js`; as duas rotinas de Esc compartilham a convenção `defaultPrevented` (acoplamento implícito entre dois `keydown` do `document`: documentar em comentário, já há um). Saídas: `evidencias/check-estrutura.txt`, `evidencias/sync-partials-check.txt`.

Console: **0 erros/avisos/pageerror** e **0 respostas 4xx/5xx locais** em todas as execuções do meu script (8 páginas × desktop/mobile × 3 idiomas) e na suíte oficial.

## axe (88 estados: 8 páginas × 3 idiomas × 2 viewports + estados accordion, menu, seletor, carrossel)
**Sumiram:** `color-contrast` serious do `.whatsapp-float-label` (30 execuções), `label-content-name-mismatch` do `.lang-switch` (62), `aria-input-field-name` do `.lang-menu` (17), mais 6 nós "incomplete" de contraste.
**Violações restantes (todas pré-existentes):** `heading-order` moderate (131 nós, footer `h4`, `.contact-card h3`, `#ohland-botanica h3`…), `region` moderate (`.whatsapp-float` fora de landmark, 88), `aria-allowed-role` minor (`figure[role=group]` do carrossel, 12).
**"Incomplete" (revisão manual):** `color-contrast` (gradientes/pseudo-elementos), `aria-prohibited-attr` (`.carousel-dots`), `label-content-name-mismatch` do `.nav-toggle` ("☰" × "Toggle menu"), `aria-allowed-role`.
**Violação nova:** nenhuma. Há 52 nós *incomplete* de contraste que não existiam: 3 por estado `menu-idioma-*-375` (logo, `small`, link ativo do header, que o axe não consegue avaliar porque o foco/scroll do header mudou na abertura do menu; não são violações) e 3 do accordion de privacy (parágrafos novos de `#atualizacoes`). Confirmar manualmente o contraste desses elementos; são os mesmos já medidos como ≥4,84:1 na fase anterior. Evidência: `axe/*.json` (cópias), `evidencias/axe-diff.json`, `evidencias/axe-resumo.txt`.

## Regressões laterais no JS
Todas OK: `privacy.html#internal-tools` abre o accordion nos 3 idiomas e alterna com Enter/Espaço; seletor funcional nas 8 páginas, desktop e mobile; clicar fora fecha o seletor; hambúrguer abre/fecha por clique e Enter; redimensionar de 375 para 1280 com o menu aberto mantém o seletor visível e operante; carrossel responde a setas+Esc; lista aberta em DE a 1280 fica dentro da viewport sem rolagem horizontal; foco visível no botão (após Esc e após selecionar) e anel visível na lista (`screenshots/atual/teclado-idioma-aberto-1280-atual.png`). Clicar fora **não** fecha o hambúrguer (comportamento idêntico ao baseline; não alterado). Layout: `npm test` (matriz 864 medições) sem rolagem horizontal ≥320 px; único caso registrado continua sendo 188×334 (zoom 200% de um celular, falha Baixa #21 da fase anterior).

## Matriz de resultados
Seletor de idioma por teclado e mouse (desktop 1280/mobile 375), 3 idiomas; layout (suíte oficial) e diff visual/DOM contra o baseline.

| Página \ Viewport | 320 | 375 | 414 | 768 | 1024 | 1280 | 1440 | 1920 |
|---|---|---|---|---|---|---|---|---|
| index | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| solutions | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| team | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| about | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| contact | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| portfolio | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| privacy | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| privacy-social-posting-tool | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |

(✅ = layout sem rolagem horizontal. Dropdown de idiomas no hambúrguer ≤960 px: ❌ cortado, achado A2. Hover do WhatsApp: ❌, achado A1. Comparação visual com baseline só em 375/768/1280.)

## Não verificado
- **Leitor de tela** (NVDA/JAWS/VoiceOver/TalkBack): o padrão `listbox` com foco na `ul` + `aria-activedescendant`, o anúncio de "expandido/recolhido" e do nome "EN, Language" não foram ouvidos. Revisão manual obrigatória antes de declarar a 2.1.1/4.1.2 totalmente atendidas.
- Safari e Firefox (só Chrome 159); em Safari o clique não foca botões, o que afeta o retorno de foco; comando de voz (2.5.3) não testado com Voice Control/Dragon.
- Dispositivo físico e teclado virtual/TalkBack; toque real (só emulação).
- Contraste do WhatsApp calculado sobre o `background-color` computado; não medido por pixel com o brilho/sombra do botão. Contraste do botão contra o fundo da página (1.4.11) em fundos variados não varrido.
- Hover real de dispositivo (só `mouse.move` do Playwright).
- Regressão visual pixel a pixel confiável só para o WhatsApp; os pares fullPage com tiles de imagem divergentes foram reconciliados por diff DOM e inspeção, não por zero-diff.
- Lighthouse/CLS/performance não reexecutados nesta fase (as mudanças não tocam carregamento).
- Pós-deploy, `stamp-assets.sh` e `deploy.sh`: não executados (só leitura; o `check-estrutura.sh` já confere os `?v=`).
- Conteúdo jurídico novo das páginas de privacidade (fontes dos fatos "30 dias" etc.).

## Como repetir
```
export PATH="$PATH:/c/Program Files/nodejs"
git archive a837be9 | tar -x -C <dir-baseline>
cd docs/qa/playwright
node ../fase-a11y-correcoes-2026-12-21/scripts/server-root.mjs <raiz>   # QA_PORT=4180 (atual) e 4181 (baseline), em 2 terminais
npm test                                       # 183 passam (grava em docs/qa/fase-a11y-perf-2026-12-18/)
node tests-correcoes/lang-keyboard.mjs         # 372 verificações do seletor/Esc (porta 4180)
node tests-correcoes/whatsapp.mjs              # contraste e hover, baseline x atual
node tests-correcoes/whatsapp-extra.mjs        # prova do fill-mode e foco sobre o rodapé
node tests-correcoes/menu-mobile-clip.mjs      # dropdown no hambúrguer
node tests-correcoes/dom-diff.mjs              # diff estrutural 72 combinações
node tests-correcoes/visual.mjs                # screenshots + diff de pixels (lento, ~25 min)
node tests-correcoes/axe-diff.cjs              # axe atual x a837be9
node tests-correcoes/i18n-cobertura.mjs ; node tests-correcoes/privacy-text-diff.mjs
cd ../../.. && ./sync-partials.sh --check && bash docs/qa/scripts/check-estrutura.sh
```
Cópias dos scripts em `docs/qa/fase-a11y-correcoes-2026-12-21/scripts/` (para rodar precisam estar em `docs/qa/playwright/tests-correcoes/`, onde existe `node_modules`). Nota de espaço: `screenshots/` desta fase tem ~177 MB (fullPage 72×2 + diffs); só `index/` e os recortes do WhatsApp/menu são necessários, o resto pode ser apagado. Eu não consegui apagar (a regra de permissão bloqueia `rm -rf`).

Arquivos: `docs/qa/playwright/tests-correcoes/*` (novos), `docs/qa/fase-a11y-correcoes-2026-12-21/{relatorio-qa.md,axe/,evidencias/,screenshots/,scripts/}`. `docs/qa/fase-a11y-perf-2026-12-18/` foi sobrescrito pela suíte oficial, como previsto.
