# Proposta: estrutura e código limpo (sem repetição)

Status: **opção "includes" implementada SEM `src/`** (2026-12-18): os blocos comuns (head-start, head-end, header, footer, whatsapp) vivem em `partials/` e `./sync-partials.sh` os grava no lugar, entre marcadores `<!-- @partial X -->`, em cada `.html` da raiz (sem pasta `src/`, sem build que gere páginas; `--check` confere sem gravar). `deploy.sh` roda o sync antes do `stamp-assets.sh` e não publica `partials/`. Os scripts inline do about e do privacy foram movidos para `i18n.js` e `main.js`. As seções 4 e 5 (CSS e JS) seguem como proposta. Decisões que dependem do usuário estão marcadas com **[DECIDIR]**.

## 1. Diagnóstico medido

| Repetição | Onde | Medição |
|---|---|---|
| Header (menu, seletor de idioma) | 8 páginas | 20 linhas, **idênticas** (só muda a marca da página ativa) |
| Footer | 8 páginas | idêntico nas 8 |
| Botão WhatsApp flutuante | 8 páginas | idêntico nas 8 |
| `<head>` (favicon data-URI, preconnect, Inter, CSS) | 8 páginas | ~10 linhas copiadas |
| Traduções inline | `about.html` | ~100 linhas de `rows` dentro do HTML, fora do `i18n.js` |
| Script do hash do accordion | `privacy.html` | lógica de comportamento dentro da página |
| `style=` inline | `solutions.html` 33, `team.html` 3, `index`/`contact` 1 | dívida |
| `style.css` | 1254 linhas | 2 blocos `:root`, 8 `!important`, ~60 linhas com cor literal fora de token |

Consequência: toda mudança de menu ou rodapé exige editar 8 arquivos sem erro. Hoje a paridade está correta, o que mostra disciplina, mas não é garantida.

## 2. Restrições

- Hospedagem estática na Hostinger via `rsync`. Sem Node nem Python na máquina de desenvolvimento (só Git Bash, Perl, Chrome e Edge).
- O `README` e o `CLAUDE.md` pedem "sem build" e "sem novas dependências sem aprovação".
- O tradutor lê o DOM no `DOMContentLoaded`: conteúdo de header/footer precisa estar **no HTML entregue**, não carregado depois.

## 3. Opções para a repetição de HTML

| Opção | Como | Prós | Contras |
|---|---|---|---|
| **A. Includes em tempo de build com Bash/Perl** (recomendada) | `src/partials/{header,footer,whatsapp,head}.html` + `src/pages/*.html` com marcadores `<!--#include header-->`; `build.sh` gera as 8 páginas na raiz; `deploy.sh` publica a saída | Sem dependência nova (usa Perl, que já é usado em `stamp-assets.sh`), HTML final igual ao de hoje (SEO, tradutor e `file`/servidor estático intactos), fonte única | Passo de build novo; precisa de aprovação (regra 3). Páginas geradas continuam commitadas para o diff ficar visível |
| B. `fetch()` dos parciais no navegador | JS injeta header/footer | Sem build | Pisca/CLS, SEO e tradutor dependem de ordem, quebra sem JS, falha em `file://` |
| C. Web Components | `<jcp-header>` | Nativo | Mesmos problemas de B para o tradutor; escopo de CSS diferente |
| D. Gerador (Eleventy etc.) | Node | Robusto | Exige instalar Node; muda o fluxo do time |
| E. Manter cópias + checagem automática | `check-estrutura.sh` (já criado) | Zero mudança | A repetição continua; só detecta divergência |

**Recomendação:** adotar **E agora** (já entregue) e **A em seguida**, se o usuário aprovar. A é a menor mudança que elimina a repetição sem dependência.

**[DECIDIR]** 1) aprovar a opção A (passo de build com Bash/Perl)? 2) as páginas geradas ficam commitadas na raiz (recomendado) ou só no deploy?

## 4. CSS

Sem build novo, dá para melhorar dentro do arquivo atual:

1. Unir os 2 blocos `:root` em um só, agrupado por papel (cor, texto, superfície, acento, tipografia, espaço, raio, sombra).
2. Substituir cores literais repetidas por tokens (candidatas listadas pelo `check-estrutura.sh`).
3. Eliminar `style=` inline do `solutions.html` com classes (grid/gap/margens viram modificadores).
4. Remover `!important` revisando especificidade; manter só o de `prefers-reduced-motion`.
5. Dividir o arquivo em partes temáticas (`base`, `header`, `components`, `pages/*`) **somente** se a opção A for aprovada: o build concatena em um `style.css` só, mantendo uma requisição e o `?v=`.

`@layer` (cascade layers) dá ordem previsível sem guerra de especificidade, com suporte amplo desde 2022. Mas muda a cascata do site inteiro: **só com aprovação e com a bateria visual completa** do `devops-qa-visual` antes e depois.

**[DECIDIR]** quer a limpeza dos itens 1–4 como tarefa separada (com QA de regressão), antes de qualquer outra coisa?

## 5. JavaScript e i18n

- Mover as traduções inline do `about.html` para o `i18n.js` (ou `assets/js/i18n/about.js`, se o dicionário crescer). O mecanismo de mesclar por chave já existe.
- Levar o "abrir `<details>` pelo hash" para o `main.js` (serve a qualquer página com accordion).
- Constantes nomeadas no topo, funções pequenas, sem globais novos.

## 6. Plano de execução sugerido (cada etapa com QA)

1. **Já feito:** agentes atualizados; `docs/qa/scripts/check-estrutura.sh` (paridade + `?v=` + dívida).
2. Limpeza de CSS (seção 4, itens 1–4) + QA de regressão visual.
3. Mover JS/traduções inline (seção 5) + QA em EN/PT/DE.
4. Se aprovado: build com includes (opção A) + `deploy.sh` ajustado + QA completo.
5. Instalar ferramental de teste (Node + Playwright) para o QA nível 1: **[DECIDIR]**.

## 7. Fontes consultadas

- Reuso de header/footer sem framework (comparativo de abordagens): <https://www.freecodecamp.org/news/reusable-html-components-how-to-reuse-a-header-and-footer-on-a-website>, <https://www.smashingmagazine.com/2018/03/static-site-with-nunjucks/>
- Arquitetura CSS moderna, `@layer`, tokens: <https://blog.openreplay.com/organize-css-web-projects/>, <https://dev.to/raxxostudios/css-cascade-layers-finally-made-my-design-system-predictable-5gg5>
- `<details name>` (accordion exclusivo) e estilização: <https://developer.mozilla.org/en-US/blog/html-details-exclusive-accordions>, <https://developer.chrome.com/docs/css-ui/exclusive-accordion>, <https://developer.chrome.com/blog/styling-details>
- Playwright, axe-core, regressão visual: <https://playwright.dev/docs/accessibility-testing>, <https://helpmetest.com/blog/playwright-accessibility-testing/>

Várias fontes são artigos de blog, não especificação: confirme suporte de navegador em MDN/caniuse antes de adotar uma técnica nova.
